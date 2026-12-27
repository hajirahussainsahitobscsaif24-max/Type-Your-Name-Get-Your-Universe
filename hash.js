function hashName(name) {
  const clean = name.trim().toLowerCase();
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) % 1000000007;
  }
  return hash;
}

function getFeatures(hash) {
  return {
    hue:       hash % 360,
    starCount: Math.floor(hash / 7) % 8 + 3,    // 3 to 10 planets
    size:      Math.floor(hash / 13) % 25 + 25,   // 25 to 49 px core
    rotation:  (Math.floor(hash / 17) % 360) * Math.PI / 180,
    rings:     Math.floor(hash / 29) % 4 + 2      // 2 to 5 rings
  };
}

function seededRandom(seed) {
  seed = seed % 2147483647;
  if (seed <= 0) seed += 2147483646;
  return function () {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}