const Token = require("../models/tokens");

let currentToken = 0;

exports.bookToken = async (req, res) => {
  const { patientName, specialist } = req.body;
  currentToken += 1;

  const token = await Token.create({
    patientName,
    specialist,
    tokenNumber: currentToken
  });

  res.json(token);
};

exports.nextToken = async (req, res) => {
  const io = req.app.get("io");
  currentToken += 1;

  const tokens = await Token.find({ status: "WAITING" });

  tokens.forEach((t) => {
    if (t.tokenNumber - currentToken === 2) {
      io.emit("notify", {
        token: t.tokenNumber,
        message: "Your token is 2. Please come to hospital."
      });
    }
  });

  io.emit("tokenUpdated", currentToken);
  res.json({ currentToken });
};
