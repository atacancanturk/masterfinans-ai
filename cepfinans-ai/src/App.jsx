import Footer from "./components/Footer";
import { useState } from "react";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import { sampleFinancialData } from "./data/sampleFinancialData";
import {
  saveFinancialData,
  loadFinancialData,
  clearFinancialData,
} from "./services/storageService";

function App() {
  const [financialData, setFinancialData] = useState(() => {
    const savedData = loadFinancialData();
    return savedData || sampleFinancialData;
  });

  function handleFinancialDataUpdate(updatedData) {
    setFinancialData(updatedData);
    saveFinancialData(updatedData);
  }

  function handleResetFinancialData() {
    clearFinancialData();
    setFinancialData(sampleFinancialData);
  }

  return (
    <>
      <Home financialData={financialData} />
      <Dashboard
        financialData={financialData}
        onUpdateFinancialData={handleFinancialDataUpdate}
        onResetFinancialData={handleResetFinancialData}
      />
      <Footer />
    </>
  );
}

export default App;