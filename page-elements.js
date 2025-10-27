/**
 * Create and return the search-button
 * @returns {HTMLButtonElement}
 */
function searchButton() {
    const buttonElement = document.createElement("button");
    buttonElement.textContent = "Search";
    buttonElement.addEventListener("click", async () => {
        if (search.length > 0) {
            await fetchPokemon(search);
            renderPage();
        } else {
            alert(
                "**Ooo, let me go on a tedious adventure, just to find you nothing. [Processing....] Ahh! Here you go my good sir, absolutely nothing."
            );
        }
        /** ## Ekstra
        //> @see file://./script.js#L28
        //> Her kan vi unngå bruk av `else` ved å benytte "early return" (også kalt "guard clause", "precondition", mfl.)
        //> Dette kan i dette tilfellet gjøres på to måter, men den vanligste er "condition inversion" (Norsk: "invertert betingelse").
        //> Ved å kun kjøre kodeblokken for `if` hvis `!(search.length > 0)`, `search.length <= 0` eller `!search.length` – det omvendte (ergo "invertert betingelse") av det vi har nå –
        //> så vil vi kunne holde kodens "happy-path" i det høyest mulige "scopet":
        //> ```
        // if (!search.length) {
        //     throw new Error("**Ooo, let me go on a tedious adventure, just to find you nothing. [Processing....] Ahh! Here you go my good sir, absolutely nothing.")
        // }
        //
        // await fetchPokemon(search);
        // renderPage();
        //> ```  */
    });
    return buttonElement;
}

function searchInput() {
    const inputElement = document.createElement("input");
    inputElement.value = search;
    inputElement.placeholder = "ID or Pokemon name here...";
    inputElement.addEventListener("input", () => {
        search = inputElement.value;
    });

    return inputElement;
}

function toggleShinyButton() {
    console.log("ToggleShinyBtn created!");
    const buttonElement = document.createElement("button");
    buttonElement.textContent = "Toggle shiny";
    buttonElement.addEventListener("click", () => {
        filters.shiny = !filters.shiny;
        renderPage();
    });
    return buttonElement;
}

function rotatePokemonButton() {
    console.log("RotatePokemonBtn created!");
    const buttonElement = document.createElement("button");
    buttonElement.textContent = "Rotate Pokemon";
    buttonElement.addEventListener("click", () => {
        rotatePokemon();
        renderPage();
    });
    return buttonElement;
}

function fetchPokemonButton() {
    console.log("FetchPokemonBtn created!");
    const buttonElement = document.createElement("button");
    buttonElement.textContent = "Fetch random pokemon";
    buttonElement.addEventListener("click", () =>
        fetchRandomPokemon().catch((err) => {
            throw err;
        })
    );

    return buttonElement;
}
