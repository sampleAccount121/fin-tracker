export function calculateBalance(income, expenses) {
    return income - expenses;
}

export function calculateSavingsPercentage(income, savings) {
    if(income <= 0) {
        return 0;
    }

    return (savings / income) * 100;
}