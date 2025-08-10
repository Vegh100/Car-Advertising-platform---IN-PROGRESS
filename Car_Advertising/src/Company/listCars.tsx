import { useEffect, useState } from "react";
import "@/css/listAddCars.css";
import Car from "../types/Car";
import { Button } from "@/components/ui/button";

const rout = "http://localhost:3000"; // 'https://caradvertising.onrender.com'

function ListAddCars({
  cars,
  setCars,
}: {
  cars: Car[];
  setCars: React.Dispatch<React.SetStateAction<Car[]>>;
}) {
  const [search, setSearch] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [message, setMessage] = useState<Map<string, string>>(new Map());

  useEffect(() => {
    fetch(`${rout}/api/check_authAdmin`, { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        console.log("Admin check response:", data);
        setIsAdmin(data.user.admin === true);
        console.log("Is admin:", isAdmin);
      })
      .catch(() => {
        console.error("admin false");
        setIsAdmin(false);
      });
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

  const handleMessage = async (carId: string) => {
    const msg = message.get(carId);
    if (!msg || msg.trim() === "") {
      alert("Nem küldtél be üzenetet.");
      return;
    }

    try {
      const response = await fetch(`${rout}/api/message/${carId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ message: msg }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Hiba az üzenet küldésekor.");
      }

      alert("Üzenet elküldve.");
      setMessage((prev) => {
        const newMap = new Map(prev);
        newMap.set(carId, "");
        return newMap;
      });
    } catch (err) {
      console.error("Hiba üzenetküldéskor:", err);
      alert("Nem sikerült az üzenet elküldése.");
    }
  };

  return (
    <div className="addedCarList">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Keresés név szerint..."
          value={search}
          onChange={(e) => setSearch(e.target.value.toLowerCase())}
          className="search-input"
        />
      </div>
      {cars.length === 0 ? (
        <p>Nincs elérhető autó.</p>
      ) : (
        cars.map((car) => (
          <div key={car._id} className="car-card">
            <h2>{car.user?.user}</h2>
            <h2>{car.type}</h2>
            <p>
              {car.model} – {car.plate} ({car.year})
            </p>
            {car.image && (
              <img src={car.image} alt="Autó képe" className="car-image" />
            )}
            <div className="message-button">
              <p>Érdeklődés:</p>
              <input
                type="text"
                name="message"
                id="message"
                value={message.get(car._id) || ""}
                onChange={(e) =>
                  setMessage((prev) => {
                    const newMap = new Map(prev);
                    newMap.set(car._id, e.target.value);
                    return newMap;
                  })
                }
                className="!border-neutral-900 border-2 !text-black rounded-md mr-5"
              />
              <Button
                onClick={() => handleMessage(car._id)}
                type="submit"
                className="message-send"
              >
                Üzenet küldése
              </Button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ListAddCars;
