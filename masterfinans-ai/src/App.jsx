import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import DashboardPage from "./pages/DashboardPage";
import AiAnalystPage from "./pages/AiAnalystPage";
import ManageDataPage from "./pages/ManageDataPage";
import SaasLayout from "./layouts/SaasLayout";
import Footer from "./components/Footer";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <Home />
                            <Footer />
                        </>
                    }
                />

                <Route element={<SaasLayout />}>
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/ai-analyst" element={<AiAnalystPage />} />
                    <Route path="/manage-data" element={<ManageDataPage />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;