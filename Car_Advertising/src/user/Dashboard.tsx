import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const rout = "http://localhost:3000"; //'https://caradvertising.onrender.com'

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${rout}/api/dashboard`, {
      method: "GET",
      credentials: "include",
    })
      .then(async (res) => {
        if (!res.ok) {
          console.log("Hiba történt:", res.status);
          const text = await res.json();
          throw new Error(text.message);
        }
        const data = await res.json();
        setUser(data.user.username);
        setEmail(data.user.email);
      })
      .then((data) => {
        console.log("Sikeres lekérés:", data);
      })
      .catch((err) => {
        navigate("/login");
        console.error("Hiba:", err.message);
      });
  }, []);

  return (
    <div className="top">
      <h1>User</h1>
      <div className="dashboard-top">
        <p>Dashboard</p>
        <div className="dashboard-info">
          <strong>Username:</strong> {user ? user : "N/A"}
          <strong>Email:</strong> {email ? email : "N/A"}
        </div>
      </div>
      <div className="dashboard-bottom">
        <p>
          <strong>Dashboard</strong> - Ez a felhasználói felület, ahol a
          felhasználók kezelhetik fiókjukat, például autokat adhatnak hozzá,
          módosíthatják a profiljukat.
        </p>
      </div>
      <div className="add-car">
        <p>
          <strong>Autó hozzáadása</strong> - Itt tudsz autót hozzáadni a
          rendszerhez.
        </p>
        <button onClick={() => navigate("/dashboard/addcar")}>
          Autó hozzáadása
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
