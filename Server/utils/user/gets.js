import Car from "../../models/Car.js";

export async function getAddCars(userId) {
  try {
    const cars = await Car.find({ user: userId }).select("-user");  // kiveszi a user mezőt a válaszból hogy csak az adminnak legyen fronton
    //console.log("Fetched cars from DB:", cars);
    return cars;
  } catch (err) {
    console.error("Error fetching cars from DB:", err);
    throw err;
  }
}
