
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
    LayoutDashboard, CalendarPlus, History,
    Users, ClipboardList, LogOut, CalendarDays
} from "lucide-react";

function Sidebar({ role = "employee" }) {
    const location = useLocation();
    const navigate = useNavigate();

    const employeeLinks = [
        { name: "Dashboard", path: "/employee", icon: LayoutDashboard },
        { name: "Apply Leave", path: "/apply-leave", icon: CalendarPlus },
        { name: "Leave History", path: "/leave-history", icon: History }
    ];

    const adminLinks = [
        { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
        { name: "Employees", path: "/admin-employees", icon: Users },
        { name: "Leave Requests", path: "/admin-leaves", icon: ClipboardList }
    ];

    const links = role === "admin" ? adminLinks : employeeLinks;
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <CalendarDays size={27} />
                <span>LeaveFlow</span>
            </div>

            <p className="sidebar-label">WORKSPACE</p>

            <nav className="sidebar-nav">
                {links.map((item) => {
                    const Icon = item.icon;
                    const active = location.pathname === item.path;

                    return (
                        <Link
                            key={item.name}
                            to={item.path}
                            className={`sidebar-link ${active ? "active" : ""}`}
                        >
                            <Icon size={19} />
                            <span>{item.name}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="sidebar-bottom">
                <div className="sidebar-user">
                    <div className="user-avatar">
                        {user?.name?.charAt(0).toUpperCase() || "U"}
                    </div>
                    <div>
                        <strong>{user?.name || "User"}</strong>
                        <small>{role === "admin" ? "Administrator" : "Employee"}</small>
                    </div>
                </div>

                <button className="logout-btn" onClick={logout}>
                    <LogOut size={18} />
                    Sign out
                </button>
            </div>
        </aside>
    );
}

export default Sidebar;
