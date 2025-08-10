import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Company from "../models/Company.js";

export async function check_auth(req, res) {
  const token = req.cookies.jwt;
  //console.log("Token:", token);
  if (!token) {
    return res.json({ loggedIn: false });
  }
  //console.log("Checking token...");
  try {
    let type;
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      const company = await Company.findById(decoded.id).select("-password");
      if (!company) {
        return res.json({ loggedIn: false });
      }
      type = "company";
    } else {
      type = "user";
    }
    res.json({ loggedIn: true, user: decoded, type: type });
  } catch (err) {
    console.error("Token verification failed:", err);
    res.json({ loggedIn: false });
  }
}
