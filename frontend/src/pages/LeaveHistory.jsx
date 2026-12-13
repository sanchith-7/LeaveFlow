
import { useEffect, useState } from "react";
import { CalendarDays, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function LeaveHistory() {
    const navigate = useNavigate();
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchLeaves = async () => {
        try {
            const response = await API.get("/leaves/my-leaves");
            setLeaves(response.data);
        } catch (err) {
            setError("Unable to load leave history.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    const cancelLeave = async (id) => {
        if (!window.confirm("Cancel this leave request?")) return;

        try {
            await API.delete(`/leaves/${id}`);
            fetchLeaves();
        } catch (err) {
            alert(err.response?.data?.message || "Unable to cancel request.");
        }
    };

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="main-content">
                <button className="back-btn" onClick={() => navigate("/employee")}>
                    <ArrowLeft size={17} /> Back to Dashboard
                </button>

                <h1 className="page-heading">Leave History</h1>
                <p className="page-subtitle">
                    View and manage all your leave applications.
                </p>

                <div className="panel">
                    <div className="section-heading">
                        <div>
                            <h3>All Applications</h3>
                            <p>{leaves.length} total requests</p>
                        </div>
                    </div>

                    {loading ? (
                        <p>Loading leave history...</p>
                    ) : error ? (
                        <div className="error-message">{error}</div>
                    ) : leaves.length === 0 ? (
                        <div className="empty-state">
                            <CalendarDays size={35} />
                            <h4>No leave applications found</h4>
                            <p>Your applications will appear here.</p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="leave-table">
                                <thead>
                                    <tr>
                                        <th>Leave Type</th>
                                        <th>Start Date</th>
                                        <th>End Date</th>
                                        <th>Reason</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {leaves.map((leave) => (
                                        <tr key={leave._id}>
                                            <td>{leave.leaveType}</td>
                                            <td>{formatDate(leave.startDate)}</td>
                                            <td>{formatDate(leave.endDate)}</td>
                                            <td>{leave.reason}</td>
                                            <td>
                                                <span className={`status-badge ${leave.status.toLowerCase()}`}>
                                                    {leave.status}
                                                </span>
                                            </td>
                                            <td>
                                                {leave.status === "Pending" ? (
                                                    <button
                                                        className="cancel-btn"
                                                        onClick={() => cancelLeave(leave._id)}
                                                    >
                                                        Cancel
                                                    </button>
                                                ) : (
                                                    <span className="muted-text">—</span>
                                                )}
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

export default LeaveHistory;
