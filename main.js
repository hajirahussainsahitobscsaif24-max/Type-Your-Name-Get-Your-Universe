
 // ========================================
 // GET HTML ELEMENTS
 // ========================================

const form = document.getElementById("name-form");
const input = document.getElementById("name-input");
const canvas = document.getElementById("universe");
const ctx = canvas.getContext("2d");

const homeScreen = document.getElementById("home-screen");
const exploreScreen = document.getElementById("explore-screen");
const galleryScreen = document.getElementById("gallery-screen");
const spaceExplorerScreen =
    document.getElementById("space-explorer-screen");

const homeNav = document.getElementById("home-nav");
const exploreNav = document.getElementById("explore-nav");
const galleryNav = document.getElementById("gallery-nav");
const spaceExplorerNav =
    document.getElementById("space-explorer-nav");

const backToHome = document.getElementById("back-to-home");
const backFromGallery = document.getElementById("back-from-gallery");
const backFromSpaceExplorer =
    document.getElementById("back-from-space-explorer");

const planetInfo = document.getElementById("planet-info");
const planetName = document.getElementById("planet-name");
const planetSize = document.getElementById("planet-size");
const planetColor = document.getElementById("planet-color");
const planetDistance = document.getElementById("planet-distance");
const planetMoons = document.getElementById("planet-moons");
const closePlanetInfo = document.getElementById("close-planet-info");

const zoomIn = document.getElementById("zoom-in");
const zoomOut = document.getElementById("zoom-out");
const zoomReset = document.getElementById("zoom-reset");

const saveButton = document.getElementById("save-universe");
const downloadButton = document.getElementById("download-universe");

const savedUniversesContainer =
    document.getElementById("saved-universes");

const planetCardsContainer =
    document.getElementById("planet-cards-container");


// ========================================
// NASA DAILY DISCOVERY ELEMENTS
// ========================================

const nasaLoading = document.getElementById("nasa-loading");
const nasaError = document.getElementById("nasa-error");
const nasaResult = document.getElementById("nasa-result");
const nasaTitle = document.getElementById("nasa-title");
const nasaDate = document.getElementById("nasa-date");
const nasaMedia = document.getElementById("nasa-media");
const nasaExplanation = document.getElementById("nasa-explanation");
const nasaOriginalLink = document.getElementById("nasa-original-link");
const nasaRetry = document.getElementById("nasa-retry");


// ========================================
// NASA SPACE EXPLORER ELEMENTS
// ========================================

const spaceSearchForm =
    document.getElementById("space-search-form");

const spaceSearchInput =
    document.getElementById("space-search-input");

const spaceSearchButton =
    document.getElementById("space-search-button");

const spaceSearchLoading =
    document.getElementById("space-search-loading");

const spaceSearchError =
    document.getElementById("space-search-error");

const spaceSearchEmpty =
    document.getElementById("space-search-empty");

const spaceImageResults =
    document.getElementById("space-image-results");

const spaceLoadMore =
    document.getElementById("space-load-more");

const spaceSuggestions =
    document.querySelectorAll(".space-suggestion");


// Move planet information into Explore screen
exploreScreen.appendChild(planetInfo);


// ========================================
// NASA PLANET IMAGES
// ========================================

const planetImages = {

    Mercury:
        "https://science.nasa.gov/wp-content/uploads/2024/03/pia15162-mercury-basins-messenger-16x9-1.jpg?w=1024",

    Venus:
        "https://science.nasa.gov/wp-content/uploads/2024/03/venus-mariner-10-pia23791-fig2-16x9-1.jpg?w=1024",

    Earth:
        "https://science.nasa.gov/wp-content/uploads/2024/03/blue-marble-apollo-17-16x9-1.jpg?w=1024",

    Mars:
        "https://science.nasa.gov/wp-content/uploads/2024/03/mars-full-globe-16x9-1.jpg?w=1024",

    Jupiter:
        "https://science.nasa.gov/wp-content/uploads/2024/03/jupiter-marble-pia22946-16x9-1.jpg?w=1024",

    Saturn:
        "https://science.nasa.gov/wp-content/uploads/2023/05/saturn-farewell-pia21345-sse-banner-1920x640-1.jpg?w=1024",

    Uranus:
        "https://science.nasa.gov/wp-content/uploads/2024/03/uranus-pia18182-16x9-1.jpg?w=1024",

    Neptune:
        "https://science.nasa.gov/wp-content/uploads/2024/03/pia01492-neptune-full-disk-16x9-1.jpg?w=1024"
};


