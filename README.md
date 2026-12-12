# 🏧 EMPIRE ATM

An ATM machine simulator: Python classes (`BankAccount`, `Transaction`) behind a realistic web ATM interface — insert a card, enter your PIN, withdraw, deposit and see your history.

## ✨ Features
- Log in with a card or without a card (account number + PIN)
- Withdraw, deposit, balance, change PIN, transaction history
- Issue new cards / accounts
- Arabic / English interface, on-screen keypad and keyboard support
- **No extra libraries** — Python standard library only

## 🛠 Tech Stack
Python 3 (http.server) · HTML · CSS · JavaScript

## 🚀 How to run
```bash
git clone https://github.com/abdelrahmman200011-crypto/empire-atm.git
cd empire-atm
python server.py
```
The browser opens at **http://127.0.0.1:8000** — or on Windows just double-click **run.bat**.

**Demo account:** number `1001` · PIN `1234`

Terminal version: `python main.py`

## 👥 Team
Built as a team project during our programming course — Abdulrahman Tamer & team.

---

## 🇪🇬 بالعربي

# EMPIRE ATM — واجهة ماكينة الصراف الآلي

## طريقة التشغيل
1. دوس دبل كليك على **run.bat**
2. هيفتح المتصفح لوحده على `http://127.0.0.1:8000`
3. سيب الشاشة السودا مفتوحة طول ما انت شغال (هي السيرفر). للقفل: `Ctrl + C`

> محتاج Python 3 بس — مفيش أي مكتبات إضافية.

## بيانات الحساب التجريبي
| رقم الحساب | الرقم السري | الرصيد |
|---|---|---|
| 1001 | 1234 | 1000 |

## طريقة الاستخدام
- **إدخال البطاقة:** اضغط على أي كارت في "محفظتي" فيدخل في فتحة الكارت في الماكينة، وبعدين اكتب الرقم السري.
- **بدون بطاقة:** من الشاشة الرئيسية اختار "الدخول بدون بطاقة" واكتب رقم الحساب والرقم السري.
- **إصدار بطاقة جديدة:** زرار "+ إصدار بطاقة جديدة" بيعمل حساب جديد ويربطه بكارت.
- **اللغة:** عربي / English من فوق، أو من زرار اللغة جوه شاشة الماكينة.
- الأزرار الجانبية للاختيار، ولوحة الأرقام للكتابة (وكمان كيبورد الكمبيوتر شغال: الأرقام، Enter، Backspace، Esc).

## الملفات
| الملف | الوظيفة |
|---|---|
| `account1.py` | كلاس `BankAccount` (تسجيل الدخول، تغيير الرقم السري، الرصيد، المعلومات) — زي ما هو |
| `transaction.py` | كلاس `Transaction` (إيداع، سحب، سجل العمليات) — زي ما هو |
| `main.py` | نسخة الكونسول الأصلية — زي ما هي |
| `server.py` | السيرفر اللي بيربط الواجهة بالكلاسات دي |
| `static/` | واجهة الماكينة (HTML / CSS / JavaScript) |
| `accounts_data.json` | بيتعمل لوحده — بيحفظ الحسابات والكروت والعمليات |
| `run.bat` | ملف التشغيل |

لو عاوز ترجع كل حاجة للبداية امسح `accounts_data.json`.
