import Company from "../../models/Company.js";
import Car from "../../models/Car.js";

export async function handleNewMessage(req, res) {
  if (req.user) {
    return res.status(403).json({ message: "Nem vállalati felhasználó" });
  }
  const carId = req.params.carId;
  console.log("na:", req.body);
  const { message } = req.body;
  if (!message || message.trim() === "") {
    return res.status(400).json({ message: "Üzenet nem lehet üres" });
  }
  console.log("carid:", carId);
  const car = await Car.findById(carId);
  console.log("car:", car);
  const newMessage = {
    sender: req.company.id,
    content: message,
    timestamp: new Date(),
  };
  console.log("newMessage:", newMessage);
  if (!car) {
    return res.status(404).json({ message: "Autó nem található" });
  }
  car.messages.push(newMessage);
  console.log("car messages:", car);
  await car.save();

  res.status(200).json({ message: "Üzenet sikeresen elküldve" });
}
