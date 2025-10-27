/**
 * PokeAPI eksempelprosjekt
 * @author SanderNLK   - https://github.com/SanderNKL   (original)
 * @author johnwo90-JL - https://github.com/johnwo90-JL (contribution)
 *
 * Based on the PokeAPI codebase written by SanderNLK,
 * @see https://github.com/SanderNKL/Javascript-Advanced-Course/tree/main/Uke%203/3-3%20API%20Prosjekt
 */

/** ## Ekstra:
//> Materiell som går utover det som vi tok for oss under
//> undervisningen, er merket med "## Ekstra:".
//> Du kan trygt se bort ifra disse kommentarene, men det anbefales
//> at du leser gjennom, siden det som dokumenteres, forklares eller
//> vises av eksempler vil være relevant i framtiden.
//>
//> Hvis du ønsker å lære mer om de forskjellige konseptene og
//> verktøyene som brukes i de "ekstra" delene, så skal det meste
//> ha en korresponderende lenke her:
//>  - JSDoc:                       @see https://dev.to/nikolasbarwicki/mastering-jsdoc-the-complete-guide-for-javascript-developers-1lic
//>  - JSDoc import tag:            @see https://blog.robino.dev/posts/jsdoc-import-tag
//>  - Truthy:                      @see https://developer.mozilla.org/en-US/docs/Glossary/Truthy
//>  - Falsy:                       @see https://developer.mozilla.org/en-US/docs/Glossary/Falsy
//>  - Type coercion:               @see https://developer.mozilla.org/en-US/docs/Glossary/Type_coercion
//>  - Short-circuit, m.m.:         @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND#short-circuit_evaluation
//>  - Nullish coalescing:          @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing
//>  - Number coercion:             @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number#number_coercion
//>  - Unary plus:                  @see https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Unary_plus
//>  - Guard clause / Early return: @see https://en.wikipedia.org/wiki/Guard_(computer_science)
//>
//> Eksempel på å importere typedefinisjoner fra en annen fil:
//>  - @see file://./script.js#L20-L21
/** @typedef {import('./typedefs.js').Filter} Filter */
//>
//> ==================================================================*/

/** @type {Record<string, any> | null} */
let pokemon = null; // null (falsey) -> type cohersion -> false

/** @type {string} */
let search = "";

/** @type {string} */
const API_URL = "https://pokeapi.co/api/v2";

/** @type Filter */
const filters = { shiny: true, direction: true };

/** @type {HTMLDivElement} */
const pokemonContainer = document.querySelector("#pokemonContainer");

/** @see file://./renderer.js */
renderPage();

// Her kan vi fange opp alle feilmeldinger
// som måtte oppstå og logge dem til konsollen.
window.addEventListener("error", (event) => {
    console.error("Unhandled error:", event.error);
});
