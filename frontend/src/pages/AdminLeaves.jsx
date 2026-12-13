
import { useEffect, useState } from "react";
import {
    ClipboardList,
    Check,
    X,
    CalendarDays
} from "lucide-react";

import API from "../services/api";
import Sidebar from "../components/Sidebar";

function AdminLeaves() {
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchLeaves = async () => {
        try {
            const response = await API.get("/admin/leaves");
            setLeaves(response.data);
        } catch (err) {
            setError("Unable to load leave requests.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLeaves();
    }, []);

    const updateStatus = async (id, status) => {
        const action = status.toLowerCase();

        if (!window.confirm(`Are you sure you want to ${action} this request?`)) {
            return;
        }

        try {
            await API.put(`/admin/leaves/${id}`, { status });
            await fetchLeaves();
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Unable to update leave request."
            );
        }
    };

    const formatDate = (date) =>
        new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });

    const pendingCount = leaves.filter(
        leave => leave.status === "Pending"
    ).length;

    return (
        <div className="dashboard-layout">
            <Sidebar role="admin" />

            <main className="main-content">
                <h1 className="page-heading">Leave Requests</h1>

                <p className="page-subtitle">
                    Review and manage employee leave applications.
                </p>

                <div className="request-summary">
                    <div>
                        <ClipboardList size={22} />
                        <div>
                            <h3>{leaves.length}</h3>
                            <p>Total Requests</p>
                        </div>
                    </div>

                    <div>
                        <CalendarDays size={22} />
                        <div>
                            <h3>{pendingCount}</h3>
                            <p>Awaiting Approval</p>
                        </div>
                    </div>
                </div>

                <div className="panel">
                    <div className="section-heading">
                        <div>
                            <h3>All Applications</h3>
                            <p>Employee leave request records</p>
                        </div>
                    </div>

                    {loading ? (
                        <p>Loading requests...</p>
                    ) : error ? (
                        <div className="error-message">{error}</div>
                    ) : leaves.length === 0 ? (
                        <div className="empty-state">
                            <ClipboardList size={35} />
                            <h4>No leave requests found</h4>
                            <p>New employee applications will appear here.</p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="leave-table">
                                <thead>
                                    <tr>
                                        <th>Employee</th>
                                        <th>Leave Type</th>
                                        <th>Duration</th>
                                        <th>Reason</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {leaves.map(leave => (
                                        <tr key={leave._id}>
                                            <td>
                                                <strong>
                                                    {leave.employee?.name || "Unknown"}
                                                </strong>
                                                <small className="employee-email">
                                                    {leave.employee?.email || ""}
                                                </small>
                                            </td>

                                            <td>{leave.leaveType}</td>

                                            <td>
                                                {formatDate(leave.startDate)}
                                                <br />
                                                <span className="muted-text">
                                                    to {formatDate(leave.endDate)}
                                                </span>
                                            </td>

                                            <td className="reason-cell">
                                                {leave.reason}
                                            </td>

                                            <td>
                                                <span className={`status-badge ${leave.status.toLowerCase()}`}>
                                                    {leave.status}
                                                </span>
                                            </td>

                                            <td>
                                                {leave.status === "Pending" ? (
                                                    <div className="action-buttons">
                                                        <button
                                                            className="approve-btn"
                                                            title="Approve"
                                                            onClick={() =>
                                                                updateStatus(leave._id, "Approved")
                                                            }
                                                        >
                                                            <Check size={16} />
                                                        </button>

                                                        <button
                                                            className="reject-btn"
                                                            title="Reject"
                                                            onClick={() =>
                                                                updateStatus(leave._id, "Rejected")
                                                            }
                                                        >
                                                            <X size={16} />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <span className="muted-text">
                                                        Completed
                                                    </span>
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

export default AdminLeaves;
