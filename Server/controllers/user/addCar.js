import Car from "../../models/Car.js";
import User from "../../models/User.js";
import { validateCarData } from "../../utils/validation.js";
import { getAddCars } from "../../utils/user/gets.js";

export async function handleAddCar(req, res) {
  if (req.company) {
    console.log("handleAddCar - no - company");
    return res.status(403).json({ message: "Vállalati felhasználó" });
  }
  console.log("handleAddCar - yes - user");
  const { type, model, plate, year, user } = req.body;
  const file = req.file;

  const validation = validateCarData({ type, model, plate, year, img: file });
  if (!validation.valid) {
    //console.log("Validation failed:", validation.message);
    return res.status(400).json({ message: validation.message });
  }

  const parsedYear = new Date(year).getFullYear();

  const newCar = new Car({
    type,
    model,
    plate,
    year: parsedYear,
    img: {
      data: file.buffer,
      contentType: file.mimetype,
      originalname: file.originalname,
    },
    user: req.user.id,
  });
  //console.log("newCar", newCar);
  try {
    await newCar.save();
    console.log("Sikeres auto hozzaadas");
    return res.status(200).json({ message: "Sikeres auto hozzaadas" });
  } catch (err) {
    console.error("Error saving user to database:", err);
    return res.status(500).json({ message: "Hiba az auto regisztracio soran" });
  }
}

export async function handleGetCars(req, res) {
  if (req.company) {
    try {
      let cars;
      console.log("Fetching cars for companies:", req.company);
      const search = (req.query.search || "").toLowerCase(); // kereses marka szerint cegnek
      const query = search ? { type: { $regex: search, $options: "i" } } : {};
      cars = await Car.find(query).populate("user");
      cars = cars.sort((a, b) => a.type.localeCompare(b.type));
      const carsWithImages = cars.map((car) => ({
        ...car.toObject(),
        image: car.img
          ? `data:${car.img.contentType};base64,${car.img.data.toString(
              "base64"
            )}`
          : null,
      }));

      return res.status(200).json(carsWithImages);
    } catch (err) {
      //console.error("Error fetching cars:", err);
      return res.status(500).json({ message: "Hiba az autók lekérésekor" });
    }
  } else {
    try {
      let cars;
      console.log("Fetching cars for user:", req.user);
      const search = (req.query.search || "").toLowerCase(); // kereses nev szerint adminnak
      const user = await User.findById(req.user.id).select("-password");
      console.log("User admin status:", user.admin);
      if (user.admin) {
        cars = await Car.find()
          .populate("user")
          .populate("messages.sender", "name"); // admin esetben minden autó lekérése
        if (search) {
          cars = cars.filter((car) =>
            (car.user?.user ?? "").toLowerCase().includes(search)
          );
        }
        cars = cars.sort((a, b) => a.user.user.localeCompare(b.user.user));
      } else {
        cars = await getAddCars(req.user.id); // normál felhasználó esetén csak az ő autói
      }

      const carsWithImages = cars.map((car) => ({
        ...car.toObject(),
        image: car.img
          ? `data:${car.img.contentType};base64,${car.img.data.toString(
              "base64"
            )}`
          : null,
      }));

      //console.log("Fetched cars with images:", carsWithImages);
      return res.status(200).json(carsWithImages);
    } catch (err) {
      //console.error("Error fetching cars:", err);
      return res.status(500).json({ message: "Hiba az autók lekérésekor" });
    }
  }
}

export async function handleDeleteCar(req, res) {
  if (req.company) {
    return res.status(403).json({ message: "Vállalati felhasználó" });
  }
  const carId = req.params.id;
  console.log("Received carId:", carId);
  if (!carId) {
    return res.status(400).json({ message: "Car ID is required" });
  }

  try {
    let result;
    const user = await User.findById(req.user.id).select("-password");
    if (user.admin) {
      result = await Car.deleteOne({ _id: carId });
    } else {
      result = await Car.deleteOne({ _id: carId, user: req.user.id });
    }
    if (result.deletedCount === 0) {
      return res
        .status(404)
        .json({ message: "Car not found or not owned by user" });
    }
    console.log("Car deleted successfully");
    return res.status(200).json({ message: "Car deleted successfully" });
  } catch (err) {
    console.error("Error deleting car:", err);
    return res.status(500).json({ message: "Error deleting car" });
  }
}
