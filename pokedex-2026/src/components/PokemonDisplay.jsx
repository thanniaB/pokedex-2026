import styles from './PokemonDisplay.module.css';

const STATUS_MESSAGES = {
  idle: "Nada que mostrar.",
  loading: "Buscando...",
  notFound: "No encontré ese pokemon.",
  error: "Algo salió mal, intenta de nuevo.",
};

export const PokemonDisplay = ({ pokemon, status }) => {
  if (status !== "found") {
    return (
      <div className={styles.message}>
        {STATUS_MESSAGES[status]}
      </div>
    );
  }

  const { name, types, hp, attack, defense, specialAttack, specialDefense, speed, spriteUrl } = pokemon;

  return (
    <div className={styles.poketable}>
      {spriteUrl && <img src={spriteUrl} alt={`${name} sprite`} />}
      <div>
        <h2>
          {name}
        </h2>
        <div>{types.join(" ")}</div>
        <table>
          <tbody>
          <tr>
            <td>HP: </td>
            <td>{hp}</td>
          </tr>
          <tr>
            <td>Attack: </td>
            <td>{attack}</td>
          </tr>
          <tr>
            <td>Defense: </td>
            <td>{defense}</td>
          </tr>
          <tr>
            <td>Special Attack: </td>
            <td>{specialAttack}</td>
          </tr>
          <tr>
            <td>Special Defense: </td>
            <td>{specialDefense}</td>
          </tr>
          <tr>
            <td>Speed: </td>
            <td>{speed}</td>
          </tr>
          </tbody>
        </table>
      </div>
    </div>

  );
}