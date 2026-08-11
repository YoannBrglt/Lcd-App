import { Link } from 'react-router-dom';

function Creation() {
  return (
    <section id="center">
      <div className="page-card">
        <h1>Créer un bouton</h1>
        <p>Configurez votre nouveau bouton et revenez sur la page de personnalisation.</p>
        <Link to="/" className="back-link">
          Retour à la personnalisation
        </Link>
      </div>
    </section>
  );
}

export default Creation;
