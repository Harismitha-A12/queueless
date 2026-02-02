import { useEffect, useState } from "react";
import { socket } from "../services/socket";

export default function TrackToken() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    socket.on("notify", (data) => {
      setMessage(data.message);
    });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold">Live Status</h2>
      {message && (
        <p className="text-red-500 mt-4">{message}</p>
      )}
    </div>
  );
}