// ========================================
// VARIABLES
// ========================================

let lastGeneratedName = "";
let currentPlanets = [];
let animationId = null;
let displayedCardsName = "";
let zoomLevel = 1;

let currentSpaceQuery = "";
let currentSpacePage = 1;
let spaceHasMore = false;
let spaceRequestNumber = 0;

const SPACE_IMAGES_PER_PAGE = 12;


// ========================================
// SHOW HOME SCREEN
// ========================================

function showHomeScreen() {

    homeScreen.hidden = false;
    exploreScreen.hidden = true;
    galleryScreen.hidden = true;
    spaceExplorerScreen.hidden = true;

    planetInfo.hidden = true;

    resizeCanvas();
}


// ========================================
// SHOW SPACE EXPLORER SCREEN
// ========================================

function showSpaceExplorerScreen() {

    homeScreen.hidden = true;
    exploreScreen.hidden = true;
    galleryScreen.hidden = true;
    spaceExplorerScreen.hidden = false;

    planetInfo.hidden = true;
}


// ========================================
// DRAW UNIVERSE WITH ZOOM
// ========================================

function drawZoomedUniverse(name, progress = 1, time = 0) {

    ctx.setTransform(1, 0, 0, 1, 0, 0);

    ctx.fillStyle = "#05060f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.translate(
        canvas.width / 2 * (1 - zoomLevel),
        canvas.height / 2 * (1 - zoomLevel)
    );

    ctx.scale(zoomLevel, zoomLevel);

    currentPlanets = drawUniverse(ctx, name, progress, time);

    ctx.setTransform(1, 0, 0, 1, 0, 0);

    if (progress >= 1) {
        displayPlanetCards(name);
    }
}


// ========================================
// RESIZE CANVAS
// ========================================

function resizeCanvas() {

    if (!canvas.clientWidth || !canvas.clientHeight) return;

    canvas.width = canvas.clientWidth;
    canvas.height = canvas.clientHeight;

    if (lastGeneratedName) {
        drawZoomedUniverse(lastGeneratedName);
    }
}


// ========================================
// ANIMATE UNIVERSE
// ========================================

function animateUniverse(name) {

    cancelAnimationFrame(animationId);

    lastGeneratedName = name;
    currentPlanets = [];
    displayedCardsName = "";

    planetCardsContainer.innerHTML = "";
    planetInfo.hidden = true;

    zoomLevel = 1;

    const start = performance.now();

    function animate(now) {

        const progress = Math.min((now - start) / 1500, 1);

        drawZoomedUniverse(name, progress, now - start);

        if (progress < 1) {
            animationId = requestAnimationFrame(animate);
        }
    }

    animationId = requestAnimationFrame(animate);
}


// ========================================
// GENERATE BUTTON
// ========================================

form.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = input.value.trim();

    if (!name) return;

    showHomeScreen();
    animateUniverse(name);
});


// ========================================
// SHOW PLANET INFORMATION
// ========================================

function showPlanetInformation(planet) {

    planetName.textContent = planet.name;

    planetSize.textContent =
        "Size: " + planet.size.toFixed(1) + " px";

    planetColor.textContent =
        "Color: HSL(" + Math.round(planet.hue) + ")";

    planetDistance.textContent =
        "Distance from star: " + planet.distance + " px";

    planetMoons.textContent =
        "Moons: " + planet.moons;

    homeScreen.hidden = true;
    galleryScreen.hidden = true;
    spaceExplorerScreen.hidden = true;
    exploreScreen.hidden = false;

    planetInfo.hidden = false;
}


// ========================================
// CLICK PLANETS ON CANVAS
// ========================================

