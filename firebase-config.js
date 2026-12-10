// ============================================================================
// NEXUS ARENA — SHARED FIREBASE REALTIME DATABASE & APP CONFIGURATION
// ============================================================================
// 1. Replace the placeholder values below with your Firebase Realtime Database
//    project config (from Firebase Console -> Project Settings -> Web App).
// 2. Until you paste your real Firebase config, both Customer & Admin pages
//    automatically sync in real time across tabs via localStorage + BroadcastChannel!

const NEXUS_CONFIG = {
  // Replace with your Firebase Web App config to sync across all phones/PCs globally:
  firebase: {
    apiKey: "AIzaSyD8HO4_qwUBYfdlCUw9Y8-SuijsYDyfULI",
    authDomain: "gaming-zone-78a4d.firebaseapp.com",
    databaseURL: "https://gaming-zone-78a4d-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "gaming-zone-78a4d",
    storageBucket: "gaming-zone-78a4d.firebasestorage.app",
    messagingSenderId: "529686542280",
    appId: "1:529686542280:web:2ed9961fa190bd3869b2fd"
  },

  // Staff Admin Passcode (Change this before deploying live)
  adminPasscode: "7788",

  // Online PIN Reservation Expiry (in minutes)
  pinExpiryMinutes: 15,

  // Shop Location, Hours & Contact Details (Displayed in Header & Footer)
  shopInfo: {
    name: "NEXUS ARENA",
    tagline: "240Hz Esports PC, PS5 Pro & Retro Console Lounge",
    address: "2nd Floor, Plaza Complex, Main Market Road, Hazratganj, Lucknow",
    hours: "Open Daily: 10:00 AM – 11:30 PM",
    phone: "+91 98765 43210",
    whatsappNumber: "919876543210",
    mapsUrl: "https://maps.google.com/?q=Hazratganj+Lucknow"
  }
};

