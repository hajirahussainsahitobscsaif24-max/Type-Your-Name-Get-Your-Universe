
/* =====================================================
   draw.js - Realistic Galaxy
   Requires hash.js to be loaded first.
   ===================================================== */

const TAU = Math.PI * 2;


// Familiar planet names
const planetNames = [
    "Mercury",
    "Venus",
    "Earth",
    "Mars",
    "Jupiter",
    "Saturn",
    "Uranus",
    "Neptune"
];


// Planet types
const planetTypes = [
    "Rocky World",
    "Rocky World",
    "Ocean World",
    "Rocky World",
    "Gas Giant",
    "Gas Giant",
    "Ice World",
    "Ice World"
];


// Create a random number generator
function randomGenerator(seed) {

    return function () {
        seed = (seed * 16807) % 2147483647;
        return (seed - 1) / 2147483646;
    };
}


// Draw a glowing nebula
function drawNebula(ctx, x, y, radius, colour) {

    const gradient = ctx.createRadialGradient(
        x, y, 0,
        x, y, radius
    );

    gradient.addColorStop(0, colour);
    gradient.addColorStop(0.5, colour.replace("0.15", "0.06"));
    gradient.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = gradient;

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, TAU);
    ctx.fill();
}


// Draw the space background
function drawSpaceBackground(ctx, w, h, rand, hue) {

    const background = ctx.createLinearGradient(0, 0, w, h);

    background.addColorStop(0, "#02040d");
    background.addColorStop(0.5, "#080b1c");
    background.addColorStop(1, "#010208");

    ctx.fillStyle = background;
    ctx.fillRect(0, 0, w, h);


    // Colourful nebula clouds
    const colours = [
        "rgba(100,80,255,0.15)",
        "rgba(30,130,255,0.15)",
        "rgba(190,50,180,0.15)",
        "rgba(255,100,80,0.15)",
        `hsla(${hue},80%,55%,0.15)`
    ];

    for (let i = 0; i < 9; i++) {

        const x = rand() * w;
        const y = rand() * h;
        const radius = 100 + rand() * 150;

        drawNebula(ctx, x, y, radius, colours[i % colours.length]);
    }


    // Milky Way cloudy band
    ctx.save();

    ctx.translate(w / 2, h / 2);
    ctx.rotate(-0.35);

    for (let i = 0; i < 100; i++) {

        const x = (rand() - 0.5) * w * 1.5;
        const y = (rand() - 0.5) * h * 0.35;
        const radius = 15 + rand() * 35;

        const cloud = ctx.createRadialGradient(
            x, y, 0,
            x, y, radius
        );

        cloud.addColorStop(0, "rgba(190,195,255,0.08)");
        cloud.addColorStop(1, "rgba(100,110,180,0)");

        ctx.fillStyle = cloud;

        ctx.beginPath();
        ctx.arc(x, y, radius, 0, TAU);
        ctx.fill();
    }

    ctx.restore();


    // Small background stars
    const starCount = Math.floor(w * h / 500);

    for (let i = 0; i < starCount; i++) {

        const x = rand() * w;
        const y = rand() * h;
        const size = 0.3 + rand() * 1.2;

        ctx.fillStyle =
            `rgba(255,255,255,${0.3 + rand() * 0.7})`;

        ctx.beginPath();
        ctx.arc(x, y, size, 0, TAU);
        ctx.fill();
    }


    // Bright glowing stars
    for (let i = 0; i < 9; i++) {

        const x = rand() * w;
        const y = rand() * h;
        const size = 1 + rand() * 2;

        const glow = ctx.createRadialGradient(
            x, y, 0,
            x, y, 15
        );

        glow.addColorStop(0, "rgba(255,255,255,0.9)");
        glow.addColorStop(0.3, "rgba(180,200,255,0.3)");
        glow.addColorStop(1, "rgba(255,255,255,0)");

        ctx.fillStyle = glow;

        ctx.beginPath();
        ctx.arc(x, y, 15, 0, TAU);
        ctx.fill();

        ctx.fillStyle = "#ffffff";

        ctx.beginPath();
        ctx.arc(x, y, size, 0, TAU);
        ctx.fill();
    }
}


