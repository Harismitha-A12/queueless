const express = require("express");
const http = require("http");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

const { Server } = require("socket.io");
const io = new Server(server, {
  cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());

let socketInstance;
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);
  socketInstance = socket;
});

app.set("io", io);

app.use("/api/tokens", require("./routes/tokenRoutes"));

server.listen(5000, () =>
  console.log("Backend running on port 5000")
);
