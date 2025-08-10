import bcrypt from "bcrypt";
import Company from "../models/Company.js";
import createToken from "../utils/createToken.js";

const isProduction = process.env.NODE_ENV === "production";

const maxAge = 7 * 24 * 60 * 60 * 1000;

function checkAzonosito(azonosito) {
  if (!azonosito) {
    return false;
  }
  return true;
}

export const handleCompanyLogin = async (req, res) => {
  const azonosito = req.body.azonosito;
  const password = req.body.password;
  console.log("azonosito: ", azonosito);
  console.log("password: ", password);
  console.log(req.body.azonosito);
  if (!checkAzonosito(azonosito)) {
    return res.status(400).json({ message: "Hibás azonosito megadása" });
  }
  try {
    const company = await Company.findOne({ azonosito });
    if (!company) {
      console.log("company azonosito hiba");
      return res.status(400).json({ message: "Hibás azonosito megadása" });
    }
    console.log("company: ", company);
    const match = await bcrypt.compare(password, company.password);
    if (!match) {
      return res.status(400).json({ message: "Hibás azonosito vagy jelszó" });
    }

    const token = createToken(company._id);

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

export const handleCompanyLogout = (req, res) => {
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
  });
  res.status(200).json({ message: "Sikeres kijelentkezés" });
};
