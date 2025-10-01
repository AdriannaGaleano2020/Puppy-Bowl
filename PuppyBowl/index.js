// === Constants ===
const BASE = "https://fsa-puppy-bowl.herokuapp.com/api";
const COHORT = "/2508"; // Make sure to change this!
const PLAYERS = "/players";
const API = BASE + COHORT + PLAYERS;

// === State ===
let selectedPuppy = null;

// === Fetch Functions ===

let puppies = [];
async function fetchAllPlayers() {
  try {
    const response = await fetch(API);
    const result = await response.json();
    puppies = result.data.players;
    renderAllPlayers(puppies);
  } catch (error) {
    console.error("Uh oh, trouble fetching players!", error);
  }
}

/** Updates state with a single puppy from the API */
async function getPuppy(id) {
  try {
    const response = await fetch(API + `/${id}`);
    const json = await response.json();
    selectedPuppy = json.data.player;
    console.log("Selected puppy: ", selectedPuppy);
    console.log("Rendering puppy details...");
    $puppyDetails = document.getElementById("selected");
    $puppyDetails.innerHTML = "";
    $puppyDetails.innerHTML += `
      <h3>${selectedPuppy.name} #${selectedPuppy.id}</h3>
      <figure>
        <img alt="${selectedPuppy.name}" src="${selectedPuppy.imageUrl}" />
      </figure>
      <p>${selectedPuppy.description}</p>
    `;


    render();
  } catch (error) {
    console.error(error);
  }
}

//component to render all players
function renderAllPlayers(puppies) {
  console.log("Rendering all players...");
  console.log(puppies);
  //render to the DOM
  const $card = document.getElementById("all-players");

    /** A gallery of Puppies */
function PuppyCollection() {
  const $collection = document.createElement("article");
  $collection.classList.add("puppies");
  return $collection;
}

// === Render ===
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Re</h1>
    <PuppyCollection></PuppyCollection>
  `;
  $app.querySelector("PuppyCollection").replaceWith(PuppyCollection());
}

async function init() {
  await fetchAllPlayers();
  render();
}
// === Components ===

/** Artist name that shows more details about the artist when clicked */
/**
 *
 * <li>
 *  <a href="#selected">{artist name}</a>
 * </li>
 */
function PuppiesListItem(puppy) {
  const $puppy = document.createElement("li");
  $puppy.innerHTML = `<a href="#selected">${puppy.name}</a>`;
  $puppy.addEventListener("click", () => getPuppy(puppy.id));
  return $puppy;
}

/** A list of names of all artists */
//<ul class="lineup"></ul>
function PuppiesList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("lineup");
  const $lineup = puppies.map(PuppiesListItem);
  $ul.replaceChildren(...$lineup);
  return $ul;
}

/** Detailed information about the selected artist */
/**
 * 
 * <section class="artist">
  <h3>{artist name} #{artist id}</h3>
  <figure>
    <img alt="{artist name}" src="{artist imageUrl}" />
  </figure>
  <p>{artist description}</p>
</section>
 */
function PuppiesDetails() {
  if (!selectedPuppy) {
    const $p = document.createElement("p");
    $p.textContent = "Please select a puppy to learn more.";
    return $p;
  }

  const $puppyDetails = document.createElement("section");
  $puppyDetails.innerHTML = `
    <h3>${selectedPuppy.name} #${selectedPuppy.id}</h3>
    <figure>
      <img alt="${selectedPuppy.name}" src="${selectedPuppy.imageUrl}" />
    </figure>
    <p>${selectedPuppy.description}</p>
  `;
  return $puppyDetails;
}

// === Render ===
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Puppy Bowl</h1>
    <main>
      <section>
        <h2>Lineup</h2>
        <PuppiesList></PuppiesList>
      </section>
      <section id="selected">
        <h2>Puppy Details</h2>
        <PuppiesDetails></PuppiesDetails>
      </section>
    </main>
  `;
  $app.querySelector("PuppiesList").replaceWith(PuppiesList());
  $app.querySelector("PuppiesDetails").replaceWith(PuppiesDetails());
}

async function init() {
  await fetchAllPlayers();
  render();
}

// === Initialize App ===
init();

async function getData() {
  const url = "https://example.org/products.json";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
  } catch (error) {
    console.error(error.message);
    // Handle error appropriately
    alert("Failed to fetch data. Please try again later.");
    console.error(error);
    // Handle error appropriately
    alert("Failed to fetch data. Please try again later."); 
  }
}   getData();
init();                     
render();

// === Components ===   

function renderAllPlayers(puppies) {
  console.log("Rendering all players...");
  console.log(puppies);
  //render to the DOM
  const $card = document.getElementById("all-players");
  $card.replaceChildren(...puppies.map(PuppyCard));
}
//!-- IGNORE >
    console.log("Rendering all players...");
    console.log(puppies);

    //render to the DOM
    const card = document.getElementById("all-players");
    card.replaceChildren(...puppies.map(PuppyCard));}

