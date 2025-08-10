import { Link } from "react-router-dom";
import logo from "./assets/MainLOGO.png";
import "./css/Navbar.css";
import Logout from "./HandleSignInUp/Logout";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { isLoggedIn, setIsLoggedIn } = useAuth();
  const handleLogout = async () => {
    const result = await Logout();
    if (result.success) {
      setIsLoggedIn(false);
      //localStorage.setItem("isLoggedIn", "false");
      navigate("/");
    } else {
      console.error("Logout failed:", result.message);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <button className="menu-button">☰</button>
      </div>

      <div className="nav-center">
        <img src={logo} alt="Drivevertise logo" className="MainLogo" />
      </div>

      <div className="nav-right">
        {!isLoggedIn && (
          <Link to="/login" className="login-button">
            Bejelentkezés
          </Link>
        )}
        {isLoggedIn && (
          <button
            onClick={handleLogout}
            className="logout-button cursor-pointer"
          >
            Kijelentkezés
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