canvas.addEventListener("click", (event) => {

    const rect = canvas.getBoundingClientRect();

    const x =
        (event.clientX - rect.left) * canvas.width / rect.width;

    const y =
        (event.clientY - rect.top) * canvas.height / rect.height;

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;

    const originalX = cx + (x - cx) / zoomLevel;
    const originalY = cy + (y - cy) / zoomLevel;

    const planet = [...currentPlanets].reverse().find(p => {

        const dx = originalX - p.x;
        const dy = originalY - p.y;

        return Math.sqrt(dx * dx + dy * dy) <= p.size + 4;
    });

    if (planet) {
        showPlanetInformation(planet);
    }
});


// ========================================
// CLOSE PLANET INFORMATION
// ========================================

closePlanetInfo.addEventListener("click", () => {

    planetInfo.hidden = true;
});


// ========================================
// ZOOM CONTROLS
// ========================================

zoomIn.addEventListener("click", () => {

    if (zoomLevel < 3) {

        zoomLevel = Math.min(3, zoomLevel + 0.2);

        drawZoomedUniverse(lastGeneratedName);
    }
});


zoomOut.addEventListener("click", () => {

    if (zoomLevel > 1) {

        zoomLevel = Math.max(1, zoomLevel - 0.2);

        drawZoomedUniverse(lastGeneratedName);
    }
});


zoomReset.addEventListener("click", () => {

    zoomLevel = 1;

    drawZoomedUniverse(lastGeneratedName);
});


// ========================================
// SAVE UNIVERSE
// ========================================

function saveUniverse() {

    if (!lastGeneratedName) {

        alert("Generate a universe first!");
        return;
    }

    const saved = JSON.parse(
        localStorage.getItem("savedUniverses")
    ) || [];

    if (saved.some(item => item.name === lastGeneratedName)) {

        alert("This universe is already saved!");
        return;
    }

    saved.push({ name: lastGeneratedName });

    localStorage.setItem(
        "savedUniverses",
        JSON.stringify(saved)
    );

    displaySavedUniverses();

    alert("Universe saved successfully!");
}


// ========================================
// DISPLAY SAVED UNIVERSES
// ========================================

function displaySavedUniverses() {

    const saved = JSON.parse(
        localStorage.getItem("savedUniverses")
    ) || [];

    savedUniversesContainer.innerHTML = "";

    if (saved.length === 0) {

        const message = document.createElement("p");

        message.className = "gallery-empty";

        message.textContent =
            "Your gallery is empty. Generate and save a universe first.";

        savedUniversesContainer.appendChild(message);

        return;
    }

    saved.forEach((universe, index) => {

        const card = document.createElement("div");
        card.className = "universe-card";

        const media = document.createElement("div");
        media.className = "universe-media";

        const preview = document.createElement("button");

        preview.type = "button";
        preview.className = "universe-preview";

        const previewCanvas = document.createElement("canvas");

        previewCanvas.width = 500;
        previewCanvas.height = 312;

        drawUniverse(
            previewCanvas.getContext("2d"),
            universe.name,
            1,
            0
        );

        preview.appendChild(previewCanvas);

        const title = document.createElement("h3");

        title.className = "universe-name";
        title.textContent = universe.name;

        function openUniverse() {

            input.value = universe.name;

            homeScreen.hidden = false;
            exploreScreen.hidden = true;
            galleryScreen.hidden = true;
            spaceExplorerScreen.hidden = true;
            planetInfo.hidden = true;

            requestAnimationFrame(() => {
                resizeCanvas();
                animateUniverse(universe.name);
            });
        }

        preview.addEventListener("click", openUniverse);

        media.append(preview, title);

        const body = document.createElement("div");
        body.className = "universe-body";

        const actions = document.createElement("div");
        actions.className = "universe-actions";

        const openButton = document.createElement("button");

        openButton.className = "universe-action";
        openButton.textContent = "Reopen";

        openButton.addEventListener("click", openUniverse);

        const deleteButton = document.createElement("button");

        deleteButton.className = "universe-action danger";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {

            saved.splice(index, 1);

            localStorage.setItem(
                "savedUniverses",
                JSON.stringify(saved)
            );

            displaySavedUniverses();
        });

        actions.append(openButton, deleteButton);

        body.appendChild(actions);

        card.append(media, body);

        savedUniversesContainer.appendChild(card);
    });
}


