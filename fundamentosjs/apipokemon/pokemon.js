const prompt = require("prompt-sync")();



  async function getPokemon() {
    const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/pikachu");
    if (!respuesta.ok){
        console.log("No se pudo consultar el pokemon. Código: ", respuesta.status);
        return
    }

    const datos = await respuesta.json();
    console.log(datos)
 }

  getPokemon(1)