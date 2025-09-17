import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRegister } from "../services/authApi";
import { isAuthed } from "../utils/auth";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [ok, setOk] = useState("");
  const navigate = useNavigate();

  // If already logged in, go Home
  useEffect(() => {
    if (isAuthed()) navigate("/", { replace: true });
  }, [navigate]);

  const handleRegister = async (e) => {
    e.preventDefault();
    setErr(""); setOk("");

    if (!email.trim() || !password.trim()) {
      setErr("Email and password are required.");
      return;
    }
    try {
      await apiRegister(email.trim(), password.trim());
      setOk("Registered! Redirecting to login…");
      setTimeout(() => navigate("/login", { replace: true }), 600);
    } catch (e) {
      setErr(e.message === "Email already registered" ? "Email already registered" : "Register failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleRegister} className="bg-white p-6 rounded-xl shadow-md w-80 space-y-4">
        <h1 className="text-xl font-bold text-center">Register</h1>

        {err && <p className="text-sm text-red-600">{err}</p>}
        {ok && <p className="text-sm text-green-600">{ok}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-2 border rounded"
        />
        <button className="w-full bg-green-500 text-white p-2 rounded">Register</button>

        <p className="text-center text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 underline">Login</Link>
        </p>
      </form>
    </div>
  );
}
