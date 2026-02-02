import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center mt-24">
      <div className="bg-white p-8 rounded-xl shadow w-96">
        <h2 className="text-xl font-bold mb-4">Admin Login</h2>

        <input className="w-full border p-2 mb-3" placeholder="Hospital Name" />
        <input className="w-full border p-2 mb-3" placeholder="Email" />
        <input className="w-full border p-2 mb-4" type="password" placeholder="Password" />

        <button
          className="w-full bg-blue-600 text-white py-2 rounded"
          onClick={() => navigate("/admin/dashboard")}
        >
          Login
        </button>
      </div>
    </div>
  );
}
