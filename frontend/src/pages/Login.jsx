import { useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { CalendarDays, Mail, Lock, ArrowRight } from "lucide-react";
import API from "../services/api";

function Login() {
    const navigate = useNavigate();
    const { role } = useParams();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const isAdmin = role === "admin";

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!["admin", "employee"].includes(role)) {
            setError("Invalid login type.");
            return;
        }

        try {
            setLoading(true);

            const response = await API.post("/auth/login", {
                email,
                password
            });

            const { token, user } = response.data;

            if (user.role !== role) {
                setError(`This account is not registered as an ${isAdmin ? "administrator" : "employee"}.`);
                return;
            }

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            navigate(user.role === "admin" ? "/admin" : "/employee");

        } catch (err) {
            setError(err.response?.data?.message || "Login failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-brand">
                <CalendarDays size={35} />
                <h1>LeaveFlow</h1>
                <p>Smart leave management for modern workplaces.</p>
            </div>

            <div className="auth-form-container">
                <div className="auth-form">
                    <h2>{isAdmin ? "Administrator Login" : "Employee Login"}</h2>

                    <p>
                        {isAdmin
                            ? "Sign in to manage your organization."
                            : "Sign in to access your employee workspace."}
                    </p>

                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <label>Email Address</label>
                        <div className="auth-input">
                            <Mail size={18} />
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <label>Password</label>
                        <div className="auth-input">
                            <Lock size={18} />
                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <button className="auth-submit" type="submit" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                            <ArrowRight size={18} />
                        </button>
                    </form>

                    {!isAdmin && (
                        <p className="auth-switch">
                            Don't have an account? <Link to="/register">Register</Link>
                        </p>
                    )}

                    <p className="auth-switch">
                        <Link to="/">← Back to role selection</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Login;