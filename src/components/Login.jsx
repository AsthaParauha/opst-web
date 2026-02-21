import React, { useState } from "react";
import "./login.css";
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [captcha, setCaptcha] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");
  const navigate = useNavigate();

  // Generate captcha
  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 5; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(code);
  };

  React.useEffect(() => {
    generateCaptcha();
  }, []);

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (userCaptcha !== captcha) {
    alert("Invalid captcha!");
    generateCaptcha();
    return;
  }

  try {
    console.log("attempting to fetch details");

    const res = await fetch(`${import.meta.env.VITE_API_URL}/api/login/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ username, password, role }),
    });

    const data = await res.json();
    console.log("we got the response", data);

    if (res.ok) {
      localStorage.setItem("user_role", data.role);
      localStorage.setItem("username", data.username);
      navigate("/profile");
    } else {
      alert(data.message || "Login failed");
    }

  } catch (error) {
    console.error("Login error:", error);
  }
};


  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleSubmit}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="role">
          <label>
            <input
              type="radio"
              value="student"
              checked={role === "student"}
              onChange={(e) => setRole(e.target.value)}
            />
            Student
          </label>

          <label>
            <input
              type="radio"
              value="professor"
              checked={role === "professor"}
              onChange={(e) => setRole(e.target.value)}
            />
            Professor
          </label>
        </div>

        <div className="captcha-box">
          <span className="captcha">{captcha}</span>
          <button type="button" onClick={generateCaptcha}>
            ↻
          </button>
        </div>

        <input
          type="text"
          placeholder="Enter Captcha"
          value={userCaptcha}
          onChange={(e) => setUserCaptcha(e.target.value)}
          required
        />

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
