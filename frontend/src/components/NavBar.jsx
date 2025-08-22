import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#eee" }}>
      <Link to="/">Shop</Link>
      <Link to="/admin-login">Admin Login</Link>
      <Link to="/admin-register">Admin Register</Link>
    </nav>
  );
}
