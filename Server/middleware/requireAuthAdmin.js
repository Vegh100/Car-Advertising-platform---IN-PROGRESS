import jwt from "jsonwebtoken";
import User from "../models/User.js";

const requireAuthAdmin = async (req, res, next) => {
  const token = req.cookies.jwt;

  if (!token) {
    return res.status(401).json({ loggedIn: false, message: "Nincs token" });
  }
  console.log("Admin auth middleware: Checking token...");
  try {
    const verified = jwt.verify(token, process.env.JWT_SECRET);
    req.user = verified;
    const user = await User.findById(req.user.id).select("-password");
    if (user.admin) {
      console.log("Admin auth middleware: User is admin, proceeding...");
      next();
    }
  } catch (err) {
    res.status(401).json({ loggedIn: false, message: "Érvénytelen token" });
  }
};

export default requireAuthAdmin;
