import ListAddCars from "./listAddCars";
import React, { useState } from "react";
import Car from "../types/Car";
import "@/css/AddCar.css";

const rout = "http://localhost:3000"; //'https://caradvertising.onrender.com'

function AddCar() {
  interface AddCarFormElements extends HTMLFormControlsCollection {
    make: HTMLInputElement;
    model: HTMLInputElement;
    plate: HTMLInputElement;
    year: HTMLInputElement;
    poster: HTMLInputElement;
  }

  interface AddCarForm extends HTMLFormElement {
    elements: AddCarFormElements;
  }

  const [cars, setCars] = useState<Car[]>([]);

  async function handleSubmit(event: React.FormEvent<AddCarForm>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData();
    console.log("itt");
    formData.append("type", form.elements.make.value);
    formData.append("model", form.elements.model.value);
    formData.append("plate", form.elements.plate.value);
    formData.append("year", form.elements.year.value);
    formData.append("poster", form.elements.poster.files?.[0] ?? "");
    for (const [key, value] of formData.entries()) {
      console.log(`${key}: ${value}`);
    }
    //console.log("formdatr:", formData);

    try {
      const response = await fetch(`${rout}/api/dashboard/addcar`, {
        method: "POST",
        credentials: "include", // ha cookie auth van
        body: formData,
      });
      const data = await response.json();

      if (response.ok) {
        alert("Autó sikeresen hozzáadva!");
        form.reset();
        const res = await fetch(`${rout}/api/dashboard/list`, {
          credentials: "include",
        });
        const newCars = await res.json();
        setCars(newCars);
      } else {
        alert("Hiba: " + data.message);
      }
    } catch (error) {
      console.error("Hálózati hiba:", error);
      alert("Hiba a feltöltés során.");
    }
  }

  return (
    <div>
      <div className="add-car-form ">
        <h1>Add Car</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Auto Tipus:
            <input type="text" name="make" required />
          </label>
          <br />
          <label>
            Auto modell:
            <input type="text" name="model" required />
          </label>
          <br />
          <label>
            Rendszam:
            <input type="text" name="plate" required />
          </label>
          <br />
          <label>
            Ev:
            <input type="date" name="year" required />
          </label>
          <br />
          <label>
            Kep:
            <input type="file" name="poster" required />
          </label>
          <br />
          <button type="submit" className="add-car-button">
            Add Car
          </button>
        </form>
      </div>
      <div className="add-car-list">
        <h2>Added Cars</h2>
        <ListAddCars cars={cars} setCars={setCars} />
      </div>
    </div>
  );
}

export default AddCar;
