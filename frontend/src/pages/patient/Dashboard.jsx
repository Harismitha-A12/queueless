import { useNavigate } from "react-router-dom";

export default function PatientDashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex justify-center mt-24">
      <div className="bg-white p-8 rounded-xl shadow w-96 text-center">
        <h2 className="text-xl font-bold mb-6">Welcome 👋</h2>

        <button
          className="w-full bg-blue-600 text-white py-3 rounded mb-4"
          onClick={() => navigate("/patient/hospitals")}
        >
          Enter Queue
        </button>

        <button
          className="w-full border py-3 rounded"
          onClick={() => navigate("/track")}
        >
          Track My Token
        </button>
      </div>
    </div>
  );
}