// Default 29 Hardware Stations (10 PC, 6 PS5, 4 PS4, 3 PS3/PS2, 4 PSP, 2 Arcade)
const DEFAULT_STATIONS = {
  "PC-01": { id: "PC-01", platform: "PC", status: "free", rate: 120, player: "", endTime: 0, pin: "" },
  "PC-02": { id: "PC-02", platform: "PC", status: "occupied", rate: 120, player: "Aarav_K", endTime: Date.now() + 48 * 60000, pin: "" },
  "PC-03": { id: "PC-03", platform: "PC", status: "free", rate: 120, player: "", endTime: 0, pin: "" },
  "PC-04": { id: "PC-04", platform: "PC", status: "free", rate: 120, player: "", endTime: 0, pin: "" },
  "PC-05": { id: "PC-05", platform: "PC", status: "occupied", rate: 120, player: "Zaid_99", endTime: Date.now() + 95 * 60000, pin: "" },
  "PC-06": { id: "PC-06", platform: "PC", status: "free", rate: 120, player: "", endTime: 0, pin: "" },
  "PC-07": { id: "PC-07", platform: "PC", status: "occupied", rate: 120, player: "Kabir", endTime: Date.now() + 22 * 60000, pin: "" },
  "PC-08": { id: "PC-08", platform: "PC", status: "free", rate: 120, player: "", endTime: 0, pin: "" },
  "PC-09": { id: "PC-09", platform: "PC", status: "free", rate: 120, player: "", endTime: 0, pin: "" },
  "PC-10": { id: "PC-10", platform: "PC", status: "free", rate: 120, player: "", endTime: 0, pin: "" },

  "PS5-01": { id: "PS5-01", platform: "PS5", status: "free", rate: 150, player: "", endTime: 0, pin: "" },
  "PS5-02": { id: "PS5-02", platform: "PS5", status: "occupied", rate: 150, player: "Rohan + 1 (FC25)", endTime: Date.now() + 55 * 60000, pin: "" },
  "PS5-03": { id: "PS5-03", platform: "PS5", status: "free", rate: 150, player: "", endTime: 0, pin: "" },
  "PS5-04": { id: "PS5-04", platform: "PS5", status: "free", rate: 150, player: "", endTime: 0, pin: "" },
  "PS5-05": { id: "PS5-05", platform: "PS5", status: "occupied", rate: 150, player: "Sameer (GoW)", endTime: Date.now() + 110 * 60000, pin: "" },
  "PS5-06": { id: "PS5-06", platform: "PS5", status: "free", rate: 150, player: "", endTime: 0, pin: "" },

  "PS4-01": { id: "PS4-01", platform: "PS4", status: "free", rate: 100, player: "", endTime: 0, pin: "" },
  "PS4-02": { id: "PS4-02", platform: "PS4", status: "occupied", rate: 100, player: "Ankit (WWE)", endTime: Date.now() + 40 * 60000, pin: "" },
  "PS4-03": { id: "PS4-03", platform: "PS4", status: "free", rate: 100, player: "", endTime: 0, pin: "" },
  "PS4-04": { id: "PS4-04", platform: "PS4", status: "free", rate: 100, player: "", endTime: 0, pin: "" },

  "PS3-01": { id: "PS3-01", platform: "PS3/PS2", status: "free", rate: 80, player: "", endTime: 0, pin: "" },
  "PS3-02": { id: "PS3-02", platform: "PS3/PS2", status: "occupied", rate: 80, player: "Faizan (GTA SA)", endTime: Date.now() + 35 * 60000, pin: "" },
  "PS2-01": { id: "PS2-01", platform: "PS3/PS2", status: "free", rate: 80, player: "", endTime: 0, pin: "" },

  "PSP-01": { id: "PSP-01", platform: "PSP", status: "free", rate: 60, player: "", endTime: 0, pin: "" },
  "PSP-02": { id: "PSP-02", platform: "PSP", status: "free", rate: 60, player: "", endTime: 0, pin: "" },
  "PSP-03": { id: "PSP-03", platform: "PSP", status: "occupied", rate: 60, player: "Rehan", endTime: Date.now() + 50 * 60000, pin: "" },
  "PSP-04": { id: "PSP-04", platform: "PSP", status: "free", rate: 60, player: "", endTime: 0, pin: "" },

  "ARC-01": { id: "ARC-01", platform: "ARCADE", status: "free", rate: 70, player: "", endTime: 0, pin: "" },
  "ARC-02": { id: "ARC-02", platform: "ARCADE", status: "occupied", rate: 70, player: "Tekken 3 2P", endTime: Date.now() + 25 * 60000, pin: "" }
};

