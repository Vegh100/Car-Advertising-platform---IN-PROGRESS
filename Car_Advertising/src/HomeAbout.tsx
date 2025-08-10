import { List, ListItem, ListItemText } from "@mui/material";
import "./css/About.css";

function About() {
  return (
    <div className="top">
      <h1>Mi is a Drivevertise?</h1>
      <div className="FirstDescription">
        <p className="FirstDescription">
          A <strong>Drivevertise</strong> egy innovatív digitális platform,
          amely összeköti a hirdető cégeket és a magánszemélyeket, akik
          hajlandóak autóik felületén reklámokat megjeleníteni. A koncepció
          egyszerű: a cégek fizetnek a hirdetésekért, a magánszemélyek pedig
          pénzt kereshetnek, miközben a mindennapjaikat élik.
        </p>
      </div>
      <h2>Hogyan működik?</h2>
      <div className="SecondDescription">
        <h3>Cégek számára</h3>
        <List>
          <ListItem className="FirstList">
            <ListItemText
              primary="Kampányok indítása"
              secondary="A vállalatok
                létrehozhatnak reklámkampányokat, kiválaszthatják a
                célközönséget (pl. város, autótípus)."
            />
          </ListItem>
          <ListItem className="FirstList">
            <ListItemText
              primary="Testreszabott hirdetések"
              secondary="Digitális vagy fizikai matricák, amelyek az autókra kerülnek."
            />
          </ListItem>
          <ListItem className="FirstList">
            <ListItemText
              primary="Teljesítménykövetés"
              secondary="Nyomon követhetik, hányan látták a hirdetést és milyen hatékonysággal."
            />
          </ListItem>
        </List>
        <h3>Autótulajdonosok számára</h3>
        <List>
          <ListItem className="SecondList">
            <ListItemText
              primary="Regisztráció és jóváhagyás"
              secondary=" Fel kell tölteni az autó adatait (típus, rendszám, város)."
            />
          </ListItem>
          <ListItem className="SecondList">
            <ListItemText
              primary="Párosítás hirdetőkkel"
              secondary="A rendszer automatikusan kiválasztja a legjobb ajánlatokat."
            />
          </ListItem>
          <ListItem className="SecondList">
            <ListItemText
              primary="Matricázás és fizetés"
              secondary="A hirdetést felrakják (akár otthon, akár szakemberrel), és havonta kapják a bevételt."
            />
          </ListItem>
        </List>
      </div>
    </div>
  );
}

export default About;
