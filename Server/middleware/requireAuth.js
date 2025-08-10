import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Company from "../models/Company.js";

const requireAuth = async (req, res, next) => {
  const token = req.cookies.jwt;
  
  if (!token) {
    return res.status(401).json({ loggedIn: false, message: "Nincs token" });
  }

  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(verified.id).select("-password");
    if (user) {
      console.log("Nem vállalati felhasználó:", user);
      req.user = verified;
      next();
    } else {
    const company = await Company.findById(verified.id).select("-password");
    if (!company) {
      throw new Error("Nincs ilyen vállalat");
    }
    req.company = verified;
    next();
    }
  } catch (err) {
    res.status(401).json({ loggedIn: false, message: "Érvénytelen token" });
  }
};

export default requireAuth;
