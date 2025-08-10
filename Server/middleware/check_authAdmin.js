import jwt from "jsonwebtoken";
import User from "../models/User.js";

export async function check_authAdmin(req, res) {
  const token = req.cookies.jwt;

  if (!token) {
    return res.json({ loggedIn: false });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.json({ loggedIn: false });
    }
    
    res.json({
      loggedIn: true,
      user: { id: user._id, user: user.user, admin: user.admin },
    });
  } catch (err) {
    console.error("Token verification failed:", err);
    res.json({ loggedIn: false });
  }
}
