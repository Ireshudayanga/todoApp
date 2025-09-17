import { Outlet, Link } from "react-router-dom";

export default function App() {
  return (
    <div>
      <nav className="bg-gray-800 p-4 text-white flex gap-4">
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>
      <Outlet />
    </div>
  );
}
