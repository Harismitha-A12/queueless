import axios from "axios";
import { useState } from "react";

export default function BookToken() {
  const [name, setName] = useState("");
  const [token, setToken] = useState(null);

  const book = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/tokens/book",
      { patientName: name, specialist: "Cardiology" }
    );
    setToken(res.data.tokenNumber);
  };

  return (
    <div className="p-6">
      <input
        className="border p-2"
        placeholder="Patient Name"
        onChange={(e) => setName(e.target.value)}
      />
      <button
        className="bg-blue-500 text-white p-2 ml-2"
        onClick={book}
      >
        Book Token
      </button>

      {token && <p>Your Token Number: {token}</p>}
    </div>
  );
}
