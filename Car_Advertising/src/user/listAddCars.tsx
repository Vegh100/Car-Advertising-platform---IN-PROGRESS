import { useEffect, useState } from "react";
import "@/css/listAddCars.css";
import Car from "../types/Car";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

const rout = "http://localhost:3000"; // 'https://caradvertising.onrender.com'

function ListAddCars({
  cars,
  setCars,
}: {
  cars: Car[];
  setCars: React.Dispatch<React.SetStateAction<Car[]>>;
}) {
  const [checkedCars, setCheckedCars] = useState<Set<string>>(new Set()); // halmaz amiben tarolom, h melyik checkbox van pipalva
  const [search, setSearch] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetch(`${rout}/api/check_authAdmin`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        console.log("Admin check response:", data);
        setIsAdmin(data.user.admin === true);
        console.log("Is admin:", isAdmin);
      })
      .catch(() => setIsAdmin(false));
  }, []);

  useEffect(() => {
    const fetchAddedCars = async () => {
      try {
        const query = search ? `?search=${encodeURIComponent(search)}` : "";
        const response = await fetch(`${rout}/api/dashboard/list${query}`, {
          method: "GET",
          credentials: "include",
        });
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        console.log("Fetched added cars:", data);
        setCars(data);
      } catch (error) {
        console.error("Error fetching added cars:", error);
      }
    };
    fetchAddedCars();
  }, [search]);

  const toggleCheckbox = async (id: string) => {
    const isChecked = checkedCars.has(id);

    const url = isChecked
      ? `${rout}/api/admin/unValidateCar/${id}`
      : `${rout}/api/admin/validateCar/${id}`;

    try {
      const res = await fetch(url, {
        method: "POST",
        credentials: "include",
      });

      if (!res.ok) {
        const error = await res.json();
        console.error("Hiba az autó állapot módosításakor:", error.message);
        return;
      }

      setCheckedCars((prev) => {
        const newSet = new Set(prev);
        if (isChecked) {
          newSet.delete(id);
        } else {
          newSet.add(id);
        }
        return newSet;
      });
    } catch (err) {
      console.error("Hálózati hiba:", err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`${rout}/api/dashboard/delete/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Hiba a törlés során");

      // lista frissítése
      setCars((prev) => prev.filter((car) => car._id !== id));
    } catch (error) {
      console.error("Hiba törlés közben:", error);
    }
  };

  return (
    <div className="addedCarList">
      {isAdmin && (
        <div className="search-input-wrapper">
          <input
            type="text"
            placeholder="Keresés név szerint..."
            value={search}
            onChange={(e) => setSearch(e.target.value.toLowerCase())}
            className="search-input"
          />
        </div>
      )}
      {cars.length === 0 ? (
        <p>Nincs elérhető autó.</p>
      ) : (
        cars.map((car, index) => (
          <div key={index} className="car-card">
            {car.user && <h2>{car.user.user}</h2>}
            <h2>{car.type}</h2>
            <p>
              {car.model} – {car.plate} ({car.year})
            </p>
            {car.image && (
              <img src={car.image} alt="Autó képe" className="car-image" />
            )}
            <div className="delete-button">
              <Button
                variant="destructive"
                onClick={() => handleDelete(car._id)}
                type="submit"
                className="deletebutton"
              >
                Auto törlése
              </Button>
            </div>
            {car.messages && car.messages.length > 0 && (
              <div className="messages">
                <h4>Üzenetek:</h4>
                <ul>
                  {car.messages.map((msg, idx) => (
                    <li key={idx}>
                      <strong>Ceg uzenet</strong>: {msg.content}{" "}
                      <em>({new Date(msg.timestamp).toLocaleString()})</em>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {car.user && (
              <div className="checkbox-wrapper">
                <Checkbox
                  id="terms"
                  className="border-black"
                  checked={checkedCars.has(car._id)}
                  onCheckedChange={() => toggleCheckbox(car._id)}
                />
                <label htmlFor="terms" className="checkbox-label">
                  Auto elfogadása
                </label>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default ListAddCars;