// ========================================
// SAVE BUTTON
// ========================================

saveButton.addEventListener("click", saveUniverse);

displaySavedUniverses();


// ========================================
// DOWNLOAD UNIVERSE AS PNG
// ========================================

downloadButton.addEventListener("click", () => {

    if (!lastGeneratedName) {

        alert("Generate a universe first!");
        return;
    }

    const link = document.createElement("a");

    link.download = lastGeneratedName + "-universe.png";

    link.href = canvas.toDataURL("image/png");

    link.click();
});


// ========================================
// DISPLAY PLANET CARDS WITH REAL IMAGES
// ========================================

function displayPlanetCards(name) {

    if (displayedCardsName === name) return;

    displayedCardsName = name;

    planetCardsContainer.innerHTML = "";

    currentPlanets.forEach(planet => {

        const card = document.createElement("div");
        card.className = "planet-card";

        const visual = document.createElement("div");
        visual.className = "planet-visual";

        const planetImage = document.createElement("img");

        planetImage.className = "planet-real-image";
        planetImage.src = planetImages[planet.name] || "";
        planetImage.alt = planet.name + " planet";
        planetImage.loading = "lazy";

        planetImage.onerror = () => {

            planetImage.remove();

            const fallback = document.createElement("span");

            fallback.textContent = "Image unavailable";

            fallback.style.color = "#c1c9df";
            fallback.style.fontSize = "13px";

            visual.appendChild(fallback);
        };

        visual.appendChild(planetImage);

        const title = document.createElement("h3");
        title.textContent = planet.name;

        const type = document.createElement("p");
        type.textContent = planet.type;

        const details = document.createElement("p");

        details.textContent =
            "Size: " + planet.size.toFixed(1) + " px";

        const distance = document.createElement("p");

        distance.textContent =
            "Distance: " + planet.distance + " px";

        const moons = document.createElement("p");

        moons.textContent =
            "Moons: " + planet.moons;

        card.append(
            visual,
            title,
            type,
            details,
            distance,
            moons
        );

        card.addEventListener("click", () => {

            showPlanetInformation(planet);
        });

        planetCardsContainer.appendChild(card);
    });
}


// ========================================
// NAVIGATION BUTTONS
// ========================================

homeNav.addEventListener("click", showHomeScreen);


exploreNav.addEventListener("click", () => {

    if (!lastGeneratedName) {

        alert("Please generate a universe first!");
        return;
    }

    homeScreen.hidden = true;
    galleryScreen.hidden = true;
    spaceExplorerScreen.hidden = true;
    exploreScreen.hidden = false;

    planetInfo.hidden = true;
});


galleryNav.addEventListener("click", () => {

    homeScreen.hidden = true;
    exploreScreen.hidden = true;
    spaceExplorerScreen.hidden = true;
    galleryScreen.hidden = false;

    planetInfo.hidden = true;

    displaySavedUniverses();
});


spaceExplorerNav.addEventListener(
    "click",
    showSpaceExplorerScreen
);


backToHome.addEventListener("click", showHomeScreen);

backFromGallery.addEventListener("click", showHomeScreen);

backFromSpaceExplorer.addEventListener(
    "click",
    showHomeScreen
);


// ========================================
// NASA SPACE DISCOVERY API
// ========================================

