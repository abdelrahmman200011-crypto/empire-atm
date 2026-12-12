# ==========================================
# EMPIRE ATM - WEB SERVER (Backend)
# بيربط واجهة الـ ATM بالكلاسات بتاعة الفريق:
#   account1.py    -> BankAccount  (login / change_PIN / get_balance / get_information ...)
#   transaction.py -> Transaction  (deposit / withdraw / transaction_history ...)
# ==========================================

import contextlib
import io
import json
import os
import re
import sys
import threading
import time
import uuid
import webbrowser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
STATIC_DIR = os.path.join(BASE_DIR, "static")
DATA_FILE = os.path.join(BASE_DIR, "accounts_data.json")
sys.path.insert(0, BASE_DIR)

from account1 import BankAccount  # noqa: E402

# transaction.py فيه كود تجربة بيطبع أول ما يتعمله import، فبنخفي الطباعة دي
with contextlib.redirect_stdout(io.StringIO()):
    from transaction import Transaction  # noqa: E402


LOCK = threading.Lock()
ACCOUNTS = {}   # account_number -> {"account": BankAccount, "atm": Transaction}
SESSIONS = {}   # token -> account_number


def run(func, *args):
    """تشغيل دالة من دوال الفريق وتجميع اللي بتطبعه عشان نعرف سبب الرفض"""
    buffer = io.StringIO()
    with contextlib.redirect_stdout(buffer):
        result = func(*args)
    return result, buffer.getvalue()


# ------------------------------------------
# حفظ وتحميل الحسابات (عشان الكروت تفضل موجودة بعد قفل البرنامج)
# ------------------------------------------

def save_data():
    data = []
    for number, item in ACCOUNTS.items():
        acc = item["account"]
        info = acc.get_information()
        data.append({
            "number": info["Account Number"],
            "holder": info["Account Holder"],
            "pin": acc._BankAccount__PIN,
            "balance": acc.get_balance(),
            "blocked": acc.get_account_status() == "Blocked",
            "history": item["atm"].history,
        })
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def add_account(number, holder, pin, balance, blocked=False, history=None):
    account = BankAccount(number, holder, pin, balance)
    if blocked:
        account._BankAccount__is_blocked = True
    atm = Transaction(account)
    if history:
        atm.history = history
    ACCOUNTS[str(number)] = {"account": account, "atm": atm}


def load_data():
    if os.path.exists(DATA_FILE):
        try:
            with open(DATA_FILE, encoding="utf-8") as f:
                for a in json.load(f):
                    add_account(a["number"], a["holder"], a["pin"], a["balance"],
                                a.get("blocked", False), a.get("history"))
            if ACCOUNTS:
                return
        except (OSError, ValueError, KeyError):
            ACCOUNTS.clear()
    # نفس الحساب التجريبي اللي في main.py
    add_account("1001", "Islam El-Gazar", "1234", 1000)
    save_data()


# ------------------------------------------
# API
# ------------------------------------------

def get_session(body):
    number = SESSIONS.get(body.get("token", ""))
    if number is None or number not in ACCOUNTS:
        raise ApiError("session")
    return ACCOUNTS[number]


class ApiError(Exception):
    def __init__(self, code, **extra):
        super().__init__(code)
        self.code = code
        self.extra = extra


def parse_amount(value):
    try:
        if isinstance(value, bool):
            raise ValueError
        amount = int(str(value).strip())
    except ValueError:
        raise ApiError("invalid_amount")
    return amount


def api_cards(_body):
    cards = []
    for number, item in ACCOUNTS.items():
        acc = item["account"]
        info = acc.get_information()
        cards.append({
            "number": info["Account Number"],
            "holder": info["Account Holder"],
            "status": acc.get_account_status(),
        })
    return {"cards": cards}


def api_create_card(body):
    holder = str(body.get("holder", "")).strip()
    number = str(body.get("number", "")).strip()
    pin = str(body.get("pin", "")).strip()
    if not holder:
        raise ApiError("holder_required")
    if not number.isdigit() or not 4 <= len(number) <= 16:
        raise ApiError("number_format")
    if number in ACCOUNTS:
        raise ApiError("number_exists")
    # نستخدم validate_PIN من كلاس الفريق
    if not BankAccount(number, holder, "0000", 0).validate_PIN(pin):
        raise ApiError("pin_format")
    balance = parse_amount(body.get("balance", 0))
    if balance < 0:
        raise ApiError("invalid_amount")
    add_account(number, holder, pin, balance)
    save_data()
    return {"number": number, "holder": holder}


