import { BASE_API_URL } from "./constants.js";

async function getPokemon(numPokedex) {
  let myHeaders = new Headers();

  let config = {
    method: "GET",
    headers: myHeaders,
    mode: "cors",
    cache: "default",
  };

  let myRequest = new Request(`${BASE_API_URL}pokemon/${numPokedex}`, config);

  let peticion = await fetch(myRequest);
  return await peticion.json();
}

export { getPokemon };
