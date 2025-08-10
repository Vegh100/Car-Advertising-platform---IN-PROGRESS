import logo from "./assets/Car_Driververtise.png";
import "./css/Home.css";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
export function ButtonOutline() {
  return <Button variant="outline">Outline</Button>;
}
import HomeAbout from "./HomeAbout";

const steps = [
  {
    number: "01",
    label: "Regisztráció",
    body: "Válaszd ki, hogy cég vagy autós vagy.",
  },
  {
    number: "02",
    label: "Párosítás",
    body: "Cégek kiválasztják a számukra megfelelő autókat.",
  },
  {
    number: "03",
    label: "Kiszállítás és matricázás",
    body: " A matricát kiszállítjuk, vagy partner szerelők felhelyezik.",
  },
  {
    number: "04",
    label: "Reklám fut, te keresel",
    body: " A hirdetés élesedik, és pénzt keresel vele.",
  },
];
const brands = [
  {
    name: "Coca-cola",
    src: "assets/transpCoca-Cola2_Car-removebg-preview.png",
  },
  {
    name: "Shopify",
    src: "assets/transp3_Shopify_Car-removebg-preview.png",
  },
  {
    name: "Freshly",
    src: "assets/transpFreshly2_car-removebg-preview.png",
  },
  {
    name: "Coca-cola",
    src: "assets/transpCoca-Cola2_Car-removebg-preview.png",
  },
  {
    name: "Shopify",
    src: "assets/transp3_Shopify_Car-removebg-preview.png",
  },
  {
    name: "Freshly",
    src: "assets/transpFreshly2_car-removebg-preview.png",
  },
];

function Home() {
  return (
    <div className="HomeTop">
      <img src={logo} alt="Error" className="CarDrivertise" />
      <div className="HomeMiddle">
        <div className="H1">
          <h1>Hirdess mozgásban - autóreklám egyszerűen!</h1>
        </div>
        <div className="H2">
          <h2>
            {" "}
            Kapcsoljuk össze a cégedet a mozgó reklámfelületekkel. Fizikai
            személyek autóin jelenik meg a hirdetésed – nap mint nap, mindenhol.
          </h2>
        </div>
        <div className="RegisztracioButton">
          <Link to={"/loginCompany"} className={buttonVariants({ variant: "ghost" })}>
            ← Hirdetek
          </Link>
          <Link to={"/login"} className={buttonVariants({ variant: "ghost" })}>
            Autót regisztrálok →
          </Link>
        </div>
      </div>
      <div className="HomeMiddle2">
        <h2 className="H2-2">Így működik a Drivevertise</h2>
      </div>
      <div className="step-list">
        {steps.map((step, index) => (
          <div key={index} className="step-item">
            <div className="step-circle">{step.number}</div>
            <div className="label-body">
              <div className="step-label">{step.label}</div>
              <div className="step-body">{step.body}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="HomeMiddle3">
        <h2 className="H2-3">Partnereink</h2>
      </div>
      <div className="brand-list">
        {brands.map((brand, index) => (
          <div key={index} className="brands">
            <div className="brand-img">
              <img src={brand.src} alt={brand.name} />
            </div>
            <div className="brand-name">{brand.name}</div>
          </div>
        ))}
      </div>
      <div className="HomeMiddle4">
        <HomeAbout />
      </div>
    </div>
  );
}

export default Home;
