 import { useState } from "react";
import EvenementCarte from "./components/EvenementCarte";
import SearchBar from "./components/SearchBar";
import styles from "./App.module.css";

const App = () => {
  const [evenements, setEvenements] = useState([]);
  const [chargement, setChargement] = useState(false);
  const [recherche, setRecherche] = useState("");

  const charger = async () => {
    setChargement(true);
    const res = await fetch("/evenements.json");
    const data = await res.json();
    setEvenements(data);
    setChargement(false);
  };

  const evenementsFiltres = evenements.filter((ev) =>
    ev.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className={styles.container}>
      <h1 className={styles.titre}>SenEvent</h1>

      <button
        className={styles.bouton}
        onClick={charger}
        disabled={chargement}
      >
        {chargement ? "Chargement..." : "Charger les événements"}
      </button>

      <SearchBar recherche={recherche} onRecherche={setRecherche} />

      <p className={styles.compteur}>
        {evenementsFiltres.length} événement(s) trouvé(s)
      </p>

      {evenementsFiltres.map((ev) => (
        <EvenementCarte key={ev.id} ev={ev} afficherDetails={true} />
      ))}
    </div>
  );
};

export default App;