function escapeCsvValue(value) {
    if (value === null || value === undefined) {
        return "";
    }

    const stringValue = String(value);

    if (
        stringValue.includes(";") ||
        stringValue.includes('"') ||
        stringValue.includes("\n")
    ) {
        return `"${stringValue.replace(/"/g, '""')}"`;
    }

    return stringValue;
}

function translateTransactionType(type) {
    const types = {
        income: "Gelir",
        expense: "Gider",
        debt: "Borç",
    };

    return types[type] || type;
}

function formatDate(dateValue) {
    if (!dateValue) {
        return "";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return dateValue;
    }

    return date.toLocaleDateString("tr-TR");
}

function calculateSummary(transactions = []) {
    const incomeTotal = transactions
        .filter((transaction) => transaction.type === "income")
        .reduce((total, transaction) => total + Number(transaction.amount || 0), 0);

    const expenseTotal = transactions
        .filter((transaction) => transaction.type === "expense")
        .reduce((total, transaction) => total + Number(transaction.amount || 0), 0);

    const debtTotal = transactions
        .filter((transaction) => transaction.type === "debt")
        .reduce((total, transaction) => total + Number(transaction.amount || 0), 0);

    return {
        incomeTotal,
        expenseTotal,
        debtTotal,
        netBalance: incomeTotal - expenseTotal - debtTotal,
    };
}

export function convertTransactionsToCsv(transactions = []) {
    const delimiter = ";";

    const headers = [
        "Sıra No",
        "İşlem Adı",
        "Kategori",
        "Tutar (TL)",
        "İşlem Tipi",
        "Tarih",
    ];

    const rows = transactions.map((transaction, index) => [
        index + 1,
        transaction.title,
        transaction.category,
        Number(transaction.amount || 0),
        translateTransactionType(transaction.type),
        formatDate(transaction.date),
    ]);

    const summary = calculateSummary(transactions);

    const summaryRows = [
        [],
        ["Özet"],
        ["Toplam Gelir", "", "", summary.incomeTotal, "Gelir", ""],
        ["Toplam Gider", "", "", summary.expenseTotal, "Gider", ""],
        ["Toplam Borç Ödemesi", "", "", summary.debtTotal, "Borç", ""],
        ["Net Kalan", "", "", summary.netBalance, "", ""],
    ];

    const csvContent = [headers, ...rows, ...summaryRows]
        .map((row) => row.map(escapeCsvValue).join(delimiter))
        .join("\n");

    return csvContent;
}

export function downloadCsvFile(
    csvContent,
    filename = "masterfinans-ai-transactions.csv"
) {
    const bom = "\uFEFF";

    const blob = new Blob([bom + csvContent], {
        type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

export function exportTransactionsToCsv(transactions = []) {
    const csvContent = convertTransactionsToCsv(transactions);

    const today = new Date().toISOString().slice(0, 10);
    const filename = `masterfinans-ai-islem-kayitlari-${today}.csv`;

    downloadCsvFile(csvContent, filename);
}