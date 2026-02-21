var todayin=document.getElementById("today-in-space")
var launche= document.getElementById("launches")
var launchbtn= document.getElementById("launchbtn")
var TodayinSpacebtn= document.getElementById("TodayinSpacebtn")
var Planetsbtn= document.getElementById("Planetsbtn")
var planets= document.getElementById("planets")
launchbtn.addEventListener("click",function(e){
     e.preventDefault();
    launche.classList.remove("hidden")
    todayin.classList.add("hidden")
    planets.classList.add("hidden")
})
TodayinSpacebtn.addEventListener("click",function(e){
     e.preventDefault();
    launche.classList.add("hidden")
    todayin.classList.remove("hidden")
    planets.classList.add("hidden")
})
Planetsbtn.addEventListener("click",function(e){
     e.preventDefault();
    launche.classList.add("hidden")
    todayin.classList.add("hidden")
    planets.classList.remove("hidden")
})


// launcheches
var featuredContainer = document.getElementById("featured-launch");
var launchesGrid = document.getElementById("launches-grid");
var launchesList = [];
async function req() {
    var response= await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming`,{
        method:"GET"
    })
  var data = await response.json();
   launchesList = data.results;
  console.log(data);
  displayFeaturedLaunch();
  displayAllLaunches();
}
req();
function displayFeaturedLaunch() {
  let l = launchesList[0];

let launchDate = new Date(l.net)
let today = new Date();
let daysLeft = Math.ceil(
  (launchDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
);
  featuredContainer.innerHTML = `
    <div
              class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all"
            >
              <div
                class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"
              ></div>
              <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
                <div class="flex flex-col justify-between">
                  <div>
                    <div class="flex items-center gap-3 mb-4">
                      <span
                        class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"
                      >
                        <i class="fas fa-star"></i>
                        Featured Launch
                      </span>
                      <span
                        class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold"
                      >
                        ${l.status.abbrev}
                      </span>
                    </div>
                    <h3 class="text-3xl font-bold mb-3 leading-tight fname">
                       ${l.name}
                    </h3>
                    <div
                      class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400"
                    >
                      <div class="flex items-center gap-2">
                        <i class="fas fa-building"></i>
                        <span>${l.launch_service_provider.name}</span>
                      </div>
                      <div class="flex items-center gap-2 fname">
                        <i class="fas fa-rocket"></i>
                        <span>${l.rocket.configuration.name}</span>
                      </div>
                    </div>
                    <div
                      class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"
                    >
                      <i class="fas fa-clock text-2xl text-blue-400"></i>
                      <div>
                        <p class="text-2xl font-bold text-blue-400">${daysLeft}</p>
                        <p class="text-xs text-slate-400">Days Until Launch</p>
                      </div>
                    </div>
                    <div class="grid xl:grid-cols-2 gap-4 mb-6">
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-calendar"></i>
                          Launch Date
                        </p>
                        <p class="font-semibold">${launchDate.toDateString()}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-clock"></i>
                          Launch Time
                        </p>
                        <p class="font-semibold">${launchDate.toTimeString().slice(0, 5)}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-map-marker-alt"></i>
                          Location
                        </p>
                        <p class="font-semibold text-sm">${l.pad.name}</p>
                      </div>
                      <div class="bg-slate-900/50 rounded-xl p-4">
                        <p
                          class="text-xs text-slate-400 mb-1 flex items-center gap-2"
                        >
                          <i class="fas fa-globe"></i>
                          Country
                        </p>
                        <p class="font-semibold"> ${l.pad.location.country.name}</p>
                      </div>
                    </div>
                    <p class="text-slate-300 leading-relaxed mb-6">
                     ${l.mission?.description || "No description available"}
                    </p>
                  </div>
                  <div class="flex flex-col md:flex-row gap-3">
                    <button
                      class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2"
                    >
                      <i class="fas fa-info-circle"></i>
                      View Full Details
                    </button>
                    <div class="icons self-end md:self-center">
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="far fa-heart"></i>
                      </button>
                      <button
                        class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors"
                      >
                        <i class="fas fa-bell"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="relative">
                  <div
                    class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"
                  >
                    <!-- Placeholder image/icon since we can't load external images reliably without correct URLs -->
                    <div
                      class="flex items-center justify-center h-full min-h-[400px] bg-slate-800"
                    >
                      <img class="h-full" src="${l.image.image_url}" alt="">
                    </div>
                    <div
                      class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
  `;
}

function displayAllLaunches() {
    launchesList.slice(1)
  let box = "";

  for (let i = 1; i < launchesList.length; i++) {
    let l = launchesList[i];

    let launchDate = new Date(l.net);
    let date = launchDate.toDateString();
    let time = launchDate.toTimeString().slice(0, 5);

    box += `
      <div
        class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer"
      >
        <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
           ${l.image && l.image.image_url ? 
             `<img src="${l.image.image_url}" class="h-full w-full object-cover" />` 
            : `<img src="/images/launch-placeholder.png" class="h-full w-full object-cover" alt="">`}


          <div class="absolute top-3 right-3">
            <span class="px-3 py-1 bg-green-500/90 text-white rounded-full text-xs font-semibold">
              ${l.status.abbrev}
            </span>
          </div>
        </div>

        <div class="p-5">
          <div class="mb-3">
            <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
              ${l.name}
            </h4>
            <p class="text-sm text-slate-400 flex items-center gap-2">
              <i class="fas fa-building text-xs"></i>
              ${l.launch_service_provider.name}
            </p>
          </div>

          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-calendar text-slate-500 w-4"></i>
              <span class="text-slate-300">${date}</span>
            </div>

            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-clock text-slate-500 w-4"></i>
              <span class="text-slate-300">${time} UTC</span>
            </div>

            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-rocket text-slate-500 w-4"></i>
              <span class="text-slate-300">${l.rocket.configuration.name}</span>
            </div>

            <div class="flex items-center gap-2 text-sm">
              <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
              <span class="text-slate-300 line-clamp-1">
                ${l.pad.name}
              </span>
            </div>
          </div>

          <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
            <button class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
              Details
            </button>
            <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
              <i class="far fa-heart"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("launches-grid").innerHTML = box;
}


