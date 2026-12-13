
import { useEffect, useState } from "react";
import {
    Users,
    CalendarDays,
    Clock,
    CheckCircle,
    ArrowRight
} from "lucide-react";

import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend
} from "recharts";

import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function AdminDashboard() {
    const navigate = useNavigate();

    const [stats, setStats] = useState({
        totalEmployees: 0,
        totalLeaves: 0,
        pendingLeaves: 0,
        approvedLeaves: 0
    });

    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const [statsResponse, leavesResponse] = await Promise.all([
                    API.get("/admin/dashboard"),
                    API.get("/admin/leaves")
                ]);

                setStats(statsResponse.data);
                setLeaves(leavesResponse.data.slice(0, 5));
            } catch (error) {
                console.error("Dashboard error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    const chartData = [
        { name: "Pending", value: stats.pendingLeaves },
        { name: "Approved", value: stats.approvedLeaves },
        {
            name: "Rejected",
            value: Math.max(
                0,
                stats.totalLeaves - stats.pendingLeaves - stats.approvedLeaves
            )
        }
    ].filter(item => item.value > 0);

    const COLORS = ["#e6a23c", "#35a875", "#df6262"];

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    return (
        <div className="dashboard-layout">
            <Sidebar role="admin" />

            <main className="main-content">
                <h1 className="page-heading">Admin Dashboard</h1>
                <p className="page-subtitle">
                    Overview of employee leave management.
                </p>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-icon blue">
                            <Users size={22} />
                        </div>
                        <div>
                            <p>Total Employees</p>
                            <h2>{stats.totalEmployees}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon purple">
                            <CalendarDays size={22} />
                        </div>
                        <div>
                            <p>Total Leave Requests</p>
                            <h2>{stats.totalLeaves}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon orange">
                            <Clock size={22} />
                        </div>
                        <div>
                            <p>Pending Requests</p>
                            <h2>{stats.pendingLeaves}</h2>
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-icon green">
                            <CheckCircle size={22} />
                        </div>
                        <div>
                            <p>Approved Requests</p>
                            <h2>{stats.approvedLeaves}</h2>
                        </div>
                    </div>
                </div>

                <div className="admin-dashboard-grid">
                    <div className="panel chart-panel">
                        <h3>Leave Request Overview</h3>
                        <p>Distribution by application status</p>

                        {chartData.length === 0 ? (
                            <div className="empty-state">
                                No leave data available yet.
                            </div>
                        ) : (
                            <div className="chart-container">
                                <ResponsiveContainer width="100%" height={260}>
                                    <PieChart>
                                        <Pie
                                            data={chartData}
                                            dataKey="value"
                                            nameKey="name"
                                            cx="50%"
                                            cy="45%"
                                            innerRadius={65}
                                            outerRadius={95}
                                            paddingAngle={4}
                                        >
                                            {chartData.map((entry, index) => (
                                                <Cell
                                                    key={entry.name}
                                                    fill={COLORS[
                                                        ["Pending", "Approved", "Rejected"]
                                                            .indexOf(entry.name)
                                                    ]}
                                                />
                                            ))}
                                        </Pie>
                                        <Tooltip />
                                        <Legend verticalAlign="bottom" />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                        )}
                    </div>

                    <div className="panel recent-panel">
                        <div className="section-heading">
                            <div>
                                <h3>Recent Requests</h3>
                                <p>Latest employee applications</p>
                            </div>

                            <button
                                className="view-all-btn"
                                onClick={() => navigate("/admin-leaves")}
                            >
                                View All <ArrowRight size={16} />
                            </button>
                        </div>

                        {loading ? (
                            <p>Loading requests...</p>
                        ) : leaves.length === 0 ? (
                            <div className="empty-state">
                                No requests yet.
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="leave-table">
                                    <thead>
                                        <tr>
                                            <th>Employee</th>
                                            <th>Leave Type</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {leaves.map(leave => (
                                            <tr key={leave._id}>
                                                <td>
                                                    {leave.employee?.name || "Unknown"}
                                                </td>
                                                <td>{leave.leaveType}</td>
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
                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;
