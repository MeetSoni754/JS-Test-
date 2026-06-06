/*Create a closure that represents a bank account. Implement a function createBankAccount that initializes an account with a balance (input by the user) and returns methods to deposit, withdraw, and getBalance. Ensure that the balance cannot be accessed or modified directly from outside the closure.

        deposit(amount): Increases the balance by the given amount.

        withdraw(amount): Decreases the balance by the given amount, if there are sufficient funds.

        getBalance(): Returns the current balance. */

function createBankAccount(initialBalance) {
    let balance = initialBalance;       
    return {
        deposit: function(amount) {
            if (amount > 0) {
                balance += amount;
                console.log(`Deposited: ${amount}. New Balance: ${balance}`);
            } else {
                console.log("Deposit amount must be positive.");
            }
        },
        withdraw: function(amount) {
            if (amount > 0) {
                if (amount <= balance) {
                    balance -= amount;
                    console.log(`Withdrew: ${amount}. New Balance: ${balance}`);
                } else {
                    console.log("Insufficient funds.");
                }
            } else {
                console.log("Withdrawal amount must be positive.");
            }
        },
        getBalance: function() {
            return balance;
        }
    };
}

/*example in switch case */
const myAccount = createBankAccount(1000);
let choice = "deposit";
switch (choice) {
    case "deposit":
        myAccount.deposit(500);
        break;
    case "withdraw":
        myAccount.withdraw(200);
        break;
    case "getBalance":
        console.log("Current Balance: " + myAccount.getBalance());
        break;
}


/*example*/
const anotherAccount = createBankAccount(2000);
anotherAccount.deposit(300);
anotherAccount.withdraw(150);
console.log("Current Balance: " + anotherAccount.getBalance());