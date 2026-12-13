import { useNavigate } from "react-router-dom";
import { CalendarDays, UserRound, ShieldCheck, ArrowRight } from "lucide-react";

function RoleSelection() {
    const navigate = useNavigate();

    return (
        <div className="role-page">
            <div className="role-brand">
                <CalendarDays size={35} />
                <h2>LeaveFlow</h2>
                <p>Employee Leave Management System</p>
            </div>

            <div className="role-content">
                <h1>Welcome to LeaveFlow</h1>
                <p>Select your workspace to continue</p>

                <div className="role-cards">
                    <div className="role-card" onClick={() => navigate("/login/employee")}>
                        <UserRound size={35} />
                        <h3>Employee</h3>
                        <p>Apply for leave and track your applications.</p>
                        <span>Continue <ArrowRight size={16} /></span>
                    </div>

                    <div className="role-card" onClick={() => navigate("/login/admin")}>
                        <ShieldCheck size={35} />
                        <h3>Administrator</h3>
                        <p>Manage employees and approve leave requests.</p>
                        <span>Continue <ArrowRight size={16} /></span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default RoleSelection;