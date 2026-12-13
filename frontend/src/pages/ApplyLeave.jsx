
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, ArrowLeft, Send } from "lucide-react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function ApplyLeave() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        leaveType: "Casual Leave",
        startDate: "",
        endDate: "",
        reason: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");

        if (form.endDate < form.startDate) {
            setError("End date cannot be before start date.");
            return;
        }

        setLoading(true);

        try {
            const response = await API.post("/leaves/apply", form);
            setMessage(response.data.message);

            setForm({
                leaveType: "Casual Leave",
                startDate: "",
                endDate: "",
                reason: ""
            });
        } catch (err) {
            setError(err.response?.data?.message || "Unable to submit application.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-layout">
            <Sidebar />

            <main className="main-content">
                <button className="back-btn" onClick={() => navigate("/employee")}>
                    <ArrowLeft size={17} /> Back to Dashboard
                </button>

                <h1 className="page-heading">Apply for Leave</h1>
                <p className="page-subtitle">
                    Submit a new leave request for approval.
                </p>

                <div className="panel apply-panel">
                    <div className="apply-heading">
                        <div className="apply-icon">
                            <CalendarDays size={24} />
                        </div>
                        <div>
                            <h3>Leave Application</h3>
                            <p>Fill in the details below.</p>
                        </div>
                    </div>

                    {message && <div className="success-message">{message}</div>}
                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Leave Type</label>
                            <select
                                value={form.leaveType}
                                onChange={(e) =>
                                    setForm({ ...form, leaveType: e.target.value })
                                }
                            >
                                <option>Casual Leave</option>
                                <option>Sick Leave</option>
                                <option>Earned Leave</option>
                                <option>Personal Leave</option>
                            </select>
                        </div>

                        <div className="date-grid">
                            <div className="form-group">
                                <label>Start Date</label>
                                <input
                                    type="date"
                                    value={form.startDate}
                                    min={new Date().toISOString().split("T")[0]}
                                    onChange={(e) =>
                                        setForm({ ...form, startDate: e.target.value })
                                    }
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>End Date</label>
                                <input
                                    type="date"
                                    value={form.endDate}
                                    min={form.startDate || new Date().toISOString().split("T")[0]}
                                    onChange={(e) =>
                                        setForm({ ...form, endDate: e.target.value })
                                    }
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Reason for Leave</label>
                            <textarea
                                rows="4"
                                placeholder="Briefly explain the reason for your leave..."
                                value={form.reason}
                                onChange={(e) =>
                                    setForm({ ...form, reason: e.target.value })
                                }
                                required
                            />
                        </div>

                        <button className="primary-btn submit-leave" disabled={loading}>
                            <Send size={17} />
                            {loading ? "Submitting..." : "Submit Application"}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
}

export default ApplyLeave;
