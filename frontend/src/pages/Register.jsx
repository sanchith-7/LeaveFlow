import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CalendarDays, UserRound, Mail, Lock, ArrowRight } from "lucide-react";
import API from "../services/api";

function Register() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const response = await API.post("/auth/register", {
                name,
                email,
                password
            });

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));

            navigate("/employee");
        } catch (err) {
            setError(err.response?.data?.message || "Registration failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <div className="auth-brand">
                <CalendarDays size={35} />
                <h1>LeaveFlow</h1>
                <p>Create your employee account and manage your leave with ease.</p>
            </div>

            <div className="auth-form-container">
                <div className="auth-form">
                    <h2>Create Employee Account</h2>
                    <p>Register to access your workspace.</p>

                    {error && <div className="error-message">{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <label>Full Name</label>
                        <div className="auth-input">
                            <UserRound size={18} />
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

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
                                placeholder="Minimum 8 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                minLength={8}
                                required
                            />
                        </div>

                        <button className="auth-submit" type="submit" disabled={loading}>
                            {loading ? "Creating account..." : "Create Account"}
                            <ArrowRight size={18} />
                        </button>
                    </form>

                    <p className="auth-switch">
                        Already registered? <Link to="/login/employee">Sign in</Link>
                    </p>

                    <p className="auth-switch">
                        <Link to="/">← Back to role selection</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Register;