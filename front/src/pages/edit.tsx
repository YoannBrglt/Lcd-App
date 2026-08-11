import { Link, useParams } from 'react-router-dom';

function EditButton() {
  const params = useParams<{ id: string }>();
  const buttonId = params.id ?? 'inconnu';

  return (
    <section id="center">
      <div className="page-card">
        <h1>Modifier le bouton</h1>
        <p>Vous modifiez le bouton avec l’identifiant&nbsp;: <strong>{buttonId}</strong>.</p>
        <Link to="/" className="back-link">
          Retour à la personnalisation
        </Link>
      </div>
    </section>
  );
}

export default EditButton;
