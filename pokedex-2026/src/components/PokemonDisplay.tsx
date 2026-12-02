import styles from './PokemonDisplay.module.css';

export type Pokemon = {
  name: string;
  types: string[];
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
  spriteUrl: string | null;
};

export type SearchStatus = "idle" | "loading" | "found" | "notFound" | "error";

const STATUS_MESSAGES: Record<Exclude<SearchStatus, "found">, string> = {
  idle: "Nada que mostrar.",
  loading: "Buscando...",
  notFound: "No encontré ese pokemon.",
  error: "Algo salió mal, intenta de nuevo.",
};

type PokemonDisplayProps = {
  pokemon: Pokemon | undefined;
  status: SearchStatus;
};

export const PokemonDisplay = ({ pokemon, status }: PokemonDisplayProps) => {
  if (status !== "found") {
    return (
      <div className={styles.message}>
        {STATUS_MESSAGES[status]}
      </div>
    );
  }

  if (!pokemon) {
    return null;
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