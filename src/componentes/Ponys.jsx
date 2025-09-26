import React, { useState, useEffect } from 'react';

const Pokemones = () => {
 const [pokemonNames, setPokemonNames] = useState([]);
const [loading, setLoading] = useState(true);
 const [error, setError] = useState(null);

 useEffect(() => {
 const fetchPokemon = async () => {
 try {
 const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=10');
if (!response.ok) {
 throw new Error('Network response was not ok');
 }
 const data = await response.json();
 const names = data.results.map(pokemon => pokemon.name);
 setPokemonNames(names);
 } catch (err) {
 setError(err);
 } finally {
 setLoading(false);
 }
 };

 fetchPokemon();
 }, []);

if (loading) {
 return <div className="pokemon-loading">Cargando...</div>;
 }

 if (error) {
 return <div className="pokemon-error">Error: {error.message}</div>;
 }

 return (
 <div className="pokemon-container">
 <h2 className="pokemon-title">10 Nombres de Pokémon</h2>
 <ul className="pokemon-list">
 {pokemonNames.map((name, index) => (
 <li key={index}>{name}</li>
 ))}
 </ul>
 </div>
 );
};

export default Pokemones;