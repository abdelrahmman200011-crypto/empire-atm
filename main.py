
# ==========================================
# ATM SYSTEM - MAIN FILE
# EMPIRE TEAM
# ==========================================

from account1 import BankAccount
from transaction import Transaction


# بيانات الحساب التجريبية
account = BankAccount(
    "1001",
    "Islam El-Gazar",
    "1234",
    1000
)


# ربط العمليات بالحساب نفسه
atm = Transaction(account)


# ==========================================
# تسجيل الدخول
# ==========================================

def login_system():

    print("\n=========================================")
    print("          WELCOME TO EMPIRE ATM")
    print("==========================================")

    account_number = input("Enter Account Number: ")
    pin = input("Enter PIN: ")

    if account.login(account_number, pin):
        print("\nLogin Successful!")
        return True

    print("\nLogin Failed!")

    if account.get_account_status() == "Blocked":
        print("Your account has been blocked.")

    return False


# ==========================================
# عرض قائمة العمليات
# ==========================================

def show_menu():

    print("\n=========================================")
    print("             ATM MAIN MENU")
    print("==========================================")

    print("1. Check Balance")
    print("2. Deposit")
    print("3. Withdraw")
    print("4. Transaction History")
    print("5. Change PIN")
    print("6. Account Information")
    print("7. Logout")

    print("==========================================")


# ==========================================
# تنفيذ العمليات
# ==========================================

def atm_system():

    while True:

        show_menu()

        choice = input("Choose an option (1-7): ")

        # 1 - الاستعلام عن الرصيد
        if choice == "1":

            print("\nCurrent Balance:", atm.get_balance())

        # 2 - الإيداع
        elif choice == "2":

            try:
                amount = int(input("Enter Deposit Amount: "))
                atm.deposit(amount)

            except ValueError:
                print("Please enter a valid number!")

        # 3 - السحب
        elif choice == "3":

            try:
                amount = int(input("Enter Withdrawal Amount: "))
                atm.withdraw(amount)

            except ValueError:
                print("Please enter a valid number!")

        # 4 - سجل العمليات
        elif choice == "4":

            print("\nTRANSACTION HISTORY")
            atm.transaction_history()

        # 5 - تغيير الرقم السري
        elif choice == "5":

            old_pin = input("Enter Old PIN: ")
            new_pin = input("Enter New PIN: ")

            if account.change_PIN(old_pin, new_pin):
                print("PIN Changed Successfully!")
            else:
                print("Failed to Change PIN!")

        # 6 - معلومات الحساب
        elif choice == "6":

            print("\nACCOUNT INFORMATION")

            information = account.get_information()

            for key, value in information.items():
                print(f"{key}: {value}")

        # 7 - تسجيل الخروج
        elif choice == "7":

            print("\nThank you for using EMPIRE ATM!")
            print("Goodbye!")

            break

        else:

            print("\nInvalid Choice! Please choose from 1 to 7.")


# ==========================================
# PROGRAM START
# ==========================================

if login_system():

    atm_system()

else:

    print("\nATM Session Ended.")
