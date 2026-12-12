# 🏦 الكلاس الأول لتثبيت اسم الحساب والرصيد
class BankAccount:
    def __init__(self, account_name, balance=0):
        if type(balance) is int and balance >= 0:
            self.account_name = account_name
            self.__balance = balance
        else:
            print("❌ Invalid balance!")
            self.account_name = account_name
            self.__balance = 0

    # 💰 معرفة الرصيد
    def get_balance(self):
        return self.__balance

    # 💵 إضافة مبلغ للرصيد
    def deposit_balance(self, amount):
        self.__balance += amount

    # 💸 خصم مبلغ من الرصيد
    def withdraw_balance(self, amount):
        self.__balance -= amount


# 🔄 الكلاس الثاني للعمليات
class Transaction:
    def __init__(self, account):
        self.account = account
        self.history = []

    # 💵 عملية الإيداع
    def deposit(self, amount):
        if type(amount) is not int:
            print("❌ Please enter a valid integer!")
            return False

        if amount <= 0:
            print("🚫 Rejected: Amount must be greater than zero.")
            return False

        self.account.deposit_balance(amount)

        x = {
            "Transaction Type": "💵 Deposit",
            "Amount": amount,
            "Balance After Transaction": self.account.get_balance(),
        }

        self.history.append(x)

        print("✅ Deposit successful! Current balance:", self.account.get_balance())
        return True

    # 💸 عملية السحب
    def withdraw(self, amount):
        if type(amount) is not int:
            print("❌ Rejected: Amount must be an integer.")
            return False

        if amount <= 0:
            print("🚫 Rejected: Amount must be greater than zero.")
            return False

        if amount > self.account.get_balance():
            print("⚠️ Rejected: Insufficient balance.")
            return False

        self.account.withdraw_balance(amount)

        lista = {
            "Transaction Type": "💸 Withdrawal",
            "Amount": amount,
            "Balance After Transaction": self.account.get_balance(),
        }

        self.history.append(lista)

        print("✅ Withdrawal successful! Current balance:", self.account.get_balance())
        return True

    # 💰 معرفة الرصيد الحالي
    def get_balance(self):
        return self.account.get_balance()

    # 📋 تسجيل العمليات
    def transaction_history(self):
        if len(self.history) == 0:
            print("📭 No transactions recorded.")
            return []

        for item in self.history:
            print("📌", item)

        return self.history


# 🚀 تجربة الكود
Atm1 = BankAccount("Islam El-Morshedy", 1000)

esa = Transaction(Atm1)

print("💰 Current Balance:", esa.get_balance())

esa.deposit(500)
esa.withdraw(300)
esa.withdraw(2000)
esa.deposit(0)
esa.withdraw(-20)

print("\n📋 Transaction History:")
esa.transaction_history()

print("\n🏦 Final Balance:", esa.get_balance())