// Draw the Sun-like central star

function drawCentralStar(ctx, x, y, size) {

    // Make sure the Sun always has a valid positive size
    const safeSize = Math.max(
        0.1,
        Number.isFinite(size) ? size : 1
    );

    // Soft natural outer glow
    const glow = ctx.createRadialGradient(
        x, y, safeSize * 0.3,
        x, y, safeSize * 5
    );

    glow.addColorStop(0, "rgba(255,190,90,0.30)");
    glow.addColorStop(0.5, "rgba(255,150,60,0.12)");
    glow.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = glow;

    ctx.beginPath();
    ctx.arc(x, y, safeSize * 5, 0, TAU);
    ctx.fill();


    // Smooth glowing Sun surface
    const surface = ctx.createRadialGradient(
        x - safeSize * 0.3,
        y - safeSize * 0.3,
        0,
        x,
        y,
        safeSize
    );

    surface.addColorStop(0, "#fffdf0");
    surface.addColorStop(0.4, "#ffe9a8");
    surface.addColorStop(0.75, "#ffbd55");
    surface.addColorStop(1, "#f28b30");

    ctx.fillStyle = surface;

    ctx.beginPath();
    ctx.arc(x, y, safeSize, 0, TAU);
    ctx.fill();
}



// Draw a planet
function drawPlanet(ctx, x, y, size, hue, type, planetName) {

    // Familiar planet colours
    const planetColours = {
        "Mercury": "#96969b",
        "Venus": "#e8c58d",
        "Earth": "#168bd5",
        "Mars": "#c65c3d",
        "Jupiter": "#c99b70",
        "Saturn": "#d9bd82",
        "Uranus": "#80dce5",
        "Neptune": "#3159d9"
    };

    const mainColour = planetColours[planetName];


    // Planet atmosphere
    const atmosphere = ctx.createRadialGradient(
        x, y, size,
        x, y, size * 1.8
    );

    atmosphere.addColorStop(
        0,
        `hsla(${hue},80%,60%,0.25)`
    );

    atmosphere.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = atmosphere;

    ctx.beginPath();
    ctx.arc(x, y, size * 1.8, 0, TAU);
    ctx.fill();


    // Planet surface shading
    const surface = ctx.createRadialGradient(
        x - size * 0.35,
        y - size * 0.35,
        size * 0.05,
        x,
        y,
        size * 1.3
    );

    surface.addColorStop(0, "#ffffff");
    surface.addColorStop(0.2, mainColour);
    surface.addColorStop(0.7, mainColour);
    surface.addColorStop(1, "#080b18");

    ctx.fillStyle = surface;

    ctx.beginPath();
    ctx.arc(x, y, size, 0, TAU);
    ctx.fill();


    // Surface details
    ctx.save();

    ctx.beginPath();
    ctx.arc(x, y, size, 0, TAU);
    ctx.clip();


    // Gas giant bands
    if (type === "Gas Giant") {

        for (let i = -2; i <= 2; i++) {

            ctx.fillStyle = "rgba(255,255,255,0.2)";

            ctx.fillRect(
                x - size,
                y + i * size * 0.35,
                size * 2,
                size * 0.12
            );
        }
    }


    // Rocky planet craters
    if (type === "Rocky World") {

        for (let i = 0; i < 5; i++) {

            const cx = x + Math.sin(i * 12) * size * 0.6;
            const cy = y + Math.cos(i * 8) * size * 0.6;

            ctx.fillStyle = "rgba(0,0,0,0.18)";

            ctx.beginPath();
            ctx.arc(cx, cy, size * 0.12, 0, TAU);
            ctx.fill();
        }
    }


    // Earth-like continents and clouds
    if (type === "Ocean World") {

        for (let i = 0; i < 5; i++) {

            ctx.fillStyle = "rgba(100,180,100,0.65)";

            ctx.beginPath();

            ctx.arc(
                x + Math.sin(i * 8) * size * 0.5,
                y + Math.cos(i * 5) * size * 0.5,
                size * 0.2,
                0,
                TAU
            );

            ctx.fill();
        }

        ctx.fillStyle = "rgba(255,255,255,0.25)";

        ctx.beginPath();
        ctx.ellipse(
            x, y - size * 0.3,
            size * 0.7, size * 0.1,
            0, 0, TAU
        );

        ctx.fill();
    }

    ctx.restore();
}