// Full 100-Game Catalog organized into 5 Categories with Steam/IGDB Poster Cover Artwork URLs + Smart Fallback
const DEFAULT_GAMES = [
  // 1. SHOOTER & TACTICAL FPS (20 Games)
  { id: "g01", category: "Shooter & Tactical FPS", title: "Valorant", price: 120, platform: "PC", mode: "Multiplayer", tag: "240Hz Ready", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/header.jpg" },
  { id: "g02", category: "Shooter & Tactical FPS", title: "Counter-Strike 2", price: 120, platform: "PC", mode: "Multiplayer", tag: "Prime Enabled", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/header.jpg" },
  { id: "g03", category: "Shooter & Tactical FPS", title: "Call of Duty: Warzone", price: 150, platform: "PC / PS5", mode: "Multiplayer", tag: "120 FPS", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1962663/header.jpg" },
  { id: "g04", category: "Shooter & Tactical FPS", title: "Apex Legends", price: 120, platform: "PC / PS5", mode: "Multiplayer", tag: "Squads", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172470/header.jpg" },
  { id: "g05", category: "Shooter & Tactical FPS", title: "Tom Clancy's Rainbow Six Siege", price: 120, platform: "PC", mode: "Multiplayer", tag: "Tactical", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/359550/header.jpg" },
  { id: "g06", category: "Shooter & Tactical FPS", title: "Call of Duty: Black Ops 6", price: 150, platform: "PS5 / PC", mode: "Story", tag: "Campaign + MP", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2933620/header.jpg" },
  { id: "g07", category: "Shooter & Tactical FPS", title: "PUBG: Battlegrounds", price: 120, platform: "PC / PS5", mode: "Multiplayer", tag: "Battle Royale", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/578080/header.jpg" },
  { id: "g08", category: "Shooter & Tactical FPS", title: "Overwatch 2", price: 120, platform: "PC / PS5", mode: "Multiplayer", tag: "5v5 Hero FPS", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2357570/header.jpg" },
  { id: "g09", category: "Shooter & Tactical FPS", title: "DOOM Eternal", price: 120, platform: "PC / PS5", mode: "Story", tag: "Ultra-Nightmare", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/782330/header.jpg" },
  { id: "g10", category: "Shooter & Tactical FPS", title: "Battlefield 2042", price: 120, platform: "PC / PS5", mode: "Multiplayer", tag: "128-Player War", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1517290/header.jpg" },
  { id: "g11", category: "Shooter & Tactical FPS", title: "Helldivers 2", price: 150, platform: "PS5 / PC", mode: "Multiplayer", tag: "4P Co-Op", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/553850/header.jpg" },
  { id: "g12", category: "Shooter & Tactical FPS", title: "Halo Infinite", price: 120, platform: "PC", mode: "Multiplayer", tag: "Arena + Story", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1240440/header.jpg" },
  { id: "g13", category: "Shooter & Tactical FPS", title: "Far Cry 6", price: 120, platform: "PS5 / PS4", mode: "Story", tag: "Co-Op Story", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2369390/header.jpg" },
  { id: "g14", category: "Shooter & Tactical FPS", title: "Titanfall 2", price: 100, platform: "PC / PS4", mode: "Story", tag: "Mech FPS", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1237970/header.jpg" },
  { id: "g15", category: "Shooter & Tactical FPS", title: "Metro Exodus", price: 120, platform: "PC / PS5", mode: "Story", tag: "Ray Traced", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/412020/header.jpg" },
  { id: "g16", category: "Shooter & Tactical FPS", title: "Destiny 2", price: 120, platform: "PC / PS5", mode: "Multiplayer", tag: "Raids", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1085660/header.jpg" },
  { id: "g17", category: "Shooter & Tactical FPS", title: "The Finals", price: 120, platform: "PC / PS5", mode: "Multiplayer", tag: "Destructible", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2073850/header.jpg" },
  { id: "g18", category: "Shooter & Tactical FPS", title: "Ready or Not", price: 120, platform: "PC", mode: "Multiplayer", tag: "SWAT Tactical", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1144200/header.jpg" },
  { id: "g19", category: "Shooter & Tactical FPS", title: "Left 4 Dead 2", price: 100, platform: "PC", mode: "Multiplayer", tag: "LAN Zombies", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/550/header.jpg" },
  { id: "g20", category: "Shooter & Tactical FPS", title: "Wolfenstein II: The New Colossus", price: 100, platform: "PC / PS4", mode: "Story", tag: "Singleplayer", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/612880/header.jpg" },

  // 2. ROLE-PLAYING (RPG) & OPEN WORLD (20 Games)
  { id: "g21", category: "Role-Playing (RPG) & Open World", title: "Cyberpunk 2077: Phantom Liberty", price: 150, platform: "PC / PS5", mode: "Story", tag: "Path Tracing", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg" },
  { id: "g22", category: "Role-Playing (RPG) & Open World", title: "Elden Ring: Shadow of Erdtree", price: 150, platform: "PC / PS5", mode: "Story", tag: "GOTY Edition", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg" },
  { id: "g23", category: "Role-Playing (RPG) & Open World", title: "The Witcher 3: Wild Hunt", price: 120, platform: "PC / PS5", mode: "Story", tag: "Next-Gen 4K", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg" },
  { id: "g24", category: "Role-Playing (RPG) & Open World", title: "Hogwarts Legacy", price: 150, platform: "PS5 / PC", mode: "Story", tag: "4K HDR", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/990080/header.jpg" },
  { id: "g25", category: "Role-Playing (RPG) & Open World", title: "Black Myth: Wukong", price: 150, platform: "PC / PS5", mode: "Story", tag: "Ultra Settings", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358720/header.jpg" },
  { id: "g26", category: "Role-Playing (RPG) & Open World", title: "Baldur's Gate 3", price: 120, platform: "PC / PS5", mode: "Multiplayer", tag: "Co-Op RPG", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg" },
  { id: "g27", category: "Role-Playing (RPG) & Open World", title: "Skyrim Anniversary Edition", price: 100, platform: "PC / PS5", mode: "Story", tag: "Open World", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/489830/header.jpg" },
  { id: "g28", category: "Role-Playing (RPG) & Open World", title: "Fallout 4", price: 100, platform: "PC / PS4", mode: "Story", tag: "Next-Gen Update", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/377160/header.jpg" },
  { id: "g29", category: "Role-Playing (RPG) & Open World", title: "Dragon's Dogma 2", price: 150, platform: "PS5 / PC", mode: "Story", tag: "Action RPG", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2054970/header.jpg" },
  { id: "g30", category: "Role-Playing (RPG) & Open World", title: "Monster Hunter: World", price: 120, platform: "PC / PS4", mode: "Multiplayer", tag: "4P Hunt", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582010/header.jpg" },
  { id: "g31", category: "Role-Playing (RPG) & Open World", title: "Persona 5 Royal", price: 120, platform: "PS5 / PC", mode: "Story", tag: "JRPG Masterpiece", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1687950/header.jpg" },
  { id: "g32", category: "Role-Playing (RPG) & Open World", title: "Final Fantasy VII Remake", price: 150, platform: "PS5 / PC", mode: "Story", tag: "Intergrade", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1462040/header.jpg" },
  { id: "g33", category: "Role-Playing (RPG) & Open World", title: "Sekiro: Shadows Die Twice", price: 120, platform: "PC / PS4", mode: "Story", tag: "60 FPS", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg" },
  { id: "g34", category: "Role-Playing (RPG) & Open World", title: "Dark Souls III", price: 120, platform: "PC / PS4", mode: "Story", tag: "Deluxe Edition", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/374320/header.jpg" },
  { id: "g35", category: "Role-Playing (RPG) & Open World", title: "Lies of P", price: 120, platform: "PS5 / PC", mode: "Story", tag: "Souls-Like", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1627720/header.jpg" },
  { id: "g36", category: "Role-Playing (RPG) & Open World", title: "Starfield", price: 120, platform: "PC", mode: "Story", tag: "Sci-Fi RPG", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1716740/header.jpg" },
  { id: "g37", category: "Role-Playing (RPG) & Open World", title: "Assassin's Creed Valhalla", price: 120, platform: "PS5 / PC", mode: "Story", tag: "Viking Saga", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2208920/header.jpg" },
  { id: "g38", category: "Role-Playing (RPG) & Open World", title: "Assassin's Creed Odyssey", price: 100, platform: "PS4 / PC", mode: "Story", tag: "Open World", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/812140/header.jpg" },
  { id: "g39", category: "Role-Playing (RPG) & Open World", title: "Palworld", price: 120, platform: "PC / PS5", mode: "Multiplayer", tag: "Co-Op Survival", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1623730/header.jpg" },
  { id: "g40", category: "Role-Playing (RPG) & Open World", title: "Kingdom Come: Deliverance", price: 100, platform: "PC / PS4", mode: "Story", tag: "Medieval RPG", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/379430/header.jpg" },

  // 3. STORY & ACTION-ADVENTURE (20 Games)
  { id: "g41", category: "Story & Action-Adventure", title: "Grand Theft Auto V", price: 120, platform: "PC / PS5", mode: "Story", tag: "Story + FiveM RP", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg" },
  { id: "g42", category: "Story & Action-Adventure", title: "Red Dead Redemption 2", price: 120, platform: "PC / PS4", mode: "Story", tag: "Ultra 60FPS", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg" },
  { id: "g43", category: "Story & Action-Adventure", title: "God of War Ragnarök", price: 150, platform: "PS5 / PC", mode: "Story", tag: "4K DualSense", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2322010/header.jpg" },
  { id: "g44", category: "Story & Action-Adventure", title: "God of War (2018)", price: 120, platform: "PC / PS4", mode: "Story", tag: "Story Classic", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg" },
  { id: "g45", category: "Story & Action-Adventure", title: "Marvel's Spider-Man 2", price: 150, platform: "PS5", mode: "Story", tag: "PS5 Exclusive", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2651280/header.jpg" },
  { id: "g46", category: "Story & Action-Adventure", title: "Marvel's Spider-Man Remastered", price: 120, platform: "PC / PS5", mode: "Story", tag: "Ray Tracing", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1817070/header.jpg" },
  { id: "g47", category: "Story & Action-Adventure", title: "The Last of Us Part I", price: 150, platform: "PS5 / PC", mode: "Story", tag: "Remastered", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1888930/header.jpg" },
  { id: "g48", category: "Story & Action-Adventure", title: "Ghost of Tsushima Director's Cut", price: 150, platform: "PS5 / PC", mode: "Story", tag: "Samurai Epic", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2215430/header.jpg" },
  { id: "g49", category: "Story & Action-Adventure", title: "Uncharted: Legacy of Thieves", price: 150, platform: "PS5 / PC", mode: "Story", tag: "4K Adventure", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1659420/header.jpg" },
  { id: "g50", category: "Story & Action-Adventure", title: "Horizon Forbidden West", price: 150, platform: "PS5 / PC", mode: "Story", tag: "Complete Edition", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2420110/header.jpg" },
  { id: "g51", category: "Story & Action-Adventure", title: "Days Gone", price: 100, platform: "PC / PS4", mode: "Story", tag: "Biker Survival", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1259420/header.jpg" },
  { id: "g52", category: "Story & Action-Adventure", title: "Resident Evil 4 Remake", price: 150, platform: "PS5 / PC", mode: "Story", tag: "Survival Horror", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg" },
  { id: "g53", category: "Story & Action-Adventure", title: "Resident Evil Village", price: 120, platform: "PS5 / PC", mode: "Story", tag: "Ray Traced", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1196590/header.jpg" },
  { id: "g54", category: "Story & Action-Adventure", title: "Detroit: Become Human", price: 100, platform: "PC / PS4", mode: "Story", tag: "Choice Story", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1222140/header.jpg" },
  { id: "g55", category: "Story & Action-Adventure", title: "Batman: Arkham Knight", price: 100, platform: "PC / PS4", mode: "Story", tag: "Gotham Trilogy", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/208650/header.jpg" },
  { id: "g56", category: "Story & Action-Adventure", title: "Mafia: Definitive Edition", price: 100, platform: "PC / PS4", mode: "Story", tag: "Crime Drama", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030840/header.jpg" },
  { id: "g57", category: "Story & Action-Adventure", title: "Watch Dogs 2", price: 100, platform: "PC / PS4", mode: "Story", tag: "Hacker Sandbox", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/447040/header.jpg" },
  { id: "g58", category: "Story & Action-Adventure", title: "Star Wars Jedi: Survivor", price: 150, platform: "PS5 / PC", mode: "Story", tag: "Lightsaber Action", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1774580/header.jpg" },
  { id: "g59", category: "Story & Action-Adventure", title: "A Plague Tale: Requiem", price: 120, platform: "PS5 / PC", mode: "Story", tag: "Cinematic", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1182900/header.jpg" },
  { id: "g60", category: "Story & Action-Adventure", title: "Tomb Raider Definitive Trilogy", price: 100, platform: "PC / PS4", mode: "Story", tag: "All 3 Games", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/750920/header.jpg" },

  // 4. MULTIPLAYER, SPORTS & FIGHTING (20 Games)
  { id: "g61", category: "Multiplayer, Sports & Fighting", title: "EA Sports FC 25", price: 150, platform: "PS5 / PS4", mode: "Multiplayer", tag: "2–4 Controllers", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2669320/header.jpg" },
  { id: "g62", category: "Multiplayer, Sports & Fighting", title: "Tekken 8", price: 150, platform: "PS5 / PC", mode: "Multiplayer", tag: "1v1 Tournament", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/header.jpg" },
  { id: "g63", category: "Multiplayer, Sports & Fighting", title: "Mortal Kombat 1", price: 150, platform: "PS5", mode: "Multiplayer", tag: "2P Local Battle", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1971870/header.jpg" },
  { id: "g64", category: "Multiplayer, Sports & Fighting", title: "WWE 2K24", price: 100, platform: "PS5 / PS4", mode: "Multiplayer", tag: "4-Player Royal", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2315690/header.jpg" },
  { id: "g65", category: "Multiplayer, Sports & Fighting", title: "Rocket League", price: 120, platform: "PC / PS5", mode: "Multiplayer", tag: "Split-Screen", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/252950/header.jpg" },
  { id: "g66", category: "Multiplayer, Sports & Fighting", title: "It Takes Two", price: 100, platform: "PS5 / PS4", mode: "Multiplayer", tag: "2P Couch Co-Op", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/header.jpg" },
  { id: "g67", category: "Multiplayer, Sports & Fighting", title: "Street Fighter 6", price: 150, platform: "PS5 / PC", mode: "Multiplayer", tag: "Arcade Sticks", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1364780/header.jpg" },
  { id: "g68", category: "Multiplayer, Sports & Fighting", title: "NBA 2K25", price: 150, platform: "PS5", mode: "Multiplayer", tag: "2P Local", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2878980/header.jpg" },
  { id: "g69", category: "Multiplayer, Sports & Fighting", title: "Forza Horizon 5", price: 120, platform: "PC", mode: "Multiplayer", tag: "Steering Wheel", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg" },
  { id: "g70", category: "Multiplayer, Sports & Fighting", title: "Gran Turismo 7", price: 150, platform: "PS5", mode: "Multiplayer", tag: "2P Split-Screen", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg" },
  { id: "g71", category: "Multiplayer, Sports & Fighting", title: "F1 24", price: 150, platform: "PS5 / PC", mode: "Multiplayer", tag: "Sim Racing", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2488620/header.jpg" },
  { id: "g72", category: "Multiplayer, Sports & Fighting", title: "Need for Speed Unbound", price: 120, platform: "PS5 / PC", mode: "Multiplayer", tag: "Street Racing", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1846380/header.jpg" },
  { id: "g73", category: "Multiplayer, Sports & Fighting", title: "Dragon Ball: Sparking! ZERO", price: 150, platform: "PS5 / PC", mode: "Multiplayer", tag: "Anime Arena", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1790600/header.jpg" },
  { id: "g74", category: "Multiplayer, Sports & Fighting", title: "Naruto x Boruto Ninja Storm", price: 100, platform: "PS5 / PS4", mode: "Multiplayer", tag: "2P Versus", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1020790/header.jpg" },
  { id: "g75", category: "Multiplayer, Sports & Fighting", title: "A Way Out", price: 100, platform: "PS4 / PC", mode: "Multiplayer", tag: "2P Prison Escape", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1222700/header.jpg" },
  { id: "g76", category: "Multiplayer, Sports & Fighting", title: "eFootball 2025", price: 100, platform: "PS5 / PS4", mode: "Multiplayer", tag: "2v2 Local", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1665460/header.jpg" },
  { id: "g77", category: "Multiplayer, Sports & Fighting", title: "Cricket 24", price: 100, platform: "PS5 / PS4", mode: "Multiplayer", tag: "IPL & World Cup", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2358260/header.jpg" },
  { id: "g78", category: "Multiplayer, Sports & Fighting", title: "Overcooked! All You Can Eat", price: 100, platform: "PS5 / PS4", mode: "Multiplayer", tag: "4P Party Chaos", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1243830/header.jpg" },
  { id: "g79", category: "Multiplayer, Sports & Fighting", title: "Fall Guys", price: 100, platform: "PS5 / PC", mode: "Multiplayer", tag: "Party Royale", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1097150/header.jpg" },
  { id: "g80", category: "Multiplayer, Sports & Fighting", title: "Minecraft (Java + Bedrock)", price: 100, platform: "PC / PS5", mode: "Multiplayer", tag: "LAN Server", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1672970/header.jpg" },

  // 5. RETRO CLASSICS: PS2 • PS3 • PSP • ARCADE (20 Games = 100 Total!)
  { id: "g81", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "GTA: San Andreas (PS2)", price: 80, platform: "PS3/PS2", mode: "Story", tag: "PS2 Legend", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1547000/header.jpg" },
  { id: "g82", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "GTA: Vice City (PS2)", price: 80, platform: "PS3/PS2", mode: "Story", tag: "PS2 Classic", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1546990/header.jpg" },
  { id: "g83", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "God of War III (PS3)", price: 80, platform: "PS3/PS2", mode: "Story", tag: "PS3 Vault", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg" },
  { id: "g84", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "God of War: Chains of Olympus", price: 60, platform: "PSP", mode: "Story", tag: "PSP Handheld", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg" },
  { id: "g85", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "God of War: Ghost of Sparta", price: 60, platform: "PSP", mode: "Story", tag: "PSP Handheld", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg" },
  { id: "g86", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "WWE SmackDown! Here Comes the Pain", price: 80, platform: "PS3/PS2", mode: "Multiplayer", tag: "PS2 4-Player", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2315690/header.jpg" },
  { id: "g87", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Tekken 3 & Street Fighter III", price: 70, platform: "ARCADE", mode: "Multiplayer", tag: "2P Arcade Rig", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/header.jpg" },
  { id: "g88", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Tekken 5 (PS2)", price: 80, platform: "PS3/PS2", mode: "Multiplayer", tag: "PS2 1v1", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1778820/header.jpg" },
  { id: "g89", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Need for Speed: Most Wanted (2005)", price: 80, platform: "PS3/PS2", mode: "Story", tag: "Black Edition", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1262560/header.jpg" },
  { id: "g90", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Prince of Persia: Warrior Within", price: 60, platform: "PSP", mode: "Story", tag: "PSP / PS2", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/13500/header.jpg" },
  { id: "g91", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Metal Slug Anthology", price: 70, platform: "ARCADE", mode: "Multiplayer", tag: "2P Co-Op Arcade", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/312610/header.jpg" },
  { id: "g92", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "The King of Fighters '98 / 2002", price: 70, platform: "ARCADE", mode: "Multiplayer", tag: "NeoGeo Cabinet", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/222420/header.jpg" },
  { id: "g93", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Dragon Ball Z: Budokai Tenkaichi 3", price: 80, platform: "PS3/PS2", mode: "Multiplayer", tag: "PS2 Fan Favorite", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1790600/header.jpg" },
  { id: "g94", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Ben 10: Protector of Earth", price: 60, platform: "PSP", mode: "Story", tag: "PSP / PS2", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1097150/header.jpg" },
  { id: "g95", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Bully: Scholarship Edition", price: 80, platform: "PS3/PS2", mode: "Story", tag: "PS2 Classic", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/12200/header.jpg" },
  { id: "g96", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Red Dead Redemption (PS3)", price: 80, platform: "PS3/PS2", mode: "Story", tag: "PS3 Classic", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2668510/header.jpg" },
  { id: "g97", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Uncharted 2 & 3 (PS3)", price: 80, platform: "PS3/PS2", mode: "Story", tag: "PS3 Exclusive", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1659420/header.jpg" },
  { id: "g98", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "GTA: Liberty City Stories (PSP)", price: 60, platform: "PSP", mode: "Story", tag: "PSP Handheld", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1547000/header.jpg" },
  { id: "g99", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Cadillacs and Dinosaurs (Mustapha)", price: 70, platform: "ARCADE", mode: "Multiplayer", tag: "Classic Arcade", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/312610/header.jpg" },
  { id: "g100", category: "Retro Classics (PS2 • PS3 • PSP • Arcade)", title: "Mortal Kombat: Shaolin Monks", price: 80, platform: "PS3/PS2", mode: "Multiplayer", tag: "2P PS2 Co-Op", cover: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1971870/header.jpg" }
];

// ============================================================================
// REAL-TIME STORAGE ENGINE (Firebase Realtime DB + Local Sync Fallback)
// ============================================================================
class NexusStore {
  constructor() {
    this.useFirebase = NEXUS_CONFIG.firebase.apiKey !== "YOUR_FIREBASE_API_KEY" && typeof firebase !== "undefined";
    this.db = null;
    this.listeners = [];
    this.state = {
      stations: JSON.parse(JSON.stringify(DEFAULT_STATIONS)),
      games: JSON.parse(JSON.stringify(DEFAULT_GAMES)),
      bookings: {},
      revenue: 6480
    };

    if (this.useFirebase) {
      firebase.initializeApp(NEXUS_CONFIG.firebase);
      this.db = firebase.database();
      this.initFirebaseListeners();
    } else {
      this.loadLocal();
      window.addEventListener("storage", (e) => {
        if (e.key === "NEXUS_ARENA_STATE_V2" && e.newValue) {
          this.state = JSON.parse(e.newValue);
          this.notify();
        }
      });
    }
  }

  initFirebaseListeners() {
    const rootRef = this.db.ref("nexusArena");
    rootRef.once("value", (snap) => {
      if (!snap.exists()) {
        rootRef.set(this.state);
      }
    });

    rootRef.on("value", (snap) => {
      const val = snap.val();
      if (val) {
        this.state.stations = val.stations || DEFAULT_STATIONS;
        this.state.games = val.games || DEFAULT_GAMES;
        this.state.bookings = val.bookings || {};
        this.state.revenue = typeof val.revenue === "number" ? val.revenue : 6480;
        this.notify();
      }
    });
  }

  loadLocal() {
    const saved = localStorage.getItem("NEXUS_ARENA_STATE_V2");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        this.state = { ...this.state, ...parsed };
      } catch (err) {
        console.warn("Resetting local cache");
      }
    } else {
      this.saveLocal();
    }
  }

  saveLocal() {
    localStorage.setItem("NEXUS_ARENA_STATE_V2", JSON.stringify(this.state));
  }

  subscribe(fn) {
    this.listeners.push(fn);
    fn(this.state);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.state));
  }

  // Persist entire state or specific path
  syncAll() {
    if (this.useFirebase) {
      this.db.ref("nexusArena").set(this.state);
    } else {
      this.saveLocal();
      this.notify();
    }
  }

  // Automatic Background Watchdog:
  // 1. Releases expired active sessions when endTime <= Date.now()
  // 2. Auto-unlocks unredeemed online PIN reservations older than 15 minutes
  runWatchdog() {
    const now = Date.now();
    let changed = false;

    Object.values(this.state.stations).forEach((st) => {
      if (st.status === "occupied" && st.endTime > 0 && now >= st.endTime) {
        st.status = "free";
        st.player = "";
        st.endTime = 0;
        st.pin = "";
        changed = true;
      }
      if (st.status === "reserved" && st.expiresAt > 0 && now >= st.expiresAt) {
        if (st.pin && this.state.bookings[st.pin]) {
          delete this.state.bookings[st.pin];
        }
        st.status = "free";
        st.player = "";
        st.expiresAt = 0;
        st.pin = "";
        changed = true;
      }
    });

    if (changed) {
      this.syncAll();
    }
  }
}
