
import { Routes, Route, Navigate, useLocation } from "react-router-dom";

import RoleSelection from "./pages/RoleSelection";
import Login from "./pages/Login";
import Register from "./pages/Register";

import EmployeeDashboard from "./pages/EmployeeDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ApplyLeave from "./pages/ApplyLeave";
import LeaveHistory from "./pages/LeaveHistory";
import AdminLeaves from "./pages/AdminLeaves";
import AdminEmployees from "./pages/AdminEmployees";

function App() {
    const location = useLocation();

    const getUser = () => {
        try {
            return JSON.parse(localStorage.getItem("user") || "null");
        } catch {
            return null;
        }
    };

    const user = getUser();

    return (
        <Routes>
            <Route path="/" element={<RoleSelection />} />
            <Route path="/login/:role" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/employee" element={
                user?.role === "employee"
                    ? <EmployeeDashboard />
                    : <Navigate to="/" replace />
            } />

            <Route path="/admin" element={
                user?.role === "admin"
                    ? <AdminDashboard />
                    : <Navigate to="/" replace />
            } />

            <Route path="/apply-leave" element={
                user?.role === "employee"
                    ? <ApplyLeave />
                    : <Navigate to="/" replace />
            } />

            <Route path="/leave-history" element={
                user?.role === "employee"
                    ? <LeaveHistory />
                    : <Navigate to="/" replace />
            } />

            <Route path="/admin-leaves" element={
                user?.role === "admin"
                    ? <AdminLeaves />
                    : <Navigate to="/" replace />
            } />

            <Route path="/admin-employees" element={
                user?.role === "admin"
                    ? <AdminEmployees />
                    : <Navigate to="/" replace />
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default App;