// Draw planet rings
function drawPlanetRing(ctx, x, y, size, hue) {

    ctx.save();

    ctx.translate(x, y);
    ctx.rotate(-0.3);

    // Outer ring
    ctx.beginPath();

    ctx.ellipse(
        0, 0,
        size * 2.2,
        size * 0.65,
        0, 0, TAU
    );

    ctx.strokeStyle = `hsla(${hue},65%,85%,0.8)`;
    ctx.lineWidth = size * 0.3;
    ctx.stroke();


    // Inner ring
    ctx.beginPath();

    ctx.ellipse(
        0, 0,
        size * 1.7,
        size * 0.5,
        0, 0, TAU
    );

    ctx.strokeStyle = `hsla(${hue},70%,95%,0.6)`;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.restore();
}


// Draw planet names without overlapping labels
function drawPlanetLabel(ctx, x, y, size, name, w, h, labelBoxes) {

    ctx.save();

    ctx.font = "bold 11px Arial";

    const textWidth = ctx.measureText(name).width;
    const boxWidth = textWidth + 8;
    const boxHeight = 17;

    const positions = [
        [x, y + size + 18],
        [x, y - size - 8],
        [x + size + 10, y + 4],
        [x - size - 10, y + 4]
    ];

    let chosen = null;

    for (const position of positions) {

        const labelX = position[0];
        const labelY = position[1];

        const left = Math.max(
            2,
            Math.min(w - boxWidth - 2, labelX - boxWidth / 2)
        );

        const top = Math.max(
            14,
            Math.min(h - 3, labelY - 12)
        );

        const box = {
            left: left,
            right: left + boxWidth,
            top: top,
            bottom: top + boxHeight
        };

        const overlaps = labelBoxes.some(oldBox =>
            box.left < oldBox.right &&
            box.right > oldBox.left &&
            box.top < oldBox.bottom &&
            box.bottom > oldBox.top
        );

        if (!overlaps) {
            chosen = box;
            break;
        }
    }

    if (!chosen) {
        ctx.restore();
        return;
    }

    labelBoxes.push(chosen);

    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(230,238,255,0.95)";
    ctx.shadowColor = "#000000";
    ctx.shadowBlur = 5;

    ctx.fillText(
        name,
        (chosen.left + chosen.right) / 2,
        chosen.top + 12
    );

    ctx.restore();
}


