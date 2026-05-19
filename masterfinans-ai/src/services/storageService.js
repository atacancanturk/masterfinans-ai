const STORAGE_KEY = "masterfinans-ai-financial-data";

export function saveFinancialData(financialData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(financialData));
  } catch (error) {
    console.error("Financial data could not be saved:", error);
  }
}

export function loadFinancialData() {
  try {
    const storedData = localStorage.getItem(STORAGE_KEY);

    if (!storedData) {
      return null;
    }

    return JSON.parse(storedData);
  } catch (error) {
    console.error("Financial data could not be loaded:", error);
    return null;
  }
}

export function clearFinancialData() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Financial data could not be cleared:", error);
  }
}