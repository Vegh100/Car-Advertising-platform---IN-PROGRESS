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

function checkUser(user) {
  return user !== null;
}

function checkPassword(password) {
  if (!password) {
    return false;
  }
  if (password.length < 2) {
    return false;
  }
  if (!/[A-Z]/.test(password)) {
    return false;
  }
  return true;
}

function checkRepassword(rePassword, password) {
  if (rePassword === password) {
    return true;
  }
  return false;
}

async function hashPassword(password) {
  const saltRounds = 10;
  try {
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
  } catch (err) {
    return -1;
  }
}

export const handleUserSignUp = async (req, res) => {
  const { email, user, password, repassword } = req.body;
  console.log("email", email);
  console.log("user: ", user);
  console.log("password:", password);
  console.log("repassword", repassword);
  if (!checkEmail(email)) {
    return res.status(400).json({ message: "Adj meg egy létező email címet" });
  }
  if (!checkUser(user)) {
    return res.status(400).json({ message: "Adj meg egy felhasznaló nevet" });
  }
  if (!checkPassword(password)) {
    return res
      .status(400)
      .json({ message: "Adj meg egy jelszót (min. 8 karakter, 1 [A..Z])" });
  }
  if (!checkRepassword(repassword, password)) {
    return res.status(400).json({ message: "Egyforma jelszót adj meg" });
  }
  const hashedPassword = await hashPassword(password);
  if (hashedPassword === -1) {
    return res.status(500).json({ message: "Jelszó titkosítása nem sikerült" });
  }
  console.log(hashedPassword);

  try {
    const newUser = User({ email, user, password: hashedPassword, admin: false });
    await newUser.save();

    const token = createToken(newUser._id);

    res.cookie("jwt", token, {
      httpOnly: true,
      maxAge: maxAge,
      secure: false, //process.env.NODE_ENV === "production",
      sameSite: "lax",
    });

    return res.status(200).json({ message: "Sikeres regisztráció" });
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(400)
        .json({ message: "Ez az email már regisztrálva van" });
    }
    console.error("Adatbázis hiba:", err);
    return res.status(500).json({ message: "Adatbázis hiba" });
  }
};
