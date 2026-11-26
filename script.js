
let monthlyBudget = 0;
let foodExpense = 0;
let transportExpense = 0;
let rentExpense = 0;
let entertainmentExpense = 0;
let utilitiesExpense = 0;

function collectBudgetInformation() {

    monthlyBudget = Number(prompt("Enter your monthly budget in KSh:"));

    if (!Number.isFinite(monthlyBudget) || monthlyBudget <= 0) {
        console.log("Please enter a valid monthly budget.");
        return false;
    }

    foodExpense = Number(prompt("Enter your food expenses in KSh:"));
    transportExpense = Number(prompt("Enter your transport expenses in KSh:"));
    rentExpense = Number(prompt("Enter your rent expenses in KSh:"));
    entertainmentExpense = Number(prompt("Enter your entertainment expenses in KSh:"));
    utilitiesExpense = Number(prompt("Enter your utilities expenses in KSh:"));

    let expenses = [
        foodExpense,
        transportExpense,
        rentExpense,
        entertainmentExpense,
        utilitiesExpense
    ];

    for (let expense of expenses) {
        if (!Number.isFinite(expense) || expense < 0) {
            console.log("Please enter valid expenses. Expenses cannot be negative.");
            return false;
        }
    }

    return true;
}

function calculateTotalExpenses() {

    let totalExpenses =
        foodExpense +
        transportExpense +
        rentExpense +
        entertainmentExpense +
        utilitiesExpense;

    return totalExpenses;
}

function calculateRemainingBalance(budget, expenses) {

    let remainingBalance = budget - expenses;

    return remainingBalance;
}


function displayBudgetResults() {

    let totalExpenses = calculateTotalExpenses();

    let remainingBalance = calculateRemainingBalance(
        monthlyBudget,
        totalExpenses
    );

    console.log("===== SPENDWISE BUDGET REPORT =====");

    console.log("Monthly Budget: KSh " + monthlyBudget);

    console.log("Food Expenses: KSh " + foodExpense);

    console.log("Transport Expenses: KSh " + transportExpense);

    console.log("Rent Expenses: KSh " + rentExpense);

    console.log("Entertainment Expenses: KSh " + entertainmentExpense);

    console.log("Utilities Expenses: KSh " + utilitiesExpense);

    console.log("Total Expenses: KSh " + totalExpenses);

    console.log("Remaining Balance: KSh " + remainingBalance);

    if (remainingBalance >= 0) {
        console.log("Status: You are within your budget.");
    } else {
        console.log("Status: You have exceeded your budget.");
    }

    console.log("===== END OF REPORT =====");
}


if (collectBudgetInformation()) {
    displayBudgetResults();
}
