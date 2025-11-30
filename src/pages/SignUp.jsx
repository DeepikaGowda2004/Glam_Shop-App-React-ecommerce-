
import React, { useState } from "react";
import axios from "axios";

const SignUp = ({ setPage }) => {
    const [state, setState] = useState({
        uname: "",
        password: "",
        email: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setState({ ...state, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = { ...state };

        try {
            const { data } = await axios.post("http://localhost:7000/users", payload); 
            alert("Registration successful!");

            setState({ uname: "", password: "", email: "" });

            setPage("login");
        } catch (err) {
            console.error("Error while saving user:", err);
            alert("Error while saving user. Please check your JSON server.");
        }
    };

    return (
        <div className="auth-page">
            <h3>Sign Up</h3>
            <form onSubmit={handleSubmit} className="auth-form">
                <input
                    type="text"
                    name="uname"
                    placeholder="Username"
                    value={state.uname}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={state.password}
                    onChange={handleChange}
                    required
                />
                <br />
                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={state.email}
                    onChange={handleChange}
                    required
                />
                <br />
                <button type="submit" className="auth-btn">Register</button>
            </form>
            <p className="toggle-auth">
                Already have an account? <span onClick={() => setPage('logiin')}>Log In</span>
            </p>
        </div>
    );
};

export default SignUp;