async function fetchNASADiscovery() {

    nasaLoading.hidden = false;
    nasaError.hidden = true;
    nasaResult.hidden = true;

    nasaMedia.innerHTML = "";

    try {

        const apiURL =
            "https://science.nasa.gov/wp-json/wp/v2/apod-basic/?api_key=DEMO_KEY";

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("NASA API request failed");
        }

        const result = await response.json();

        const data = Array.isArray(result) ? result[0] : result;

        if (!data) {
            throw new Error("No NASA discovery data found");
        }

        const titleValue =
            data.title?.rendered ||
            data.title ||
            data.name ||
            "NASA Space Discovery";

        const dateValue =
            data.date ||
            data.date_created ||
            data.published_at ||
            "";

        const explanationValue =
            data.explanation ||
            data.description ||
            data.content?.rendered ||
            data.summary ||
            "Explore this amazing discovery from NASA.";

        const mediaURL =
            data.hdurl ||
            data.image_url ||
            data.media_url ||
            data.image ||
            "";

        const originalURL =
            data.permalink ||
            data.url ||
            data.link ||
            mediaURL;

        const mediaType =
            data.media_type ||
            data.type ||
            "image";

        nasaTitle.textContent =
            typeof titleValue === "string"
                ? titleValue
                : "NASA Space Discovery";

        nasaDate.textContent =
            dateValue ? "Date: " + dateValue : "";

        const temporaryElement = document.createElement("div");

        temporaryElement.innerHTML =
            typeof explanationValue === "string"
                ? explanationValue
                : "";

        nasaExplanation.textContent =
            temporaryElement.textContent ||
            "Explore this amazing discovery from NASA.";

        if (mediaURL) {

            if (
                mediaType.toLowerCase().includes("video") ||
                mediaURL.includes("youtube.com") ||
                mediaURL.includes("youtu.be")
            ) {

                const video = document.createElement("iframe");

                let videoURL = mediaURL;

                if (mediaURL.includes("watch?v=")) {

                    videoURL = mediaURL.replace(
                        "watch?v=",
                        "embed/"
                    );
                }

                if (mediaURL.includes("youtu.be/")) {

                    videoURL = mediaURL.replace(
                        "youtu.be/",
                        "www.youtube.com/embed/"
                    );
                }

                video.src = videoURL;
                video.title = "NASA Space Discovery Video";
                video.allowFullscreen = true;
                video.loading = "lazy";

                nasaMedia.appendChild(video);

            } else {

                const image = document.createElement("img");

                image.src = mediaURL;
                image.alt = nasaTitle.textContent;
                image.loading = "lazy";

                image.onerror = () => {

                    nasaMedia.textContent =
                        "NASA image could not be loaded.";
                };

                nasaMedia.appendChild(image);
            }

        } else {

            nasaMedia.textContent =
                "No image or video is available for this discovery.";
        }

        if (
            typeof originalURL === "string" &&
            originalURL.startsWith("https://")
        ) {

            nasaOriginalLink.href = originalURL;
            nasaOriginalLink.hidden = false;

        } else {

            nasaOriginalLink.hidden = true;
        }

        nasaLoading.hidden = true;
        nasaResult.hidden = false;

    } catch (error) {

        console.error("NASA API Error:", error);

        nasaLoading.hidden = true;
        nasaResult.hidden = true;
        nasaError.hidden = false;
    }
}


// Retry NASA discovery
nasaRetry.addEventListener("click", fetchNASADiscovery);


// ========================================
// NASA SPACE IMAGE EXPLORER API
// ========================================

async function searchNASAImages(query, page = 1) {

    const cleanQuery = query.trim();

    if (!cleanQuery) return;

    const requestNumber = ++spaceRequestNumber;

    currentSpaceQuery = cleanQuery;
    currentSpacePage = page;

    spaceSearchLoading.hidden = false;
    spaceSearchError.hidden = true;
    spaceSearchEmpty.hidden = true;

    spaceLoadMore.hidden = true;

    spaceSearchButton.disabled = true;

    if (page === 1) {
        spaceImageResults.innerHTML = "";
    }

    try {

        const apiURL =
            "https://images-api.nasa.gov/search?q=" +
            encodeURIComponent(cleanQuery) +
            "&media_type=image&page_size=" +
            SPACE_IMAGES_PER_PAGE +
            "&page=" +
            page;

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("NASA image search failed");
        }

        const result = await response.json();

        if (requestNumber !== spaceRequestNumber) return;

        const items = result.collection?.items || [];

        const validItems = items.filter(item => {

            return (
                item.data &&
                item.data.length > 0 &&
                item.links &&
                item.links.some(link =>
                    link.rel === "preview" && link.href
                )
            );
        });

        spaceSearchLoading.hidden = true;

        if (validItems.length === 0 && page === 1) {

            spaceSearchEmpty.hidden = false;
            spaceHasMore = false;

            return;
        }

        validItems.forEach(item => {

            createNASAImageCard(item);
        });

        const totalHits =
            result.collection?.metadata?.total_hits || 0;

        spaceHasMore =
            page * SPACE_IMAGES_PER_PAGE < totalHits;

        spaceLoadMore.hidden = !spaceHasMore;

    } catch (error) {

        if (requestNumber !== spaceRequestNumber) return;

        console.error("NASA Image Search Error:", error);

        spaceSearchLoading.hidden = true;

        if (page === 1 || spaceImageResults.children.length === 0) {

            spaceSearchError.hidden = false;

        } else {

            alert("Unable to load more images. Please try again.");
        }

    } finally {

        if (requestNumber === spaceRequestNumber) {
            spaceSearchButton.disabled = false;
        }
    }
}


