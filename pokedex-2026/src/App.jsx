import './App.css';
import { useState, useEffect } from 'react';
import { PokemonDisplay } from './components/PokemonDisplay';

const POKEAPI_URL = 'https://pokeapi.co/api/v2/pokemon/';
const DEBOUNCE_TIME_MILLISECONDS = 500;

const createPokemon = (responseJson) => {
  const stats = Object.fromEntries(responseJson.stats.map((stat) => [stat.stat.name, stat.base_stat]));
  return {
    name: responseJson.name,
    types: responseJson.types.map((type) => type.type.name),
    hp: stats.hp,
    attack: stats.attack,
    defense: stats.defense,
    specialAttack: stats['special-attack'],
    specialDefense: stats['special-defense'],
    speed: stats.speed,
    spriteUrl: responseJson.sprites.front_default,
  };
};

// regresa null si el pokemon no existe
const fetchPokemon = async (searchTerm, signal) => {
  const response = await fetch(`${POKEAPI_URL}${encodeURIComponent(searchTerm)}`, { signal });
  if (response.status === 404) {
    return null;
  }
  if (!response.ok) {
    throw new Error(`PokeAPI respondió ${response.status}`);
  }
  return createPokemon(await response.json());
};

function App() {
  // antes del return va lo que es programación como tal, vaya, las funciones y eso
  const [searchText, setSearchText] = useState("");
  const [pokemon, setPokemon] = useState();
  const [status, setStatus] = useState("idle");

  const handleSearchboxChange = (event) => {
    setSearchText(event.target.value);
  }

  useEffect(() => {
    const searchTerm = searchText.trim().toLowerCase();
    if (!searchTerm) {
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setStatus("loading");
      try {
        const foundPokemon = await fetchPokemon(searchTerm, controller.signal);
        if (controller.signal.aborted) {
          return;
        }
        if (foundPokemon) {
          setPokemon(foundPokemon);
          setStatus("found");
        } else {
          setStatus("notFound");
        }
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }
        console.error(error);
        setStatus("error");
      }
    }, DEBOUNCE_TIME_MILLISECONDS);

    // cada vez que cambia el texto se cancela la espera y la petición anterior
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [searchText]);

  // en el return usamos JSX, que es como HTML dentro de JS
  return (
    // JSX solo soporta enviar un solo elemento, así que todo debe de estar dentro de un fragment, como mínimo
    <>
      <header>
        <h1>Pokedexito 2026</h1>
      </header>
      <main>
        <div className="input-field">
          <label htmlFor="pokemon">Escribe el nombre del pokemon aquí</label>
          <input type="text" placeholder="eevee" id="pokemon" name="pokemon" onChange={handleSearchboxChange}></input>
        </div>
        <PokemonDisplay pokemon={pokemon} status={status} />
      </main>
    </>
  );
}

export default App;
