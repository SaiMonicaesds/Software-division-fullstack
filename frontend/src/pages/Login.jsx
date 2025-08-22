import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  async function handleLogin(e) {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      // read text first, then try JSON to avoid crashes on HTML/empty responses
      const text = await res.text();
      let data;
      try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text }; }

      if (!res.ok) {
        alert(data?.message || `Login failed (status ${res.status})`);
        return;
      }

      // expect { token, user: { role, ... } }
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.user?.role || "");

      if (data.user?.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/"); // go to shop
      }
    } catch (err) {
      console.error(err);
      alert("Could not reach server. Is the backend running on :5000?");
    }
  }

  return (
    <div className="container">
      <h2>User Login</h2>
      <form onSubmit={handleLogin} className="form">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
