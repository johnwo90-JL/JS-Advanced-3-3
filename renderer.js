// ## Ekstra:
//> Vi definerer typer lokalt i denne filen, siden
//> vi ikke trenger å bruke disse typene andre steder.
//> Eksempel på bruk av "template literals" for å kombinere
//> forskjellige typer til en enkelt sammensatt type.
/** @typedef {"http"|"https"} Protocol */
/** @typedef {".com"|".no"|".org"} TopLevelDomain */
/** @typedef {`${string}.`|""} Subdomain */
/** @typedef {string & {__brand: "Domain"}} Domain */
/** @typedef {`.${"png"|"jpg"|"jpeg"|"gif"|"webp"}`} ImageExtensions */
/** @typedef {`${Protocol}://${Subdomain}${Domain}${TopLevelDomain}/${string}${ImageExtensions}`} ImageUrl */

/** @type ImageUrl */
const IMG_PLACEHOLDER =
    "https://storage.ko-fi.com/cdn/useruploads/display/824292c5-8fa4-4849-a0e9-dab9066d8152_kofi_thumbnail.jpg";

/**
 * Toggle the facing direction.
 * @returns {boolean}
 */
function rotatePokemon() {
    filters.direction = !filters.direction;
    return filters.direction;
}

/**
 * Displays the current Pokémon based on the filters.
 */
function displayPokemon() {
    const imgElement = document.createElement("img");

    let imageUrl = null;
    if (filters.shiny) {
        imageUrl = filters.direction
            ? pokemon.sprites.front_shiny
            : pokemon.sprites.back_shiny;
    } else {
        imageUrl = filters.direction
            ? pokemon.sprites.front_default
            : pokemon.sprites.back_default;
    }

    /** ## Ekstra @see file://./script.js#L25-L27 */
    //> If-else over kan enkelt skrives om for å holde koden kortfattet:
    //>
    //> Alternativ 1:
    //> ```javascript
    // imageUrl =
    //     pokemon.sprites[
    //         [
    //             ["back", "front"][+filters.direction],
    //             ["default", "shiny"][+filters.shiny],
    //         ].join("_")
    //     ];
    //> ```
    //>
    //> Alternativ 2:
    //> ```javascript
    // imageUrl =
    //     pokemon.sprites[
    //         `${["back", "front"][+filters.direction]}_${
    //             ["default", "shiny"][+filters.shiny]
    //         }`
    //     ];
    //> ```             ║ ↳ Array for ↲ ║ ↳ `+true`  = 1   ║    ║ ↳  Array for ↲   ║ ↳ `+true`  = 1   ║
    //>                 ║ ↳indeksering↲ ║ ↳ `+false` = 0   ║    ║ ↳ indeksering↲   ║ ↳ `+false` = 0   ║
    //>                 ╚═══════════════╩══════════════════╝    ╚══════════════════╩══════════════════╝
    //>
    //>  Vi får nå (under normale forhold) alltid en string med format `${direction}_${isShiny}`,
    //>  som vi kan se på som en tabell som gir ulike kombinasjoner:
    //>    ╔═══════════╦═════════════╗
    //>    ║ Direction ║ IsShiny?    ║
    //>    ╠═══════════╬═════════════╣
    //>    ║ front → 1 ║ shiny   → 1 ║
    //>    ║ back  → 0 ║ default → 0 ║
    //>    ╚═══════════╩═════════════╝
    //>
    //>  Vi kan også enkelt visualisere alle kombinasjoner i en tabell for
    //>  å enkelt se hvordan alle kombinasjonene ser ut:
    //>    ╔═════╦═══════╦═════════════════╗
    //>    ║ Dir ║ Shiny ║  Result-string  ║
    //>    ╠═════╬═══════╬═════════════════╣
    //>    ║   0 ║     0 ║ "back_default"  ║
    //>    ║   0 ║     1 ║ "back_shiny"    ║
    //>    ║   1 ║     0 ║ "front_default" ║
    //>    ║   1 ║     1 ║ "front_shiny"   ║
    //>    ╚═════╩═══════╩═════════════════╝
    //>
    //> Bruken av `+boolskVerdi` for å tvinge "Boolean" til "Number", gjennom en prosess som heter "number coercion",
    //> i dette tilfellet ved bruk av "unary plus".
    //> =========================================================================================

    // I stedet for å få "broken image link"-oppførselen om bildet
    // ikke eksisterer, bruk "fallback" `IMG_PLACEHOLDER`.
    // Vi bruker "nullish coalescing operator" til dette formålet:
    imgElement.src = imageUrl ?? IMG_PLACEHOLDER;
    imgElement.width = 200;
    imgElement.height = 200;

    pokemonContainer.appendChild(imgElement);
}

/**
 * Renders the page with the current Pokémon and controls.
 */
function renderPage() {
    try {
        pokemonContainer.replaceChildren();

        if (pokemon) {
            displayPokemon();
        }
        /** ## Ekstra
        //> @see file://./script.js#L25-L27
        //> Her er det mulighet for å erstatte `if (pokemon) { ... }` med en "short-circuit":
        // ```
        // pokemon && displayPokemon();
        // ```     ↑↑
        //>      Siden 2. verdien aldri betraktes hvis den
        //>      første verdien er "falsey", så kan vi
        //>      bruke dette til å lage en "one-liner"-`if`. */

        const fetchPokemonBtn = fetchPokemonButton();
        const rotatePokemonBtn = rotatePokemonButton();
        const toggleShinyBtn = toggleShinyButton();
        const searchField = searchInput();
        const searchBtn = searchButton();

        const interactionContainer = document.createElement("div");

        interactionContainer.append(
            fetchPokemonBtn,
            rotatePokemonBtn,
            toggleShinyBtn,
            searchField,
            searchBtn
        );

        pokemonContainer.append(interactionContainer);
    } catch (err) {
        console.log("renderPage():", err);
    }
}
