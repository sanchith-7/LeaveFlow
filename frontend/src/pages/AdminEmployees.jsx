
import { useEffect, useState } from "react";
import { Users, Search, Mail, CalendarDays } from "lucide-react";

import API from "../services/api";
import Sidebar from "../components/Sidebar";

function AdminEmployees() {
    const [employees, setEmployees] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await API.get("/admin/employees");
                setEmployees(response.data);
            } catch (err) {
                setError("Unable to load employees.");
            } finally {
                setLoading(false);
            }
        };

        fetchEmployees();
    }, []);

    const filteredEmployees = employees.filter(employee =>
        employee.name.toLowerCase().includes(search.toLowerCase()) ||
        employee.email.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="dashboard-layout">
            <Sidebar role="admin" />

            <main className="main-content">
                <h1 className="page-heading">Employee Directory</h1>

                <p className="page-subtitle">
                    View and manage registered employees.
                </p>

                <div className="employee-overview">
                    <div className="employee-overview-icon">
                        <Users size={23} />
                    </div>
                    <div>
                        <h2>{employees.length}</h2>
                        <p>Total Registered Employees</p>
                    </div>
                </div>

                <div className="panel">
                    <div className="employee-toolbar">
                        <div>
                            <h3>All Employees</h3>
                            <p>Employee account information</p>
                        </div>

                        <div className="employee-search">
                            <Search size={17} />
                            <input
                                type="text"
                                placeholder="Search employees..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </div>

                    {loading ? (
                        <p>Loading employees...</p>
                    ) : error ? (
                        <div className="error-message">{error}</div>
                    ) : filteredEmployees.length === 0 ? (
                        <div className="empty-state">
                            <Users size={35} />
                            <h4>No employees found</h4>
                            <p>Try a different search.</p>
                        </div>
                    ) : (
                        <div className="table-responsive">
                            <table className="leave-table">
                                <thead>
                                    <tr>
                                        <th>Employee</th>
                                        <th>Email Address</th>
                                        <th>Leave Balance</th>
                                        <th>Account Type</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {filteredEmployees.map(employee => (
                                        <tr key={employee._id}>
                                            <td>
                                                <div className="employee-name-cell">
                                                    <div className="employee-avatar">
                                                        {employee.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <strong>{employee.name}</strong>
                                                </div>
                                            </td>

                                            <td>
                                                <span className="employee-email-full">
                                                    <Mail size={14} />
                                                    {employee.email}
                                                </span>
                                            </td>

                                            <td>
                                                <span className="balance-label">
                                                    <CalendarDays size={14} />
                                                    {employee.leaveBalance} days
                                                </span>
                                            </td>

                                            <td>
                                                <span className="employee-role-badge">
                                                    Employee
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

export default AdminEmployees;