def api_login(body):
    number = str(body.get("number", "")).strip()
    pin = str(body.get("pin", "")).strip()
    item = ACCOUNTS.get(number)
    if item is None:
        raise ApiError("not_found")
    acc = item["account"]
    ok, output = run(acc.login, number, pin)
    if ok:
        token = uuid.uuid4().hex
        SESSIONS[token] = number
        save_data()
        return {"token": token, "holder": acc.get_information()["Account Holder"]}
    save_data()
    if acc.get_account_status() == "Blocked":
        raise ApiError("blocked")
    match = re.search(r"Remaining attempts:\s*(\d+)", output)
    raise ApiError("wrong_pin", remaining=int(match.group(1)) if match else None)


def api_balance(body):
    item = get_session(body)
    return {"balance": item["atm"].get_balance()}


def _money_op(body, kind):
    item = get_session(body)
    amount = parse_amount(body.get("amount"))
    atm = item["atm"]
    func = atm.deposit if kind == "deposit" else atm.withdraw
    ok, output = run(func, amount)
    if not ok:
        if "Insufficient" in output:
            raise ApiError("insufficient", balance=atm.get_balance())
        if "greater than zero" in output:
            raise ApiError("non_positive")
        raise ApiError("invalid_amount")
    atm.history[-1]["Time"] = time.strftime("%Y-%m-%d %H:%M")
    save_data()
    return {"amount": amount, "balance": atm.get_balance(), "time": atm.history[-1]["Time"]}


def api_deposit(body):
    return _money_op(body, "deposit")


def api_withdraw(body):
    return _money_op(body, "withdraw")


def api_history(body):
    item = get_session(body)
    with contextlib.redirect_stdout(io.StringIO()):
        history = item["atm"].transaction_history()
    rows = []
    for h in history:
        rows.append({
            "type": "deposit" if "Deposit" in h.get("Transaction Type", "") else "withdraw",
            "amount": h.get("Amount"),
            "balance": h.get("Balance After Transaction"),
            "time": h.get("Time", ""),
        })
    return {"history": rows}


def api_change_pin(body):
    item = get_session(body)
    ok, output = run(item["account"].change_PIN,
                     str(body.get("old", "")), str(body.get("new", "")))
    if not ok:
        if "Old PIN" in output:
            raise ApiError("wrong_old_pin")
        if "4 digits" in output:
            raise ApiError("pin_format")
        if "different" in output:
            raise ApiError("same_pin")
        if "blocked" in output:
            raise ApiError("blocked")
        raise ApiError("unknown")
    save_data()
    return {"ok": True}


def api_info(body):
    item = get_session(body)
    info = item["account"].get_information()
    return {
        "number": info["Account Number"],
        "holder": info["Account Holder"],
        "balance": info["Balance"],
        "status": item["account"].get_account_status(),
    }


def api_logout(body):
    SESSIONS.pop(body.get("token", ""), None)
    return {"ok": True}


ROUTES = {
    "/api/cards": api_cards,
    "/api/cards/create": api_create_card,
    "/api/login": api_login,
    "/api/balance": api_balance,
    "/api/deposit": api_deposit,
    "/api/withdraw": api_withdraw,
    "/api/history": api_history,
    "/api/change_pin": api_change_pin,
    "/api/info": api_info,
    "/api/logout": api_logout,
}

MIME = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".ico": "image/x-icon",
}


class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def send_json(self, status, payload):
        data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        path = self.path.split("?")[0]
        if path == "/api/cards":
            with LOCK:
                return self.send_json(200, api_cards({}))
        if path == "/":
            path = "/index.html"
        file_path = os.path.normpath(os.path.join(STATIC_DIR, path.lstrip("/")))
        if not file_path.startswith(STATIC_DIR) or not os.path.isfile(file_path):
            self.send_error(404)
            return
        with open(file_path, "rb") as f:
            data = f.read()
        self.send_response(200)
        self.send_header("Content-Type", MIME.get(os.path.splitext(file_path)[1], "application/octet-stream"))
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        handler = ROUTES.get(self.path.split("?")[0])
        if handler is None:
            return self.send_json(404, {"error": "not_found"})
        try:
            length = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(length) or b"{}")
        except ValueError:
            return self.send_json(400, {"error": "bad_request"})
        try:
            with LOCK:
                result = handler(body)
            self.send_json(200, result)
        except ApiError as e:
            self.send_json(400, {"error": e.code, **e.extra})


def main():
    load_data()
    port = 8000
    server = None
    for p in range(8000, 8050):
        try:
            server = ThreadingHTTPServer(("127.0.0.1", p), Handler)
            port = p
            break
        except OSError:
            continue
    if server is None:
        print("No free port found!")
        return
    url = f"http://127.0.0.1:{port}"
    print("=" * 46)
    print("        EMPIRE ATM is running")
    print(f"        Open: {url}")
    print("        Press Ctrl+C to stop")
    print("=" * 46)
    if "--no-browser" not in sys.argv:
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nATM stopped. Goodbye!")


if __name__ == "__main__":
    main()
