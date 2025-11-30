import React, { useState } from "react";
import axios from "axios";

const Login = ({ setLoginUser, setPage }) => {
    const [form, setForm] = useState({
        uname: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.get("http://localhost:7000/users"); 
            const users = res.data;
            
            const foundUser = users.find(
                (u) => u.uname === form.uname && u.password === form.password
            );

            if (foundUser) {
                alert("Login successful!");
                setLoginUser(foundUser); 
                setPage('home'); 
            } else {
                alert("Invalid username or password");
            }
        } catch (err) {
            console.error(err);
            alert("Error during login. Check your server connection.");
        }
    };

    return (
        <div className="auth-page">
            <h3>Login</h3>
            <form onSubmit={handleLogin} className="auth-form">
                <input
                    type="text"
                    name="uname"
                    placeholder="Username"
                    value={form.uname}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />
                <br />
                <button type="submit" className="auth-btn">Login</button>
            </form>
            <p className="toggle-auth">
                Don't have an account? <span onClick={() => setPage('signup')}>Sign Up</span>
            </p>
        </div>
    );
};

export default Login;