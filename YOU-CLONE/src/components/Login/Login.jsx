import React, { useState } from "react";
import "./Login.css";


const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "indhu@gmail.com" && password === "711") {
      onLogin(true);
    } else {
      alert("Wrong Email or Password");
    }
  };

  return (
    <div className="unique-container">
      <div className="unique-card">

        <h2 className="title">Welcome</h2>

        <form onSubmit={handleSubmit}>

          <div className="input-box">
            <input 
              type="email" 
              required 
              onChange={(e) => setEmail(e.target.value)} 
            />
            <label>Email</label>
          </div>

          <div className="input-box">
            <input 
              type="password" 
              required 
              onChange={(e) => setPassword(e.target.value)} 
            />
            <label>Password</label>
          </div>

          <button className="login-btn">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;
