import ListAddCars from "./listCars";
import { useState } from "react";
import Car from "../types/Car";
import "@/css/AddCar.css";

function AddCar() {
  const [cars, setCars] = useState<Car[]>([]);

  return (
    <div>
      <div className="add-car-list">
        <h2>Autok listaja</h2>
        <ListAddCars cars={cars} setCars={setCars} />
      </div>
    </div>
  );
}

export default AddCar;
