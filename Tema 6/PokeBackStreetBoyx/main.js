import { FIG_CAPTION, NUM_MAX_POKEMON } from "./constants.js";
import { getPokemon } from "./http_poke_client.js";

let listaPokemons = [];
for (let index = 0; index < 10; index++) {
  let numPokedexPokemon = Math.round(Math.random() * NUM_MAX_POKEMON);
  listaPokemons.push(await getPokemon(numPokedexPokemon));
}

for (let index = 0; index < listaPokemons.length; index++) {
  let figure = document.createElement("figure");
  let imagen = document.createElement("img");
  let figcaption = document.createElement("figcaption");
  imagen.src = listaPokemons[index].sprites.back_default;
  imagen.alt = listaPokemons[index].name;
  figcaption.textContent = listaPokemons[index].name;
  figure.appendChild(imagen);
  figure.appendChild(figcaption);
  document.getElementsByTagName("main")[0].appendChild(figure);
  figure.addEventListener("click", rotatePokemonImage);
}

async function rotatePokemonImage(event) {
  if (event.target.nodeName === FIG_CAPTION) {
    let pokemonChange = await getPokemon(event.target.textContent);

    event.target.previousElementSibling.src =
      event.target.previousElementSibling.src.split("/").includes("back")
        ? pokemonChange.sprites.front_default
        : pokemonChange.sprites.back_default;
  } else {
    let pokemonChange = await getPokemon(event.target.alt);
    event.target.src = event.target.src.split("/").includes("back")
      ? pokemonChange.sprites.front_default
      : pokemonChange.sprites.back_default;
  }
}
