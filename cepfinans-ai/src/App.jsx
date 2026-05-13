import { useState } from "react";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import { sampleFinancialData } from "./data/sampleFinancialData";

function App() {
  const [financialData, setFinancialData] = useState(sampleFinancialData);

  function handleFinancialDataUpdate(updatedData) {
    setFinancialData(updatedData);
  }

  function handleResetFinancialData() {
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
    </>
  );
}

export default App;