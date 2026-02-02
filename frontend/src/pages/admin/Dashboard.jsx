export default function AdminDashboard() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Hospital Dashboard</h1>

      <div className="bg-white p-6 rounded shadow w-80">
        <p className="text-gray-500">Current Token</p>
        <h2 className="text-4xl font-bold">8</h2>

        <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded">
          Call Next
        </button>
      </div>
    </div>
  );
}
