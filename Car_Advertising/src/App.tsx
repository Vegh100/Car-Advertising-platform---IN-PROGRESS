import Navbar from "./Navbar";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./Home";
import "./css/App.css";
import UserLogin from "./UserLogin";
import UserLoginCompany from "./CompanyLogin";
import Dashboard from "./user/Dashboard";
import CompanyDashboard from "./Company/Dashboard";
import OfferList from "./Company/Offer";
import AddCar from "./user/AddCar";
import Layout from "./Layout";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <div className="bg-[#d6d3d1] dark-bg-gray-800">
      <Router>
        <AuthProvider>
          <div className="App">
            <header>
              {" "}
              <Navbar />
            </header>
            <Layout>
              <div className="Content">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<UserLogin />} />
                  <Route path="/loginCompany" element={<UserLoginCompany />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route
                    path="/company/dashboard"
                    element={<CompanyDashboard />}
                  />
                  <Route path="/dashboard/addcar" element={<AddCar />} />
                  <Route
                    path="/company/dashboard/offer"
                    element={<OfferList />}
                  />
                </Routes>
              </div>
            </Layout>
          </div>
        </AuthProvider>
      </Router>
    </div>
  );
}

export default App;
