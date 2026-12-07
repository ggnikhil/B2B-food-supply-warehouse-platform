import { useState } from "react";
import { Link,useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuthClient } from "../hook/useAuthClient";

import "../style/login.scss";

const Login = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    const {handleLogin } = useAuthClient()

    const loading = false;
    const error = "";

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        
        const res = await handleLogin(form)
        
        if(res.success == true){
            navigate("/")
            setForm({ email: "", password: "" })
        }
    };

    if (loading) return <main><h1>Loading.......</h1></main>;

    return (
        <div className="client-login-page">
            <form className="client-login-card" onSubmit={handleSubmit}>
                <h1 className="client-login-title">Login</h1>

                <div className="client-login-field">
                    <label className="client-login-label" htmlFor="email">
                        Email
                    </label>
                    <input
                        id="email"
                        className="client-login-input"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Your email ID"
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="client-login-field">
                    <label className="client-login-label" htmlFor="password">
                        Password
                    </label>
                    <div className="client-login-password">
                        <input
                            id="password"
                            className="client-login-input"
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Password"
                            autoComplete="current-password"
                            required
                        />
                        <button
                            type="button"
                            className="client-login-eye"
                            aria-label="Show or hide password"
                            onClick={() => setShowPassword((p) => !p)}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                {error && <div className="client-login-error">{error}</div>}

                <button type="submit" className="client-login-btn" disabled={loading}>
                    {loading ? "Please wait..." : "Login"}
                </button>

                <p className="client-login-switch">
                    New here? <Link to="/register">Register</Link>
                </p>
            </form>
        </div>
    );
};

export default Login;