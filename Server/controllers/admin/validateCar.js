import Car from "../../models/Car.js";

export function validateCar(req, res) {
  const id = req.params.id;
  console.log("Car ID to validate:", id);
  Car.updateOne({ _id: id }, { $set: { validated: true } })
    .then(() => {
      res.status(200).json({ message: "Autó sikeresen érvényesítve" });
    })
    .catch((err) => {
      console.error("Hiba az autó érvényesítésekor:", err);
      res.status(500).json({ message: "Szerverhiba az autó érvényesítésekor" });
    });
}

export function unValidateCar(req, res) {
  const id = req.params.id;
  console.log("Car ID to validate:", id);
  Car.updateOne({ _id: id }, { $set: { validated: false } })
    .then(() => {
      res.status(200).json({ message: "Autó érvényesíte sikeresen kiveve" });
    })
    .catch((err) => {
      console.error("Hiba az autó érvényesítés kivetelekor:", err);
      res
        .status(500)
        .json({ message: "Szerverhiba az autó érvényesítés kivetelekor" });
    });
}
