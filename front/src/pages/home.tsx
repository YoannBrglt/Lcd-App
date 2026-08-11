import { Link } from 'react-router-dom';

import Plus from "../components/svg/plus";
import Gear from "../components/svg/gear";

const buttonSlots = [
  {
    id: '1',
    title: 'Macro 1',
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxegLCBy5DAGRGrmvGsXO4eAq6yjEsR1NdB2qYUmYXIA&s",
    redirect: "https://twitch.tv"
  },
  { id: '2', title: 'Macro 2', imageUrl: undefined, redirect: undefined },
  { id: '3', title: 'Macro 3', imageUrl: undefined, redirect: undefined },
  {
    id: '4',
    title: 'Macro 4',
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxegLCBy5DAGRGrmvGsXO4eAq6yjEsR1NdB2qYUmYXIA&s",
    redirect: "https://twitch.tv"
    },
];

function Home() {
  return (
    <section id="center">
      <div className="customize-panel">
        <div className="customize-panel__header">
          <h1>Personnalisation des boutons</h1>
          <p>
            Cliquez sur un emplacement vide pour créer un nouveau bouton ou sur
            l&apos;icône d&apos;engrenage pour modifier une configuration existante.
          </p>
        </div>
        <div className="button-row" role="list">
          {buttonSlots.map(({ id, title, imageUrl, redirect }) => {
            const isConfigured = Boolean(imageUrl);
            return (
              <div className="button-slot" key={id} role="listitem">
                <Link
                  to={isConfigured ? redirect ? redirect :  `/edit/${id}` : '/creation'}
                  className="button-slot__link"
                  aria-label={isConfigured ? `Modifier ${title}` : 'Créer un nouveau bouton'}
                >
                  {isConfigured ? (
                    <img
                      src={imageUrl}
                      alt={title}
                      className="button-slot__image"
                    />
                  ) : (
                    <Plus />
                  )}
                </Link>
                {isConfigured ? (
                  <Link
                    to={`/edit/${id}`}
                    className="button-slot__gear"
                    aria-label={`Accéder aux paramètres de ${title}`}
                  >
                    <Gear />
                  </Link>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Home;