// today in 
// async function reqs() {
//   try {
//     const response = await fetch(
//       "https://api.nasa.gov/planetary/apod?api_key=ARHTrfpngEh7Tx40jdT2jaJxotuTieyJdHameYS0&date=2025-12-01"
//  );
//     const data = await response.json();
//     console.log(data);

//   } catch (error) {
//     console.error("Error fetching APOD:", error);
//   }
// }
// reqs();



//planets
var planetsList = [];
var planetsGrid = document.getElementById("planets-grid");

async function reqPlanets() {
  try {
    const response = await fetch(
      "https://solar-system-opendata-proxy.vercel.app/api/planets"
    );
    const data = await response.json();

    planetsList = data.bodies.filter(p => p.isPlanet);
    displayPlanets();
    displayPlanetDetails(planetsList[0]); 
    displayComparisonTable();
  } catch (error) {
    console.error("Fetch failed:", error.message);
  }
}

reqPlanets();
function displayPlanets() {
  let box = "";

  for (let i = 0; i < planetsList.length; i++) {
    let p = planetsList[i];

    box += `
      <div
        class="planet-card bg-slate-800/50 border border-slate-700 rounded-2xl p-4 transition-all cursor-pointer group"
        onclick="displayPlanetDetailsById('${p.id}')"
      >
        <div class="relative mb-3 h-24 flex items-center justify-center">
          <img
            class="w-20 h-20 object-contain group-hover:scale-110 transition-transform"
            src="${p.image}"
            alt="${p.name}"
          />
        </div>
        <h4 class="font-semibold text-center text-sm">${p.name}</h4>
        <p class="text-xs text-slate-400 text-center">
           AU
        </p>
      </div>
    `;
  }

  planetsGrid.innerHTML = box;
}
function displayComparisonTable() {
  const tbody = document.getElementById("planet-comparison-tbody");

  if (!planetsList || planetsList.length === 0) return;

  let box = "";

  const earth = planetsList.find(p => p.id === "earth");
  const earthMass = earth?.mass
    ? earth.mass.massValue * Math.pow(10, earth.mass.massExponent)
    : 1; 

  for (let i = 0; i < planetsList.length; i++) {
    const p = planetsList[i];

    const distanceAU = p.semimajorAxis ? (p.semimajorAxis / 149597870).toFixed(2) : "-";
    const diameter = p.meanRadius ? (p.meanRadius * 2).toLocaleString() : "-";

    const planetMass = p.mass ? p.mass.massValue * Math.pow(10, p.mass.massExponent) : 0;
    const massRelative = earthMass ? (planetMass / earthMass).toFixed(3) : "-";

    const orbitalPeriod = p.sideralOrbit
      ? p.sideralOrbit > 365
        ? (p.sideralOrbit / 365).toFixed(1) + " years"
        : p.sideralOrbit.toFixed(0) + " days"
      : "-";

    const moons = p.moons ? p.moons.length : 0;

    box += `
      <tr class="hover:bg-slate-800/30 transition-colors">
        <td class="px-6 py-4 sticky left-0 bg-slate-800 z-10">
          <div class="flex items-center space-x-3">
            <div class="w-8 h-8 rounded-full flex-shrink-0"
              style="background-color: ${p.id}">
            </div>
            <span class="font-semibold whitespace-nowrap">
              ${p.name}
            </span>
          </div>
        </td>
        <td class="px-6 py-4 text-slate-300 whitespace-nowrap">${distanceAU}</td>
        <td class="px-6 py-4 text-slate-300 whitespace-nowrap">${diameter}</td>
        <td class="px-6 py-4 text-slate-300 whitespace-nowrap">${massRelative}</td>
        <td class="px-6 py-4 text-slate-300 whitespace-nowrap">${orbitalPeriod}</td>
        <td class="px-6 py-4 text-slate-300 whitespace-nowrap">${moons}</td>
        <td class="px-6 py-4 whitespace-nowrap">
          <span class="px-2 py-1 rounded text-xs bg-blue-500/50 text-blue-200">
            ${p.type || "-"}
          </span>
        </td>
      </tr>
    `;
  }

  tbody.innerHTML = box;
}
function displayPlanetDetailsById(id) {
  let planet = planetsList.find(p => p.id === id);
  displayPlanetDetails(planet);
}
function displayPlanetDetails(p) {
  document.getElementById("planet-detail-name").textContent =
    p.name;

  document.getElementById("planet-detail-image").src =
    p.image;

  document.getElementById("planet-detail-description").textContent =
    p.description;

  document.getElementById("planet-radius").textContent =
    p.meanRadius + " km";

  document.getElementById("planet-mass").textContent =
    `${p.mass.massValue} × 10^${p.mass.massExponent} kg`;

  document.getElementById("planet-gravity").textContent =
    p.gravity + " m/s²";

  document.getElementById("planet-moons").textContent =
    p.moons ? p.moons.length : 0;

  document.getElementById("planet-discoverer").textContent =
    p.discoveredBy || "Unknown";

  document.getElementById("planet-discovery-date").textContent =
    p.discoveryDate || "Unknown";

  document.getElementById("planet-body-type").textContent =
    p.type;

  document.getElementById("planet-temp").textContent =
    p.avgTemp + "°C";

  document.getElementById("planet-escape").textContent =
    p.escape + " m/s";

  document.getElementById("planet-perihelion").textContent =
    p.perihelion.toLocaleString() + " km";

  document.getElementById("planet-aphelion").textContent =
    p.aphelion.toLocaleString() + " km";

  document.getElementById("planet-eccentricity").textContent =
    p.eccentricity;

  document.getElementById("planet-inclination").textContent =
    p.inclination + "°";

  document.getElementById("planet-axial-tilt").textContent =
    p.axialTilt + "°";
}
