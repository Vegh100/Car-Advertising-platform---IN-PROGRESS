import express from "express";
import Company from "../../models/Company.js";


export async function handleDashoard (req, res) {
  if (req.user){
    console.log("nem vallalati:", req.user)
    return res.status(403).resp({message: "Nem vallalati felhasznalo"})
  }
  try {
    const companyId = req.company.id;

    const company = await Company.findById(companyId).select("-password");

    if (!company) {
      return res.status(404).json({ message: "A ceg nem található" });
    }

    res.json({
      message: "Sikeres dashboard lekérés",
      company: {
        id: company._id,
        name: company.name,
        email: company.email,
        azonosito: company.azonosito,
      },
    });
  } catch (err) {
    console.error("Dashboard hiba:", err);
    res.status(500).json({ message: "Szerverhiba a dashboardnál" });
  }
}