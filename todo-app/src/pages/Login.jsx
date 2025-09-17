import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiLogin } from "../services/authApi";
import { isAuthed, setAuthed } from "../utils/auth";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  // If already authed, go Home
  useEffect(() => {
    if (isAuthed()) navigate("/", { replace: true });
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErr("");

    if (!email.trim() || !password.trim()) {
      setErr("Enter email and password.");
      return;
    }

    try {
      const res = await apiLogin(email.trim(), password.trim());
      // valid user -> store flag like before
      setAuthed(res.email);
      navigate("/", { replace: true });
    } catch (e) {
      setErr(e.message === "INVALID_CREDENTIALS" ? "Invalid email or password." : "Login failed.");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="bg-white p-6 rounded-xl shadow-md w-80 space-y-4">
        <h1 className="text-xl font-bold text-center">Login</h1>

        {err && <p className="text-sm text-red-600">{err}</p>}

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
        <button className="w-full bg-blue-500 text-white p-2 rounded">Login</button>

        <p className="text-center text-sm">
          New here?{" "}
          <Link to="/register" className="text-blue-600 underline">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
