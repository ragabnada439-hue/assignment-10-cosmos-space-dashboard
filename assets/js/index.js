(() => {
  "use strict";

  const planets = {
    mercury: {
      name: "Mercury",
      image: "mercury.png",
      color: "#eab308",
      description:
        "Mercury is the smallest planet in our solar system and the closest to the Sun. Its surface is heavily cratered, much like Earth's Moon, and it has extreme temperature swings.",
      distance: "57.9M km",
      radius: "2,440 km",
      mass: "3.30 × 10²³ kg",
      density: "5.43 g/cm³",
      orbitalPeriod: "88 days",
      rotation: "58.6 days",
      moons: "0",
      gravity: "3.7 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      volume: "6.08 × 10¹⁰ km³",
      perihelion: "46.0M km",
      aphelion: "69.8M km",
      eccentricity: "0.2056",
      inclination: "7.00°",
      axialTilt: "0.03°",
      temperature: "167°C",
      escape: "4.25 km/s",
      facts: [
        "The smallest planet in the solar system",
        "Has the shortest orbit around the Sun",
        "A year lasts only 88 Earth days",
        "Its surface is covered with impact craters",
      ],
    },
    venus: {
      name: "Venus",
      image: "venus.png",
      color: "#f97316",
      description:
        "Venus is the second planet from the Sun. Its thick atmosphere traps heat in a runaway greenhouse effect, making it the hottest planet in our solar system.",
      distance: "108.2M km",
      radius: "6,052 km",
      mass: "4.87 × 10²⁴ kg",
      density: "5.24 g/cm³",
      orbitalPeriod: "225 days",
      rotation: "243 days",
      moons: "0",
      gravity: "8.87 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      volume: "9.28 × 10¹¹ km³",
      perihelion: "107.5M km",
      aphelion: "108.9M km",
      eccentricity: "0.0068",
      inclination: "3.39°",
      axialTilt: "177.36°",
      temperature: "464°C",
      escape: "10.36 km/s",
      facts: [
        "The hottest planet in the solar system",
        "Rotates in the opposite direction to most planets",
        "Its atmosphere is mostly carbon dioxide",
        "A day on Venus is longer than its year",
      ],
    },
    earth: {
      name: "Earth",
      image: "earth.png",
      color: "#3b82f6",
      description:
        "Earth is the third planet from the Sun and the only astronomical object known to harbor life. About 29% of Earth's surface is land consisting of continents and islands. The remaining 71% is covered with water, mostly by oceans, seas, gulfs, and other salt-water bodies, but also by lakes, rivers, and other fresh water, which together constitute the hydrosphere.",
      distance: "149.6M km",
      radius: "6,371 km",
      mass: "5.97 × 10²⁴ kg",
      density: "5.51 g/cm³",
      orbitalPeriod: "365.25 days",
      rotation: "24 hours",
      moons: "1",
      gravity: "9.8 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      volume: "1.08 × 10¹² km³",
      perihelion: "147.1M km",
      aphelion: "152.1M km",
      eccentricity: "0.0167",
      inclination: "0.00°",
      axialTilt: "23.44°",
      temperature: "15°C",
      escape: "11.2 km/s",
      facts: [
        "Only known planet with liquid water",
        "Atmosphere contains 78% nitrogen",
        "Magnetic field protects from solar wind",
        "Formed 4.54 billion years ago",
      ],
    },
    mars: {
      name: "Mars",
      image: "mars.png",
      color: "#ef4444",
      description:
        "Mars is a cold desert world and the fourth planet from the Sun. Its reddish color comes from iron minerals in the soil, and it is home to the largest volcano and canyon in the solar system.",
      distance: "227.9M km",
      radius: "3,390 km",
      mass: "6.42 × 10²³ kg",
      density: "3.93 g/cm³",
      orbitalPeriod: "687 days",
      rotation: "24.6 hours",
      moons: "2",
      gravity: "3.71 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      volume: "1.63 × 10¹¹ km³",
      perihelion: "206.6M km",
      aphelion: "249.2M km",
      eccentricity: "0.0934",
      inclination: "1.85°",
      axialTilt: "25.19°",
      temperature: "-65°C",
      escape: "5.03 km/s",
      facts: [
        "Known as the Red Planet",
        "Home to Olympus Mons, the largest volcano",
        "Has two small moons, Phobos and Deimos",
        "Evidence shows liquid water once flowed on its surface",
      ],
    },
    jupiter: {
      name: "Jupiter",
      image: "jupiter.png",
      color: "#fb923c",
      description:
        "Jupiter is the largest planet in our solar system. This gas giant is known for its Great Red Spot, a storm that has raged for centuries, and its many diverse moons.",
      distance: "778.6M km",
      radius: "69,911 km",
      mass: "1.90 × 10²⁷ kg",
      density: "1.33 g/cm³",
      orbitalPeriod: "11.86 years",
      rotation: "9.9 hours",
      moons: "95",
      gravity: "24.79 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      volume: "1.43 × 10¹⁵ km³",
      perihelion: "740.5M km",
      aphelion: "816.6M km",
      eccentricity: "0.0489",
      inclination: "1.30°",
      axialTilt: "3.13°",
      temperature: "-110°C",
      escape: "59.5 km/s",
      facts: [
        "The largest planet in our solar system",
        "Its Great Red Spot is a giant persistent storm",
        "Has a faint ring system",
        "Ganymede, its largest moon, is bigger than Mercury",
      ],
    },
    saturn: {
      name: "Saturn",
      image: "saturn.png",
      color: "#facc15",
      description:
        "Saturn is the sixth planet from the Sun and is famous for its spectacular rings. It is a gas giant made mostly of hydrogen and helium, with dozens of known moons.",
      distance: "1.43B km",
      radius: "58,232 km",
      mass: "5.68 × 10²⁶ kg",
      density: "0.69 g/cm³",
      orbitalPeriod: "29.45 years",
      rotation: "10.7 hours",
      moons: "146",
      gravity: "10.44 m/s²",
      discoverer: "Known since antiquity",
      discoveryDate: "Ancient",
      volume: "8.27 × 10¹⁴ km³",
      perihelion: "1.35B km",
      aphelion: "1.51B km",
      eccentricity: "0.0565",
      inclination: "2.49°",
      axialTilt: "26.73°",
      temperature: "-140°C",
      escape: "35.5 km/s",
      facts: [
        "Its rings are made mostly of ice and rock",
        "The least dense planet in the solar system",
        "Has a hexagon-shaped jet stream at its north pole",
        "Moon Titan has lakes of liquid methane",
      ],
    },
    uranus: {
      name: "Uranus",
      image: "uranus.png",
      color: "#06b6d4",
      description:
        "Uranus is an ice giant with a blue-green color caused by methane in its atmosphere. It rotates on its side, likely due to a massive collision early in its history.",
      distance: "2.87B km",
      radius: "25,362 km",
      mass: "8.68 × 10²⁵ kg",
      density: "1.27 g/cm³",
      orbitalPeriod: "84 years",
      rotation: "17.2 hours",
      moons: "28",
      gravity: "8.69 m/s²",
      discoverer: "William Herschel",
      discoveryDate: "1781",
      volume: "6.83 × 10¹³ km³",
      perihelion: "2.74B km",
      aphelion: "3.00B km",
      eccentricity: "0.0463",
      inclination: "0.77°",
      axialTilt: "97.77°",
      temperature: "-195°C",
      escape: "21.3 km/s",
      facts: [
        "Rotates almost completely on its side",
        "Has a faint system of 13 known rings",
        "Methane gives the planet its blue-green color",
        "Experiences seasons that last about 21 years",
      ],
    },
    neptune: {
      name: "Neptune",
      image: "neptune.png",
      color: "#2563eb",
      description:
        "Neptune is the most distant planet from the Sun. This dark, cold ice giant has supersonic winds and a deep blue color, and it takes 165 Earth years to complete an orbit.",
      distance: "4.50B km",
      radius: "24,622 km",
      mass: "1.02 × 10²⁶ kg",
      density: "1.64 g/cm³",
      orbitalPeriod: "164.8 years",
      rotation: "16.1 hours",
      moons: "16",
      gravity: "11.15 m/s²",
      discoverer: "Johann Galle",
      discoveryDate: "1846",
      volume: "6.25 × 10¹³ km³",
      perihelion: "4.46B km",
      aphelion: "4.54B km",
      eccentricity: "0.0095",
      inclination: "1.77°",
      axialTilt: "28.32°",
      temperature: "-200°C",
      escape: "23.5 km/s",
      facts: [
        "The most distant planet from the Sun",
        "Has the fastest winds in the solar system",
        "One year lasts nearly 165 Earth years",
        "Its largest moon, Triton, orbits backwards",
      ],
    },
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) =>
    Array.from(root.querySelectorAll(selector));
  const placeholderImage = "./assets/images/placeholder.webp";
  const storageKey = "cosmos-dashboard-favorites";
  let apodController;
  let livePlanets = new Map();
  let selectedPlanetId = "earth";

  const planetColors = {
    mercury: "#eab308",
    venus: "#f97316",
    earth: "#3b82f6",
    mars: "#ef4444",
    jupiter: "#fb923c",
    saturn: "#facc15",
    uranus: "#06b6d4",
    neptune: "#2563eb",
  };

  const sampleLaunches = [
    {
      name: "Falcon 9 | Sample Mission",
      net: "",
      status: { abbrev: "TBC" },
      launch_service_provider: { name: "SpaceX" },
      rocket: { configuration: { name: "Falcon 9" } },
      pad: {
        location: {
          name: "Launch site to be announced",
          country: { name: "USA" },
        },
      },
      mission: { description: "Sample card; live launch data is unavailable." },
    },
    {
      name: "Electron | Sample Mission",
      net: "",
      status: { abbrev: "TBC" },
      launch_service_provider: { name: "Rocket Lab" },
      rocket: { configuration: { name: "Electron" } },
      pad: {
        location: {
          name: "Launch site to be announced",
          country: { name: "New Zealand" },
        },
      },
    },
    {
      name: "Ariane 6 | Sample Mission",
      net: "",
      status: { abbrev: "TBC" },
      launch_service_provider: { name: "Arianespace" },
      rocket: { configuration: { name: "Ariane 6" } },
      pad: {
        location: {
          name: "Launch site to be announced",
          country: { name: "France" },
        },
      },
    },
  ];

  function readFavorites() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return {
        planets: Array.isArray(saved.planets) ? saved.planets : [],
        launches: Array.isArray(saved.launches) ? saved.launches : [],
      };
    } catch (error) {
      console.warn("Could not read saved COSMOS favorites.", error);
      return { planets: [], launches: [] };
    }
  }

  let favorites = readFavorites();

  function saveFavorites() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(favorites));
    } catch (error) {
      console.warn("Could not save COSMOS favorites.", error);
    }
  }

  function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  }

  function formatDate(dateString, options = {}) {
    const date = new Date(`${dateString}T00:00:00Z`);
    if (Number.isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
      ...options,
    }).format(date);
  }

  function setApodStatus(message, isError = false) {
    let status = $("#apod-status");
    if (!status) {
      status = document.createElement("p");
      status.id = "apod-status";
      status.className = "text-sm mt-3";
      status.setAttribute("role", "status");
      const details = $("#apod-title")?.closest(".bg-slate-800\\/50");
      if (details) details.prepend(status);
    }
    status.classList.toggle("text-red-300", isError);
    status.classList.toggle("text-slate-400", !isError);
    status.textContent = message;
    status.hidden = !message;
  }

  function updateApodDateLabel(dateString) {
    const inputLabel = $(".date-input-wrapper span");
    if (inputLabel) inputLabel.textContent = formatDate(dateString);
    const headingDate = $("#apod-date");
    if (headingDate) {
      headingDate.textContent = `Astronomy Picture of the Day - ${formatDate(dateString, {
        month: "long",
      })}`;
    }
  }

  function showApodFallback(dateString, message) {
    const image = $("#apod-image");
    const frame = $("#apod-video");
    if (frame) frame.remove();
    if (image) {
      image.hidden = false;
      image.src = placeholderImage;
      image.alt = "Astronomy Picture of the Day is unavailable";
    }
    setText("apod-title", "Astronomy Picture Unavailable");
    setText("apod-date-detail", dateString);
    setText("apod-date-info", dateString);
    setText("apod-media-type", "Unavailable");
    setText(
      "apod-explanation",
      "NASA's Astronomy Picture of the Day could not be loaded. Please try again in a moment."
    );
    setText("apod-copyright", "");
    setApodStatus(message, true);
  }

  async function loadApod(dateString) {
    if (!dateString) {
      setApodStatus("Choose a date to load its astronomy picture.", true);
      return;
    }

    if (apodController) apodController.abort();
    apodController = new AbortController();
    const currentController = apodController;
    updateApodDateLabel(dateString);
    setApodStatus("Loading NASA's Astronomy Picture of the Day...");
    const loading = $("#apod-loading");
    if (loading) loading.hidden = false;

    try {
      const endpoint = new URL("https://api.nasa.gov/planetary/apod");
      endpoint.searchParams.set("api_key", "DEMO_KEY");
      endpoint.searchParams.set("date", dateString);
      const response = await fetch(endpoint, { signal: currentController.signal });
      if (!response.ok) {
        throw new Error(`NASA APOD returned HTTP ${response.status}.`);
      }

      const apod = await response.json();
      if (!apod || !apod.title || !apod.date) {
        throw new Error("NASA APOD returned incomplete picture data.");
      }

      setText("apod-title", apod.title);
      setText("apod-date-detail", apod.date);
      setText("apod-date-info", apod.date);
      setText("apod-media-type", apod.media_type === "video" ? "Video" : "Image");
      setText("apod-explanation", apod.explanation || "No description is available.");
      setText("apod-copyright", apod.copyright ? `© ${apod.copyright}` : "");
      updateApodDateLabel(apod.date);

      const image = $("#apod-image");
      const oldFrame = $("#apod-video");
      if (oldFrame) oldFrame.remove();
      if (image) {
        image.hidden = false;
        image.alt = apod.title;
        image.src = apod.media_type === "image" ? apod.url : placeholderImage;
        image.onerror = () => {
          image.onerror = null;
          image.src = placeholderImage;
          setApodStatus("The picture could not be displayed; NASA's description is still available.", true);
        };
      }

      if (apod.media_type === "video" && apod.url) {
        const videoUrl = new URL(apod.url);
        const trustedHosts = [
          "youtube.com",
          "www.youtube.com",
          "youtube-nocookie.com",
          "www.youtube-nocookie.com",
        ];
        if (videoUrl.protocol === "https:" && trustedHosts.includes(videoUrl.hostname)) {
          const frame = document.createElement("iframe");
          frame.id = "apod-video";
          frame.className = "absolute inset-0 h-full w-full";
          frame.src = videoUrl.href;
          frame.title = apod.title;
          frame.allowFullscreen = true;
          frame.referrerPolicy = "strict-origin-when-cross-origin";
          $("#apod-image-container")?.prepend(frame);
          if (image) image.hidden = true;
        }
      }

      const fullResolutionButton = $("#apod-full-resolution-btn");
      if (fullResolutionButton) {
        fullResolutionButton.disabled = !apod.hdurl && !apod.url;
        fullResolutionButton.dataset.imageUrl = apod.hdurl || apod.url || "";
      }
      setApodStatus("");
    } catch (error) {
      if (error.name === "AbortError") return;
      console.error("Could not load NASA's Astronomy Picture of the Day.", error);
      showApodFallback(
        dateString,
        "NASA's APOD service is unavailable right now. Check your connection and try again."
      );
    } finally {
      if (currentController === apodController && loading) loading.hidden = true;
    }
  }

  function setPlanetFavoriteButton(planetId) {
    const button = $("#planet-favorite-btn");
    if (!button) return;
    const isFavorite = favorites.planets.includes(planetId);
    button.setAttribute("aria-pressed", String(isFavorite));
    button.setAttribute(
      "aria-label",
      isFavorite ? "Remove planet from favorites" : "Add planet to favorites"
    );
    const icon = $("i", button);
    if (icon) {
      icon.classList.toggle("fas", isFavorite);
      icon.classList.toggle("far", !isFavorite);
      icon.classList.toggle("text-red-400", isFavorite);
    }
  }

  function renderPlanet(planetId) {
    const planet = planets[planetId];
    if (!planet) return;
    selectedPlanetId = planetId;

    const body = livePlanets.get(planetId);
    const mass = body?.mass
      ? `${body.mass.massValue} × 10^${body.mass.massExponent} kg`
      : planet.mass;
    const volume = body?.vol
      ? `${body.vol.volValue} × 10^${body.vol.volExponent} km³`
      : planet.volume;
    const orbitalValues = body
      ? {
          description: body.description || planet.description,
          distance: `${(body.semimajorAxis / 1e6).toFixed(1)}M km`,
          radius: body.meanRadius ? `${body.meanRadius.toFixed(0)} km` : "N/A",
          mass,
          density: body.density ? `${body.density.toFixed(2)} g/cm³` : "N/A",
          orbitalPeriod: body.sideralOrbit
            ? `${body.sideralOrbit.toFixed(2)} days`
            : "N/A",
          rotation: body.sideralRotation
            ? `${body.sideralRotation.toFixed(2)} hours`
            : "N/A",
          moons: String(body.moons?.length || 0),
          gravity: body.gravity ? `${body.gravity.toFixed(2)} m/s²` : "N/A",
          discoverer: body.discoveredBy || "Known since antiquity",
          discoveryDate: body.discoveryDate || "Ancient times",
          bodyType: body.bodyType || "Planet",
          volume,
          perihelion: body.perihelion
            ? `${(body.perihelion / 1e6).toFixed(1)}M km`
            : "N/A",
          aphelion: body.aphelion
            ? `${(body.aphelion / 1e6).toFixed(1)}M km`
            : "N/A",
          eccentricity: body.eccentricity
            ? body.eccentricity.toFixed(5)
            : "N/A",
          inclination: body.inclination
            ? `${body.inclination.toFixed(2)}°`
            : "N/A",
          axialTilt: body.axialTilt ? `${body.axialTilt.toFixed(2)}°` : "N/A",
          temperature: body.avgTemp ? `${body.avgTemp}°C` : "N/A",
          escape: body.escape ? `${(body.escape / 1000).toFixed(2)} km/s` : "N/A",
          facts: [
            `Mass: ${mass.replace(" kg", "")}`,
            `Surface gravity: ${body.gravity ? body.gravity.toFixed(2) : "N/A"} m/s²`,
            `Density: ${body.density ? body.density.toFixed(4) : "N/A"} g/cm³`,
            `Axial tilt: ${body.axialTilt ? body.axialTilt.toFixed(4) : "N/A"}°`,
          ],
        }
      : planet;

    const image = $("#planet-detail-image");
    if (image) {
      image.src = `./assets/images/${planet.image}`;
      image.alt = `${planet.name} planet`;
    }
    setText("planet-detail-name", planet.name);
    setText("planet-detail-description", orbitalValues.description);
    setText("planet-distance", orbitalValues.distance);
    setText("planet-radius", orbitalValues.radius);
    setText("planet-mass", orbitalValues.mass);
    setText("planet-density", orbitalValues.density);
    setText("planet-orbital-period", orbitalValues.orbitalPeriod);
    setText("planet-rotation", orbitalValues.rotation);
    setText("planet-moons", orbitalValues.moons);
    setText("planet-gravity", orbitalValues.gravity);
    setText("planet-discoverer", orbitalValues.discoverer);
    setText("planet-discovery-date", orbitalValues.discoveryDate);
    setText("planet-body-type", orbitalValues.bodyType || "Planet");
    setText("planet-volume", orbitalValues.volume);
    setText("planet-perihelion", orbitalValues.perihelion);
    setText("planet-aphelion", orbitalValues.aphelion);
    setText("planet-eccentricity", orbitalValues.eccentricity);
    setText("planet-inclination", orbitalValues.inclination);
    setText("planet-axial-tilt", orbitalValues.axialTilt);
    setText("planet-temp", orbitalValues.temperature);
    setText("planet-escape", orbitalValues.escape);

    const facts = $("#planet-facts");
    if (facts) {
      facts.replaceChildren(
        ...orbitalValues.facts.map((fact) => {
          const item = document.createElement("li");
          item.className = "flex items-start";
          const icon = document.createElement("i");
          icon.className = "fas fa-check text-green-400 mt-1 mr-2";
          const text = document.createElement("span");
          text.className = "text-slate-300";
          text.textContent = fact;
          item.append(icon, text);
          return item;
        })
      );
    }

    $$(".planet-card").forEach((card) => {
      const selected = card.dataset.planetId === planetId;
      card.setAttribute("aria-pressed", String(selected));
      card.style.boxShadow = selected
        ? `0 0 0 1px ${planetColors[planetId]}`
        : "";
    });
    setPlanetFavoriteButton(planetId);

    const learnMore = $("#planet-learn-more-btn");
    if (learnMore) {
      learnMore.dataset.url = `https://science.nasa.gov/${planetId}/`;
      learnMore.setAttribute("aria-label", `Learn more about ${planet.name}`);
    }
  }

  function renderPlanetComparison(bodies) {
    const tableBody = $("#planet-comparison-tbody");
    const earth = bodies.find((body) => body.englishName.toLowerCase() === "earth");
    const earthMass = earth?.mass
      ? earth.mass.massValue * 10 ** earth.mass.massExponent
      : 1;
    if (!tableBody || !earthMass) return;

    const rows = bodies.map((body) => {
      const id = body.englishName.toLowerCase();
      const row = document.createElement("tr");
      row.className =
        id === "earth"
          ? "hover:bg-slate-800/30 transition-colors bg-blue-500/5"
          : "hover:bg-slate-800/30 transition-colors";

      const planetCell = document.createElement("td");
      planetCell.className =
        "px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10";
      const nameWrap = document.createElement("div");
      nameWrap.className = "flex items-center space-x-2 md:space-x-3";
      const swatch = document.createElement("div");
      swatch.className =
        "w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0";
      swatch.style.backgroundColor = planetColors[id] || "#64748b";
      const name = document.createElement("span");
      name.className =
        "font-semibold text-sm md:text-base whitespace-nowrap";
      name.textContent = body.englishName;
      nameWrap.append(swatch, name);
      planetCell.append(nameWrap);
      row.append(planetCell);

      const mass = body.mass
        ? body.mass.massValue * 10 ** body.mass.massExponent
        : 0;
      const orbit =
        body.sideralOrbit > 365
          ? `${(body.sideralOrbit / 365.25).toFixed(1)} years`
          : `${Math.round(body.sideralOrbit)} days`;
      const values = [
        (body.semimajorAxis / 149597870.7).toFixed(2),
        Math.round(body.meanRadius * 2).toLocaleString("en-US"),
        (mass / earthMass).toFixed(3),
        orbit,
        String(body.moons?.length || 0),
      ];

      values.forEach((value) => {
        const cell = document.createElement("td");
        cell.className =
          "px-4 md:px-6 py-3 md:py-4 text-slate-300 text-sm md:text-base whitespace-nowrap";
        cell.textContent = value;
        row.append(cell);
      });

      const typeCell = document.createElement("td");
      typeCell.className = "px-4 md:px-6 py-3 md:py-4 whitespace-nowrap";
      const type = body.type || "Terrestrial";
      const badge = document.createElement("span");
      badge.className =
        type === "Gas Giant"
          ? "px-2 py-1 rounded text-xs bg-purple-500/50 text-purple-200"
          : type === "Ice Giant"
            ? "px-2 py-1 rounded text-xs bg-blue-500/50 text-blue-200"
            : "px-2 py-1 rounded text-xs bg-orange-500/50 text-orange-200";
      badge.textContent = type;
      typeCell.append(badge);
      row.append(typeCell);
      return row;
    });

    tableBody.replaceChildren(...rows);
  }

  async function loadPlanets() {
    try {
      const response = await fetch(
        "https://solar-system-opendata-proxy.vercel.app/api/planets"
      );
      if (!response.ok) {
        throw new Error(`Planet data service returned HTTP ${response.status}.`);
      }

      const data = await response.json();
      const bodies = Array.isArray(data.bodies)
        ? data.bodies.filter(
            (body) =>
              body.isPlanet &&
              planets[body.englishName?.toLowerCase()]
          )
        : [];
      if (bodies.length !== Object.keys(planets).length) {
        throw new Error("Planet data service returned incomplete planet data.");
      }

      livePlanets = new Map(
        bodies.map((body) => [body.englishName.toLowerCase(), body])
      );
      const grid = $("#planets-grid");
      bodies.forEach((body) => {
        const id = body.englishName.toLowerCase();
        const card = $(`.planet-card[data-planet-id="${id}"]`);
        if (card) {
          const distance = $("p", card);
          if (distance) {
            distance.textContent = `${(
              body.semimajorAxis / 149597870.7
            ).toFixed(2)} AU`;
          }
          grid?.append(card);
        }
      });

      renderPlanetComparison(bodies);
      renderPlanet(selectedPlanetId);
    } catch (error) {
      console.error("Could not load live planet data.", error);
    }
  }

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      };
      return entities[character];
    });
  }

  function secureUrl(value) {
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : "";
    } catch (error) {
      return "";
    }
  }

  function launchStatus(launch) {
    const abbrev = launch.status?.abbrev || "TBD";
    const styles = {
      Go: {
        featured: "bg-green-500/20 text-green-400",
        card: "bg-green-500/90",
      },
      Success: {
        featured: "bg-green-500/20 text-green-400",
        card: "bg-green-500/90",
      },
      TBD: {
        featured: "bg-yellow-500/50 text-yellow-200",
        card: "bg-yellow-500/90",
      },
      TBC: {
        featured: "bg-yellow-500/50 text-yellow-200",
        card: "bg-yellow-500/90",
      },
      Hold: {
        featured: "bg-red-500/50 text-red-200",
        card: "bg-red-500/50",
      },
    };
    return {
      abbrev,
      ...(styles[abbrev] || {
        featured: "bg-blue-500/20 text-blue-400",
        card: "bg-blue-500/90",
      }),
    };
  }

  function launchDateParts(launch) {
    const date = new Date(launch.net);
    if (Number.isNaN(date.getTime())) {
      return { date: "Date to be announced", time: "TBD" };
    }
    return {
      date: date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }),
      longDate: date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      }),
      time: `${date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "UTC",
      })} UTC`,
      timestamp: date.getTime(),
    };
  }

  function featuredLaunchMarkup(launch) {
    const { abbrev, featured: featuredStatusClass } = launchStatus(launch);
    const dates = launchDateParts(launch);
    const provider = launch.launch_service_provider?.name || "Unknown";
    const rocket = launch.rocket?.configuration?.name || "N/A";
    const location = launch.pad?.location?.name || "Unknown";
    const country = launch.pad?.location?.country?.name || "Unknown";
    const description =
      launch.mission?.description ||
      "Mission details will be available closer to launch date.";
    const imageUrl = secureUrl(
      launch.image?.image_url ||
        launch.rocket?.configuration?.image_url ||
        ""
    );
    const detailUrl = secureUrl(launch.url);
    const daysUntil = dates.timestamp
      ? Math.ceil((dates.timestamp - Date.now()) / 86400000)
      : 0;

    return `
      <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
        <div class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
          <div class="flex flex-col justify-between">
            <div>
              <div class="flex items-center gap-3 mb-4">
                <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2"><i class="fas fa-star"></i>Featured Launch</span>
                <span class="px-4 py-1.5 ${featuredStatusClass} rounded-full text-sm font-semibold">${escapeHtml(abbrev)}</span>
              </div>
              <h3 class="text-3xl font-bold mb-3 leading-tight">${escapeHtml(launch.name || "Upcoming Launch")}</h3>
              <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                <div class="flex items-center gap-2"><i class="fas fa-building"></i><span>${escapeHtml(provider)}</span></div>
                <div class="flex items-center gap-2"><i class="fas fa-rocket"></i><span>${escapeHtml(rocket)}</span></div>
              </div>
              ${daysUntil > 0 ? `<div class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6"><i class="fas fa-clock text-2xl text-blue-400"></i><div><p class="text-2xl font-bold text-blue-400">${daysUntil}</p><p class="text-xs text-slate-400">Days Until Launch</p></div></div>` : ""}
              <div class="grid xl:grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-900/50 rounded-xl p-4"><p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-calendar"></i>Launch Date</p><p class="font-semibold">${escapeHtml(dates.longDate || dates.date)}</p></div>
                <div class="bg-slate-900/50 rounded-xl p-4"><p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-clock"></i>Launch Time</p><p class="font-semibold">${escapeHtml(dates.time)}</p></div>
                <div class="bg-slate-900/50 rounded-xl p-4"><p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-map-marker-alt"></i>Location</p><p class="font-semibold text-sm">${escapeHtml(location)}</p></div>
                <div class="bg-slate-900/50 rounded-xl p-4"><p class="text-xs text-slate-400 mb-1 flex items-center gap-2"><i class="fas fa-globe"></i>Country</p><p class="font-semibold">${escapeHtml(country)}</p></div>
              </div>
              <p class="text-slate-300 leading-relaxed mb-6">${escapeHtml(description)}</p>
            </div>
            <div class="flex flex-col md:flex-row gap-3">
              <button class="launch-details flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2" data-url="${escapeHtml(detailUrl)}" ${detailUrl ? "" : "disabled"}><i class="fas fa-info-circle"></i>View Full Details</button>
              <div class="icons self-end md:self-center">
                <button class="launch-favorite px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors" data-launch-name="${escapeHtml(launch.name)}"><i class="far fa-heart"></i></button>
                <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors" aria-label="Launch notification"><i class="fas fa-bell"></i></button>
              </div>
            </div>
          </div>
          <div class="relative">
            ${imageUrl
              ? `<div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50"><img src="${escapeHtml(imageUrl)}" alt="${escapeHtml(launch.name)}" class="w-full h-full object-cover" /><div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div></div>`
              : `<div class="flex items-center justify-center h-full min-h-[400px] bg-slate-900/50 rounded-2xl"><div class="text-center"><i class="fas fa-rocket text-6xl text-slate-700 mb-4"></i><p class="text-slate-500">No image available</p></div></div>`}
          </div>
        </div>
      </div>`;
  }

  function launchCardMarkup(launch) {
    const { abbrev, card: cardStatusClass } = launchStatus(launch);
    const dates = launchDateParts(launch);
    const imageUrl = secureUrl(launch.image?.thumbnail_url || "");
    const provider = launch.launch_service_provider?.name || "Unknown";
    const rocket = launch.rocket?.configuration?.name || "N/A";
    const location = launch.pad?.location?.name || "Unknown";
    const detailUrl = secureUrl(launch.url);
    const launchName = escapeHtml(launch.name || "Upcoming Launch");
    const image = imageUrl
      ? `<div class="relative h-48 overflow-hidden bg-slate-900/50"><img src="${escapeHtml(imageUrl)}" alt="${launchName}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" /><div class="absolute top-3 right-3"><span class="px-3 py-1 ${cardStatusClass} text-white backdrop-blur-sm rounded-full text-xs font-semibold">${escapeHtml(abbrev)}</span></div></div>`
      : `<div class="relative h-48 bg-slate-900/50 flex items-center justify-center"><i class="fas fa-rocket text-5xl text-slate-700"></i><div class="absolute top-3 right-3"><span class="px-3 py-1 ${cardStatusClass} text-white backdrop-blur-sm rounded-full text-xs font-semibold">${escapeHtml(abbrev)}</span></div></div>`;

    return `
      <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
        ${image}
        <div class="p-5">
          <div class="mb-3"><h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">${launchName}</h4><p class="text-sm text-slate-400 flex items-center gap-2"><i class="fas fa-building text-xs"></i>${escapeHtml(provider)}</p></div>
          <div class="space-y-2 mb-4">
            <div class="flex items-center gap-2 text-sm"><i class="fas fa-calendar text-slate-500 w-4"></i><span class="text-slate-300">${escapeHtml(dates.date)}</span></div>
            <div class="flex items-center gap-2 text-sm"><i class="fas fa-clock text-slate-500 w-4"></i><span class="text-slate-300">${escapeHtml(dates.time)}</span></div>
            <div class="flex items-center gap-2 text-sm"><i class="fas fa-rocket text-slate-500 w-4"></i><span class="text-slate-300">${escapeHtml(rocket)}</span></div>
            <div class="flex items-center gap-2 text-sm"><i class="fas fa-map-marker-alt text-slate-500 w-4"></i><span class="text-slate-300 line-clamp-1">${escapeHtml(location)}</span></div>
          </div>
          <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
            <button class="launch-details flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold" data-url="${escapeHtml(detailUrl)}" ${detailUrl ? "" : "disabled"}>Details</button>
            <button class="launch-favorite px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors" data-launch-name="${escapeHtml(launch.name)}" aria-label="Add launch to favorites"><i class="far fa-heart"></i></button>
          </div>
        </div>
      </div>`;
  }

  function renderLaunches(launches) {
    const featured = $("#featured-launch");
    const grid = $("#launches-grid");
    if (!featured || !grid || launches.length === 0) return;

    featured.replaceChildren();
    featured.insertAdjacentHTML(
      "beforeend",
      featuredLaunchMarkup(launches[0])
    );
    grid.innerHTML = launches.slice(1, 10).map(launchCardMarkup).join("");
    const subtitle = $("#launches > div > div p");
    if (subtitle) {
      subtitle.textContent = "Real-time tracking of the next missions to space";
      subtitle.removeAttribute("title");
    }
    setText(
      "launches-count",
      `${launches.length} Launches`
    );
    setText("launches-count-mobile", String(launches.length));

    $$("#featured-launch img, #launches-grid img").forEach((image) => {
      image.addEventListener(
        "error",
        () => {
          image.src = "./assets/images/launch-placeholder.png";
        },
        { once: true }
      );
    });
    bindLaunchFavorites();
  }

  async function loadUpcomingLaunches() {
    const featured = $("#featured-launch");
    const grid = $("#launches-grid");
    if (!featured || !grid) return;

    renderLaunches(sampleLaunches);

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 7000);
    try {
      const response = await fetch(
        "https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10",
        { signal: controller.signal }
      );
      if (!response.ok) {
        throw new Error(`Launch data service returned HTTP ${response.status}.`);
      }

      const data = await response.json();
      if (!Array.isArray(data.results)) {
        throw new Error("Launch data service returned an invalid response.");
      }
      const launches = data.results.slice(0, 10);
      if (launches.length === 0) {
        renderLaunches(sampleLaunches);
        return;
      }

      renderLaunches(launches);
    } catch (error) {
      console.error("Could not load upcoming launch data.", error);
      renderLaunches(sampleLaunches);
    } finally {
      window.clearTimeout(timeout);
    }
  }

  function bindLaunchFavorites() {
    $$("#featured-launch .icons button, #launches-grid button").forEach(
      (button) => {
        const launchCard = button.closest("#featured-launch, #launches-grid");
        const title =
          button.dataset.launchName ||
          $("h3", launchCard)?.textContent.trim() ||
          $("h4", button.closest("#launches-grid .group"))?.textContent.trim();
        if (!title || !button.querySelector(".fa-heart")) return;

        const isFavorite = favorites.launches.includes(title);
        button.setAttribute("aria-pressed", String(isFavorite));
        button.setAttribute(
          "aria-label",
          isFavorite ? "Remove launch from favorites" : "Add launch to favorites"
        );
        if (isFavorite) {
          const icon = $("i", button);
          icon?.classList.replace("far", "fas");
          icon?.classList.add("text-red-400");
        }
        button.addEventListener("click", () => {
          toggleFavorite("launches", title);
          const favorite = favorites.launches.includes(title);
          button.setAttribute("aria-pressed", String(favorite));
          button.setAttribute(
            "aria-label",
            favorite ? "Remove launch from favorites" : "Add launch to favorites"
          );
          const icon = $("i", button);
          icon?.classList.toggle("fas", favorite);
          icon?.classList.toggle("far", !favorite);
          icon?.classList.toggle("text-red-400", favorite);
        });
      }
    );
  }

  function toggleFavorite(group, value) {
    const list = favorites[group];
    const index = list.indexOf(value);
    if (index === -1) list.push(value);
    else list.splice(index, 1);
    saveFavorites();
  }

  function initializeNavigation() {
    const sidebar = $("#sidebar");
    const toggle = $("#sidebar-toggle");

    function showSection(sectionId, addToHistory = false) {
      const section = document.getElementById(sectionId);
      if (!section?.classList.contains("app-section")) return;

      $$(".app-section").forEach((item) => {
        item.hidden = item !== section;
      });

      $$(".nav-link").forEach((link) => {
        const isActive = link.dataset.section === sectionId;
        link.classList.toggle("bg-blue-500/10", isActive);
        link.classList.toggle("text-blue-400", isActive);
        link.classList.toggle("text-slate-300", !isActive);
        if (isActive) link.setAttribute("aria-current", "page");
        else link.removeAttribute("aria-current");
      });

      sidebar?.classList.remove("sidebar-mobile-open");
      toggle?.setAttribute("aria-expanded", "false");

      if (addToHistory) {
        window.history.pushState(null, "", `#${sectionId}`);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    toggle?.addEventListener("click", () => {
      sidebar?.classList.toggle("sidebar-mobile-open");
      toggle.setAttribute(
        "aria-expanded",
        String(sidebar?.classList.contains("sidebar-mobile-open") || false)
      );
    });

    $$(".nav-link").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showSection(link.dataset.section, true);
      });
    });

    window.addEventListener("popstate", () => {
      showSection(window.location.hash.slice(1) || "today-in-space");
    });

    const requestedSection = window.location.hash.slice(1);
    showSection(
      $$(".app-section").some((section) => section.id === requestedSection)
        ? requestedSection
        : "today-in-space"
    );

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        sidebar?.classList.remove("sidebar-mobile-open");
        toggle?.setAttribute("aria-expanded", "false");
      }
    });
  }

  function initialize() {
    initializeNavigation();

    const dateInput = $("#apod-date-input");
    if (dateInput) {
      const today = new Date().toISOString().slice(0, 10);
      dateInput.max = today;
      dateInput.value = today;
      updateApodDateLabel(dateInput.value);
      $("#load-date-btn")?.addEventListener("click", () => loadApod(dateInput.value));
      $("#today-apod-btn")?.addEventListener("click", () => {
        dateInput.value = today;
        loadApod(today);
      });
      dateInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") loadApod(dateInput.value);
      });
      loadApod(dateInput.value);
    }

    $("#apod-full-resolution-btn")?.addEventListener("click", (event) => {
      const url = event.currentTarget.dataset.imageUrl;
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    });

    $$(".planet-card").forEach((card) => {
      const planetId = card.dataset.planetId;
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.addEventListener("click", () => renderPlanet(planetId));
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          renderPlanet(planetId);
        }
      });
    });

    $("#planet-favorite-btn")?.addEventListener("click", () => {
      const currentName = $("#planet-detail-name")?.textContent;
      const planetId = Object.keys(planets).find(
        (id) => planets[id].name === currentName
      );
      if (planetId) {
        toggleFavorite("planets", planetId);
        setPlanetFavoriteButton(planetId);
      }
    });

    $("#planet-learn-more-btn")?.addEventListener("click", (event) => {
      const url = event.currentTarget.dataset.url;
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    });

    const initialPlanet = $(".planet-card[data-planet-id='earth']");
    if (initialPlanet) renderPlanet("earth");

    document.addEventListener("click", (event) => {
      const detailsButton = event.target.closest(".launch-details");
      const url = detailsButton && secureUrl(detailsButton.dataset.url);
      if (url) window.open(url, "_blank", "noopener,noreferrer");
    });

    loadPlanets();
    loadUpcomingLaunches();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    initialize();
  }
})();