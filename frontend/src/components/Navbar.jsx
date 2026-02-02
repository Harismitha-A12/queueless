import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-4 bg-white shadow">
      <h1 className="text-2xl font-bold text-blue-600">
        Queueless
      </h1>

      <div className="space-x-4">
        <Link to="/patient/login">
          <button className="px-4 py-2 border rounded-lg">
            Patient
          </button>
        </Link>

        <Link to="/admin/login">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">
            Admin
          </button>
        </Link>
      </div>
    </nav>
  );
}
