
import { useEffect, useState } from "react";
import {
    CalendarDays,
    Clock,
    CheckCircle,
    XCircle,
    ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function EmployeeDashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const [balance, setBalance] = useState(0);
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const [balanceRes, leavesRes] = await Promise.all([
                    API.get("/leaves/balance"),
                    API.get("/leaves/my-leaves")
                ]);

                setBalance(balanceRes.data.leaveBalance);
                setLeaves(leavesRes.data);
            } catch (error) {
                console.error("Dashboard error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const pending = leaves.filter(l => l.status === "Pending").length;
    const approved = leaves.filter(l => l.status === "Approved").length;
    const rejected = leaves.filter(l => l.status === "Rejected").length;

    const recentLeaves = leaves.slice(0, 5);

    const formatDate = date =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    return (
        <div className="dashboard-layout">
            <Sidebar role="employee" />

            <main className="main-content">

                <div className="employee-welcome">
                    <div>
                        <h1 className="page-heading">
                            Welcome back, {user?.name || "Employee"}
                        </h1>
                        <p className="page-subtitle">
                            Here's an overview of your leave activity.
                        </p>
                    </div>

                    <button
                        className="primary-btn"
                        onClick={() => navigate("/apply-leave")}
                    >
                        + Apply for Leave
                    </button>
                </div>

                <div className="stats-grid">

                    <div className="stat-card">
                        <div className="stat-icon blue">
                            <CalendarDays size={22} />
                        </div>
                        <div>
                            <p>Available Balance</p>
                            <h2>{balance}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">
                            <Clock size={22} />
                        </div>
                        <div>
                            <p>Pending Requests</p>
                            <h2>{pending}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">
                            <CheckCircle size={22} />
                        </div>
                        <div>
                            <p>Approved Requests</p>
                            <h2>{approved}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon red">
                            <XCircle size={22} />
                        </div>
                        <div>
                            <p>Rejected Requests</p>
                            <h2>{rejected}</h2>
                        </div>
                    </div>

                </div>

                <div className="panel employee-recent-panel">

                    <div className="section-heading">
                        <div>
                            <h3>Recent Leave Requests</h3>
                            <p>Track your latest applications.</p>
                        </div>

                        <button
                            className="view-all-btn"
                            onClick={() => navigate("/leave-history")}
                        >
                            View All <ArrowRight size={16} />
                        </button>
                    </div>

                    {loading ? (
                        <p>Loading your requests...</p>
                    ) : recentLeaves.length === 0 ? (
                        <div className="empty-state">
                            <CalendarDays size={35} />
                            <p>No leave applications yet.</p>
                            <button
                                className="primary-btn"
                                onClick={() => navigate("/apply-leave")}
                            >
                                Apply for your first leave
                            </button>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="leave-table">
                                <thead>
                                    <tr>
                                        <th>Leave Type</th>
                                        <th>Start Date</th>
                                        <th>End Date</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {recentLeaves.map(leave => (
                                        <tr key={leave._id}>
                                            <td>{leave.leaveType}</td>
                                            <td>{formatDate(leave.startDate)}</td>
                                            <td>{formatDate(leave.endDate)}</td>
                                            <td>
                                                <span className={`status-badge ${leave.status.toLowerCase()}`}>
                                                    {leave.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                </div>

            </main>
        </div>
    );
}

export default EmployeeDashboard;
