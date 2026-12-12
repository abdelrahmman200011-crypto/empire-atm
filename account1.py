
class BankAccount:

    def __init__(self, account_number, account_holder, PIN, balance):

        self.__account_number = str(account_number)
        self.__account_holder = account_holder
        self.__PIN = str(PIN)
        self.__balance = balance
        self.__attempts = 0
        self.__is_blocked = False

    # Validate PIN
    def validate_PIN(self, PIN):

        return PIN.isdigit() and len(PIN) == 4

    # Login
    def login(self, account_number, PIN):

        if self.__is_blocked:
            print("Account is blocked!")
            return False

        if (str(account_number) == self.__account_number
                and PIN == self.__PIN):

            self.__attempts = 0
            print(f"Welcome {self.__account_holder}")
            return True

        else:
            self.__attempts += 1

            remaining = 3 - self.__attempts

            print("Wrong account number or PIN!")

            if self.__attempts >= 3:
                self.__is_blocked = True
                print("Account has been blocked!")

            else:
                print(f"Remaining attempts: {remaining}")

            return False

    # Change PIN
    def change_PIN(self, old_PIN, new_PIN):

        if self.__is_blocked:
            print("Account is blocked!")
            return False

        if old_PIN != self.__PIN:
            print("Old PIN is incorrect!")
            return False

        if not self.validate_PIN(new_PIN):
            print("New PIN must be exactly 4 digits!")
            return False

        if new_PIN == self.__PIN:
            print("New PIN must be different from old PIN!")
            return False

        self.__PIN = new_PIN

        print("PIN changed successfully!")
        return True

    # Get Balance
    def get_balance(self):

        return self.__balance

    # Get Account Information
    def get_information(self):

        return {
            "Account Number": self.__account_number,
            "Account Holder": self.__account_holder,
            "Balance": self.__balance
        }

    # Check Account Status
    def get_account_status(self):

        return "Blocked" if self.__is_blocked else "Active"

    # إضافة مبلغ للرصيد
    def deposit_balance(self, amount):
       self.__balance += amount

    # خصم مبلغ من الرصيد
    def withdraw_balance(self, amount):
       self.__balance -= amount





# # Testing

# account = BankAccount(
#     "12345678901234",
#     "Islam",
#     "1234",
#     5000
# )

# # Login Test
# account.login("12345678901234", "1111")
# account.login("12345678901234", "2222")
# account.login("12345678901234", "3333")

# # Account Status
# print(account.get_account_status())

# # Balance
# print("Balance:", account.get_balance())

# # Account Information
# print(account.get_information())
