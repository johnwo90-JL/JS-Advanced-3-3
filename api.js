/**
 * Get the pokemon data from the API
 * @see https://pokeapi.co
 *
 * @param {string | number} id ID or name of the pokemon to fetch
 * @returns {Promise<void>}
 * @throws {Error} If the pokemon is not found
 */
async function fetchPokemon(id) {
    const response = await fetch(`${API_URL}/pokemon/${id}`);

    if (!response.ok) {
        pokemon = null;
        throw new Error(`Error fetching pokemon with id/name \`${id}\``, {
            cause: response.status.toString(),
        });
    }

    pokemon = await response.json();
    console.log(pokemon);
}

/**
 * Helper function to fetch a random pokemon
 * @returns {Promise<void>}
 * @throws {Error} If the pokemon is not found
 */
async function fetchRandomPokemon() {
    const id = Math.floor(Math.random() * 1000);
    await fetchPokemon(id).catch((err) => {
        throw err;
    });
    renderPage();
}
