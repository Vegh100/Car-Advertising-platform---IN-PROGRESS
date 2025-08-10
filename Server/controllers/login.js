import bcrypt from "bcrypt";
import User from "../models/User.js";
import createToken from "../utils/createToken.js";

const isProduction = process.env.NODE_ENV === "production";

const maxAge = 7 * 24 * 60 * 60 * 1000;

function checkEmail(email) {
  if (!email) {
    return false;
  }
  if (!email.includes("@")) {
    return false;
  }
  if (email.split("@")[1] === "") {
    return false;
  }
  return true;
}

export const handleUserLogin = async (req, res) => {
  const email = req.body.email;
  const password = req.body.password;
  console.log(req.body.email);
  if (!checkEmail(email)) {
    return res.status(400).json({ message: "Hibás email megadása" });
  }
  try {
    const user = await User.findOne({ email });
    //console.log(user)
    if (!user) {
      console.log("user hiba");
      return res.status(400).json({ message: "Hibás email megadása" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(400).json({ message: "Hibás email vagy jelszó" });
    }

    const token = createToken(user._id);

    res.cookie("jwt", token, {
      httpOnly: true,
      maxAge: maxAge,
      secure: isProduction,
      sameSite: isProduction ? "none" : "Lax",
    });

    return res.status(200).json({ message: "Bejelentkezés sikeres!" });
  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Szerverhiba" });
  }
};

export const handleUserLogout = (req, res) => {
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });
  res.status(200).json({ message: "Sikeres kijelentkezés" });
};
