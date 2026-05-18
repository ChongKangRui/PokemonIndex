// https://github.com/PokeAPI/sprites/blob/master/sprites/pokemon/0.png

let numberOfPokemon = 200;
const divContainer = document.querySelector('div');
for (let i = 1; i <= numberOfPokemon; i++) {

    const pokemon = document.createElement('div');
    const label = document.createElement('span');
    label.innerText = `#${i}`;

    let img = document.createElement('img');
    img.src = `https://github.com/PokeAPI/sprites/blob/master/sprites/pokemon/${i}.png?raw=true`;

    pokemon.append(img, label);


    divContainer.appendChild(pokemon);
}