// Main galaxy drawing function
function drawUniverse(ctx, name, progress = 1, time = 0, showLabels = true) {

    const w = ctx.canvas.width;
    const h = ctx.canvas.height;

    if (!w || !h) return [];

    const hash = hashName(name);
    const f = getFeatures(hash);

    const rand = randomGenerator(hash + 101);

    const cx = w / 2;
    const cy = h / 2;

    const fade = Math.max(0, (progress - 0.3) / 0.7);


    // 1. Background
    drawSpaceBackground(ctx, w, h, rand, f.hue);


    // 2. Central Sun
    drawCentralStar(
        ctx,
        cx,
        cy,
        f.size * 0.65 * Math.min(1, progress * 2)
    );


    // 3. Orbital paths
    const maxRadiusX = Math.max(10, w / 2 - 40);
    const maxRadiusY = Math.max(10, h / 2 - 40);

    const scaleY = maxRadiusY / maxRadiusX;

    const firstOrbit = Math.min(f.size * 1.8, maxRadiusX);

    const gap = f.rings > 1
        ? (maxRadiusX - firstOrbit) / (f.rings - 1)
        : 0;

    const orbitRadii = [];

    ctx.save();

    ctx.strokeStyle = `rgba(190,200,255,${0.18 * fade})`;
    ctx.lineWidth = 1;

    for (let i = 0; i < f.rings; i++) {

        const radius = firstOrbit + i * gap;

        orbitRadii.push(radius);

        ctx.beginPath();

        ctx.ellipse(
            cx,
            cy,
            radius,
            radius * scaleY,
            0,
            0,
            TAU
        );

        ctx.stroke();
    }

    ctx.restore();


    // 4. Asteroid belt
    if (orbitRadii.length > 1) {

        const beltRadius =
            (orbitRadii[0] + orbitRadii[1]) / 2;

        for (let i = 0; i < 100; i++) {

            const angle = i * 0.35 + time * 0.0001;

            const radius = beltRadius + Math.sin(i * 5) * 5;

            const x = cx + Math.cos(angle) * radius;
            const y = cy + Math.sin(angle) * radius * scaleY;

            ctx.fillStyle = "rgba(180,180,190,0.55)";
            ctx.fillRect(x, y, 1.5, 1.5);
        }
    }


    // 5. Planets
    const planetPositions = [];
    const labelBoxes = [];

    const planetCount = Math.min(f.starCount, planetNames.length);
    const visiblePlanets = Math.floor(planetCount * fade);

    for (let i = 0; i < planetCount; i++) {

        const orbitIndex = i % f.rings;
        const orbitRadius = orbitRadii[orbitIndex];

        const planetRand = randomGenerator(hash + i * 1000 + 500);

        const angleStart = planetRand() * TAU;

        const angle = angleStart +
            time * (0.00012 * (100 / orbitRadius));

        const x = cx + Math.cos(angle) * orbitRadius;
        const y = cy + Math.sin(angle) * orbitRadius * scaleY;

        const size = 5 + planetRand() * 7;
        const hue = Math.floor(planetRand() * 360);

        const planetName = planetNames[i];
        const type = planetTypes[i];

        const hasRing =
            planetName === "Saturn" ||
            (planetName === "Uranus" && planetRand() < 0.35);

        const hasMoon = planetRand() < 0.5;

        if (i >= visiblePlanets) continue;


        // Draw rings behind the planet
        if (hasRing) {

            const ringHue = planetName === "Saturn" ? 42 : hue;

            drawPlanetRing(ctx, x, y, size, ringHue);
        }


        // Draw planet
        drawPlanet(ctx, x, y, size, hue, type, planetName);


        // Orbiting moon
        if (hasMoon) {

            const moonAngle = angle + time * 0.001 + 1;
            const moonDistance = size * 2;

            const moonX = x + Math.cos(moonAngle) * moonDistance;
            const moonY = y + Math.sin(moonAngle) * moonDistance;

            const moonGradient = ctx.createRadialGradient(
                moonX - 2,
                moonY - 2,
                0,
                moonX,
                moonY,
                size * 0.35
            );

            moonGradient.addColorStop(0, "#ffffff");
            moonGradient.addColorStop(1, "#777d8d");

            ctx.fillStyle = moonGradient;

            ctx.beginPath();
            ctx.arc(moonX, moonY, size * 0.35, 0, TAU);
            ctx.fill();
        }


        // Save planet position for clicking
        planetPositions.push({
            x: x,
            y: y,
            size: size,
            hue: hue,
            distance: Math.round(orbitRadius),
            moons: hasMoon ? 1 : 0,
            number: i + 1,
            name: planetName,
            type: type,
            palette: [
                `hsl(${hue},80%,75%)`,
                `hsl(${hue},70%,45%)`,
                `hsl(${hue},60%,15%)`
            ]
        });


        // Draw planet label
        if (showLabels && fade >= 0.95) {

            drawPlanetLabel(
                ctx,
                x,
                y,
                size,
                planetName,
                w,
                h,
                labelBoxes
            );
        }
    }


    // Return planet data to main.js
    return planetPositions;
}