// ========================================
// GET ORIGINAL NASA IMAGE URL
// ========================================

async function getOriginalNASAImage(assetURL, fallbackURL) {

    try {

        const response = await fetch(assetURL);

        if (!response.ok) {
            throw new Error("Unable to load NASA image assets");
        }

        const assets = await response.json();

        // Find the original image in NASA's asset list
        const originalImage = assets.find(url => {

            return (
                typeof url === "string" &&
                /~orig\.(jpg|jpeg|png|tif|tiff)$/i.test(url)
            );
        });

        if (originalImage) {
            return originalImage.replace(/^http:/, "https:");
        }

    } catch (error) {

        console.error("NASA original image lookup:", error);
    }

    // Fallback: use the preview image
    return fallbackURL;
}


// ========================================
// CREATE NASA IMAGE CARD
// ========================================


function createNASAImageCard(item) {

    const data = item.data[0];

    const previewLink = item.links.find(link =>
        link.rel === "preview" && link.href
    );

    if (!previewLink) return;

    const card = document.createElement("article");
    card.className = "space-image-card";

    const image = document.createElement("img");
    image.src = previewLink.href.replace(/^http:/, "https:");
    image.alt = data.title || "NASA space image";
    image.loading = "lazy";

    image.onerror = () => {
        image.style.display = "none";
    };

    const content = document.createElement("div");
    content.className = "space-image-card-content";

    const title = document.createElement("h3");
    title.textContent = data.title || "Untitled NASA Image";

    const description = document.createElement("p");

    const descriptionText =
        data.description || "No description is available.";

    description.textContent =
        descriptionText.length > 180
            ? descriptionText.substring(0, 180) + "..."
            : descriptionText;

    const date = document.createElement("p");

    if (data.date_created) {
        const dateValue = new Date(data.date_created);

        date.textContent = !isNaN(dateValue.getTime())
            ? "Date: " + dateValue.toLocaleDateString()
            : "";
    }

    // Open preview immediately in a new tab
    const link = document.createElement("a");

    link.href = previewLink.href.replace(/^http:/, "https:");
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View NASA Image";

    content.append(title, description, date, link);
    card.append(image, content);

    spaceImageResults.appendChild(card);
}

// ========================================
// NASA SPACE SEARCH FORM
// ========================================

spaceSearchForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const query = spaceSearchInput.value.trim();

    if (!query) return;

    searchNASAImages(query, 1);
});


// ========================================
// NASA SEARCH SUGGESTIONS
// ========================================

spaceSuggestions.forEach(button => {

    button.addEventListener("click", () => {

        const query = button.dataset.query;

        if (!query) return;

        spaceSearchInput.value = query;

        searchNASAImages(query, 1);
    });
});


// ========================================
// LOAD MORE NASA IMAGES
// ========================================

spaceLoadMore.addEventListener("click", () => {

    if (!spaceHasMore || !currentSpaceQuery) return;

    searchNASAImages(
        currentSpaceQuery,
        currentSpacePage + 1
    );
});


// ========================================
// WINDOW RESIZE
// ========================================

window.addEventListener("resize", resizeCanvas);


// ========================================
// INITIAL SETUP
// ========================================

resizeCanvas();


// ========================================
// LOAD NASA DAILY DISCOVERY
// ========================================

fetchNASADiscovery();
