export function calculateTransactionTotalByType(transactions, type) {
    return transactions
        .filter((transaction) => transaction.type === type)
        .reduce((total, transaction) => total + Number(transaction.amount || 0), 0);
}

export function getTransactionsByType(transactions, type) {
    return transactions.filter((transaction) => transaction.type === type);
}

export function getRecentTransactions(transactions, limit = 6) {
    return [...transactions]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, limit);
}

export function getTransactionTone(type) {
    if (type === "income") {
        return {
            label: "Gelir",
            className: "border-finwise-green/30 bg-finwise-green/10 text-finwise-green",
        };
    }

    if (type === "debt") {
        return {
            label: "Borç",
            className: "border-red-500/30 bg-red-500/10 text-red-300",
        };
    }

    return {
        label: "Gider",
        className: "border-orange-500/30 bg-orange-500/10 text-orange-300",
    };
}