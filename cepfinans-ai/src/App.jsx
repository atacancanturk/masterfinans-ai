import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import { sampleFinancialData } from "./data/sampleFinancialData";

function App() {
  return (
    <>
      <Home financialData={sampleFinancialData} />
      <Dashboard financialData={sampleFinancialData} />
    </>
  );
}

export default App;