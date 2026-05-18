const TRANSACTION_STORAGE_KEY = "masterfinans-ai-transactions";

export function saveTransactions(transactions) {
    try {
        localStorage.setItem(
            TRANSACTION_STORAGE_KEY,
            JSON.stringify(transactions)
        );
    } catch (error) {
        console.error("Transactions could not be saved:", error);
    }
}

export function loadTransactions() {
    try {
        const storedTransactions = localStorage.getItem(TRANSACTION_STORAGE_KEY);

        if (!storedTransactions) {
            return null;
        }

        return JSON.parse(storedTransactions);
    } catch (error) {
        console.error("Transactions could not be loaded:", error);
        return null;
    }
}

export function clearTransactions() {
    try {
        localStorage.removeItem(TRANSACTION_STORAGE_KEY);
    } catch (error) {
        console.error("Transactions could not be cleared:", error);
    }
}