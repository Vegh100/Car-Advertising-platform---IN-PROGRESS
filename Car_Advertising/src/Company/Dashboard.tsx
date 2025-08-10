import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "@/css/Dashboard.css";

const rout = "http://localhost:3000"; //'https://caradvertising.onrender.com'

function Dashboard() {
  const navigate = useNavigate();
  const [company, setCompany] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${rout}/api/company/dashboard`, {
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
        setCompany(data.company.azonosito);
        setEmail(data.company.email);
        setName(data.company.name);
      })
      .then((data) => {
        console.log("Sikeres lekérés:", data);
      })
      .catch((err) => {
        navigate("/loginCompany");
        console.error("Hiba:", err.message);
      });
  }, []);

  return (
    <div className="top">
      <h1>Company</h1>
      <div className="dashboard-top">
        <p>Dashboard</p>
        <div className="dashboard-info">
          <strong>Ceg_nev:</strong> {name || "N/A"}
          <strong>Email:</strong> {email || "N/A"}
          <strong>Azonosito:</strong> {company || "N/A"}
        </div>
      </div>
      <div className="dashboard-bottom">
        <p>
          <strong>Dashboard</strong> - Ez a ceges felület, ahol a ceg profilok
          kezelhetik fiókjukat, például autokat valaszthatnak ki hirdetesre,
          módosíthatják a profiljukat.
        </p>
      </div>
      <div className="add-car">
        <p>
          <strong>Auto keresese</strong> - Itt tudsz az autok kozul valogatni
        </p>
        <button onClick={() => navigate("/dashboard/addcar")}>Kereso</button>
      </div>
    </div>
  );
}

export default Dashboard;
