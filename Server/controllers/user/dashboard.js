import express from "express";
import User from "../../models/User.js";

export async function handleDashoard(req, res) {
  if (req.company) {
    return res.status(403).json({ message: "Vállalati felhasználó" });
  }
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Felhasználó nem található" });
    }

    res.json({
      message: "Sikeres dashboard lekérés",
      user: {
        id: user._id,
        email: user.email,
        username: user.user,
      },
    });
  } catch (err) {
    console.error("Dashboard hiba:", err);
    res.status(500).json({ message: "Szerverhiba a dashboardnál" });
  }
}
