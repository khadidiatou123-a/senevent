import styles from "./EtatChargement.module.css";

const EtatChargement = ({ chargement, erreur, onRetry }) => {
  if (chargement) {
    return <p className={styles.loading}>Chargement...</p>;
  }

  if (erreur) {
    return (
      <div className={styles.error}>
        <p>Erreur : {erreur}</p>
        <button onClick={onRetry}>Réessayer</button>
      </div>
    );
  }

  return null;
};

export default EtatChargement;