function normalizeText(value) {
    return String(value || "")
        .toLocaleLowerCase("tr-TR")
        .trim();
}

function isSameDay(dateA, dateB) {
    return String(dateA || "") === String(dateB || "");
}

function calculateAverageExpenseAmount(expenseTransactions) {
    if (!expenseTransactions.length) {
        return 0;
    }

    const totalExpense = expenseTransactions.reduce(
        (total, transaction) => total + Number(transaction.amount || 0),
        0
    );

    return totalExpense / expenseTransactions.length;
}

export function detectTransactionAnomalies(transactions = []) {
    const safeTransactions = Array.isArray(transactions) ? transactions : [];

    const expenseTransactions = safeTransactions.filter(
        (transaction) => transaction.type === "expense"
    );

    const averageExpenseAmount =
        calculateAverageExpenseAmount(expenseTransactions);

    const anomalies = [];

    expenseTransactions.forEach((transaction) => {
        const amount = Number(transaction.amount || 0);

        const isVeryHighAmount =
            averageExpenseAmount > 0 && amount >= averageExpenseAmount * 2.5;

        const isAbsoluteHighAmount = amount >= 15000;

        if (isVeryHighAmount || isAbsoluteHighAmount) {
            anomalies.push({
                id: `high-${transaction.id}`,
                type: "high_amount",
                severity: isAbsoluteHighAmount ? "high" : "medium",
                title: "Yüksek tutarlı harcama",
                description: `${transaction.title} işlemi, diğer giderlere göre yüksek görünüyor.`,
                transaction,
            });
        }
    });

    safeTransactions.forEach((transaction, index) => {
        const duplicateCandidate = safeTransactions.find((otherTransaction, otherIndex) => {
            if (index >= otherIndex) {
                return false;
            }

            const sameTitle =
                normalizeText(transaction.title) ===
                normalizeText(otherTransaction.title);

            const sameAmount =
                Number(transaction.amount || 0) ===
                Number(otherTransaction.amount || 0);

            const sameDate = isSameDay(transaction.date, otherTransaction.date);

            const sameType = transaction.type === otherTransaction.type;

            return sameTitle && sameAmount && sameDate && sameType;
        });

        if (duplicateCandidate) {
            anomalies.push({
                id: `duplicate-${transaction.id}-${duplicateCandidate.id}`,
                type: "possible_duplicate",
                severity: "medium",
                title: "Olası mükerrer işlem",
                description: `${transaction.title} işlemi aynı tutar ve tarihle birden fazla kez girilmiş olabilir.`,
                transaction,
                relatedTransaction: duplicateCandidate,
            });
        }
    });

    return anomalies;
}

export function getAnomalyStats(transactions = []) {
    const anomalies = detectTransactionAnomalies(transactions);

    return {
        totalAnomalies: anomalies.length,
        highSeverityCount: anomalies.filter(
            (anomaly) => anomaly.severity === "high"
        ).length,
        mediumSeverityCount: anomalies.filter(
            (anomaly) => anomaly.severity === "medium"
        ).length,
        anomalies,
    };
}