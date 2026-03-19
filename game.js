        const canvas = document.getElementById("gameCanvas");
        const ctx = canvas.getContext("2d");
        const statsDisplay = document.getElementById("stats-display");

        const screens = {
            main: document.getElementById("main-screen"),
            skinShop: document.getElementById("skin-shop-screen"),
            powerShop: document.getElementById("power-shop-screen"),
            rewards: document.getElementById("rewards-screen"),
            settings: document.getElementById("settings-screen"),
            game: document.getElementById("game-container")
        };

        const menuStatus = document.getElementById("menu-status");
        const victoryBackBtn = document.getElementById("victory-back-btn");
        const continueBtn = document.getElementById("continue-btn");
        const shopNavBtn = document.getElementById("shop-nav-btn");
        const rewardsNavBtn = document.getElementById("rewards-nav-btn");
        const powerNavBtn = document.getElementById("power-nav-btn");
        const skinShopPoints = document.getElementById("skin-shop-points");
        const powerShopPoints = document.getElementById("power-shop-points");
        const rewardsPoints = document.getElementById("rewards-points");
        const skinShopList = document.getElementById("shop-skins");
        const powerShopList = document.getElementById("shop-powerups");
        const rewardsList = document.getElementById("rewards-list");
        const menuBtn = document.getElementById("menu-btn");
        const gameMenuPanel = document.getElementById("game-menu-panel");
        const gameMenuNewBtn = document.getElementById("game-menu-new-btn");
        const gameMenuContinueBtn = document.getElementById("game-menu-continue-btn");
        const gameMenuPowerBtn = document.getElementById("game-menu-power-btn");
        const gameMenuTimeBtn = document.getElementById("game-menu-time-btn");
        const gameMenuBackBtn = document.getElementById("game-menu-back-btn");
        const gameMenuSaveBtn = document.getElementById("game-menu-save-btn");
        const powerBtn = document.getElementById("power-btn");
        const powerShopBtn = document.getElementById("power-shop-btn");
        const saveBtn = document.getElementById("save-btn");

        const MAX_LEVELS = 15;
        const BOSS_LEVELS = [5, 10, 15];
        let GROUND_Y = 600; // Default value, will be updated by resizeCanvas
        const LAVA_RISE = 40;
        const GRAVITY = 0.85; // Increased from 0.72
        const JUMP_FORCE = -13; // Reduced from -15
        const MAX_FALL_SPEED = 18;
        const MAX_RUN_SPEED = 6.4;
        const ACCEL = 0.75;
        const FRICTION = 0.82;

        let keys = {};
        let currentLevel = 1;
        let health = 3;
        let points = 0;
        let timeLeft = 90;
        let levelTimeLimit = 90;
        let timerCounter = 0;
        let gameOver = false;
        let gameWon = false;
        let gamePaused = true;
        let hasStartedRun = false;
        let cameraX = 0;
        let invulnerable = 0;
        let effectShield = 0;
        let effectSpeed = 0;
        let effectJump = 0;
        let effectImmortal = 0;
        let effectFreezeTime = 0;
        let playerFrozenFrames = 0;
        let trapContactCooldownFrames = 0;
        let shieldCooldownFrames = 0;
        let speedCooldownFrames = 0;
        let jumpCooldownFrames = 0;
        let runElapsedFrames = 0;
        let bestTimeFrames = Number(localStorage.getItem("mrp_best_time_frames") || 0);
        let lastRunTimeFrames = 0;
        let showingMathQuestion = false;
        let currentMathQuestion = null;
        let mathQuestionLevel = 1;
        const TERRAIN_PALETTES = [
            {
                id: "grassland",
                name: "Grassland",
                skyTop: "#8ed1ff",
                skyBottom: "#e9f8ff",
                hill: "#73bd63",
                platformRoute: "#6c9d4a",
                platformSide: "#3d5b2b",
                sunColor: "rgba(255, 233, 140, 0.95)",
                mountainFar: "rgba(185, 198, 210, 0.92)",
                mountainMid: "rgba(150, 166, 182, 0.8)",
                waterTop: "rgba(92, 194, 242, 0.95)",
                waterMid: "rgba(58, 156, 208, 0.95)",
                waterBottom: "rgba(25, 108, 168, 0.95)",
                waveBright: "rgba(230, 248, 255, 0.62)",
                waveDim: "rgba(151, 220, 255, 0.4)",
                cloudAlpha: 0.65
            },
            {
                id: "water",
                name: "Water",
                skyTop: "#65b7ff",
                skyBottom: "#d8eeff",
                hill: "#4e89a8",
                platformRoute: "#4e7ea0",
                platformSide: "#2f546d",
                sunColor: "rgba(236, 247, 255, 0.9)",
                mountainFar: "rgba(142, 176, 201, 0.88)",
                mountainMid: "rgba(106, 142, 170, 0.8)",
                waterTop: "rgba(107, 207, 255, 0.96)",
                waterMid: "rgba(64, 164, 221, 0.94)",
                waterBottom: "rgba(29, 102, 158, 0.96)",
                waveBright: "rgba(231, 251, 255, 0.66)",
                waveDim: "rgba(160, 229, 255, 0.46)",
                cloudAlpha: 0.58
            },
            {
                id: "forest",
                name: "Forest",
                skyTop: "#6ea47b",
                skyBottom: "#cde0b7",
                hill: "#4d7a45",
                platformRoute: "#6f5e3d",
                platformSide: "#3f331f",
                sunColor: "rgba(255, 223, 132, 0.86)",
                mountainFar: "rgba(93, 122, 95, 0.9)",
                mountainMid: "rgba(70, 93, 70, 0.84)",
                waterTop: "rgba(90, 169, 136, 0.92)",
                waterMid: "rgba(57, 123, 101, 0.92)",
                waterBottom: "rgba(35, 86, 72, 0.94)",
                waveBright: "rgba(204, 246, 222, 0.55)",
                waveDim: "rgba(125, 208, 171, 0.35)",
                cloudAlpha: 0.45
            },
            {
                id: "cave",
                name: "Cave",
                skyTop: "#2b2d41",
                skyBottom: "#686f8c",
                hill: "#4e556f",
                platformRoute: "#7b828f",
                platformSide: "#515866",
                sunColor: "rgba(214, 229, 255, 0.7)",
                mountainFar: "rgba(66, 70, 88, 0.92)",
                mountainMid: "rgba(48, 52, 68, 0.88)",
                waterTop: "rgba(114, 144, 188, 0.86)",
                waterMid: "rgba(79, 106, 150, 0.86)",
                waterBottom: "rgba(46, 66, 105, 0.9)",
                waveBright: "rgba(196, 217, 249, 0.44)",
                waveDim: "rgba(128, 157, 204, 0.28)",
                cloudAlpha: 0.3
            },
            {
                id: "mountains_hills",
                name: "Mountains and Hills",
                skyTop: "#77b9ea",
                skyBottom: "#e6f2ff",
                hill: "#6aa870",
                platformRoute: "#8f7956",
                platformSide: "#59452b",
                sunColor: "rgba(255, 241, 171, 0.92)",
                mountainFar: "rgba(163, 172, 189, 0.92)",
                mountainMid: "rgba(123, 136, 157, 0.84)",
                waterTop: "rgba(117, 200, 240, 0.94)",
                waterMid: "rgba(76, 165, 214, 0.93)",
                waterBottom: "rgba(39, 113, 170, 0.95)",
                waveBright: "rgba(234, 248, 255, 0.61)",
                waveDim: "rgba(158, 222, 249, 0.42)",
                cloudAlpha: 0.62
            },
            {
                id: "volcano",
                name: "Volcano",
                skyTop: "#4b1b18",
                skyBottom: "#be5132",
                hill: "#5f3b32",
                platformRoute: "#8a5a2f",
                platformSide: "#4f2e19",
                sunColor: "rgba(255, 161, 88, 0.92)",
                mountainFar: "rgba(114, 58, 50, 0.9)",
                mountainMid: "rgba(79, 37, 34, 0.86)",
                waterTop: "rgba(233, 118, 48, 0.9)",
                waterMid: "rgba(191, 72, 26, 0.88)",
                waterBottom: "rgba(128, 38, 15, 0.9)",
                waveBright: "rgba(255, 203, 135, 0.5)",
                waveDim: "rgba(255, 140, 87, 0.35)",
                cloudAlpha: 0.2
            },
            {
                id: "space",
                name: "Space",
                skyTop: "#090a1f",
                skyBottom: "#1e2250",
                hill: "#2d3168",
                platformRoute: "#6f78c1",
                platformSide: "#434b8c",
                sunColor: "rgba(246, 248, 255, 0.92)",
                mountainFar: "rgba(68, 75, 130, 0.78)",
                mountainMid: "rgba(45, 52, 97, 0.84)",
                waterTop: "rgba(96, 118, 224, 0.9)",
                waterMid: "rgba(62, 83, 185, 0.9)",
                waterBottom: "rgba(38, 57, 144, 0.92)",
                waveBright: "rgba(214, 223, 255, 0.52)",
                waveDim: "rgba(132, 148, 245, 0.35)",
                cloudAlpha: 0.12,
                stars: true
            }
        ];
        let runTerrainOrder = [];
        let levelTheme = { ...TERRAIN_PALETTES[0] };
        let dashFxFrames = 0;
        let dashFxFromX = 0;
        let dashFxToX = 0;
        let dashFxY = 0;
        let dashState = null;
        let powerShopReturnToGame = false;

        let worldWidth = 2600;
        let solids = [];
        let enemies = [];
        let enemyProjectiles = [];
        let playerProjectiles = [];
        let coins = [];
        let spikes = [];
        let levelTemplates = {};
        let levelSpawn = { x: 80, y: GROUND_Y - 42 };
        let jumpQueued = false;
        let goal = { x: 2400, y: GROUND_Y - 440, w: 26, h: 440 };
        let standingPlatform = null;

        const skins = [
            { id: "classic", name: "Classic", cost: 0, body: "#ff5533", pants: "#2f2fbb" },
            { id: "forest", name: "Forest", cost: 1200, body: "#2f9e44", pants: "#14532d" },
            { id: "sunset", name: "Sunset", cost: 1800, body: "#f97316", pants: "#7c2d12" },
            { id: "shadow", name: "Shadow", cost: 2600, body: "#94a3b8", pants: "#0f172a" },
            { id: "royal", name: "Royal", cost: 3600, body: "#c084fc", pants: "#4c1d95" },
            { id: "ocean", name: "Ocean", cost: 4200, body: "#38bdf8", pants: "#0c4a6e" },
            { id: "ember", name: "Ember", cost: 4500, body: "#fb7185", pants: "#7f1d1d" },
            { id: "nebula", name: "Nebula", cost: 5200, body: "#a78bfa", pants: "#312e81" }
        ];

        const shopPowerUps = [
            { id: "dash_boost", name: "Dash", cost: 200 },
            { id: "shield_boost", name: "Shield (10s)", cost: 450 },
            { id: "speed_boost", name: "Speed (10s)", cost: 400 },
            { id: "jump_boost", name: "Flight (10s)", cost: 520 },
            { id: "freeze_boost", name: "Freeze Time (10s)", cost: 350 },
            { id: "hp_boost", name: "+1 Health", cost: 500 },
            { id: "tracker_boost", name: "Tracker Shot", cost: 300 }
        ];

        const rewards = [
            { id: "reward1", name: "Level Nibbler", description: "Complete 5 levels in a single run", cost: 1000, requirement: "Complete 5 levels in one run" },
            { id: "reward2", name: "Coin Goblin", description: "Collect 50 coins in a single run", cost: 800, requirement: "Collect 50 coins in one run" },
            { id: "reward3", name: "Enemy Yeeter", description: "Defeat 10 enemies in a single run", cost: 1200, requirement: "Defeat 10 enemies in one run" },
            { id: "reward4", name: "Speedy Noodle", description: "Complete a level in under 60 seconds", cost: 1500, requirement: "Complete any level in under 60 seconds" },
            { id: "reward5", name: "Level 10 Gobstopper", description: "Reach level 10", cost: 2000, requirement: "Reach level 10 in any run" },
            { id: "reward6", name: "Game Wrangler", description: "Complete the entire game", cost: 1000, requirement: "Beat all 15 levels" },
            { id: "reward7", name: "Coin Hoover 9000", description: "Collect 100 total coins across all runs", cost: 2500, requirement: "Collect 100 coins total" },
            { id: "reward8", name: "Punching Bag Pro", description: "Survive 20 enemy attacks", cost: 1800, requirement: "Take 20 hits from enemies" },
            { id: "reward9", name: "Math Goblin", description: "Answer 10 math questions correctly", cost: 3000, requirement: "Answer 10 math questions correctly" },
            { id: "reward10", name: "Untouchable Noodles", description: "Complete 3 perfect levels (no damage)", cost: 5000, requirement: "Complete 3 levels without taking damage" },
            { id: "reward11", name: "Power-Glutton", description: "Use 5 power-ups in a single run", cost: 2200, requirement: "Use 5 power-ups in one run" },
            { id: "reward12", name: "Pointzilla", description: "Score over 5000 points in a single run", cost: 2800, requirement: "Score over 5000 points in one run" },
            { id: "reward13", name: "Boss Whisperer", description: "Defeat a boss without taking damage", cost: 3500, requirement: "Defeat any boss without taking damage" },
            { id: "reward14", name: "Time Lord Jr.", description: "Complete a run in under 20 minutes", cost: 4000, requirement: "Complete all levels in under 20 minutes" },
            { id: "reward16", name: "Coin Kraken", description: "Collect 250 total coins across all runs", cost: 4200, requirement: "Collect 250 coins total" },
            { id: "reward17", name: "Ouch Collector", description: "Take 50 hits across all runs", cost: 3600, requirement: "Take 50 hits total" },
            { id: "reward18", name: "Math Wizard (kinda)", description: "Answer 25 math questions correctly", cost: 4600, requirement: "Answer 25 math questions correctly" },
            { id: "reward15", name: "Legendary Everything", description: "Achieve a perfect game (all achievements)", cost: 10000, requirement: "Unlock all other achievements" }
        ];

        let unlockedSkins = ["classic"];
        let unlockedRewards = [];
        let equippedSkin = "classic";
        let unlockedPowerUps = [];
        let selectedPowerUpId = localStorage.getItem("mrp_selected_powerup") || "";
        let dashUsesRemaining = 0;
        let trackerUsesRemaining = 0;
        let shieldUsedThisRun = false;
        let speedUsedThisRun = false;

        // Achievement tracking
        let achievements = {
            levelsCompleted: 0,
            coinsCollected: 0,
            enemiesDefeated: 0,
            fastLevelComplete: false,
            level10Reached: false,
            gameCompleted: false,
            totalCoinsCollected: 0,
            hitsTaken: 0,
            mathQuestionsCorrect: 0,
            perfectLevels: 0,
            powerUpsUsed: 0,
            highScoreRun: 0,
            bossNoDamage: false,
            fastGameComplete: false,
            levelStartHealth: 3
        };

        function checkAchievements() {
            const newUnlocks = [];

            // Check each achievement
            if (achievements.levelsCompleted >= 5 && !unlockedRewards.includes("reward1")) {
                unlockedRewards.push("reward1");
                newUnlocks.push("Level Nibbler");
            }
            if (achievements.coinsCollected >= 50 && !unlockedRewards.includes("reward2")) {
                unlockedRewards.push("reward2");
                newUnlocks.push("Coin Goblin");
            }
            if (achievements.enemiesDefeated >= 10 && !unlockedRewards.includes("reward3")) {
                unlockedRewards.push("reward3");
                newUnlocks.push("Enemy Yeeter");
            }
            if (achievements.fastLevelComplete && !unlockedRewards.includes("reward4")) {
                unlockedRewards.push("reward4");
                newUnlocks.push("Speedy Noodle");
            }
            if (achievements.level10Reached && !unlockedRewards.includes("reward5")) {
                unlockedRewards.push("reward5");
                newUnlocks.push("Level 10 Gobstopper");
            }
            if (achievements.gameCompleted && !unlockedRewards.includes("reward6")) {
                unlockedRewards.push("reward6");
                newUnlocks.push("Game Wrangler");
            }
            if (achievements.totalCoinsCollected >= 100 && !unlockedRewards.includes("reward7")) {
                unlockedRewards.push("reward7");
                newUnlocks.push("Coin Hoover 9000");
            }
            if (achievements.hitsTaken >= 20 && !unlockedRewards.includes("reward8")) {
                unlockedRewards.push("reward8");
                newUnlocks.push("Punching Bag Pro");
            }
            if (achievements.mathQuestionsCorrect >= 10 && !unlockedRewards.includes("reward9")) {
                unlockedRewards.push("reward9");
                newUnlocks.push("Math Goblin");
            }
            if (achievements.perfectLevels >= 3 && !unlockedRewards.includes("reward10")) {
                unlockedRewards.push("reward10");
                newUnlocks.push("Untouchable Noodles");
            }
            if (achievements.powerUpsUsed >= 5 && !unlockedRewards.includes("reward11")) {
                unlockedRewards.push("reward11");
                newUnlocks.push("Power-Glutton");
            }
            if (achievements.highScoreRun >= 5000 && !unlockedRewards.includes("reward12")) {
                unlockedRewards.push("reward12");
                newUnlocks.push("Pointzilla");
            }
            if (achievements.bossNoDamage && !unlockedRewards.includes("reward13")) {
                unlockedRewards.push("reward13");
                newUnlocks.push("Boss Whisperer");
            }
            if (achievements.fastGameComplete && !unlockedRewards.includes("reward14")) {
                unlockedRewards.push("reward14");
                newUnlocks.push("Time Lord Jr.");
            }
            if (achievements.totalCoinsCollected >= 250 && !unlockedRewards.includes("reward16")) {
                unlockedRewards.push("reward16");
                newUnlocks.push("Coin Kraken");
            }
            if (achievements.hitsTaken >= 50 && !unlockedRewards.includes("reward17")) {
                unlockedRewards.push("reward17");
                newUnlocks.push("Ouch Collector");
            }
            if (achievements.mathQuestionsCorrect >= 25 && !unlockedRewards.includes("reward18")) {
                unlockedRewards.push("reward18");
                newUnlocks.push("Math Wizard (kinda)");
            }
            const totalOtherRewards = rewards.filter(r => r.id !== "reward15").length;
            const earnedOtherRewards = unlockedRewards.filter(id => id !== "reward15").length;
            if (earnedOtherRewards >= totalOtherRewards && !unlockedRewards.includes("reward15")) {
                unlockedRewards.push("reward15");
                newUnlocks.push("Legendary Everything");
            }

            if (newUnlocks.length > 0) {
                menuStatus.textContent = `Achievement unlocked: ${newUnlocks.join(", ")}!`;
                saveShopState();
            }
            saveAchievementState();
        }
        function saveAchievementState() {
            localStorage.setItem("mrp_achievements", JSON.stringify(achievements));
        }

        const player = {
            x: 80,
            y: GROUND_Y - 42,
            w: 34,
            h: 42,
            vx: 0,
            vy: 0,
            onGround: false,
            jumpsUsed: 0,
            maxJumps: 2
        };
        let playerFacing = 1;

        function rectCollision(a, b) {
            return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
        }

        function clamp(value, min, max) {
            return Math.max(min, Math.min(max, value));
        }

        function shuffle(array) {
            for (let i = array.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [array[i], array[j]] = [array[j], array[i]];
            }
            return array;
        }
        function getTerrainById(id) {
            return TERRAIN_PALETTES.find(t => t.id === id) || TERRAIN_PALETTES[0] || null;
        }
        function randomInt(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }
        function clampInt(value, min, max) {
            return Math.max(min, Math.min(max, value));
        }
        function mutateHexColor(hex, delta) {
            const clean = String(hex || "").replace("#", "");
            if (clean.length !== 6) return hex;
            const r = clampInt(parseInt(clean.slice(0, 2), 16) + delta, 0, 255);
            const g = clampInt(parseInt(clean.slice(2, 4), 16) + delta, 0, 255);
            const b = clampInt(parseInt(clean.slice(4, 6), 16) + delta, 0, 255);
            return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
        }
        function mutateRgbaColor(color, deltaRgb, deltaAlpha) {
            const m = String(color || "").match(/rgba?\(([^)]+)\)/i);
            if (!m) return color;
            const parts = m[1].split(",").map(v => Number(v.trim()));
            if (parts.length < 3) return color;
            const r = clampInt((parts[0] || 0) + deltaRgb, 0, 255);
            const g = clampInt((parts[1] || 0) + deltaRgb, 0, 255);
            const b = clampInt((parts[2] || 0) + deltaRgb, 0, 255);
            const a = clamp((parts.length > 3 ? parts[3] : 1) + deltaAlpha, 0.05, 1);
            return `rgba(${r}, ${g}, ${b}, ${a.toFixed(2)})`;
        }
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            GROUND_Y = canvas.height - 110;
        }
        function generateMathQuestion(level) {
            const difficulty = level <= 5 ? "easy" : (level <= 10 ? "medium" : "hard");
            let question, answer;
            if (difficulty === "easy") {
                const operations = ['plus', 'minus'];
                const op = operations[Math.floor(Math.random() * operations.length)];
                const a = randomInt(1, 20);
                const b = randomInt(1, op === 'minus' ? a : 20);
                question = `${a} ${op} ${b}`;
                answer = op === "plus" ? a + b : a - b;
            } else if (difficulty === "medium") {
                const operations = ['plus', 'minus', 'times'];
                const op = operations[Math.floor(Math.random() * operations.length)];
                if (op === 'times') {
                    const a = randomInt(2, 10);
                    const b = randomInt(2, 10);
                    question = `${a} times ${b}`;
                    answer = a * b;
                } else {
                    const a = randomInt(10, 50);
                    const b = randomInt(1, op === 'minus' ? a : 30);
                    question = `${a} ${op} ${b}`;
                    answer = op === "plus" ? a + b : a - b;
                }
            } else {
                const operations = ['plus', 'minus', 'times', 'divided by'];
                const op = operations[Math.floor(Math.random() * operations.length)];
                if (op === 'times') {
                    const a = randomInt(5, 15);
                    const b = randomInt(2, 12);
                    question = `${a} times ${b}`;
                    answer = a * b;
                } else if (op === 'divided by') {
                    const divAnswer = randomInt(2, 12);
                    const b = randomInt(2, 10);
                    const a = divAnswer * b;
                    question = `${a} divided by ${b}`;
                    answer = divAnswer;
                } else {
                    const a = randomInt(20, 100);
                    const b = randomInt(5, op === 'minus' ? a : 50);
                    question = `${a} ${op} ${b}`;
                    answer = op === "plus" ? a + b : a - b;
                }
            }
            return { question, answer, options: generateOptions(answer) };
        }
        function generateOptions(correct) {
            const options = Array(4).fill(null);
            const correctIndex = randomInt(0, 3);
            options[correctIndex] = correct;
            while (options.includes(null)) {
                const wrong = correct + randomInt(-10, 10);
                if (wrong !== correct && !options.includes(wrong)) {
                    const slot = options.indexOf(null);
                    options[slot] = wrong;
                }
            }
            return options;
        }
        function createProceduralTerrain(levelIndex = 0) {
            if (!TERRAIN_PALETTES.length) {
                return {
                    id: `fallback_${Date.now()}_${levelIndex}`,
                    name: "Fallback",
                    skyTop: "#8ed1ff",
                    skyBottom: "#e9f8ff",
                    hill: "#73bd63",
                    platformRoute: "#6c9d4a",
                    platformSide: "#3d5b2b",
                    sunColor: "rgba(255, 233, 140, 0.95)",
                    mountainFar: "rgba(185, 198, 210, 0.92)",
                    mountainMid: "rgba(150, 166, 182, 0.8)",
                    waterTop: "rgba(92, 194, 242, 0.95)",
                    waterMid: "rgba(58, 156, 208, 0.95)",
                    waterBottom: "rgba(25, 108, 168, 0.95)",
                    waveBright: "rgba(230, 248, 255, 0.62)",
                    waveDim: "rgba(151, 220, 255, 0.4)",
                    cloudAlpha: 0.65
                };
            }
            const base = TERRAIN_PALETTES[Math.floor(Math.random() * TERRAIN_PALETTES.length)];
            const shade = randomInt(-26, 26);
            const skyShade = randomInt(-16, 16);
            const waterShade = randomInt(-20, 20);
            const cloudAlpha = clamp((base.cloudAlpha || 0.65) + (Math.random() * 0.2 - 0.1), 0.05, 0.9);
            const terrain = {
                ...base,
                id: `${base.id}_v_${Date.now()}_${levelIndex}_${Math.floor(Math.random() * 10000)}`,
                name: `${base.name} Variant`,
                skyTop: mutateHexColor(base.skyTop, skyShade),
                skyBottom: mutateHexColor(base.skyBottom, skyShade + randomInt(-8, 8)),
                hill: mutateHexColor(base.hill, shade),
                platformRoute: mutateHexColor(base.platformRoute, shade + randomInt(-10, 10)),
                platformSide: mutateHexColor(base.platformSide, shade + randomInt(-10, 10)),
                cloudAlpha,
                sunColor: mutateRgbaColor(base.sunColor, randomInt(-15, 15), Math.random() * 0.12 - 0.06),
                mountainFar: mutateRgbaColor(base.mountainFar, randomInt(-12, 12), Math.random() * 0.12 - 0.06),
                mountainMid: mutateRgbaColor(base.mountainMid, randomInt(-12, 12), Math.random() * 0.12 - 0.06),
                waterTop: mutateRgbaColor(base.waterTop, waterShade, Math.random() * 0.1 - 0.05),
                waterMid: mutateRgbaColor(base.waterMid, waterShade, Math.random() * 0.1 - 0.05),
                waterBottom: mutateRgbaColor(base.waterBottom, waterShade, Math.random() * 0.1 - 0.05),
                waveBright: mutateRgbaColor(base.waveBright, randomInt(-12, 12), Math.random() * 0.1 - 0.05),
                waveDim: mutateRgbaColor(base.waveDim, randomInt(-12, 12), Math.random() * 0.1 - 0.05)
            };
            if (!base.stars && Math.random() < 0.08) terrain.stars = true;
            return terrain;
        }
        function generateTerrainSequence(count) {
            const result = [];
            while (result.length < count) {
                result.push(createProceduralTerrain(result.length));
            }
            return result;
        }
        function getTerrainForLevel(level) {
            const item = runTerrainOrder[level - 1];
            if (!item) return createProceduralTerrain(level - 1);
            if (typeof item === "string") return { ...getTerrainById(item) };
            return { ...item };
        }
        function getTerrainKey() {
            return String(levelTheme.id || "").split("_v_")[0] || "grassland";
        }
        function buildMenuTerrainBackground(terrainOverride = null) {
            const t = terrainOverride || createProceduralTerrain(Math.floor(Math.random() * 9999));
            const svg = `
<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900'>
  <defs>
    <linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0' stop-color='${t.skyTop}'/>
      <stop offset='1' stop-color='${t.skyBottom}'/>
    </linearGradient>
    <linearGradient id='water' x1='0' y1='0' x2='0' y2='1'>
      <stop offset='0' stop-color='${t.waterTop}'/>
      <stop offset='0.5' stop-color='${t.waterMid}'/>
      <stop offset='1' stop-color='${t.waterBottom}'/>
    </linearGradient>
  </defs>
  <rect width='1600' height='900' fill='url(#sky)'/>
  <circle cx='1320' cy='118' r='68' fill='${t.sunColor}'/>
  <path d='M-40 720 C200 650 380 730 620 706 C840 684 1020 756 1260 724 C1400 705 1500 736 1640 724 L1640 900 L-40 900 Z' fill='${t.hill}'/>
  <rect y='770' width='1600' height='130' fill='url(#water)'/>
</svg>`;
            return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
        }
        function applyMenuTerrainBackground(terrain) {
            const t = terrain || createProceduralTerrain(Math.floor(Math.random() * 9999));
            const bg = buildMenuTerrainBackground(t);
            const glowA = t.sunColor || "rgba(255,238,175,0.24)";
            const glowB = t.waveBright || "rgba(188,236,255,0.2)";
            const baseGrad = `linear-gradient(135deg, ${t.skyTop} 0%, ${t.skyBottom} 55%, ${t.hill} 100%)`;
            ["main", "skinShop", "powerShop", "settings", "rewards"].forEach(key => {
                const el = screens[key];
                if (!el) return;
                el.classList.add("menu-animated");
                el.style.backgroundImage = `${bg}, radial-gradient(circle at 14% 18%, ${glowA}, transparent 32%), radial-gradient(circle at 84% 10%, ${glowB}, transparent 30%), ${baseGrad}`;
                el.style.backgroundSize = "cover, 220% 220%, 180% 180%, 140% 140%";
                el.style.backgroundPosition = "center, 10% 20%, 90% 10%, 0% 0%";
                el.style.backgroundRepeat = "no-repeat, no-repeat, no-repeat, no-repeat";
            });
        }
        function applyRandomMenuBackground() {
            applyMenuTerrainBackground(createProceduralTerrain(Math.floor(Math.random() * 9999)));
        }
        let menuTerrainTimer = null;
        let menuTerrainIndex = 0;
        function startMenuTerrainAnimation() {
            if (menuTerrainTimer) clearInterval(menuTerrainTimer);
            const cycle = TERRAIN_PALETTES.map(t => ({ ...t }));
            const step = () => {
                const base = cycle[menuTerrainIndex % cycle.length];
                applyMenuTerrainBackground(base);
                menuTerrainIndex += 1;
            };
            step();
            menuTerrainTimer = setInterval(step, 9000);
        }

        function getSkinById(id) {
            return skins.find(s => s.id === id) || skins[0];
        }
        function getPowerUpById(id) {
            return shopPowerUps.find(p => p.id === id) || null;
        }
        function hasOwnedPowerUp(id) {
            return unlockedPowerUps.includes(id);
        }
        function addOwnedPowerUp(id) {
            if (!hasOwnedPowerUp(id)) unlockedPowerUps.push(id);
        }
        function consumeOwnedPowerUp(id) {
            unlockedPowerUps = unlockedPowerUps.filter(p => p !== id);
            if (selectedPowerUpId === id) selectedPowerUpId = "";
        }
        function getMaxHealth() {
            return 5;
        }
        function getHeartIcons() {
            return health > 0 ? "\u2764\uFE0F".repeat(health) : "NONE";
        }
        function isBossLevel(level) {
            return BOSS_LEVELS.includes(level);
        }
        function getBossForLevel(level) {
            return enemies.find(e => e.type === "boss" && !e.dead && e.level === level) || null;
        }
        function getBossConfig(level) {
            if (level === 5) {
                return {
                    label: "Goomba Boss",
                    archetype: "goomba",
                    maxHealth: 4,
                    speed: 1.8,
                    jumpForce: 8.2,
                    jumpEveryMin: 78,
                    jumpEveryMax: 112,
                    shootEveryMin: 9999,
                    shootEveryMax: 9999,
                    projectileSpeed: 0,
                    reward: 900,
                    body: "#8b5cf6",
                    belly: "#c4b5fd",
                    eye: "#f8fafc"
                };
            }
            if (level === 10) {
                return {
                    label: "Bowser Boss",
                    archetype: "bowser",
                    maxHealth: 7,
                    speed: 2.25,
                    jumpForce: 8.9,
                    jumpEveryMin: 64,
                    jumpEveryMax: 92,
                    shootEveryMin: 120,
                    shootEveryMax: 168,
                    projectileSpeed: 4.2,
                    reward: 1800,
                    body: "#ef4444",
                    belly: "#fca5a5",
                    eye: "#fff7ed"
                };
            }
            return {
                label: "Evil Runner Boss",
                archetype: "evil_runner",
                maxHealth: 11,
                speed: 2.9,
                jumpForce: 9.8,
                jumpEveryMin: 48,
                jumpEveryMax: 74,
                shootEveryMin: 76,
                shootEveryMax: 118,
                projectileSpeed: 5.2,
                reward: 3000,
                body: "#0f172a",
                belly: "#64748b",
                eye: "#f8fafc"
            };
        }
        function addLevelBoss(level, routePlatforms) {
            if (!isBossLevel(level)) return;
            const cfg = getBossConfig(level);
            const arenaW = level === 5 ? 420 : (level === 10 ? 520 : 620);
            const arenaH = 24;
            const bossW = level === 5 ? 54 : (level === 10 ? 60 : 66);
            const bossH = level === 5 ? 52 : (level === 10 ? 58 : 64);
            const nearGoal = goal.x;
            const arenaX = clamp(nearGoal - arenaW - 120, 320, Math.max(420, worldWidth - arenaW - 220));
            const fallbackY = routePlatforms.length ? routePlatforms[routePlatforms.length - 1].y : (GROUND_Y - 170);
            const arenaY = clamp(fallbackY + randomInt(-12, 12), 170, GROUND_Y - 108);

            addPlatform(arenaX, arenaY, arenaW, arenaH, true);
            const arena = solids[solids.length - 1];
            routePlatforms.push(arena);

            goal.x = clamp(arenaX + arenaW + randomInt(86, 116), arenaX + arenaW + 70, worldWidth - 72);
            levelSpawn = routePlatforms.length > 1
                ? { x: routePlatforms[0].x + 12, y: routePlatforms[0].y - player.h }
                : levelSpawn;

            const minX = arenaX + 14;
            const maxX = arenaX + arenaW - bossW - 14;
            const boss = {
                type: "boss",
                level,
                label: cfg.label,
                archetype: cfg.archetype,
                x: minX + Math.max(0, (maxX - minX) * 0.55),
                y: arenaY - bossH,
                w: bossW,
                h: bossH,
                minX,
                maxX,
                vx: cfg.speed * (Math.random() > 0.5 ? 1 : -1),
                speed: cfg.speed,
                baseY: arenaY - bossH,
                vy: 0,
                jumpForce: cfg.jumpForce,
                jumpTimer: randomInt(cfg.jumpEveryMin, cfg.jumpEveryMax),
                jumpEveryMin: cfg.jumpEveryMin,
                jumpEveryMax: cfg.jumpEveryMax,
                shootTimer: randomInt(cfg.shootEveryMin, cfg.shootEveryMax),
                shootEveryMin: cfg.shootEveryMin,
                shootEveryMax: cfg.shootEveryMax,
                projectileSpeed: cfg.projectileSpeed,
                health: cfg.maxHealth,
                maxHealth: cfg.maxHealth,
                reward: cfg.reward,
                hitFlash: 0,
                bodyColor: cfg.body,
                bellyColor: cfg.belly,
                eyeColor: cfg.eye
            };
            enemies.push(boss);
        }

        function showScreen(name) {
            Object.keys(screens).forEach(key => {
                const isActive = key === name;
                screens[key].classList.toggle("hidden", !isActive);
                screens[key].style.pointerEvents = isActive ? "auto" : "none";
                screens[key].setAttribute("aria-hidden", isActive ? "false" : "true");
            });
        }
        function closeGameQuickMenu() {
            if (!gameMenuPanel || !menuBtn) return;
            gameMenuPanel.classList.add("hidden");
            gameMenuPanel.setAttribute("aria-hidden", "true");
            menuBtn.setAttribute("aria-expanded", "false");
        }
        function refreshGameQuickMenuState() {
            if (!gameMenuContinueBtn) return;
            gameMenuContinueBtn.disabled = !canContinue();
        }
        function toggleGameQuickMenu() {
            if (!gameMenuPanel || !menuBtn) return;
            const opening = gameMenuPanel.classList.contains("hidden");
            if (opening) {
                refreshGameQuickMenuState();
                gameMenuPanel.classList.remove("hidden");
                gameMenuPanel.setAttribute("aria-hidden", "false");
                menuBtn.setAttribute("aria-expanded", "true");
            } else {
                closeGameQuickMenu();
            }
        }

        function openMainMenu(message = "Welcome", showVictoryBack = false) {
            gamePaused = true;
            saveGameState();
            startMenuTerrainAnimation();
            menuStatus.textContent = message;
            shopNavBtn.disabled = false;
            if (powerNavBtn) powerNavBtn.disabled = false;
            continueBtn.disabled = !hasStartedRun || !canContinue();
            if (victoryBackBtn) {
                victoryBackBtn.classList.toggle("hidden", !showVictoryBack);
            }
            closeGameQuickMenu();
            showScreen("main");
        }

        function openGameScreen() {
            showScreen("game");
            gamePaused = false;
            closeGameQuickMenu();
            refreshGameQuickMenuState();
            refreshPowerButtonVisibility();
            updateUI();
        }

        function openSkinShopScreen() {
            closeGameQuickMenu();
            showScreen("skinShop");
            renderShop();
        }

        function openRewardsScreen() {
            closeGameQuickMenu();
            showScreen("rewards");
            renderRewards();
        }

        function openPowerShopScreen() {
            closeGameQuickMenu();
            powerShopReturnToGame = !screens.game.classList.contains("hidden");
            showScreen("powerShop");
            renderShop();
        }
        function returnFromPowerShop() {
            if (powerShopReturnToGame && hasStartedRun) {
                openGameScreen();
            } else {
                openMainMenu("Welcome");
            }
        }

        function openSettingsScreen() {
            closeGameQuickMenu();
            showScreen("settings");
        }

        function resetPlayerPosition() {
            player.x = levelSpawn.x;
            player.y = levelSpawn.y;
            player.vx = 0;
            player.vy = 0;
            playerFrozenFrames = 0;
            trapContactCooldownFrames = 0;
            dashState = null;
            player.onGround = false;
            player.jumpsUsed = 0;
            standingPlatform = null;
            playerFacing = 1;
            cameraX = 0;
        }

        function addPlatform(x, y, w, h = 24, route = false) {
            solids.push({ x, y, w, h, kind: "platform", route });
        }
        function addMovingPlatform(x, y, w, h = 20, route = true, axis = "x", distance = 120, speed = 1.2) {
            solids.push({
                x,
                y,
                w,
                h,
                kind: "moving_platform",
                route,
                axis,
                originX: x,
                originY: y,
                distance,
                speed,
                t: Math.random() * Math.PI * 2,
                dx: 0,
                dy: 0
            });
        }

        function addGround(x, w) {
            solids.push({ x, y: GROUND_Y, w, h: canvas.height - GROUND_Y, kind: "ground", route: false });
        }

        function addEnemyOnPlatform(platform, speed, level, tier) {
            const roll = Math.random();
            let type = "walker";
            const terrainKey = getTerrainKey();
            const prefersFlyer = terrainKey === "water" || terrainKey === "space" || terrainKey === "mountains_hills";
            const prefersShooter = terrainKey === "forest" || terrainKey === "cave" || terrainKey === "volcano";
            const prefersBomb = terrainKey === "volcano" || terrainKey === "cave";
            const prefersPiranha = terrainKey === "forest" || terrainKey === "grassland" || terrainKey === "water";
            if (prefersFlyer && roll > 0.62) type = "flyer";
            if (prefersShooter && roll > 0.68) type = "shooter";
            if (prefersBomb && roll > 0.74) type = "bomb";
            if (prefersPiranha && roll > 0.8) type = "piranha";
            if (tier !== "easy" && roll > 0.7) type = "beetle";
            if (tier === "hard" && roll > 0.82) type = "hopper";
            if (tier === "hard" && prefersFlyer && roll > 0.9) type = "flyer";
            if (tier === "hard" && prefersShooter && roll > 0.9) type = "shooter";
            if (tier === "hard" && prefersBomb && roll > 0.92) type = "bomb";
            if (tier !== "easy" && roll > 0.85) type = "chaser";

            const eW =
                type === "beetle" ? 32 :
                (type === "flyer" ? 28 :
                    (type === "piranha" ? 26 :
                        (type === "bomb" ? 24 :
                            (type === "chaser" ? 28 :
                                (type === "shooter" ? 30 : 30)))));
            const eH =
                type === "beetle" ? 24 :
                (type === "flyer" ? 24 :
                    (type === "piranha" ? 30 :
                        (type === "bomb" ? 24 :
                            (type === "chaser" ? 28 :
                                (type === "shooter" ? 30 : 30)))));
            const minX = platform.x + 6;
            const maxX = platform.x + platform.w - eW - 6;
            if (maxX <= minX) return;

            const baseY = platform.y - eH;
            const enemy = {
                type,
                x: minX + Math.random() * (maxX - minX),
                y: baseY,
                w: eW,
                h: eH,
                vx: speed * (Math.random() > 0.5 ? 1 : -1),
                minX,
                maxX
            };
            if (type === "beetle") {
                enemy.vx *= 1.22;
            }
            if (type === "hopper") {
                enemy.baseY = baseY;
                enemy.vy = 0;
                enemy.jumpTimer = randomInt(35, 85) - Math.min(20, level);
                enemy.vx *= 0.78;
            }
            if (type === "flyer") {
                enemy.baseY = Math.max(96, baseY - randomInt(72, 140));
                enemy.y = enemy.baseY;
                enemy.floatAmp = randomInt(10, 20);
                enemy.floatSpeed = 0.08 + Math.random() * 0.07;
                enemy.phase = Math.random() * Math.PI * 2;
                enemy.vx *= 0.92;
                enemy.chaseSpeed = Math.max(1.2, speed * 1.15);
                enemy.chaseVert = 1.1 + Math.min(1.4, level * 0.05);
                enemy.minY = Math.max(72, enemy.baseY - 140);
                enemy.maxY = Math.min(GROUND_Y - 160, enemy.baseY + 90);
                enemy.chaseRadius = randomInt(240, 340);
            }
            if (type === "shooter") {
                enemy.vx = 0;
                enemy.shootTimer = randomInt(88, 150) - Math.min(30, level);
                enemy.projectileSpeed = 3 + Math.min(3, level * 0.08);
            }
            if (type === "bomb") {
                enemy.vx *= 0.62;
                enemy.armed = false;
                enemy.fuse = randomInt(80, 130);
                enemy.explodingFrames = 0;
                enemy.explosionRadius = 72;
            }
            if (type === "piranha") {
                enemy.vx = 0;
                enemy.baseY = platform.y - eH;
                enemy.topY = Math.max(78, enemy.baseY - randomInt(56, 96));
                enemy.hiddenY = platform.y - 6;
                enemy.y = enemy.hiddenY;
                enemy.aggroRange = randomInt(180, 260);
                enemy.seeHeight = randomInt(130, 190);
                enemy.waveSpeed = 0.06 + Math.random() * 0.05;
                enemy.wavePhase = Math.random() * Math.PI * 2;
            }
            if (type === "chaser") {
                enemy.vx = 0;
                enemy.chaseSpeed = speed * 1.2;
                enemy.chaseRange = randomInt(200, 300);
                enemy.returnSpeed = speed * 0.8;
                enemy.homeX = enemy.x;
            }
            enemies.push(enemy);
        }
        function addHazardOnPlatform(platform, level, tier, hazardIndex) {
            if (!platform || platform.w < 64) return;
            const roll = Math.random();
            const terrainKey = getTerrainKey();
            let type = "spike";
            const terrainTrap =
                (terrainKey === "volcano" || terrainKey === "cave" || terrainKey === "desert") ? "burn" :
                (terrainKey === "forest" || terrainKey === "grassland" || terrainKey === "water") ? "poison" :
                (terrainKey === "space" || terrainKey === "mountains_hills") ? "freeze" :
                "";
            if (terrainTrap && Math.random() < 0.72) {
                type = terrainTrap;
            } else {
                if (tier !== "easy" && roll > 0.62) type = "saw";
                if (tier === "hard" && roll > 0.84) type = "flame";
            }

            if (type === "spike") {
                const hx = platform.x + 14 + Math.floor(Math.random() * Math.max(1, platform.w - 42));
                if (!spikes.some(s => Math.abs((s.x + s.w / 2) - (hx + 13)) < 58 && Math.abs(s.y - (platform.y - 16)) < 40)) {
                    spikes.push({ type: "spike", x: hx, y: platform.y - 16, w: 26, h: 16 });
                }
                return;
            }
            if (type === "saw") {
                const size = 22;
                const minX = platform.x + 10;
                const maxX = platform.x + platform.w - size - 10;
                if (maxX <= minX) return;
                const startX = minX + Math.random() * (maxX - minX);
                spikes.push({
                    type: "saw",
                    x: startX,
                    y: platform.y - size,
                    w: size,
                    h: size,
                    minX,
                    maxX,
                    vx: (1.3 + Math.min(2.2, level * 0.06) + hazardIndex * 0.01) * (Math.random() > 0.5 ? 1 : -1)
                });
                return;
            }
            if (type === "poison") {
                const pw = 28;
                const ph = 12;
                const px = platform.x + 12 + Math.floor(Math.random() * Math.max(1, platform.w - pw - 20));
                spikes.push({
                    type: "poison",
                    x: px,
                    y: platform.y - ph,
                    w: pw,
                    h: ph
                });
                return;
            }
            if (type === "freeze") {
                const fw = 22;
                const fh = 20;
                const fx = platform.x + 12 + Math.floor(Math.random() * Math.max(1, platform.w - fw - 20));
                spikes.push({
                    type: "freeze",
                    x: fx,
                    y: platform.y - fh,
                    w: fw,
                    h: fh
                });
                return;
            }
            if (type === "burn") {
                const bw = 18;
                const bh = 22;
                const bx = platform.x + 12 + Math.floor(Math.random() * Math.max(1, platform.w - bw - 20));
                spikes.push({
                    type: "burn",
                    x: bx,
                    y: platform.y - bh,
                    w: bw,
                    h: bh
                });
                return;
            }
            const fw = 18;
            const fh = 22;
            const fx = platform.x + 12 + Math.floor(Math.random() * Math.max(1, platform.w - fw - 20));
            spikes.push({
                type: "flame",
                x: fx,
                y: platform.y - fh,
                w: fw,
                h: fh,
                period: randomInt(84, 132),
                phase: randomInt(0, 80)
            });
        }

        function addCoinRow(x, y, count, spacing = 28) {
            for (let i = 0; i < count; i++) {
                coins.push({ x: x + i * spacing, y, w: 16, h: 16, taken: false });
            }
        }
        function canPlacePlatformWithSpacing(x, y, w, h, padX = 28, padY = 30) {
            const probe = { x: x - padX, y: y - padY, w: w + padX * 2, h: h + padY * 2 };
            return solids.every(s => !rectCollision(probe, { x: s.x, y: s.y, w: s.w, h: s.h }));
        }
        function formatFrames(frames) {
            const totalCentiseconds = Math.floor((frames * 100) / 60);
            const minutes = Math.floor(totalCentiseconds / 6000);
            const seconds = Math.floor((totalCentiseconds % 6000) / 100);
            const cs = totalCentiseconds % 100;
            return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
        }
        function formatSecondsFromFrames(frames) {
            const safeFrames = Math.max(0, Number(frames) || 0);
            return `${(safeFrames / 60).toFixed(1)}s`;
        }
        function getActiveEffectTimers() {
            const timers = [];
            if (effectShield > 0) timers.push(`SHIELD ${formatSecondsFromFrames(effectShield)}`);
            if (effectSpeed > 0) timers.push(`SPEED ${formatSecondsFromFrames(effectSpeed)}`);
            if (effectJump > 0) timers.push(`FLIGHT ${formatSecondsFromFrames(effectJump)}`);
            if (effectFreezeTime > 0) timers.push(`FREEZE ${formatSecondsFromFrames(effectFreezeTime)}`);
            if (effectImmortal > 0) timers.push(`IMMORTAL ${formatSecondsFromFrames(effectImmortal)}`);
            return timers;
        }
        function showTimeStats() {
            const best = bestTimeFrames > 0 ? formatFrames(bestTimeFrames) : "No clear time yet";
            const last = lastRunTimeFrames > 0 ? formatFrames(lastRunTimeFrames) : "No finished run yet";
            alert(`Best: ${best}\nLast: ${last}`);
        }
        function refreshPowerButtonVisibility() {
            const shouldShow =
                selectedPowerUpId === "shield_boost" ||
                selectedPowerUpId === "speed_boost" ||
                selectedPowerUpId === "dash_boost" ||
                selectedPowerUpId === "jump_boost" ||
                selectedPowerUpId === "freeze_boost" ||
                selectedPowerUpId === "tracker_boost";
            powerBtn.classList.toggle("hidden", !shouldShow);
            powerBtn.disabled = !shouldShow;
            if (!shouldShow) {
                powerBtn.textContent = "Use Power (E)";
                return;
            }
            if (selectedPowerUpId === "dash_boost") {
                powerBtn.textContent = `Dash (${dashUsesRemaining}) [E]`;
            } else if (selectedPowerUpId === "shield_boost") {
                const on = effectShield > 0 ? ` ON:${formatSecondsFromFrames(effectShield)}` : "";
                const cd = shieldCooldownFrames > 0 ? ` CD:${(shieldCooldownFrames / 60).toFixed(1)}s` : "";
                powerBtn.textContent = `Shield${on}${cd} [E]`;
            } else if (selectedPowerUpId === "speed_boost") {
                const on = effectSpeed > 0 ? ` ON:${formatSecondsFromFrames(effectSpeed)}` : "";
                const cd = speedCooldownFrames > 0 ? ` CD:${(speedCooldownFrames / 60).toFixed(1)}s` : "";
                powerBtn.textContent = `Speed${on}${cd} [E]`;
            } else if (selectedPowerUpId === "jump_boost") {
                const on = effectJump > 0 ? ` ON:${formatSecondsFromFrames(effectJump)}` : "";
                const cd = jumpCooldownFrames > 0 ? ` CD:${(jumpCooldownFrames / 60).toFixed(1)}s` : "";
                powerBtn.textContent = `Flight${on}${cd} [E]`;
            } else if (selectedPowerUpId === "freeze_boost") {
                const on = effectFreezeTime > 0 ? ` ON:${formatSecondsFromFrames(effectFreezeTime)}` : "";
                powerBtn.textContent = `Freeze Time${on} [E]`;
            } else if (selectedPowerUpId === "tracker_boost") {
                powerBtn.textContent = `Tracker Shot (${trackerUsesRemaining}) [E]`;
            } else {
                powerBtn.textContent = "Use Power (E)";
            }
        }
        function registerPowerUpUse() {
            achievements.powerUpsUsed += 1;
            checkAchievements();
        }
        function useSelectedPowerUpInGame() {
            if (!hasStartedRun || gameOver || gameWon || screens.game.classList.contains("hidden")) {
                return;
            }
            if (!selectedPowerUpId) {
                menuStatus.textContent = "Select a power-up in the Shop first.";
                return;
            }
            if (!hasOwnedPowerUp(selectedPowerUpId)) {
                menuStatus.textContent = "Buy this power-up first in the shop.";
                selectedPowerUpId = "";
                updateUI();
                saveShopState();
                return;
            }
            if (selectedPowerUpId === "tracker_boost") {
                if (trackerUsesRemaining <= 0) {
                    menuStatus.textContent = "No tracker charges left. Buy Tracker Shot again.";
                    trackerUsesRemaining = 0;
                    consumeOwnedPowerUp("tracker_boost");
                    updateUI();
                    saveShopState();
                    return;
                }
                fireTrackerShot();
                registerPowerUpUse();
                trackerUsesRemaining -= 1;
                if (trackerUsesRemaining <= 0) {
                    trackerUsesRemaining = 0;
                    consumeOwnedPowerUp("tracker_boost");
                }
                updateUI();
                saveShopState();
                saveGameState();
                return;
            }
            if (selectedPowerUpId === "hp_boost") {
                if (health >= getMaxHealth()) {
                    menuStatus.textContent = "Health is already at max.";
                    return;
                }
                health = Math.min(getMaxHealth(), health + 1);
                consumeOwnedPowerUp("hp_boost");
                registerPowerUpUse();
                updateUI();
                saveShopState();
                return;
            }
            if (selectedPowerUpId === "shield_boost") {
                if (shieldCooldownFrames > 0) {
                    menuStatus.textContent = `Shield cooldown: ${(shieldCooldownFrames / 60).toFixed(1)}s`;
                    return;
                }
                effectShield = Math.max(effectShield, 600);
                shieldCooldownFrames = 600;
                consumeOwnedPowerUp("shield_boost");
                registerPowerUpUse();
            }
            if (selectedPowerUpId === "speed_boost") {
                if (speedCooldownFrames > 0) {
                    menuStatus.textContent = `Speed cooldown: ${(speedCooldownFrames / 60).toFixed(1)}s`;
                    return;
                }
                effectSpeed = Math.max(effectSpeed, 600);
                speedCooldownFrames = 600;
                consumeOwnedPowerUp("speed_boost");
                registerPowerUpUse();
            }
            if (selectedPowerUpId === "jump_boost") {
                if (jumpCooldownFrames > 0) {
                    menuStatus.textContent = `Flight cooldown: ${(jumpCooldownFrames / 60).toFixed(1)}s`;
                    return;
                }
                effectJump = Math.max(effectJump, 600);
                jumpCooldownFrames = 600;
                consumeOwnedPowerUp("jump_boost");
                registerPowerUpUse();
            }
            if (selectedPowerUpId === "freeze_boost") {
                effectFreezeTime = Math.max(effectFreezeTime, 600);
                consumeOwnedPowerUp("freeze_boost");
                registerPowerUpUse();
            }
            if (selectedPowerUpId === "dash_boost") {
                if (dashUsesRemaining <= 0) {
                    menuStatus.textContent = "No dash charges left. Buy Dash again.";
                    consumeOwnedPowerUp("dash_boost");
                    updateUI();
                    saveShopState();
                    return;
                }
                dashForward(220);
                registerPowerUpUse();
                dashUsesRemaining -= 1;
                if (dashUsesRemaining <= 0) {
                    dashUsesRemaining = 0;
                    consumeOwnedPowerUp("dash_boost");
                }
            }
            updateUI();
            saveShopState();
            saveGameState();
        }
        function dashForward(distance = 220) {
            const startX = player.x;
            const startY = player.y;
            let targetX = clamp(player.x + distance, 0, worldWidth - player.w);
            const playerCenter = () => targetX + player.w / 2;
            let attempts = 0;
            while (attempts < 6 && spikes.some(sp => Math.abs((sp.x + sp.w / 2) - playerCenter()) < 26)) {
                targetX = Math.max(0, targetX - 42);
                attempts++;
            }
            const xCenter = targetX + player.w / 2;
            const candidates = solids.filter(s => xCenter >= s.x && xCenter <= (s.x + s.w));
            const stand = candidates.length ? candidates.reduce((acc, cur) => (cur.y > acc.y ? cur : acc), candidates[0]) : null;
            const targetY = stand ? stand.y - player.h : GROUND_Y - player.h;
            dashState = {
                fromX: startX,
                toX: targetX,
                fromY: startY,
                toY: targetY,
                frame: 0,
                total: 10
            };
            dashFxFrames = 14;
            dashFxFromX = startX + (player.w * 0.4);
            dashFxToX = targetX + (player.w * 0.6);
            dashFxY = Math.max(20, startY + (player.h * 0.6));
        }
        function getNearestEnemyTarget(fromX, fromY) {
            let nearest = null;
            let bestDistSq = Infinity;
            enemies.forEach(e => {
                if (!e || e.dead) return;
                const tx = e.x + e.w / 2;
                const ty = e.y + e.h / 2;
                const dx = tx - fromX;
                const dy = ty - fromY;
                const d2 = dx * dx + dy * dy;
                if (d2 < bestDistSq) {
                    bestDistSq = d2;
                    nearest = e;
                }
            });
            return nearest;
        }
        function fireTrackerShot() {
            const startX = player.x + player.w / 2 + playerFacing * 10;
            const startY = player.y + player.h * 0.42;
            const target = getNearestEnemyTarget(startX, startY);
            const speed = 7.2;
            let vx = playerFacing * speed;
            let vy = 0;
            if (target) {
                const dx = (target.x + target.w / 2) - startX;
                const dy = (target.y + target.h / 2) - startY;
                const mag = Math.hypot(dx, dy) || 1;
                vx = (dx / mag) * speed;
                vy = (dy / mag) * speed;
            }
            playerProjectiles.push({
                x: startX - 5,
                y: startY - 5,
                w: 10,
                h: 10,
                vx,
                vy,
                speed,
                turnRate: 0.2,
                life: 150,
                target
            });
        }
        function deepCopy(value) {
            return JSON.parse(JSON.stringify(value));
        }
        function addGroundElements(level, tier) {
            // Ground is lava now: keep it clear of coins, traps, and ground enemies.
            return;
            const groundElementCount = tier === "easy" ? 18 : (tier === "medium" ? 24 : 30);
            let elementX = 120;

            for (let i = 0; i < groundElementCount && elementX < worldWidth - 200; i++) {
                const elementType = Math.random();

                if (elementType < 0.6) {
                    // More ground coins (60% chance)
                    const coinY = GROUND_Y - 16;
                    if (!coins.some(c => Math.abs(c.x - elementX) < 25)) {
                        coins.push({ x: elementX, y: coinY, w: 16, h: 16, taken: false, buried: true });
                    }
                } else if (elementType < 0.8) {
                    // Fewer ground traps (20% chance)
                    const trapType = Math.random() < 0.4 ? "spike" : (Math.random() < 0.6 ? "poison" : "burn");
                    const trapW = trapType === "spike" ? 26 : (trapType === "poison" ? 28 : 18);
                    const trapH = trapType === "spike" ? 16 : (trapType === "poison" ? 12 : 22);

                    if (!spikes.some(s => Math.abs((s.x + s.w/2) - (elementX + trapW/2)) < 35)) {
                        if (trapType === "spike") {
                            spikes.push({ type: "spike", x: elementX, y: GROUND_Y - trapH, w: trapW, h: trapH });
                        } else if (trapType === "poison") {
                            spikes.push({ type: "poison", x: elementX, y: GROUND_Y - trapH, w: trapW, h: trapH });
                        } else {
                            spikes.push({ type: "burn", x: elementX, y: GROUND_Y - trapH, w: trapW, h: trapH });
                        }
                    }
                } else {
                    // Burrowing enemy (20% chance)
                    const enemyType = "burrower";
                    const eW = 30;
                    const eH = 24;

                    if (!enemies.some(e => Math.abs(e.x - elementX) < 50)) {
                        const enemy = {
                            type: enemyType,
                            x: elementX,
                            y: GROUND_Y - 8,
                            w: eW,
                            h: eH,
                            vx: 0,
                            burrowTimer: randomInt(60, 120),
                            emergeTimer: 0,
                            emerged: false,
                            homeX: elementX,
                            chaseRange: randomInt(200, 320),
                            speed: 1.6 + Math.min(2.5, level * 0.15)
                        };
                        enemies.push(enemy);
                    }
                }

                elementX += randomInt(80, 140); // Even closer spacing
            }
        }

        function buildLevel(level) {
            solids = [];
            enemies = [];
            enemyProjectiles = [];
            playerProjectiles = [];
            coins = [];
            spikes = [];
            invulnerable = 0;
            effectShield = 0;
            effectSpeed = 0;
            effectJump = 0;
            effectImmortal = 0;
            effectFreezeTime = 0;
            playerFrozenFrames = 0;
            trapContactCooldownFrames = 0;

            const tier = level <= 3 ? "easy" : (level <= 7 ? "medium" : "hard");
            const cfg = tier === "easy"
                ? {
                    timeBase: 90, timeDecay: 4, timeMin: 60,
                    widthBase: 3200, widthPerLevel: 380,
                    gapBase: 72, gapRange: 32,
                    stepBase: 220, stepRange: 48, verticalSwing: 40,
                    platformHazBase: 2, platformHazScale: 1.0,
                    groundHazBase: 2, groundHazScale: 0.6,
                    enemySpeedBase: 1.1, enemySpeedScale: 0.15
                }
                : tier === "medium"
                    ? {
                        timeBase: 75, timeDecay: 5, timeMin: 45,
                        widthBase: 3800, widthPerLevel: 430,
                        gapBase: 88, gapRange: 40,
                        stepBase: 190, stepRange: 52, verticalSwing: 52,
                        platformHazBase: 3, platformHazScale: 1.2,
                        groundHazBase: 3, groundHazScale: 0.8,
                        enemySpeedBase: 1.3, enemySpeedScale: 0.18
                    }
                    : {
                        timeBase: 65, timeDecay: 6, timeMin: 35,
                        widthBase: 4400, widthPerLevel: 470,
                        gapBase: 104, gapRange: 48,
                        stepBase: 160, stepRange: 44, verticalSwing: 64,
                        platformHazBase: 4, platformHazScale: 1.4,
                        groundHazBase: 4, groundHazScale: 1.0,
                        enemySpeedBase: 1.5, enemySpeedScale: 0.22
                    };

            timeLeft = Math.max(cfg.timeMin, cfg.timeBase - (level - 1) * cfg.timeDecay);
            levelTimeLimit = timeLeft;

            // Keep level layout consistent so dying/restarting does not create a new terrain.
            if (levelTemplates[level]) {
                const t = deepCopy(levelTemplates[level]);
                worldWidth = t.worldWidth;
                goal = t.goal;
                levelTheme = t.levelTheme;
                levelSpawn = t.levelSpawn;
                solids = t.solids;
                enemies = t.enemies;
                enemyProjectiles = t.enemyProjectiles || [];
                coins = t.coins;
                spikes = t.spikes;
                resetPlayerPosition();
                updateUI();
                return;
            }

            worldWidth = cfg.widthBase + level * cfg.widthPerLevel;
            goal = { x: worldWidth - 124, y: GROUND_Y - 440, w: 26, h: 440 };

            levelTheme = getTerrainForLevel(level);

            // Solid ground at the bottom

            // Structured route generator with fixed lanes and controlled gaps.
            const routePlatforms = [];
            const laneYs = tier === "easy"
                ? [GROUND_Y - 130, GROUND_Y - 180, GROUND_Y - 230]
                : tier === "medium"
                    ? [GROUND_Y - 125, GROUND_Y - 185, GROUND_Y - 245]
                    : [GROUND_Y - 120, GROUND_Y - 190, GROUND_Y - 260];
            const minGap = tier === "easy" ? 84 : (tier === "medium" ? 98 : 112);
            const maxGap = tier === "easy" ? 136 : (tier === "medium" ? 162 : 192);
            const minW = tier === "easy" ? 110 : (tier === "medium" ? 95 : 80);
            const maxW = tier === "easy" ? 200 : (tier === "medium" ? 175 : 150);
            const laneShiftChance = tier === "easy" ? 0.25 : (tier === "medium" ? 0.35 : 0.5);
            const sideChance = tier === "easy" ? 0.24 : (tier === "medium" ? 0.31 : 0.38);
            const splitChance = tier === "easy" ? 0.22 : (tier === "medium" ? 0.28 : 0.36);

            let px = 160;
            let laneIndex = 0;
            let prevLaneIndex = laneIndex;
            let chunkIndex = 0;
            while (px < worldWidth - 620) {
                const shouldShiftLane = Math.random() < laneShiftChance;
                if (shouldShiftLane) {
                    const dir = Math.random() > 0.5 ? 1 : -1;
                    prevLaneIndex = laneIndex;
                    laneIndex = clamp(laneIndex + dir, 0, laneYs.length - 1);
                } else {
                    prevLaneIndex = laneIndex;
                }

                const py = clamp(laneYs[laneIndex] + randomInt(-10, 10), 176, GROUND_Y - 112);
                const mainW = randomInt(minW, maxW);
                if (canPlacePlatformWithSpacing(px, py, mainW, 22, 16, 18)) {
                    addPlatform(px, py, mainW, 22, true);
                    routePlatforms.push(solids[solids.length - 1]);
                }

                // Add a short connector on some lane transitions for readability.
                if (prevLaneIndex !== laneIndex && Math.random() > 0.35) {
                    const bridgeY = clamp((laneYs[prevLaneIndex] + laneYs[laneIndex]) / 2 + randomInt(-8, 8), 176, GROUND_Y - 110);
                    const bridgeX = px + mainW + 14;
                    const bridgeW = randomInt(72, 104);
                    if (canPlacePlatformWithSpacing(bridgeX, bridgeY, bridgeW, 20, 14, 16)) {
                        addPlatform(bridgeX, bridgeY, bridgeW, 20, true);
                        routePlatforms.push(solids[solids.length - 1]);
                    }
                    px = bridgeX + bridgeW;
                } else {
                    px += mainW;
                }

                // Alternating rhythm: some close chunks, some far jumps.
                const rhythmSlot = chunkIndex % 6;
                let gap;
                if (rhythmSlot === 2 || rhythmSlot === 5) {
                    gap = randomInt(maxGap + 30, maxGap + 96);
                } else {
                    gap = randomInt(Math.max(40, minGap - 12), minGap + 30);
                }
                px += gap;

                // Optional same-lane split platform to keep rhythm without clumping.
                const dynamicSplitChance = (rhythmSlot === 2 || rhythmSlot === 5) ? splitChance * 0.45 : splitChance * 1.15;
                if (Math.random() < dynamicSplitChance && px < worldWidth - 700) {
                    const splitW = randomInt(88, 142);
                    const splitY = clamp(py + randomInt(-22, 22), 176, GROUND_Y - 112);
                    if (canPlacePlatformWithSpacing(px, splitY, splitW, 20, 14, 16)) {
                        addPlatform(px, splitY, splitW, 20, true);
                        routePlatforms.push(solids[solids.length - 1]);
                    }
                    px += splitW + randomInt(Math.max(36, minGap - 14), maxGap - 10);
                }

                // Optional side platform for bonus path.
                if (Math.random() < sideChance) {
                    const sideW = randomInt(90, 150);
                    const sideDir = Math.random() > 0.5 ? 1 : -1;
                    const sideY = clamp(py + sideDir * randomInt(62, 92), 168, GROUND_Y - 108);
                    const sideX = px - randomInt(130, 220);
                    if (canPlacePlatformWithSpacing(sideX, sideY, sideW, 20, 18, 20)) {
                        addPlatform(sideX, sideY, sideW, 20, false);
                    }
                }
                chunkIndex++;
            }

            // Ensure a clean finish approach near the goal.
            const finishY = laneYs[Math.min(laneIndex, laneYs.length - 1)];
            if (canPlacePlatformWithSpacing(worldWidth - 420, finishY, 170, 22, 12, 12)) {
                addPlatform(worldWidth - 420, finishY, 170, 22, true);
                routePlatforms.push(solids[solids.length - 1]);
            }
            if (canPlacePlatformWithSpacing(worldWidth - 240, finishY - 12, 110, 22, 12, 12)) {
                addPlatform(worldWidth - 240, finishY - 12, 110, 22, true);
                routePlatforms.push(solids[solids.length - 1]);
            }

            // Sky platforms: high bonus islands across the level.
            const skyCount = tier === "easy" ? 6 : (tier === "medium" ? 8 : 10);
            const skyMinY = GROUND_Y - 340;
            const skyMaxY = GROUND_Y - 200;
            let skyX = 400;
            for (let i = 0; i < skyCount && skyX < worldWidth - 400; i++) {
                const sw = randomInt(80, 140); // Smaller platforms
                const sy = randomInt(skyMinY, skyMaxY);
                if (canPlacePlatformWithSpacing(skyX, sy, sw, 16, 32, 32)) { // Tighter spacing
                    addPlatform(skyX, sy, sw, 16, false);
                    if (Math.random() > 0.4) { // Fewer coins
                        const coinCount = Math.max(2, Math.floor(sw / 45));
                        addCoinRow(skyX + 8, sy - 24, coinCount);
                    }
                }
                skyX += randomInt(320, 480); // More spread out
            }

            // Moving platforms: more as levels get harder.
            const moveCandidates = shuffle(routePlatforms.slice(3, Math.max(4, routePlatforms.length - 3)));
            const movingCount = tier === "easy" ? Math.min(4, moveCandidates.length) : (tier === "medium" ? Math.min(6, moveCandidates.length) : Math.min(8, moveCandidates.length));
            function canPlaceAirMovingPlatform(x, y, w, h) {
                const probe = { x: x - 62, y: y - 48, w: w + 124, h: h + 96 };
                const cx = x + w / 2;
                const cy = y + h / 2;
                return solids.every(s => {
                    if (rectCollision(probe, s)) return false;
                    const sx = s.x + s.w / 2;
                    const sy = s.y + s.h / 2;
                    const dx = cx - sx;
                    const dy = cy - sy;
                    return (dx * dx + dy * dy) > (190 * 190);
                });
            }
            for (let i = 0; i < movingCount; i++) {
                const base = moveCandidates[i];
                if (!base || base.w < 80) continue;
                const mw = randomInt(60, Math.min(120, Math.floor(base.w * 0.75)));
                const axis = Math.random() > 0.35 ? "x" : "y"; // Slightly more vertical movement
                const distance = axis === "x" ? randomInt(80, 160) : randomInt(40, 80); // Larger movement range
                const speed = axis === "x" ? (1.1 + level * 0.04) : (0.9 + level * 0.035); // Faster movement
                let placed = false;
                for (let tries = 0; tries < 7 && !placed; tries++) {
                    const mx = base.x + randomInt(-70, Math.max(40, base.w - mw + 70));
                    const my = clamp(base.y - randomInt(100, 190), 80, GROUND_Y - 220);
                    if (!canPlaceAirMovingPlatform(mx, my, mw, 16)) continue; // Smaller platforms
                    if (!canPlacePlatformWithSpacing(mx, my, mw, 16, 26, 28)) continue;
                    addMovingPlatform(mx, my, mw, 16, true, axis, distance, speed);
                    placed = true;
                }
            }

            // Safety fallback: guarantee a playable route if spacing checks remove too many platforms.
            if (routePlatforms.length < 4) {
                solids = solids.filter(s => s.kind !== "platform" && s.kind !== "moving_platform");
                routePlatforms.length = 0;
                const fallbackY = laneYs[1] || (GROUND_Y - 180);
                let fx = 120;
                while (fx < worldWidth - 260) {
                    const fw = randomInt(150, 200);
                    addPlatform(fx, fallbackY + randomInt(-10, 10), fw, 22, true);
                    routePlatforms.push(solids[solids.length - 1]);
                    fx += fw + randomInt(90, 120);
                }
                addPlatform(worldWidth - 210, fallbackY - 8, 130, 22, true);
                routePlatforms.push(solids[solids.length - 1]);
            }

            if (routePlatforms.length) {
                const firstPlatform = routePlatforms[0];
                levelSpawn = { x: firstPlatform.x + 12, y: firstPlatform.y - player.h };
                const furthestRouteEnd = routePlatforms.reduce((maxEnd, p) => Math.max(maxEnd, p.x + p.w), 0);
                const goalGap = tier === "easy" ? randomInt(56, 76) : (tier === "medium" ? randomInt(68, 90) : randomInt(76, 102));
                goal = {
                    x: clamp(furthestRouteEnd + goalGap, 260, worldWidth - 72),
                    y: GROUND_Y - 440,
                    w: 26,
                    h: 440
                };
            } else {
                levelSpawn = { x: 80, y: GROUND_Y - player.h - 100 };
                goal = { x: worldWidth - 124, y: GROUND_Y - 440, w: 26, h: 440 };
            }

            // Coins on route + extras.
            routePlatforms.forEach((p, i) => {
                if (i < 2 || Math.random() > 0.25) {
                    const count = Math.max(2, Math.floor(p.w / 42));
                    addCoinRow(p.x + 8, p.y - 24, count);
                }
            });

            // Hazards on platforms.
            const platformHazards = shuffle(routePlatforms.slice(3, Math.max(4, routePlatforms.length - 2)));
            const hazardCount = Math.min(platformHazards.length, 2 + Math.floor(level * 1.4));
            for (let i = 0; i < hazardCount; i++) {
                const p = platformHazards[i];
                addHazardOnPlatform(p, level, tier, i);
            }

            // Keep coins clear of hazards.
            coins = coins.filter(c => {
                const safeRect = { x: c.x + 2, y: c.y + 2, w: c.w - 4, h: c.h - 4 };
                return !spikes.some(h => rectCollision(safeRect, {
                    x: h.x - 4,
                    y: h.y - 4,
                    w: h.w + 8,
                    h: h.h + 8
                }));
            });

            function targetEnemyCount(lvl) {
                if (lvl <= 2) return 3;
                if (lvl <= 4) return 5;
                if (lvl <= 7) return 7;
                if (lvl <= 10) return 9;
                if (lvl <= 13) return 11;
                return 13;
            }
            // Structured enemy placement on route.
            const enemyPads = shuffle(routePlatforms.slice(4, Math.max(5, routePlatforms.length - 3)));
            const enemyCount = Math.min(enemyPads.length, targetEnemyCount(level));
            for (let i = 0; i < enemyCount; i++) {
                addEnemyOnPlatform(enemyPads[i], cfg.enemySpeedBase + level * cfg.enemySpeedScale, level, tier);
            }

            addLevelBoss(level, routePlatforms);

            // Add solid ground
            addGround(0, worldWidth);

            // Add ground-based elements
            addGroundElements(level, tier);

            levelTemplates[level] = deepCopy({
                worldWidth,
                goal,
                levelTheme,
                levelSpawn,
                solids,
                enemies,
                enemyProjectiles,
                coins,
                spikes
            });

            resetPlayerPosition();
            updateUI();
        }

        function hurtPlayer() {
            if (invulnerable > 0) return;
            if (effectImmortal > 0) {
                invulnerable = 18;
                return;
            }
            if (effectShield > 0) {
                effectShield = 0;
                invulnerable = 45;
                return;
            }
            health -= 1;
            achievements.hitsTaken += 1;
            checkAchievements();
            invulnerable = 90;
            if (health <= 0) {
                health = 0;
                unlockedPowerUps = [];
                selectedPowerUpId = "";
                dashUsesRemaining = 0;
                trackerUsesRemaining = 0;
                effectShield = 0;
                effectSpeed = 0;
                effectJump = 0;
                effectImmortal = 0;
                effectFreezeTime = 0;
                shieldCooldownFrames = 0;
                speedCooldownFrames = 0;
                jumpCooldownFrames = 0;
                saveShopState();
                gameOver = true;
                gamePaused = true;
                clearSavedRun();
                openMainMenu("Game Over. Press New Game for a new run.");
            } else {
                resetPlayerPosition();
            }
        }

        function resolveHorizontalCollisions(prevX) {
            for (const block of solids) {
                if (!rectCollision(player, block)) continue;
                if (player.vx > 0 && prevX + player.w <= block.x) {
                    player.x = block.x - player.w;
                    player.vx = 0;
                } else if (player.vx < 0 && prevX >= block.x + block.w) {
                    player.x = block.x + block.w;
                    player.vx = 0;
                }
            }
        }

        function resolveVerticalCollisions(prevY) {
            player.onGround = false;
            standingPlatform = null;
            for (const block of solids) {
                if (!rectCollision(player, block)) continue;
                if (player.vy > 0 && prevY + player.h <= block.y) {
                    player.y = block.y - player.h;
                    player.vy = 0;
                    player.onGround = true;
                    player.jumpsUsed = 0;
                    if (block.kind === "moving_platform") {
                        standingPlatform = block;
                    }
                } else if (player.vy < 0 && prevY >= block.y + block.h) {
                    player.y = block.y + block.h;
                    player.vy = 0;
                }
            }
        }

        function updateMovingPlatforms() {
            solids.forEach(s => {
                if (s.kind !== "moving_platform") return;
                const oldX = s.x;
                const oldY = s.y;
                s.t += s.speed * 0.02;
                let nextX = s.x;
                let nextY = s.y;
                if (s.axis === "x") {
                    nextX = s.originX + Math.sin(s.t) * s.distance;
                } else {
                    nextY = s.originY + Math.sin(s.t) * s.distance;
                }
                const blocked = solids.some(o => o !== s && rectCollision(
                    { x: nextX, y: nextY, w: s.w, h: s.h },
                    { x: o.x, y: o.y, w: o.w, h: o.h }
                ));
                if (blocked) {
                    s.t -= s.speed * 0.04;
                    s.dx = 0;
                    s.dy = 0;
                    return;
                }
                s.x = nextX;
                s.y = nextY;
                s.dx = s.x - oldX;
                s.dy = s.y - oldY;
            });
        }

        function updateEnemies() {
            enemies.forEach(e => {
                if (e.type === "boss") {
                    const playerCenter = player.x + player.w / 2;
                    const bossCenter = e.x + e.w / 2;
                    const chaseDir = playerCenter >= bossCenter ? 1 : -1;
                    const targetSpeed = e.speed * (Math.abs(playerCenter - bossCenter) < 420 ? 1 : 0.55);
                    e.vx = chaseDir * targetSpeed;
                    e.x += e.vx;
                    if (e.x <= e.minX) {
                        e.x = e.minX;
                        e.vx = Math.abs(e.vx);
                    }
                    if (e.x >= e.maxX) {
                        e.x = e.maxX;
                        e.vx = -Math.abs(e.vx);
                    }

                    e.jumpTimer -= 1;
                    if (e.jumpTimer <= 0 && Math.abs(e.y - e.baseY) < 0.8) {
                        e.vy = -e.jumpForce;
                        e.jumpTimer = randomInt(e.jumpEveryMin, e.jumpEveryMax);
                    }
                    e.vy = clamp((e.vy || 0) + 0.5, -24, 13);
                    e.y += e.vy;
                    if (e.y >= e.baseY) {
                        e.y = e.baseY;
                        e.vy = 0;
                    }

                    e.shootTimer -= 1;
                    const canShoot = e.projectileSpeed > 0 && e.shootEveryMax < 9000;
                    if (canShoot && e.shootTimer <= 0) {
                        const dir = playerCenter >= bossCenter ? 1 : -1;
                        enemyProjectiles.push({
                            x: e.x + e.w / 2 - 6,
                            y: e.y + e.h * 0.44,
                            w: 12,
                            h: 12,
                            vx: dir * e.projectileSpeed,
                            vy: 0
                        });
                        e.shootTimer = randomInt(e.shootEveryMin, e.shootEveryMax);
                    }
                    if (e.hitFlash > 0) e.hitFlash -= 1;
                    return;
                }
                if (e.type === "piranha") {
                    const ex = e.x - cameraX;
                    const onScreen = ex + e.w > 0 && ex < canvas.width;
                    const playerDx = Math.abs((player.x + player.w / 2) - (e.x + e.w / 2));
                    const playerDy = Math.abs((player.y + player.h / 2) - (e.y + e.h / 2));
                    const seesPlayer = onScreen && playerDx < (e.aggroRange || 220) && playerDy < (e.seeHeight || 170);
                    if (seesPlayer) {
                        const topY = e.topY ?? e.baseY;
                        const bottomY = e.hiddenY ?? e.baseY;
                        const wave = (Math.sin(runElapsedFrames * (e.waveSpeed || 0.08) + (e.wavePhase || 0)) + 1) * 0.5;
                        const targetY = topY + (bottomY - topY) * wave;
                        e.y += clamp(targetY - e.y, -1.6, 1.6);
                    } else {
                        e.y = Math.min(e.hiddenY, e.y + 1.05);
                    }
                    return;
                }
                if (e.type === "bomb") {
                    if (e.explodingFrames > 0) {
                        e.explodingFrames -= 1;
                        if (e.explodingFrames <= 0) {
                            e.dead = true;
                        }
                        return;
                    }
                    const nearPlayer = Math.abs((player.x + player.w / 2) - (e.x + e.w / 2)) < 130;
                    if (!e.armed && nearPlayer) {
                        e.armed = true;
                        e.fuse = randomInt(14, 28);
                    }
                    if (e.armed) {
                        e.fuse -= 1;
                        if (e.fuse <= 0) {
                            e.explodingFrames = 32;
                            e.vx = 0;
                        }
                    } else {
                        e.x += e.vx;
                        if (e.x <= e.minX) {
                            e.x = e.minX;
                            e.vx = Math.abs(e.vx);
                        }
                        if (e.x >= e.maxX) {
                            e.x = e.maxX;
                            e.vx = -Math.abs(e.vx);
                        }
                    }
                    return;
                }
                if (e.type === "shooter") {
                    e.shootTimer -= 1;
                    const ex = e.x - cameraX;
                    const onScreen = ex + e.w > 0 && ex < canvas.width;
                    const playerScreenX = player.x - cameraX;
                    const playerOnScreen = playerScreenX + player.w > 0 && playerScreenX < canvas.width;
                    const playerDx = Math.abs((player.x + player.w / 2) - (e.x + e.w / 2));
                    const playerDy = Math.abs((player.y + player.h / 2) - (e.y + e.h / 2));
                    const hasLine = playerDx < 520 && playerDy < 170;
                    if (e.shootTimer <= 0 && onScreen && playerOnScreen && hasLine) {
                        const dir = player.x + player.w / 2 >= e.x + e.w / 2 ? 1 : -1;
                        enemyProjectiles.push({
                            x: e.x + e.w / 2 - 4,
                            y: e.y + e.h * 0.42,
                            w: 8,
                            h: 8,
                            vx: dir * (e.projectileSpeed || 3.8),
                            vy: 0
                        });
                        e.shootTimer = randomInt(90, 160);
                    } else if (e.shootTimer <= 0 && !onScreen) {
                        e.shootTimer = randomInt(35, 70);
                    }
                    return;
                }
                if (e.type === "flyer") {
                    const playerCx = player.x + player.w / 2;
                    const playerCy = player.y + player.h / 2;
                    const enemyCx = e.x + e.w / 2;
                    const enemyCy = e.y + e.h / 2;
                    const dist = Math.hypot(playerCx - enemyCx, playerCy - enemyCy);
                    const chaseRadius = e.chaseRadius || 280;
                    const bob = Math.sin(runElapsedFrames * e.floatSpeed + e.phase) * e.floatAmp;
                    if (dist <= chaseRadius) {
                        const targetX = clamp(playerCx - e.w / 2, e.minX, e.maxX);
                        const targetY = clamp(playerCy - 40 + bob, e.minY ?? 72, e.maxY ?? (GROUND_Y - 160));
                        const dx = targetX - e.x;
                        const dy = targetY - e.y;
                        const stepX = clamp(dx, -e.chaseSpeed, e.chaseSpeed);
                        const stepY = clamp(dy, -e.chaseVert, e.chaseVert);
                        e.x += stepX;
                        e.y += stepY;
                        e.vx = stepX;
                    } else {
                        e.x += e.vx;
                        if (e.x <= e.minX) {
                            e.x = e.minX;
                            e.vx = Math.abs(e.vx);
                        }
                        if (e.x >= e.maxX) {
                            e.x = e.maxX;
                            e.vx = -Math.abs(e.vx);
                        }
                        e.y = e.baseY + bob;
                    }
                    return;
                }
                if (e.type === "hopper") {
                    e.x += e.vx;
                    if (e.x <= e.minX) {
                        e.x = e.minX;
                        e.vx = Math.abs(e.vx);
                    }
                    if (e.x >= e.maxX) {
                        e.x = e.maxX;
                        e.vx = -Math.abs(e.vx);
                    }
                    e.jumpTimer -= 1;
                    if (e.jumpTimer <= 0 && Math.abs(e.y - e.baseY) < 0.5) {
                        e.vy = -7.4;
                    }
                    e.vy = clamp((e.vy || 0) + 0.42, -20, 11);
                    e.y += e.vy;
                    if (e.y >= e.baseY) {
                        e.y = e.baseY;
                        e.vy = 0;
                        e.jumpTimer = randomInt(36, 88);
                    }
                    return;
                }

                if (e.type === "chaser") {
                    const playerCenter = player.x + player.w / 2;
                    const enemyCenter = e.x + e.w / 2;
                    const distance = Math.abs(playerCenter - enemyCenter);
                    if (distance < e.chaseRange) {
                        // Chase player
                        const dir = playerCenter > enemyCenter ? 1 : -1;
                        e.vx = dir * e.chaseSpeed;
                        e.x += e.vx;
                        // Don't constrain to platform bounds when chasing
                    } else {
                        // Return to home
                        const homeDir = e.homeX > enemyCenter ? 1 : -1;
                        e.vx = homeDir * e.returnSpeed;
                        e.x += e.vx;
                        if (Math.abs(e.x - e.homeX) < 5) {
                            e.x = e.homeX;
                            e.vx = 0;
                        }
                    }
                    return;
                }

                if (e.type === "burrower") {
                    if (!e.emerged) {
                        e.burrowTimer -= 1;
                        if (e.burrowTimer <= 0) {
                            e.emerged = true;
                            e.emergeTimer = 240; // Stay emerged longer (4 seconds instead of 3)
                            e.y = GROUND_Y - e.h; // Fully emerge
                        }
                    } else {
                        e.emergeTimer -= 1;
                        const playerCenter = player.x + player.w / 2;
                        const enemyCenter = e.x + e.w / 2;
                        const distance = Math.abs(playerCenter - enemyCenter);

                        if (distance < e.chaseRange) {
                            // Chase player
                            const dir = playerCenter > enemyCenter ? 1 : -1;
                            e.vx = dir * e.speed;
                        } else {
                            // Return to home
                            const homeDir = e.homeX > enemyCenter ? 1 : -1;
                            e.vx = homeDir * (e.speed * 0.6);
                            if (Math.abs(e.x - e.homeX) < 5) {
                                e.vx = 0;
                            }
                        }

                        e.x += e.vx;

                        if (e.emergeTimer <= 0) {
                            // Burrow back
                            e.emerged = false;
                            e.burrowTimer = randomInt(200, 400);
                            e.y = GROUND_Y - 8;
                            e.vx = 0;
                        }
                    }
                    return;
                }

                e.x += e.vx;
                if (e.x <= e.minX) {
                    e.x = e.minX;
                    e.vx = Math.abs(e.vx);
                }
                if (e.x >= e.maxX) {
                    e.x = e.maxX;
                    e.vx = -Math.abs(e.vx);
                }
            });
            enemies = enemies.filter(e => !e.dead);
        }
        function updateEnemyProjectiles() {
            enemyProjectiles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;
            });
            enemyProjectiles = enemyProjectiles.filter(p =>
                p.x + p.w > 0 && p.x < worldWidth && p.y + p.h > -40 && p.y < canvas.height + 40
            );
        }
        function updatePlayerProjectiles() {
            playerProjectiles.forEach(p => {
                p.life -= 1;
                if (!p.target || p.target.dead || !enemies.includes(p.target)) {
                    p.target = getNearestEnemyTarget(p.x + p.w / 2, p.y + p.h / 2);
                }
                if (p.target) {
                    const dx = (p.target.x + p.target.w / 2) - (p.x + p.w / 2);
                    const dy = (p.target.y + p.target.h / 2) - (p.y + p.h / 2);
                    const mag = Math.hypot(dx, dy) || 1;
                    const desiredVx = (dx / mag) * p.speed;
                    const desiredVy = (dy / mag) * p.speed;
                    p.vx += (desiredVx - p.vx) * p.turnRate;
                    p.vy += (desiredVy - p.vy) * p.turnRate;
                    const newMag = Math.hypot(p.vx, p.vy) || 1;
                    p.vx = (p.vx / newMag) * p.speed;
                    p.vy = (p.vy / newMag) * p.speed;
                }
                p.x += p.vx;
                p.y += p.vy;
            });
            playerProjectiles = playerProjectiles.filter(p =>
                p.life > 0 &&
                p.x + p.w > -30 &&
                p.x < worldWidth + 30 &&
                p.y + p.h > -50 &&
                p.y < canvas.height + 50
            );
        }
        function updateHazards() {
            spikes.forEach(h => {
                if (h.type === "saw") {
                    h.x += h.vx;
                    if (h.x <= h.minX) {
                        h.x = h.minX;
                        h.vx = Math.abs(h.vx);
                    }
                    if (h.x >= h.maxX) {
                        h.x = h.maxX;
                        h.vx = -Math.abs(h.vx);
                    }
                }
            });
        }

        function handleEnemyCollisions(prevY) {
            for (let i = enemies.length - 1; i >= 0; i--) {
                const enemy = enemies[i];
                if (enemy.type === "bomb" && enemy.explodingFrames > 0) {
                    const dx = (player.x + player.w / 2) - (enemy.x + enemy.w / 2);
                    const dy = (player.y + player.h / 2) - (enemy.y + enemy.h / 2);
                    const r = enemy.explosionRadius || 72;
                    if ((dx * dx + dy * dy) <= (r * r)) {
                        hurtPlayer();
                    }
                    continue;
                }
                if (!rectCollision(player, enemy)) continue;
                const stomping = player.vy > 0 && prevY + player.h <= enemy.y + 10;
                if (enemy.type === "bomb") {
                    if (enemy.explodingFrames <= 0) {
                        enemy.armed = true;
                        enemy.fuse = 1;
                    }
                    continue;
                }
                if (enemy.type === "boss") {
                    if (stomping) {
                        enemy.health -= 1;
                        enemy.hitFlash = 10;
                        player.vy = -11.5;
                        if (enemy.health <= 0) {
                            enemy.dead = true;
                            if (health === achievements.levelStartHealth) {
                                achievements.bossNoDamage = true;
                                checkAchievements();
                            }
                            points += enemy.reward || 1200;
                        }
                    } else {
                        hurtPlayer();
                    }
                    continue;
                }
                if (stomping && enemy.type !== "piranha") {
                    enemies.splice(i, 1);
                    achievements.enemiesDefeated += 1;
                    checkAchievements();
                    player.vy = -10.5;
                    points += 150;
                } else {
                    hurtPlayer();
                }
            }
        }
        function handleEnemyProjectileCollisions() {
            for (let i = enemyProjectiles.length - 1; i >= 0; i--) {
                const p = enemyProjectiles[i];
                if (!rectCollision(player, p)) continue;
                enemyProjectiles.splice(i, 1);
                hurtPlayer();
                if (effectImmortal <= 0) break;
            }
        }
        function handlePlayerProjectileHits() {
            for (let i = playerProjectiles.length - 1; i >= 0; i--) {
                const shot = playerProjectiles[i];
                let hit = false;
                for (let j = enemies.length - 1; j >= 0; j--) {
                    const enemy = enemies[j];
                    if (!enemy || enemy.dead) continue;
                    if (!rectCollision(shot, enemy)) continue;
                    hit = true;
                    if (enemy.type === "boss") {
                        enemy.health -= 1;
                        enemy.hitFlash = 10;
                        if (enemy.health <= 0) {
                            enemy.dead = true;
                            points += enemy.reward || 1200;
                        }
                    } else {
                        enemies.splice(j, 1);
                        achievements.enemiesDefeated += 1;
                        checkAchievements();
                        points += 140;
                    }
                    break;
                }
                if (hit) {
                    playerProjectiles.splice(i, 1);
                }
            }
        }

        function handleSpikeCollisions() {
            for (let i = spikes.length - 1; i >= 0; i--) {
                const hazard = spikes[i];
                if (hazard.type === "flame") {
                    const phase = ((runElapsedFrames + hazard.phase) % hazard.period);
                    const active = phase < hazard.period * 0.56;
                    if (!active) continue;
                }
                if (rectCollision(player, hazard)) {
                    if (trapContactCooldownFrames > 0) break;
                    if (hazard.type === "freeze") {
                        playerFrozenFrames = Math.max(playerFrozenFrames, 180);
                        trapContactCooldownFrames = 45;
                        spikes.splice(i, 1);
                    } else if (hazard.type === "poison" || hazard.type === "burn") {
                        trapContactCooldownFrames = 45;
                        hurtPlayer();
                    } else {
                        hurtPlayer();
                    }
                    break;
                }
            }
        }

        function collectCoins() {
            for (let i = coins.length - 1; i >= 0; i--) {
                const coin = coins[i];
                if (coin.taken) continue;
                if (rectCollision(player, coin)) {
                    coin.taken = true;
                    points += 10;
                    achievements.coinsCollected += 1;
                    achievements.totalCoinsCollected += 1;
                    checkAchievements();
                }
            }
            coins = coins.filter(c => !c.taken);
        }
        function checkGoal() {
            if (!rectCollision(player, goal)) return;
            if (isBossLevel(currentLevel) && getBossForLevel(currentLevel)) {
                menuStatus.textContent = "Defeat the boss first!";
                return;
            }
            if (!showingMathQuestion) {
                showingMathQuestion = true;
                currentMathQuestion = generateMathQuestion(currentLevel);
                gamePaused = true;
                return;
            }
        }

        function updatePlayer() {
            if (standingPlatform && player.onGround) {
                player.x += standingPlatform.dx || 0;
                player.y += standingPlatform.dy || 0;
            }
            if (playerFrozenFrames > 0) {
                player.vx = 0;
                const prevY = player.y;
                player.vy = clamp(player.vy + GRAVITY, -99, MAX_FALL_SPEED);
                player.y += player.vy;
                resolveVerticalCollisions(prevY);
                player.x = clamp(player.x, 0, worldWidth - player.w);
                return;
            }
            if (dashState) {
                const nextFrame = dashState.frame + 1;
                const t = clamp(nextFrame / dashState.total, 0, 1);
                const eased = 1 - Math.pow(1 - t, 3);
                const prevX = player.x;
                const prevY = player.y;
                player.x = dashState.fromX + (dashState.toX - dashState.fromX) * eased;
                player.y = dashState.fromY + (dashState.toY - dashState.fromY) * eased;
                resolveHorizontalCollisions(prevX);
                resolveVerticalCollisions(prevY);
                player.vx = 0;
                player.vy = 0;
                player.onGround = true;
                player.jumpsUsed = 0;
                dashState.frame = nextFrame;
                if (dashState.frame >= dashState.total) {
                    dashState = null;
                }
                player.x = clamp(player.x, 0, worldWidth - player.w);
                return;
            }

            const moveLeft = keys["ArrowLeft"] || keys["KeyA"];
            const moveRight = keys["ArrowRight"] || keys["KeyD"];

            if (moveLeft) player.vx -= ACCEL;
            if (moveRight) player.vx += ACCEL;
            if (moveLeft && !moveRight) playerFacing = -1;
            if (moveRight && !moveLeft) playerFacing = 1;
            if (!moveLeft && !moveRight) player.vx *= FRICTION;
            const speedCap = effectSpeed > 0 ? MAX_RUN_SPEED + 2.1 : MAX_RUN_SPEED;
            player.vx = clamp(player.vx, -speedCap, speedCap);
            if (Math.abs(player.vx) < 0.05) player.vx = 0;
            if (player.vx > 0.15) playerFacing = 1;
            if (player.vx < -0.15) playerFacing = -1;

            if (effectJump > 0) {
                const wantsUp = keys["ArrowUp"] || keys["KeyW"] || keys["Space"];
                const wantsDown = keys["ArrowDown"] || keys["KeyS"];
                if (wantsUp) {
                    player.vy = -4.8;
                } else if (wantsDown) {
                    player.vy = Math.min(MAX_FALL_SPEED, player.vy + 1.4);
                } else {
                    player.vy *= 0.9;
                }
                player.jumpsUsed = 0;
                jumpQueued = false;
            } else {
                const jumpForce = JUMP_FORCE;
                if (jumpQueued && player.jumpsUsed < player.maxJumps) {
                    player.vy = jumpForce;
                    player.onGround = false;
                    player.jumpsUsed += 1;
                    standingPlatform = null;
                    jumpQueued = false;
                }
                player.vy = clamp(player.vy + GRAVITY, -99, MAX_FALL_SPEED);
            }

            const prevX = player.x;
            const prevY = player.y;
            player.x += player.vx;
            resolveHorizontalCollisions(prevX);

            player.y += player.vy;
            resolveVerticalCollisions(prevY);

            player.x = clamp(player.x, 0, worldWidth - player.w);
        }

        function updateCamera() {
            const target = player.x - canvas.width * 0.35;
            cameraX = clamp(target, 0, Math.max(0, worldWidth - canvas.width));
        }

        function updateTimer() {
            if (effectFreezeTime > 0) return;
            timerCounter += 1;
            if (timerCounter >= 60) {
                timerCounter = 0;
                timeLeft -= 1;
                if (timeLeft <= 0) {
                    timeLeft = 0;
                    hurtPlayer();
                }
            }
        }

        function update() {
            if (gamePaused || gameOver || gameWon || screens.game.classList.contains("hidden")) return;
            const freezeActive = effectFreezeTime > 0;
            if (invulnerable > 0) invulnerable -= 1;
            if (playerFrozenFrames > 0) playerFrozenFrames -= 1;
            if (trapContactCooldownFrames > 0) trapContactCooldownFrames -= 1;
            if (effectShield > 0) effectShield -= 1;
            if (effectSpeed > 0) effectSpeed -= 1;
            if (effectJump > 0) effectJump -= 1;
            if (effectImmortal > 0) effectImmortal -= 1;
            if (effectFreezeTime > 0) effectFreezeTime -= 1;
            if (shieldCooldownFrames > 0) shieldCooldownFrames -= 1;
            if (speedCooldownFrames > 0) speedCooldownFrames -= 1;
            if (jumpCooldownFrames > 0) jumpCooldownFrames -= 1;
            if (dashFxFrames > 0) dashFxFrames -= 1;

            const prevY = player.y;
            updateMovingPlatforms();
            updatePlayer();
            if (!freezeActive) {
                updateEnemies();
                updateEnemyProjectiles();
            }
            updatePlayerProjectiles();
            updateHazards();
            handleEnemyCollisions(prevY);
            handleEnemyProjectileCollisions();
            handlePlayerProjectileHits();
            handleSpikeCollisions();
            collectCoins();
            checkGoal();

            if (player.y + player.h >= getLavaTopY()) {
                hurtPlayer();
            } else if (player.y > canvas.height + 220) {
                hurtPlayer();
            }

            updateCamera();
            if (!freezeActive) updateTimer();
            runElapsedFrames++;
            updateUI();
        }

        function drawBackground() {
            const drift = runElapsedFrames * 0.004;
            const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
            grad.addColorStop(0, levelTheme.skyTop);
            grad.addColorStop(1, levelTheme.skyBottom);
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Subtle animated sky glow band.
            const glowX = (Math.sin(drift) * 0.5 + 0.5) * canvas.width;
            const glow = ctx.createRadialGradient(glowX, 120, 40, glowX, 120, 320);
            glow.addColorStop(0, "rgba(255, 255, 255, 0.18)");
            glow.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Sun
            const sunX = canvas.width - 170 - (cameraX * 0.03 % 80) + Math.sin(drift * 0.8) * 12;
            const sunY = 110 + Math.cos(drift * 0.7) * 6;
            if (levelTheme.stars) {
                ctx.fillStyle = "rgba(220, 234, 255, 0.92)";
                for (let i = 0; i < 90; i++) {
                    const sx = ((i * 170) - cameraX * 0.02) % (canvas.width + 200) - 80;
                    const sy = 28 + ((i * 67) % (GROUND_Y - 210));
                    const r = (i % 3 === 0) ? 1.7 : 1.1;
                    ctx.beginPath();
                    ctx.arc(sx, sy, r, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
            ctx.fillStyle = levelTheme.sunColor || "rgba(255,233,153,0.9)";
            ctx.beginPath();
            ctx.arc(sunX, sunY, levelTheme.stars ? 34 : 46, 0, Math.PI * 2);
            ctx.fill();

            // Clouds
            for (let i = 0; i < 6; i++) {
                const cx = ((i * 280) - cameraX * 0.16) % (canvas.width + 260) - 130;
                const cy = 90 + (i % 3) * 42;
                ctx.fillStyle = `rgba(255,255,255,${levelTheme.cloudAlpha || 0.65})`;
                ctx.beginPath();
                ctx.arc(cx, cy, 22, 0, Math.PI * 2);
                ctx.arc(cx + 24, cy - 8, 26, 0, Math.PI * 2);
                ctx.arc(cx + 50, cy, 22, 0, Math.PI * 2);
                ctx.fill();
            }

            // Far mountain band.
            ctx.fillStyle = levelTheme.mountainFar || "rgba(61, 95, 126, 0.45)";
            for (let i = 0; i < 7; i++) {
                const mx = ((i * 320) - cameraX * 0.1) % (canvas.width + 520) - 260;
                const my = GROUND_Y - 86;
                ctx.beginPath();
                ctx.moveTo(mx, my);
                ctx.lineTo(mx + 96, my - 110);
                ctx.lineTo(mx + 200, my);
                ctx.closePath();
                ctx.fill();
            }

            // Mid mountain band for depth.
            ctx.fillStyle = levelTheme.mountainMid || "rgba(52, 84, 112, 0.62)";
            for (let i = 0; i < 6; i++) {
                const mx = ((i * 390) - cameraX * 0.16) % (canvas.width + 620) - 280;
                const my = GROUND_Y - 54;
                ctx.beginPath();
                ctx.moveTo(mx, my);
                ctx.lineTo(mx + 132, my - 156);
                ctx.lineTo(mx + 260, my);
                ctx.closePath();
                ctx.fill();
            }

            // Rolling hills in front of mountains.
            ctx.fillStyle = levelTheme.hill;
            for (let i = 0; i < 9; i++) {
                const x = ((i * 280) - cameraX * 0.24) % (canvas.width + 460) - 230;
                const y = GROUND_Y - 26 - (i % 2) * 16;
                ctx.beginPath();
                ctx.arc(x, y, 165, Math.PI, Math.PI * 2);
                ctx.fill();
            }

        }
        function getLavaPalette(themeId) {
            switch (themeId) {
                case "water":
                    return { top: "#2a6b7a", mid: "#d96622", glow: "rgba(255, 183, 77, 0.6)" };
                case "forest":
                    return { top: "#3e4a2b", mid: "#d95a1a", glow: "rgba(255, 160, 64, 0.6)" };
                case "cave":
                    return { top: "#2b2d41", mid: "#b63c1a", glow: "rgba(255, 140, 90, 0.55)" };
                case "mountains_hills":
                    return { top: "#5b5b4a", mid: "#e06f2a", glow: "rgba(255, 195, 92, 0.6)" };
                case "volcano":
                    return { top: "#3b0d0a", mid: "#ff5b1f", glow: "rgba(255, 120, 40, 0.75)" };
                case "space":
                    return { top: "#0b1027", mid: "#d84b2a", glow: "rgba(255, 120, 120, 0.5)" };
                case "grassland":
                default:
                    return { top: "#4a3a2a", mid: "#e06a1d", glow: "rgba(255, 186, 90, 0.6)" };
            }
        }
        function getLavaTopY() {
            return Math.max(0, GROUND_Y - LAVA_RISE);
        }
        function drawLavaGround() {
            const palette = getLavaPalette(levelTheme.id);
            const lavaTopY = getLavaTopY();
            const height = canvas.height - lavaTopY;
            if (height <= 0) return;

            const lavaGrad = ctx.createLinearGradient(0, lavaTopY, 0, canvas.height);
            lavaGrad.addColorStop(0, palette.top);
            lavaGrad.addColorStop(0.4, palette.mid);
            lavaGrad.addColorStop(1, "#6b1411");
            ctx.fillStyle = lavaGrad;
            ctx.fillRect(0, lavaTopY, canvas.width, height);

            // Dark crust rim along the pool edge.
            ctx.fillStyle = "rgba(18, 10, 8, 0.92)";
            ctx.fillRect(0, lavaTopY - 7, canvas.width, 7);

            // Surface glow line + shimmer.
            ctx.fillStyle = "rgba(255, 205, 120, 0.55)";
            ctx.fillRect(0, lavaTopY, canvas.width, 4);
            ctx.strokeStyle = "rgba(255, 235, 170, 0.5)";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let x = -40; x < canvas.width + 40; x += 32) {
                const y = lavaTopY + 2 + Math.sin((x + runElapsedFrames * 2) * 0.06) * 1.2;
                if (x === -40) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Rolling lava waves in the pool.
            const waveCount = 7;
            for (let i = 0; i < waveCount; i++) {
                const waveY = lavaTopY + 12 + i * 12;
                const offset = (runElapsedFrames * (0.55 + i * 0.06)) % 200;
                ctx.strokeStyle = palette.glow;
                ctx.lineWidth = 2;
                ctx.beginPath();
                for (let x = -200; x < canvas.width + 200; x += 36) {
                    const y = waveY + Math.sin((x + offset) * 0.035) * (2.5 + i * 0.1);
                    if (x === -200) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.stroke();
            }

            // Bubble pops.
            const bubbleCount = 18;
            for (let i = 0; i < bubbleCount; i++) {
                const bx = ((i * 180) + (runElapsedFrames * 1.2)) % (canvas.width + 200) - 100;
                const by = lavaTopY + 18 + ((i * 47) % Math.max(1, height - 28));
                const br = 2 + (i % 4);
                const pulse = 0.45 + 0.55 * Math.sin(runElapsedFrames * 0.06 + i);
                ctx.fillStyle = `rgba(255, 170, 70, ${0.2 + pulse * 0.4})`;
                ctx.beginPath();
                ctx.arc(bx, by, br, 0, Math.PI * 2);
                ctx.fill();
            }

            // Floating embers near the surface.
            for (let i = 0; i < 20; i++) {
                const ex = ((i * 140) + runElapsedFrames * 1.6) % (canvas.width + 120) - 60;
                const ey = lavaTopY - 8 - ((i * 19 + runElapsedFrames * 0.8) % 26);
                const er = 1.2 + (i % 3) * 0.8;
                ctx.fillStyle = `rgba(255, 175, 85, ${0.35 + (i % 4) * 0.08})`;
                ctx.beginPath();
                ctx.arc(ex, ey, er, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function drawWorldRect(rect, color) {
            const sx = rect.x - cameraX;
            if (sx + rect.w < -50 || sx > canvas.width + 50) return;
            ctx.fillStyle = color;
            ctx.fillRect(sx, rect.y, rect.w, rect.h);
        }
        function drawRoundedRect(x, y, w, h, r) {
            const radius = Math.min(r, w * 0.5, h * 0.5);
            ctx.beginPath();
            ctx.moveTo(x + radius, y);
            ctx.arcTo(x + w, y, x + w, y + h, radius);
            ctx.arcTo(x + w, y + h, x, y + h, radius);
            ctx.arcTo(x, y + h, x, y, radius);
            ctx.arcTo(x, y, x + w, y, radius);
            ctx.closePath();
        }
        function drawPlatformBlock(block, colorTop, colorSide) {
            const sx = block.x - cameraX;
            if (sx + block.w < -50 || sx > canvas.width + 50) return;
            const topH = Math.max(4, Math.min(8, block.h * 0.35));
            const grad = ctx.createLinearGradient(0, block.y, 0, block.y + block.h);
            grad.addColorStop(0, colorTop);
            grad.addColorStop(1, colorSide);
            ctx.fillStyle = grad;
            ctx.fillRect(sx, block.y, block.w, block.h);
            ctx.fillStyle = "rgba(255,255,255,0.18)";
            ctx.fillRect(sx + 2, block.y + 2, Math.max(0, block.w - 4), topH);
            ctx.strokeStyle = "rgba(10, 12, 20, 0.5)";
            ctx.lineWidth = 1;
            ctx.strokeRect(sx + 0.5, block.y + 0.5, block.w - 1, block.h - 1);
        }
        function drawEnemySprite(enemy) {
            const ex = enemy.x - cameraX;
            if (ex + enemy.w < -40 || ex > canvas.width + 40) return;
            const facing = enemy.vx < 0 ? -1 : 1;
            const step = Math.sin(runElapsedFrames * 0.3 + enemy.x * 0.09);
            const bob = Math.abs(step) * 1.4;
            const footSwing = step * 2.6;
            const cx = ex + enemy.w / 2;
            const cy = enemy.y + enemy.h / 2;
            const isBoss = enemy.type === "boss";
            const isBeetle = enemy.type === "beetle";
            const isHopper = enemy.type === "hopper";
            const isFlyer = enemy.type === "flyer";
            const isShooter = enemy.type === "shooter";
            const isBomb = enemy.type === "bomb";
            const isPiranha = enemy.type === "piranha";
            const isChaser = enemy.type === "chaser";
            const isBurrower = enemy.type === "burrower";

            // Soft glow to improve enemy readability
            const glowColor =
                isBoss ? "rgba(255, 99, 71, 0.25)" :
                (isFlyer ? "rgba(147, 197, 253, 0.28)" :
                (isShooter ? "rgba(216, 180, 254, 0.28)" :
                (isBomb ? "rgba(251, 191, 36, 0.25)" :
                (isPiranha ? "rgba(34, 197, 94, 0.22)" :
                "rgba(248, 113, 113, 0.22)"))));
            ctx.save();
            ctx.fillStyle = glowColor;
            ctx.beginPath();
            ctx.ellipse(cx, cy, enemy.w * 0.8, enemy.h * 0.7, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();

            if (isBoss) {
                const pulse = 0.6 + 0.4 * Math.sin(runElapsedFrames * 0.25);
                const healthRatio = clamp((enemy.health || 0) / Math.max(1, enemy.maxHealth || 1), 0, 1);
                const flashOn = enemy.hitFlash > 0;
                const archetype = enemy.archetype || (enemy.level === 5 ? "goomba" : (enemy.level === 10 ? "bowser" : "evil_runner"));

                ctx.save();
                ctx.translate(cx, cy - bob * 0.35);
                ctx.scale(facing, 1);

                if (archetype === "goomba") {
                    ctx.fillStyle = "#5b3718";
                    ctx.fillRect(-enemy.w * 0.36, enemy.h * 0.28, enemy.w * 0.28, enemy.h * 0.16);
                    ctx.fillRect(enemy.w * 0.08, enemy.h * 0.28, enemy.w * 0.28, enemy.h * 0.16);
                    ctx.fillStyle = flashOn ? "#ffffff" : "#8b4d24";
                    ctx.beginPath();
                    ctx.ellipse(0, 0, enemy.w * 0.46, enemy.h * 0.42, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = "#f1c27d";
                    ctx.beginPath();
                    ctx.ellipse(0, enemy.h * 0.11, enemy.w * 0.24, enemy.h * 0.18, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = "#fffaf0";
                    ctx.fillRect(-enemy.w * 0.18, -enemy.h * 0.14, enemy.w * 0.12, enemy.h * 0.14);
                    ctx.fillRect(enemy.w * 0.06, -enemy.h * 0.14, enemy.w * 0.12, enemy.h * 0.14);
                    ctx.fillStyle = "#111827";
                    ctx.fillRect(-enemy.w * 0.13, -enemy.h * 0.1, enemy.w * 0.05, enemy.h * 0.08);
                    ctx.fillRect(enemy.w * 0.1, -enemy.h * 0.1, enemy.w * 0.05, enemy.h * 0.08);
                    ctx.strokeStyle = "#2f1608";
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.moveTo(-enemy.w * 0.2, -enemy.h * 0.16);
                    ctx.lineTo(-enemy.w * 0.05, -enemy.h * 0.2);
                    ctx.moveTo(enemy.w * 0.05, -enemy.h * 0.2);
                    ctx.lineTo(enemy.w * 0.2, -enemy.h * 0.16);
                    ctx.stroke();
                } else if (archetype === "bowser") {
                    ctx.fillStyle = "#2f7d32";
                    ctx.beginPath();
                    ctx.ellipse(0, 0, enemy.w * 0.46, enemy.h * 0.42, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = flashOn ? "#ffffff" : "#5e3a1f";
                    ctx.fillRect(-enemy.w * 0.23, enemy.h * 0.05, enemy.w * 0.46, enemy.h * 0.22);
                    ctx.fillStyle = "#f8e28b";
                    ctx.fillRect(-enemy.w * 0.17, enemy.h * 0.09, enemy.w * 0.34, enemy.h * 0.14);
                    ctx.fillStyle = "#3f3f46";
                    ctx.fillRect(-enemy.w * 0.34, enemy.h * 0.28, enemy.w * 0.24, enemy.h * 0.15);
                    ctx.fillRect(enemy.w * 0.1, enemy.h * 0.28, enemy.w * 0.24, enemy.h * 0.15);
                    ctx.fillStyle = "#f8fafc";
                    for (let i = 0; i < 4; i++) {
                        const sx = -enemy.w * 0.25 + i * enemy.w * 0.16;
                        ctx.beginPath();
                        ctx.moveTo(sx, -enemy.h * 0.28);
                        ctx.lineTo(sx + 5, -enemy.h * 0.44);
                        ctx.lineTo(sx + 10, -enemy.h * 0.28);
                        ctx.closePath();
                        ctx.fill();
                    }
                    ctx.fillStyle = "#fffaf0";
                    ctx.fillRect(-enemy.w * 0.2, -enemy.h * 0.14, enemy.w * 0.12, enemy.h * 0.14);
                    ctx.fillRect(enemy.w * 0.08, -enemy.h * 0.14, enemy.w * 0.12, enemy.h * 0.14);
                    ctx.fillStyle = "#111827";
                    ctx.fillRect(-enemy.w * 0.15, -enemy.h * 0.1, enemy.w * 0.05, enemy.h * 0.08);
                    ctx.fillRect(enemy.w * 0.12, -enemy.h * 0.1, enemy.w * 0.05, enemy.h * 0.08);
                } else {
                    // Evil bigger player variant.
                    const scaleX = 1.2;
                    const scaleY = 1.2;
                    ctx.scale(scaleX, scaleY);
                    const body = flashOn ? "#ffffff" : "#111827";
                    const pants = flashOn ? "#ffffff" : "#3f3f46";
                    const hat = flashOn ? "#ffffff" : "#7f1d1d";
                    ctx.fillStyle = "#f1c9a5";
                    ctx.beginPath();
                    ctx.arc(0, -enemy.h * 0.18, enemy.w * 0.12, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = hat;
                    ctx.fillRect(-enemy.w * 0.16, -enemy.h * 0.34, enemy.w * 0.32, enemy.h * 0.11);
                    ctx.fillRect(-enemy.w * 0.12, -enemy.h * 0.42, enemy.w * 0.24, enemy.h * 0.1);
                    ctx.fillStyle = body;
                    ctx.fillRect(-enemy.w * 0.15, -enemy.h * 0.06, enemy.w * 0.3, enemy.h * 0.28);
                    ctx.fillStyle = pants;
                    ctx.fillRect(-enemy.w * 0.15, enemy.h * 0.18, enemy.w * 0.3, enemy.h * 0.18);
                    ctx.strokeStyle = "#0f172a";
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(-enemy.w * 0.08, enemy.h * 0.36);
                    ctx.lineTo(-enemy.w * 0.12, enemy.h * 0.46);
                    ctx.moveTo(enemy.w * 0.08, enemy.h * 0.36);
                    ctx.lineTo(enemy.w * 0.12, enemy.h * 0.46);
                    ctx.stroke();
                    ctx.fillStyle = "#ef4444";
                    ctx.fillRect(-enemy.w * 0.06, -enemy.h * 0.2, enemy.w * 0.05, enemy.h * 0.05);
                    ctx.fillRect(enemy.w * 0.01, -enemy.h * 0.2, enemy.w * 0.05, enemy.h * 0.05);
                }

                ctx.strokeStyle = `rgba(248, 250, 252, ${0.35 + pulse * 0.4})`;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(0, 0, Math.max(enemy.w, enemy.h) * 0.56, 0, Math.PI * 2);
                ctx.stroke();
                ctx.restore();

                const barW = Math.max(70, enemy.w + 24);
                const barH = 8;
                const barX = cx - barW / 2;
                const barY = enemy.y - 18;
                ctx.fillStyle = "rgba(15, 23, 42, 0.86)";
                ctx.fillRect(barX, barY, barW, barH);
                ctx.fillStyle = healthRatio > 0.45 ? "#22c55e" : (healthRatio > 0.2 ? "#f59e0b" : "#ef4444");
                ctx.fillRect(barX + 1, barY + 1, (barW - 2) * healthRatio, barH - 2);
                ctx.strokeStyle = "rgba(248, 250, 252, 0.75)";
                ctx.lineWidth = 1;
                ctx.strokeRect(barX, barY, barW, barH);
                return;
            }

            if (isBurrower) {
                ctx.save();
                ctx.translate(cx, cy);

                // Shadow
                ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
                ctx.beginPath();
                ctx.ellipse(0, 8, 12, 4, 0, 0, Math.PI * 2);
                ctx.fill();

                if (enemy.emerged) {
                    // Fully emerged - draw like a mole
                    ctx.fillStyle = "#8b5cf6"; // Purple body
                    ctx.beginPath();
                    ctx.ellipse(0, -2, 14, 10, 0, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = "#a78bfa"; // Lighter belly
                    ctx.beginPath();
                    ctx.ellipse(0, 1, 10, 6, 0, 0, Math.PI * 2);
                    ctx.fill();

                    // Eyes
                    ctx.fillStyle = "#ffffff";
                    ctx.fillRect(-4, -6, 3, 4);
                    ctx.fillRect(1, -6, 3, 4);
                    ctx.fillStyle = "#000000";
                    ctx.fillRect(-3, -5, 2, 2);
                    ctx.fillRect(2, -5, 2, 2);

                    // Nose
                    ctx.fillStyle = "#fbbf24";
                    ctx.beginPath();
                    ctx.arc(0, -2, 2, 0, Math.PI * 2);
                    ctx.fill();

                    // Claws
                    ctx.fillStyle = "#374151";
                    ctx.fillRect(-8, 6, 4, 3);
                    ctx.fillRect(4, 6, 4, 3);
                } else {
                    // Burrowed - just show dirt mound
                    ctx.fillStyle = "#a3a3a3";
                    ctx.beginPath();
                    ctx.ellipse(0, -4, 12, 8, 0, 0, Math.PI * 2);
                    ctx.fill();

                    // Some dirt particles
                    ctx.fillStyle = "#6b7280";
                    ctx.fillRect(-6, -8, 2, 2);
                    ctx.fillRect(4, -6, 2, 2);
                    ctx.fillRect(-2, -10, 2, 2);
                }

                ctx.restore();
                return;
            }

            ctx.save();
            ctx.translate(cx, cy - bob * 0.5);
            ctx.scale((isShooter ? (player.x < enemy.x ? -1 : 1) : facing), 1);

            // Shadow
            ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
            ctx.beginPath();
            ctx.ellipse(0, 12, 10, 3, 0, 0, Math.PI * 2);
            ctx.fill();

            // Feet with gradient
            const footColor = isBomb ? "#2a2f39" : (isFlyer ? "#496170" : (isBeetle ? "#2f2f35" : "#5c3219"));
            const footGradient = ctx.createLinearGradient(-11, 8, -11, 14);
            footGradient.addColorStop(0, footColor);
            footGradient.addColorStop(1, mutateHexColor(footColor, -30));
            ctx.fillStyle = footGradient;
            ctx.fillRect(-11, 8 + footSwing * 0.15, 9, 6);
            ctx.fillRect(2, 8 - footSwing * 0.15, 9, 6);

            // Body with gradient
            const bodyColor = isPiranha ? "#3da34c" : (isBomb ? "#404854" : (isShooter ? "#5a2f7a" : (isFlyer ? "#55839a" : (isBeetle ? "#3f4854" : (isHopper ? "#7e4a2c" : (isChaser ? "#4a5d23" : "#9b5a2d"))))));
            const bellyColor = isPiranha ? "#7fe05f" : (isBomb ? "#7a8797" : (isShooter ? "#8e5eb0" : (isBeetle ? "#66707e" : (isFlyer ? "#89b8cc" : (isChaser ? "#6b8e23" : "#c98755")))));
            const bodyGradient = ctx.createRadialGradient(0, isHopper ? -2.5 : -1, 0, 0, isHopper ? -2.5 : -1, isBeetle ? 15 : (isFlyer ? 13 : (isBomb ? 12 : (isChaser ? 14 : 14))));
            bodyGradient.addColorStop(0, bodyColor);
            bodyGradient.addColorStop(1, mutateHexColor(bodyColor, -25));
            ctx.fillStyle = bodyGradient;
            ctx.beginPath();
            ctx.ellipse(0, isHopper ? -2.5 : -1, isBeetle ? 15 : (isFlyer ? 13 : (isBomb ? 12 : (isChaser ? 14 : 14))), isBeetle ? 11 : (isFlyer ? 10 : (isBomb ? 12 : (isChaser ? 12 : 13))), 0, 0, Math.PI * 2);
            ctx.fill();

            // Belly with gradient
            const bellyGradient = ctx.createRadialGradient(0, 2, 0, 0, 2, isHopper ? 7 : 8);
            bellyGradient.addColorStop(0, bellyColor);
            bellyGradient.addColorStop(1, mutateHexColor(bellyColor, -20));
            ctx.fillStyle = bellyGradient;
            ctx.beginPath();
            ctx.ellipse(0, 2, isHopper ? 7 : 8, isHopper ? 6 : 7, 0, 0, Math.PI * 2);
            ctx.fill();

            if (isFlyer) {
                ctx.fillStyle = "#b7d6e4";
                ctx.beginPath();
                ctx.ellipse(-10, -2, 8, 4, -0.2, 0, Math.PI * 2);
                ctx.ellipse(10, -2, 8, 4, 0.2, 0, Math.PI * 2);
                ctx.fill();
            }
            if (isBomb) {
                ctx.fillStyle = enemy.explodingFrames > 0 ? "#ff6b3d" : "#f97316";
                ctx.fillRect(-2, -15, 4, 4);
                ctx.beginPath();
                ctx.arc(4, -14, 2.5, 0, Math.PI * 2);
                ctx.fill();
                if (enemy.explodingFrames > 0) {
                    const progress = 1 - (enemy.explodingFrames / 32);
                    const blastR = 10 + progress * (enemy.explosionRadius || 72);
                    ctx.strokeStyle = `rgba(255,120,70,${0.65 - progress * 0.45})`;
                    ctx.lineWidth = 4;
                    ctx.beginPath();
                    ctx.arc(0, 0, blastR, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.strokeStyle = `rgba(255,210,120,${0.5 - progress * 0.4})`;
                    ctx.lineWidth = 2;
                    ctx.beginPath();
                    ctx.arc(0, 0, Math.max(0, blastR - 10), 0, Math.PI * 2);
                    ctx.stroke();
                }
            }
            if (isPiranha) {
                ctx.fillStyle = "#ef4444";
                ctx.fillRect(-11, -13, 22, 8);
                ctx.fillStyle = "#f8fafc";
                ctx.fillRect(-8, -11, 3, 3);
                ctx.fillRect(5, -11, 3, 3);
            }
            if (isChaser) {
                // Koopa-like shell with gradient
                const shellGradient = ctx.createLinearGradient(0, -4, 0, 8);
                shellGradient.addColorStop(0, "#4a5d23");
                shellGradient.addColorStop(1, "#2f4f2f");
                ctx.fillStyle = shellGradient;
                ctx.beginPath();
                ctx.ellipse(0, 0, 14, 12, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "#6b8e23";
                ctx.beginPath();
                ctx.ellipse(0, -2, 12, 8, 0, 0, Math.PI * 2);
                ctx.fill();
                // Spikes or details
                ctx.fillStyle = "#2f4f2f";
                ctx.fillRect(-8, -6, 16, 2);
                ctx.fillRect(-6, -8, 12, 2);
            }

            // Eyes with shine
            ctx.fillStyle = "#fffef4";
            ctx.fillRect(-5, -8, 4, 7);
            ctx.fillRect(1, -8, 4, 7);
            ctx.fillStyle = "#1a120b";
            ctx.fillRect(-3, -6, 2, 3);
            ctx.fillRect(3, -6, 2, 3);
            // Eye shine
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(-2.5, -7, 1, 1);
            ctx.fillRect(3.5, -7, 1, 1);

            // Brows / frown
            ctx.strokeStyle = isShooter ? "#2b1636" : (isBeetle ? "#111520" : "#2a170c");
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            ctx.moveTo(-6, -9);
            ctx.lineTo(-1, -10);
            ctx.moveTo(1, -10);
            ctx.lineTo(6, -9);
            ctx.stroke();

            if (isShooter) {
                ctx.fillStyle = "#d8b4fe";
                ctx.fillRect(8, -3, 6, 3);
            }

            ctx.restore();
        }
        function drawPlayerSprite(px) {
            const blink = invulnerable > 0 && Math.floor(invulnerable / 6) % 2 === 0;
            const activeSkin = getSkinById(equippedSkin);
            const speedCap = effectSpeed > 0 ? MAX_RUN_SPEED + 2.1 : MAX_RUN_SPEED;
            const speedNorm = clamp(Math.abs(player.vx) / Math.max(0.001, speedCap), 0, 1);
            const onGround = player.onGround;
            const running = onGround && speedNorm > 0.08;
            const runPhase = Math.sin(runElapsedFrames * 0.42 + player.x * 0.09);
            const bob = running ? Math.abs(runPhase) * (1 + speedNorm * 1.2) : 0;
            const armSwing = running ? runPhase * (2 + speedNorm * 4.5) : 0;
            const legSwing = running ? runPhase * (2.2 + speedNorm * 5.2) : 0;
            const jumpPose = !onGround;
            const jumpTilt = jumpPose ? clamp(player.vy / 10, -1, 1) : 0;

            const immortalPalette = {
                classic: { hat: "#ffe082", body: "#00e5ff", pants: "#1d4ed8" },
                forest: { hat: "#fef08a", body: "#22d3ee", pants: "#0f766e" },
                sunset: { hat: "#fde68a", body: "#38bdf8", pants: "#4338ca" },
                shadow: { hat: "#e2e8f0", body: "#60a5fa", pants: "#1e3a8a" },
                royal: { hat: "#f5d0fe", body: "#22d3ee", pants: "#5b21b6" },
                ocean: { hat: "#dbeafe", body: "#67e8f9", pants: "#1d4ed8" },
                ember: { hat: "#fecaca", body: "#22d3ee", pants: "#7e22ce" },
                nebula: { hat: "#ddd6fe", body: "#67e8f9", pants: "#312e81" }
            };
            const imm = immortalPalette[equippedSkin] || { hat: "#fef9c3", body: "#22d3ee", pants: "#1d4ed8" };
            const pulse = 0.7 + 0.3 * Math.sin(runElapsedFrames * 0.5);
            const hatColor = blink ? "#ffffff" : (effectImmortal > 0 ? imm.hat : "#d63939");
            const shirtColor = blink ? "#ffffff" : (effectImmortal > 0 ? imm.body : activeSkin.body);
            const pantsColor = blink ? "#ffffff" : (effectImmortal > 0 ? imm.pants : activeSkin.pants);
            const cx = px + player.w / 2;
            const cy = player.y + player.h / 2;

            ctx.save();
            ctx.translate(cx, cy - bob * 0.5);
            ctx.scale(playerFacing, 1);

            // Shadow
            ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
            ctx.beginPath();
            ctx.ellipse(0, 20, 12, 4, 0, 0, Math.PI * 2);
            ctx.fill();

            // Head with gradient
            const headGradient = ctx.createRadialGradient(0, -11 - bob * 0.25, 0, 0, -11 - bob * 0.25, 7);
            headGradient.addColorStop(0, "#ffe4c4");
            headGradient.addColorStop(1, "#ffd7ba");
            ctx.fillStyle = headGradient;
            ctx.beginPath();
            ctx.arc(0, -11 - bob * 0.25, 7, 0, Math.PI * 2);
            ctx.fill();

            // Hat + brim with gradient
            const hatGradient = ctx.createLinearGradient(-8, -18 - bob * 0.25, 8, -13 - bob * 0.25);
            hatGradient.addColorStop(0, hatColor);
            hatGradient.addColorStop(1, mutateHexColor(hatColor, -30));
            ctx.fillStyle = hatGradient;
            ctx.fillRect(-8, -18 - bob * 0.25, 16, 5);
            ctx.fillRect(-6, -21 - bob * 0.25, 12, 4);
            ctx.fillRect(3, -16 - bob * 0.25, 6, 2);

            // Eyes with shine
            ctx.fillStyle = "#151515";
            ctx.fillRect(-3, -12 - bob * 0.25, 2, 2);
            ctx.fillRect(1, -12 - bob * 0.25, 2, 2);
            ctx.fillStyle = "#ffffff";
            ctx.fillRect(-2.5, -11.5 - bob * 0.25, 0.8, 0.8);
            ctx.fillRect(1.5, -11.5 - bob * 0.25, 0.8, 0.8);

            // Torso with gradient
            const shirtGradient = ctx.createLinearGradient(-8, -6 - bob * 0.1, 8, 7 - bob * 0.1);
            shirtGradient.addColorStop(0, shirtColor);
            shirtGradient.addColorStop(1, mutateHexColor(shirtColor, -20));
            ctx.fillStyle = shirtGradient;
            ctx.fillRect(-8, -6 - bob * 0.1, 16, 13);

            if (effectImmortal > 0) {
                ctx.strokeStyle = `rgba(255,255,255,${0.35 + pulse * 0.45})`;
                ctx.lineWidth = 2;
                ctx.strokeRect(-9, -7 - bob * 0.1, 18, 15);
            }

            // Arms with skin tone
            ctx.strokeStyle = "#ffd7ba";
            ctx.lineWidth = 3;
            ctx.beginPath();
            if (jumpPose) {
                ctx.moveTo(-8, -3);
                ctx.lineTo(-13, -8 + jumpTilt * 2);
                ctx.moveTo(8, -3);
                ctx.lineTo(12, -10 + jumpTilt * 2);
            } else {
                ctx.moveTo(-8, -3);
                ctx.lineTo(-12, -1 + armSwing);
                ctx.moveTo(8, -3);
                ctx.lineTo(12, -1 - armSwing);
            }
            ctx.stroke();

            // Pants with gradient
            const pantsGradient = ctx.createLinearGradient(-8, 7, 8, 16);
            pantsGradient.addColorStop(0, pantsColor);
            pantsGradient.addColorStop(1, mutateHexColor(pantsColor, -25));
            ctx.fillStyle = pantsGradient;
            ctx.fillRect(-8, 7, 16, 9);

            // Legs
            ctx.strokeStyle = "#262626";
            ctx.lineWidth = 3;
            ctx.beginPath();
            if (jumpPose) {
                ctx.moveTo(-4, 16);
                ctx.lineTo(-7, 20 + Math.max(0, jumpTilt * 2.5));
                ctx.moveTo(4, 16);
                ctx.lineTo(7, 20 + Math.max(0, jumpTilt * 2.5));
            } else {
                ctx.moveTo(-4, 16);
                ctx.lineTo(-6, 20 + legSwing);
                ctx.moveTo(4, 16);
                ctx.lineTo(6, 20 - legSwing);
            }
            ctx.stroke();

            ctx.restore();
        }
        function drawPlayerAbilityFX(px) {
            const cx = px + player.w / 2;
            const cy = player.y + player.h / 2;

            if (effectImmortal > 0) {
                const pulse = 0.6 + 0.4 * Math.sin(runElapsedFrames * 0.4);
                const aura = ctx.createRadialGradient(cx, cy, 6, cx, cy, player.w * 1.4);
                aura.addColorStop(0, `rgba(255, 255, 255, ${0.25 + pulse * 0.25})`);
                aura.addColorStop(1, "rgba(255, 255, 255, 0)");
                ctx.fillStyle = aura;
                ctx.beginPath();
                ctx.arc(cx, cy, player.w * 1.4, 0, Math.PI * 2);
                ctx.fill();
            }

            if (effectSpeed > 0) {
                const trailColor = "rgba(56, 189, 248, 0.65)";
                ctx.strokeStyle = trailColor;
                ctx.lineWidth = 3;
                ctx.lineCap = "round";
                for (let i = 0; i < 3; i++) {
                    const offsetY = -6 + i * 6;
                    const len = 18 + i * 4;
                    ctx.beginPath();
                    ctx.moveTo(cx - playerFacing * 6, cy + offsetY);
                    ctx.lineTo(cx - playerFacing * (6 + len), cy + offsetY + Math.sin(runElapsedFrames * 0.2 + i) * 2);
                    ctx.stroke();
                }
            }

            if (effectJump > 0) {
                ctx.strokeStyle = "rgba(186, 230, 253, 0.9)";
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.arc(cx - 8, cy - 4, 10, Math.PI * 0.1, Math.PI * 0.9);
                ctx.arc(cx + 8, cy - 4, 10, Math.PI * 0.1, Math.PI * 0.9);
                ctx.stroke();
            }

            if (effectFreezeTime > 0) {
                const orbit = runElapsedFrames * 0.08;
                ctx.fillStyle = "rgba(224, 242, 254, 0.9)";
                for (let i = 0; i < 4; i++) {
                    const angle = orbit + i * (Math.PI / 2);
                    const r = 18;
                    const x = cx + Math.cos(angle) * r;
                    const y = cy + Math.sin(angle) * r;
                    ctx.beginPath();
                    ctx.arc(x, y, 2.4, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }
        function drawPlayerStatusTimers(px) {
            if (playerFrozenFrames <= 0) return;

            const label = `FROZEN ${formatSecondsFromFrames(playerFrozenFrames)}`;
            const centerX = px + player.w / 2;
            const baseY = player.y - 14;

            ctx.save();
            ctx.font = "700 12px Inter, Arial, sans-serif";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            const padX = 8;
            const badgeH = 18;
            const textW = ctx.measureText(label).width;
            const badgeW = textW + padX * 2;
            const badgeX = clamp(centerX - badgeW / 2, 4, canvas.width - badgeW - 4);
            const badgeY = baseY - badgeH;

            ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
            ctx.strokeStyle = "rgba(125, 211, 252, 0.95)";
            ctx.lineWidth = 1.4;
            ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
            ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);

            ctx.fillStyle = "#e0f2fe";
            ctx.fillText(label, badgeX + badgeW / 2, badgeY + badgeH / 2 + 0.5);
            ctx.restore();
        }

        function draw() {
            if (screens.game.classList.contains("hidden")) return;

            drawBackground();

            drawLavaGround();

            solids.forEach(block => {
                if (block.kind === "ground") return;
                const topColor =
                    block.kind === "wall" ? "#6b7786" :
                    (block.kind === "moving_platform" ? "#f6cf7b" :
                    (block.route ? (levelTheme.platformRoute || "#b77f3d") : (levelTheme.platformSide || "#9f7440")));
                const sideColor =
                    block.kind === "wall" ? "#3d4753" :
                    (block.kind === "moving_platform" ? "#b78f3e" :
                    (block.route ? mutateHexColor(levelTheme.platformRoute || "#b77f3d", -18) : mutateHexColor(levelTheme.platformSide || "#9f7440", -18)));
                drawPlatformBlock(block, topColor, sideColor);
            });

            spikes.forEach(h => {
                const sx = h.x - cameraX;
                if (sx + h.w < -20 || sx > canvas.width + 20) return;
                // soft ground shadow
                ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
                ctx.beginPath();
                ctx.ellipse(sx + h.w / 2, h.y + h.h + 3, Math.max(6, h.w * 0.45), 3, 0, 0, Math.PI * 2);
                ctx.fill();
                if (h.type === "saw") {
                    const cx = sx + h.w / 2;
                    const cy = h.y + h.h / 2;
                    const angle = (runElapsedFrames * 0.24) % (Math.PI * 2);
                    ctx.save();
                    ctx.translate(cx, cy);
                    ctx.rotate(angle);
                    ctx.fillStyle = "#d7dde8";
                    ctx.beginPath();
                    for (let i = 0; i < 12; i++) {
                        const a = (i / 12) * Math.PI * 2;
                        const r = i % 2 === 0 ? h.w / 2 : h.w / 2 - 5;
                        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
                    }
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = "rgba(15, 23, 42, 0.45)";
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    ctx.fillStyle = "#6b7382";
                    ctx.beginPath();
                    ctx.arc(0, 0, 4, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.restore();
                    return;
                }
                if (h.type === "flame") {
                    const phase = ((runElapsedFrames + h.phase) % h.period);
                    const active = phase < h.period * 0.56;
                    if (!active) return;
                    const flicker = 1 + Math.sin((runElapsedFrames + h.phase) * 0.35) * 0.18;
                    ctx.fillStyle = "#ff6b2d";
                    ctx.beginPath();
                    ctx.ellipse(sx + h.w / 2, h.y + h.h / 2, (h.w * 0.5) * flicker, (h.h * 0.52) * flicker, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.strokeStyle = "rgba(120, 45, 18, 0.5)";
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    ctx.fillStyle = "#ffd25b";
                    ctx.beginPath();
                    ctx.ellipse(sx + h.w / 2, h.y + h.h / 2 + 1, h.w * 0.28, h.h * 0.3, 0, 0, Math.PI * 2);
                    ctx.fill();
                    return;
                }
                if (h.type === "burn") {
                    const flicker = 1 + Math.sin((runElapsedFrames + h.x * 0.2) * 0.33) * 0.16;
                    ctx.fillStyle = "#ff6b2d";
                    ctx.beginPath();
                    ctx.ellipse(sx + h.w / 2, h.y + h.h / 2, (h.w * 0.5) * flicker, (h.h * 0.52) * flicker, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.strokeStyle = "rgba(120, 45, 18, 0.55)";
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    ctx.fillStyle = "#ffd25b";
                    ctx.beginPath();
                    ctx.ellipse(sx + h.w / 2, h.y + h.h / 2 + 1, h.w * 0.28, h.h * 0.3, 0, 0, Math.PI * 2);
                    ctx.fill();
                    return;
                }
                if (h.type === "poison") {
                    ctx.fillStyle = "rgba(126, 255, 92, 0.88)";
                    ctx.beginPath();
                    ctx.ellipse(sx + h.w / 2, h.y + h.h * 0.58, h.w * 0.5, h.h * 0.45, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.strokeStyle = "rgba(20, 70, 35, 0.55)";
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    ctx.fillStyle = "rgba(34, 197, 94, 0.92)";
                    ctx.beginPath();
                    ctx.arc(sx + h.w * 0.34, h.y + h.h * 0.44, 3.2, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(sx + h.w * 0.68, h.y + h.h * 0.4, 2.6, 0, Math.PI * 2);
                    ctx.fill();
                    return;
                }
                if (h.type === "freeze") {
                    ctx.fillStyle = "#7dd3fc";
                    ctx.beginPath();
                    ctx.moveTo(sx + h.w / 2, h.y);
                    ctx.lineTo(sx + h.w, h.y + h.h * 0.45);
                    ctx.lineTo(sx + h.w * 0.76, h.y + h.h);
                    ctx.lineTo(sx + h.w * 0.24, h.y + h.h);
                    ctx.lineTo(sx, h.y + h.h * 0.45);
                    ctx.closePath();
                    ctx.fill();
                    ctx.strokeStyle = "rgba(14, 116, 144, 0.5)";
                    ctx.lineWidth = 1;
                    ctx.stroke();
                    ctx.fillStyle = "rgba(224, 242, 254, 0.95)";
                    ctx.beginPath();
                    ctx.arc(sx + h.w * 0.56, h.y + h.h * 0.44, 2.4, 0, Math.PI * 2);
                    ctx.fill();
                    return;
                }
                ctx.fillStyle = "#e14b4b";
                ctx.beginPath();
                ctx.moveTo(sx, h.y + h.h);
                ctx.lineTo(sx + h.w / 2, h.y);
                ctx.lineTo(sx + h.w, h.y + h.h);
                ctx.closePath();
                ctx.fill();
                ctx.strokeStyle = "rgba(20, 10, 10, 0.55)";
                ctx.lineWidth = 1;
                ctx.stroke();
            });

            coins.forEach(c => {
                const sx = c.x - cameraX;
                if (sx + c.w < -20 || sx > canvas.width + 20) return;

                if (c.buried) {
                    // Buried coin - more visible with dirt overlay
                    ctx.fillStyle = "#8b5cf6"; // Purple dirt
                    ctx.fillRect(sx - 2, c.y + c.h - 6, c.w + 4, 6);
                    // Gold coin showing through dirt
                    ctx.fillStyle = "#ffd84d";
                    ctx.fillRect(sx + 1, c.y + c.h - 4, c.w - 2, 3);
                    // Shine effect on visible part
                    ctx.fillStyle = "rgba(255, 255, 255, 0.8)";
                    ctx.fillRect(sx + c.w * 0.3, c.y + c.h - 3, c.w * 0.3, 1);
                } else {
                    // Regular coin with gradient
                    const coinGradient = ctx.createRadialGradient(sx + c.w / 2, c.y + c.h / 2, 0, sx + c.w / 2, c.y + c.h / 2, c.w / 2);
                    coinGradient.addColorStop(0, "#ffe55c");
                    coinGradient.addColorStop(1, "#ffd84d");
                    ctx.fillStyle = coinGradient;
                    ctx.beginPath();
                    ctx.arc(sx + c.w / 2, c.y + c.h / 2, c.w / 2, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.strokeStyle = "#cc9e00";
                    ctx.lineWidth = 2;
                    ctx.stroke();

                    // Shine effect
                    ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
                    ctx.beginPath();
                    ctx.arc(sx + c.w * 0.3, c.y + c.h * 0.3, c.w * 0.15, 0, Math.PI * 2);
                    ctx.fill();
                }
            });

            const gx = goal.x - cameraX;
            ctx.fillStyle = "#cbd5e1";
            ctx.fillRect(gx, goal.y, 6, goal.h);
            ctx.fillStyle = "rgba(15, 23, 42, 0.45)";
            ctx.fillRect(gx + 1, goal.y + 2, 4, goal.h - 4);
            const flagW = 56;
            const flagH = 36;
            const fx = gx + 6;
            const fy = goal.y + 22;
            const wave = Math.sin(runElapsedFrames * 0.12) * 3;
            ctx.fillStyle = "#22c55e";
            drawRoundedRect(fx, fy, flagW, flagH, 6);
            ctx.fill();
            ctx.fillStyle = "rgba(16, 185, 129, 0.8)";
            drawRoundedRect(fx + 6, fy + 6 + wave * 0.2, flagW - 12, flagH - 12, 5);
            ctx.fill();
            ctx.strokeStyle = "rgba(15, 23, 42, 0.45)";
            ctx.lineWidth = 1.2;
            drawRoundedRect(fx + 0.5, fy + 0.5, flagW - 1, flagH - 1, 6);
            ctx.stroke();

            enemies.forEach(drawEnemySprite);
            enemyProjectiles.forEach(p => {
                const px = p.x - cameraX;
                if (px + p.w < -20 || px > canvas.width + 20) return;
                ctx.fillStyle = "#ef4444";
                ctx.beginPath();
                ctx.arc(px + p.w / 2, p.y + p.h / 2, p.w / 2, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "#fecaca";
                ctx.beginPath();
                ctx.arc(px + p.w / 2, p.y + p.h / 2, p.w / 4, 0, Math.PI * 2);
                ctx.fill();
            });
            playerProjectiles.forEach(p => {
                const px = p.x - cameraX;
                if (px + p.w < -20 || px > canvas.width + 20) return;
                const pulse = 0.65 + 0.35 * Math.sin(runElapsedFrames * 0.45 + p.x * 0.02);
                ctx.fillStyle = `rgba(59, 130, 246, ${0.65 + pulse * 0.35})`;
                ctx.beginPath();
                ctx.arc(px + p.w / 2, p.y + p.h / 2, p.w / 2 + 1.2, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "#dbeafe";
                ctx.beginPath();
                ctx.arc(px + p.w / 2, p.y + p.h / 2, Math.max(2.4, p.w / 3), 0, Math.PI * 2);
                ctx.fill();
            });

            if (dashFxFrames > 0) {
                const progress = dashFxFrames / 14;
                const fromX = dashFxFromX - cameraX;
                const toX = dashFxToX - cameraX;
                ctx.save();
                const trail = ctx.createLinearGradient(fromX, dashFxY, toX, dashFxY);
                trail.addColorStop(0, `rgba(255,255,255,${0.06 + progress * 0.22})`);
                trail.addColorStop(0.5, `rgba(82,224,255,${0.1 + progress * 0.35})`);
                trail.addColorStop(1, `rgba(82,224,255,0)`);
                ctx.strokeStyle = trail;
                ctx.lineWidth = 7 + (1 - progress) * 5;
                ctx.lineCap = "round";
                ctx.beginPath();
                ctx.moveTo(fromX, dashFxY);
                ctx.lineTo(toX, dashFxY - 2);
                ctx.stroke();
                ctx.restore();
            }

            const px = player.x - cameraX;
            drawPlayerSprite(px);
            drawPlayerAbilityFX(px);

            if (effectShield > 0) {
                ctx.strokeStyle = "rgba(90,160,255,0.85)";
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.arc(px + player.w / 2, player.y + player.h / 2, player.w / 1.3, 0, Math.PI * 2);
                ctx.stroke();
                ctx.strokeStyle = "rgba(191, 219, 254, 0.55)";
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.arc(px + player.w / 2, player.y + player.h / 2, player.w / 1.1, 0, Math.PI * 2);
                ctx.stroke();
            }

            drawPlayerStatusTimers(px);

            // Draw math question overlay
            if (showingMathQuestion && currentMathQuestion) {
                // Semi-transparent background
                ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Main panel with gradient
                const panelX = canvas.width / 2 - 230;
                const panelY = canvas.height / 2 - 175;
                const panelW = 440;
                const panelH = 340;

                // Panel background with gradient
                const gradient = ctx.createLinearGradient(panelX, panelY, panelX, panelY + panelH);
                gradient.addColorStop(0, "#2f5fa8");
                gradient.addColorStop(1, "#1b3f73");
                ctx.fillStyle = gradient;
                ctx.shadowColor = "rgba(56, 189, 248, 0.35)";
                ctx.shadowBlur = 14;
                drawRoundedRect(panelX, panelY, panelW, panelH, 16);
                ctx.fill();
                ctx.shadowBlur = 0;

                // Panel border with glow effect
                ctx.strokeStyle = "rgba(224, 242, 254, 0.9)";
                ctx.lineWidth = 2.5;
                drawRoundedRect(panelX + 0.5, panelY + 0.5, panelW - 1, panelH - 1, 16);
                ctx.stroke();

                // Title
                ctx.fillStyle = "#ffffff";
                ctx.font = "bold 28px Arial";
                ctx.textAlign = "center";
                ctx.fillText("🧮 Math Challenge!", canvas.width / 2, panelY + 40);

                // Question
                ctx.fillStyle = "#ffffff";
                ctx.font = "bold 36px Arial";
                ctx.fillText(currentMathQuestion.question + " = ?", canvas.width / 2, panelY + 90);

                // Options with better styling
                ctx.font = "bold 24px Arial";
                currentMathQuestion.options.forEach((option, index) => {
                    const optionY = panelY + 140 + index * 50;
                    const optionX = canvas.width / 2;

                    // Option background
                    const optW = 180;
                    const optH = 36;
                    const optX = optionX - optW / 2;
                    const optY = optionY - optH / 2;
                    const optGrad = ctx.createLinearGradient(optX, optY, optX, optY + optH);
                    optGrad.addColorStop(0, "rgba(255,255,255,0.22)");
                    optGrad.addColorStop(1, "rgba(255,255,255,0.1)");
                    ctx.fillStyle = optGrad;
                    drawRoundedRect(optX, optY, optW, optH, 8);
                    ctx.fill();

                    // Option border
                    ctx.strokeStyle = "rgba(255,255,255,0.85)";
                    ctx.lineWidth = 2;
                    drawRoundedRect(optX + 0.5, optY + 0.5, optW - 1, optH - 1, 8);
                    ctx.stroke();

                    // Option text
                    ctx.fillStyle = "#ffffff";
                    ctx.fillText(`${index + 1}. ${option}`, optionX, optionY + 5);
                });

                // Instructions removed
            }
        }

        function updateUI() {
            if (gameWon) {
                statsDisplay.innerText = `LEVEL: ${MAX_LEVELS}/${MAX_LEVELS} | POINTS: ${points} | HEARTS: ${getHeartIcons()} | POWER: NONE | TIMER: ${formatFrames(runElapsedFrames)}`;
                refreshPowerButtonVisibility();
                return;
            }
            const selectedPower = getPowerUpById(selectedPowerUpId);
            let powerText = "NONE";
            if (selectedPower) {
                if (selectedPower.id === "dash_boost") {
                    powerText = `${selectedPower.name} x${dashUsesRemaining}`;
                } else if (selectedPower.id === "tracker_boost") {
                    powerText = `${selectedPower.name} x${trackerUsesRemaining}`;
                } else {
                    powerText = selectedPower.name;
                }
            }
            const activeEffects = getActiveEffectTimers();
            if (activeEffects.length) powerText += ` [${activeEffects.join(" | ")}]`;
            const liveBoss = getBossForLevel(currentLevel);
            const bossText = liveBoss ? ` | BOSS HP: ${Math.max(0, liveBoss.health)}/${liveBoss.maxHealth}` : "";
            statsDisplay.innerText =
                `LEVEL: ${currentLevel}/${MAX_LEVELS} | POINTS: ${points} | HEARTS: ${getHeartIcons()} | POWER: ${powerText}${bossText} | TIMER: ${formatFrames(runElapsedFrames)}`;
            refreshPowerButtonVisibility();
        }
        function canContinue() {
            return localStorage.getItem("mrp_saved_run") !== null;
        }

        function saveGameState() {
            if (!hasStartedRun || gameOver || gameWon) return;
            const payload = {
                currentLevel,
                health,
                points,
                timeLeft,
                levelTimeLimit,
                timerCounter,
                runElapsedFrames,
                dashUsesRemaining,
                trackerUsesRemaining,
                shieldUsedThisRun,
                speedUsedThisRun,
                shieldCooldownFrames,
                speedCooldownFrames,
                jumpCooldownFrames,
                selectedPowerUpId,
                cameraX,
                invulnerable,
                effectShield,
                effectSpeed,
                effectJump,
                effectFreezeTime,
                effectImmortal,
                levelTheme,
                runTerrainOrder,
                worldWidth,
                solids,
                enemies,
                enemyProjectiles,
                playerProjectiles,
                coins,
                spikes,
                goal,
                levelSpawn,
                player,
                equippedSkin,
                unlockedSkins,
                unlockedRewards,
                unlockedPowerUps,
                achievements
            };
            localStorage.setItem("mrp_saved_run", JSON.stringify(payload));
        }

        function clearSavedRun() {
            localStorage.removeItem("mrp_saved_run");
        }

        function loadSavedRun() {
            const raw = localStorage.getItem("mrp_saved_run");
            if (!raw) return false;
            try {
                const s = JSON.parse(raw);
                currentLevel = s.currentLevel;
                health = s.health;
                points = typeof s.points === "number" ? s.points : ((s.coinsCollected || 0) * 10);
                timeLeft = s.timeLeft;
                levelTimeLimit = typeof s.levelTimeLimit === "number" ? s.levelTimeLimit : Math.max(30, timeLeft || 0);
                timerCounter = s.timerCounter;
                runElapsedFrames = s.runElapsedFrames || 0;
                dashUsesRemaining =
                    typeof s.dashUsesRemaining === "number" ? s.dashUsesRemaining :
                    (typeof s.teleportUsesRemaining === "number" ? s.teleportUsesRemaining : 3);
                trackerUsesRemaining = typeof s.trackerUsesRemaining === "number" ? s.trackerUsesRemaining : 0;
                shieldUsedThisRun = !!s.shieldUsedThisRun;
                speedUsedThisRun = !!s.speedUsedThisRun;
                shieldCooldownFrames = typeof s.shieldCooldownFrames === "number" ? s.shieldCooldownFrames : 0;
                speedCooldownFrames = typeof s.speedCooldownFrames === "number" ? s.speedCooldownFrames : 0;
                jumpCooldownFrames = typeof s.jumpCooldownFrames === "number" ? s.jumpCooldownFrames : 0;
                selectedPowerUpId = s.selectedPowerUpId || selectedPowerUpId;
                if (selectedPowerUpId === "teleport_boost") selectedPowerUpId = "dash_boost";
                if (selectedPowerUpId === "points_boost") selectedPowerUpId = "tracker_boost";
                if (selectedPowerUpId === "immortal_boost") selectedPowerUpId = "tracker_boost";
                cameraX = s.cameraX;
                invulnerable = s.invulnerable;
                effectShield = s.effectShield || 0;
                effectSpeed = s.effectSpeed || 0;
                effectJump = s.effectJump || 0;
                effectFreezeTime = s.effectFreezeTime || 0;
                effectImmortal = s.effectImmortal || 0;
                runTerrainOrder = Array.isArray(s.runTerrainOrder) && s.runTerrainOrder.length
                    ? s.runTerrainOrder.slice(0, MAX_LEVELS).map((item, idx) => {
                        if (typeof item === "string") return { ...getTerrainById(item) };
                        if (item && typeof item === "object") return item;
                        return createProceduralTerrain(idx);
                    })
                    : generateTerrainSequence(MAX_LEVELS);
                levelTheme = s.levelTheme || getTerrainForLevel(currentLevel);
                worldWidth = s.worldWidth;
                solids = s.solids || [];
                enemies = s.enemies || [];
                enemyProjectiles = s.enemyProjectiles || [];
                playerProjectiles = s.playerProjectiles || [];
                coins = s.coins || [];
                spikes = s.spikes || [];
                goal = s.goal;
                levelSpawn = s.levelSpawn || levelSpawn;
                Object.assign(player, s.player || {});
                // Shop progression is sourced from dedicated shop storage to avoid stale run snapshots.
                if (!localStorage.getItem("mrp_equipped_skin") && s.equippedSkin) {
                    equippedSkin = s.equippedSkin;
                }
                if (!localStorage.getItem("mrp_unlocked_skins") && Array.isArray(s.unlockedSkins)) {
                    unlockedSkins = Array.from(new Set(["classic", ...s.unlockedSkins]));
                }
                if (!localStorage.getItem("mrp_unlocked_powerups") && Array.isArray(s.unlockedPowerUps)) {
                    unlockedPowerUps = Array.from(new Set(s.unlockedPowerUps));
                }
                if (!localStorage.getItem("mrp_unlocked_rewards") && Array.isArray(s.unlockedRewards)) {
                    unlockedRewards = Array.from(new Set(s.unlockedRewards));
                }
                if (s.achievements) {
                    achievements = { ...achievements, ...s.achievements };
                }
                gameOver = false;
                gameWon = false;
                hasStartedRun = true;
                return true;
            } catch (error) {
                return false;
            }
        }

        function loadShopState() {
            try {
                const unlocked = JSON.parse(localStorage.getItem("mrp_unlocked_skins") || "[]");
                if (Array.isArray(unlocked) && unlocked.length > 0) {
                    unlockedSkins = Array.from(new Set(["classic", ...unlocked]));
                }
            } catch (error) {
                unlockedSkins = ["classic"];
            }
            try {
                const unlockedRewardsData = JSON.parse(localStorage.getItem("mrp_unlocked_rewards") || "[]");
                if (Array.isArray(unlockedRewardsData) && unlockedRewardsData.length > 0) {
                    unlockedRewards = unlockedRewardsData;
                }
            } catch (error) {
                unlockedRewards = [];
            }
            try {
                const savedAchievements = JSON.parse(localStorage.getItem("mrp_achievements") || "null");
                if (savedAchievements && typeof savedAchievements === "object") {
                    achievements = { ...achievements, ...savedAchievements };
                }
            } catch (error) {
                // Keep defaults if localStorage is corrupted.
            }
            try {
                const unlockedPowers = JSON.parse(localStorage.getItem("mrp_unlocked_powerups") || "[]");
                if (Array.isArray(unlockedPowers) && unlockedPowers.length > 0) {
                    const migrated = unlockedPowers.map(p => {
                        if (p === "teleport_boost") return "dash_boost";
                        if (p === "points_boost") return "tracker_boost";
                        if (p === "immortal_boost") return "tracker_boost";
                        return p;
                    });
                    unlockedPowerUps = Array.from(new Set(migrated));
                }
            } catch (error) {
                unlockedPowerUps = [];
            }
            const savedSkin = localStorage.getItem("mrp_equipped_skin");
            equippedSkin = unlockedSkins.includes(savedSkin) ? savedSkin : "classic";
            if (selectedPowerUpId === "teleport_boost") selectedPowerUpId = "dash_boost";
            if (selectedPowerUpId === "points_boost") selectedPowerUpId = "tracker_boost";
            if (selectedPowerUpId === "immortal_boost") selectedPowerUpId = "tracker_boost";
            if (!unlockedPowerUps.includes(selectedPowerUpId)) {
                selectedPowerUpId = "";
            }
            if (selectedPowerUpId === "hp_boost") {
                selectedPowerUpId = "";
            }
            dashUsesRemaining = Number(localStorage.getItem("mrp_dash_charges") || 0);
            trackerUsesRemaining = Number(localStorage.getItem("mrp_tracker_charges") || 0);
            if (!hasOwnedPowerUp("dash_boost")) dashUsesRemaining = 0;
            if (!hasOwnedPowerUp("tracker_boost")) trackerUsesRemaining = 0;
            if (hasOwnedPowerUp("tracker_boost") && trackerUsesRemaining <= 0) trackerUsesRemaining = 3;
        }

        function saveShopState() {
            localStorage.setItem("mrp_unlocked_skins", JSON.stringify(unlockedSkins));
            localStorage.setItem("mrp_unlocked_rewards", JSON.stringify(unlockedRewards));
            localStorage.setItem("mrp_equipped_skin", equippedSkin);
            localStorage.setItem("mrp_unlocked_powerups", JSON.stringify(unlockedPowerUps));
            localStorage.setItem("mrp_selected_powerup", selectedPowerUpId || "");
            localStorage.setItem("mrp_dash_charges", String(dashUsesRemaining));
            localStorage.setItem("mrp_tracker_charges", String(trackerUsesRemaining));
            localStorage.setItem("mrp_achievements", JSON.stringify(achievements));
        }
        function resetShopState() {
            unlockedSkins = ["classic"];
            equippedSkin = "classic";
            unlockedPowerUps = [];
            selectedPowerUpId = "";
            dashUsesRemaining = 0;
            trackerUsesRemaining = 0;
            saveShopState();
            renderShop();
            updateUI();
            menuStatus.textContent = "Shop reset to default.";
        }
        function resetSkinShopOnExit() {
            unlockedSkins = ["classic"];
            equippedSkin = "classic";
            saveShopState();
            saveGameState();
        }

        function renderShop() {
            skinShopPoints.textContent = points;
            powerShopPoints.textContent = points;
            skinShopList.innerHTML = "";
            powerShopList.innerHTML = "";

            skins.forEach(skin => {
                const row = document.createElement("div");
                row.className = "shop-item";
                const unlocked = unlockedSkins.includes(skin.id);
                const equipped = equippedSkin === skin.id;

                const label = document.createElement("span");
                label.textContent = `${skin.name} (${skin.cost} pts)`;
                row.appendChild(label);

                const btn = document.createElement("button");
                btn.type = "button";
                if (equipped) {
                    btn.textContent = "Equipped";
                    btn.disabled = true;
                } else if (unlocked) {
                    btn.textContent = "Equip";
                } else {
                    btn.textContent = "Buy";
                }

                btn.addEventListener("click", () => {
                    if (!unlockedSkins.includes(skin.id)) {
                        if (points < skin.cost) {
                            menuStatus.textContent = "Not enough points.";
                            return;
                        }
                        points -= skin.cost;
                        unlockedSkins.push(skin.id);
                    }
                    equippedSkin = skin.id;
                    saveShopState();
                    updateUI();
                    saveGameState();
                    renderShop();
                    menuStatus.textContent = `${skin.name} equipped.`;
                });

                row.appendChild(btn);
                skinShopList.appendChild(row);
            });

            shopPowerUps.forEach(item => {
                const row = document.createElement("div");
                row.className = "shop-item";

                const label = document.createElement("span");
                const dashText = item.id === "dash_boost" && hasOwnedPowerUp("dash_boost") ? ` [${dashUsesRemaining}/3]` : "";
                const trackerText = item.id === "tracker_boost" && hasOwnedPowerUp("tracker_boost") ? ` [${trackerUsesRemaining}/3]` : "";
                label.textContent = `${item.name}${dashText}${trackerText} (${item.cost} pts)`;
                row.appendChild(label);

                const btn = document.createElement("button");
                btn.type = "button";
                const owned = hasOwnedPowerUp(item.id);
                if (item.id === "hp_boost") {
                    btn.textContent = "Buy";
                } else if (!owned) {
                    btn.textContent = "Buy";
                } else if (selectedPowerUpId === item.id) {
                    btn.textContent = "Equipped";
                } else {
                    btn.textContent = "Equip";
                }
                btn.addEventListener("click", () => {
                    if (item.id === "hp_boost") {
                        if (!hasStartedRun || gameOver || gameWon) {
                            menuStatus.textContent = "Start or continue a run before buying +1 Heart.";
                            return;
                        }
                        if (health >= getMaxHealth()) {
                            menuStatus.textContent = "Health is already at max.";
                            return;
                        }
                        if (points < item.cost) {
                            menuStatus.textContent = "Not enough points.";
                            return;
                        }
                        points -= item.cost;
                        consumeOwnedPowerUp("hp_boost");
                        health = Math.min(getMaxHealth(), health + 1);
                        updateUI();
                        saveGameState();
                        saveShopState();
                        renderShop();
                        menuStatus.textContent = "+1 Heart added.";
                        return;
                    }

                    const hasPower = hasOwnedPowerUp(item.id);
                    if (!hasPower) {
                        if (points < item.cost) {
                            menuStatus.textContent = "Not enough points.";
                            return;
                        }
                        points -= item.cost;
                        addOwnedPowerUp(item.id);
                        if (item.id === "dash_boost") {
                            dashUsesRemaining = 3;
                        }
                        if (item.id === "tracker_boost") {
                            trackerUsesRemaining = 3;
                        }
                        selectedPowerUpId = item.id;
                        saveShopState();
                        updateUI();
                        saveGameState();
                        renderShop();
                        menuStatus.textContent = `${item.name} bought.`;
                        return;
                    }
                    if (item.id === "tracker_boost" && trackerUsesRemaining <= 0) {
                        if (points < item.cost) {
                            menuStatus.textContent = "Not enough points.";
                            return;
                        }
                        points -= item.cost;
                        trackerUsesRemaining = 3;
                        selectedPowerUpId = item.id;
                        addOwnedPowerUp(item.id);
                        saveShopState();
                        updateUI();
                        saveGameState();
                        renderShop();
                        menuStatus.textContent = `${item.name} recharged to 3 shots.`;
                        return;
                    }
                    selectedPowerUpId = item.id;
                    saveShopState();
                    updateUI();
                    saveGameState();
                    renderShop();
                    menuStatus.textContent = `${item.name} equipped. Use it in-game with E.`;
                });

                row.appendChild(btn);
                powerShopList.appendChild(row);
            });
        }

        function getRewardProgressData(rewardId) {
            switch (rewardId) {
                case "reward1":
                    return { current: achievements.levelsCompleted, target: 5, label: "levels" };
                case "reward2":
                    return { current: achievements.coinsCollected, target: 50, label: "coins" };
                case "reward3":
                    return { current: achievements.enemiesDefeated, target: 10, label: "enemies" };
                case "reward4":
                    return { current: achievements.fastLevelComplete ? 1 : 0, target: 1, label: "fast level" };
                case "reward5":
                    return { current: achievements.level10Reached ? 1 : 0, target: 1, label: "level 10" };
                case "reward6":
                    return { current: achievements.gameCompleted ? 1 : 0, target: 1, label: "full game" };
                case "reward7":
                    return { current: achievements.totalCoinsCollected, target: 100, label: "coins total" };
                case "reward8":
                    return { current: achievements.hitsTaken, target: 20, label: "hits" };
                case "reward9":
                    return { current: achievements.mathQuestionsCorrect, target: 10, label: "correct answers" };
                case "reward10":
                    return { current: achievements.perfectLevels, target: 3, label: "perfect levels" };
                case "reward11":
                    return { current: achievements.powerUpsUsed, target: 5, label: "power-ups" };
                case "reward12":
                    return { current: achievements.highScoreRun, target: 5000, label: "points" };
                case "reward13":
                    return { current: achievements.bossNoDamage ? 1 : 0, target: 1, label: "boss clean" };
                case "reward14":
                    return { current: achievements.fastGameComplete ? 1 : 0, target: 1, label: "fast run" };
                case "reward15": {
                    const totalOther = rewards.filter(r => r.id !== "reward15").length;
                    const earnedOther = unlockedRewards.filter(id => id !== "reward15").length;
                    return { current: earnedOther, target: totalOther, label: "achievements" };
                }
                case "reward16":
                    return { current: achievements.totalCoinsCollected, target: 250, label: "coins total" };
                case "reward17":
                    return { current: achievements.hitsTaken, target: 50, label: "hits total" };
                case "reward18":
                    return { current: achievements.mathQuestionsCorrect, target: 25, label: "correct answers" };
                default:
                    return null;
            }
        }

        function renderRewards() {
            rewardsPoints.textContent = points;
            rewardsList.innerHTML = "";

            rewards.forEach(reward => {
                const row = document.createElement("div");
                row.className = "shop-item reward-item";

                const infoDiv = document.createElement("div");
                infoDiv.style.flex = "1";

                const nameSpan = document.createElement("div");
                nameSpan.className = "reward-title";
                nameSpan.textContent = reward.name;
                infoDiv.appendChild(nameSpan);

                const reqSpan = document.createElement("div");
                reqSpan.className = "reward-meta";
                reqSpan.textContent = `How to get: ${reward.requirement}`;
                infoDiv.appendChild(reqSpan);

                const descSpan = document.createElement("div");
                descSpan.className = "reward-desc";
                descSpan.textContent = reward.description;
                infoDiv.appendChild(descSpan);

                const progressData = getRewardProgressData(reward.id);
                if (progressData) {
                    const progressWrap = document.createElement("div");
                    progressWrap.className = "reward-progress";

                    const bar = document.createElement("div");
                    bar.className = "reward-progress-bar";
                    const fill = document.createElement("span");
                    bar.appendChild(fill);

                    const label = document.createElement("div");
                    label.className = "reward-progress-label";

                    const isUnlocked = unlockedRewards && unlockedRewards.includes(reward.id);
                    const target = Math.max(1, progressData.target || 1);
                    const current = isUnlocked ? target : clampInt(progressData.current || 0, 0, target);
                    const percent = Math.min(100, Math.round((current / target) * 100));
                    fill.style.width = `${percent}%`;
                    label.textContent = `Progress: ${current}/${target} ${progressData.label}`;

                    progressWrap.appendChild(bar);
                    progressWrap.appendChild(label);
                    infoDiv.appendChild(progressWrap);
                }

                row.appendChild(infoDiv);

                const statusDiv = document.createElement("div");
                statusDiv.className = "reward-status";

                if (unlockedRewards && unlockedRewards.includes(reward.id)) {
                    const checkmark = document.createElement("span");
                    checkmark.textContent = "✓";
                    checkmark.style.color = "#48bb78";
                    checkmark.style.fontSize = "18px";
                    checkmark.style.fontWeight = "bold";
                    statusDiv.appendChild(checkmark);

                    const unlockedText = document.createElement("span");
                    unlockedText.textContent = "Unlocked";
                    unlockedText.style.color = "#48bb78";
                    unlockedText.style.fontWeight = "600";
                    statusDiv.appendChild(unlockedText);
                } else {
                    const lockIcon = document.createElement("span");
                    lockIcon.textContent = "🔒";
                    lockIcon.style.fontSize = "16px";
                    statusDiv.appendChild(lockIcon);

                    const lockedText = document.createElement("span");
                    lockedText.textContent = "Not yet";
                    lockedText.style.color = "#a0aec0";
                    statusDiv.appendChild(lockedText);
                }

                row.appendChild(statusDiv);
                rewardsList.appendChild(row);
            });
        }

        function startNewRun() {
            currentLevel = 1;
            health = 3;
            points = 0;
            timerCounter = 0;
            runElapsedFrames = 0;
            achievements = {
                levelsCompleted: 0,
                coinsCollected: 0,
                enemiesDefeated: 0,
                fastLevelComplete: false,
                level10Reached: false,
                gameCompleted: false,
                totalCoinsCollected: 0,
                hitsTaken: 0,
                mathQuestionsCorrect: 0,
                perfectLevels: 0,
                powerUpsUsed: 0,
                highScoreRun: 0,
                bossNoDamage: false,
                fastGameComplete: false,
                levelStartHealth: 3
            };
            unlockedRewards = [];
            saveAchievementState();
            saveShopState();
            dashUsesRemaining = hasOwnedPowerUp("dash_boost") ? (dashUsesRemaining > 0 ? dashUsesRemaining : 3) : 0;
            trackerUsesRemaining = hasOwnedPowerUp("tracker_boost") ? (trackerUsesRemaining > 0 ? trackerUsesRemaining : 3) : 0;
            shieldUsedThisRun = false;
            speedUsedThisRun = false;
            shieldCooldownFrames = 0;
            speedCooldownFrames = 0;
            jumpCooldownFrames = 0;
            gameOver = false;
            gameWon = false;
            hasStartedRun = true;
            runTerrainOrder = generateTerrainSequence(MAX_LEVELS);
            levelTheme = getTerrainForLevel(1);
            levelTemplates = {};
            buildLevel(currentLevel);
            openGameScreen();
            saveGameState();
        }

        function continueRun() {
            if (!loadSavedRun()) {
                menuStatus.textContent = "No unfinished run found.";
                continueBtn.disabled = true;
                return;
            }
            openGameScreen();
            updateUI();
        }

        function manualSaveGame() {
            saveGameState();
            saveShopState();
            saveAchievementState();
            menuStatus.textContent = "Game saved.";
        }

        function gameLoop() {
            update();
            draw();
            requestAnimationFrame(gameLoop);
        }

        document.getElementById("play-btn").addEventListener("click", startNewRun);
        document.getElementById("continue-btn").addEventListener("click", continueRun);
        if (saveBtn) saveBtn.addEventListener("click", manualSaveGame);
        shopNavBtn.addEventListener("click", openSkinShopScreen);
        rewardsNavBtn.addEventListener("click", openRewardsScreen);
        if (powerNavBtn) powerNavBtn.addEventListener("click", openPowerShopScreen);
        document.getElementById("settings-nav-btn").addEventListener("click", openSettingsScreen);
        document.getElementById("timer-nav-btn").addEventListener("click", showTimeStats);
        document.getElementById("skin-shop-back-btn").addEventListener("click", () => openMainMenu("Welcome"));
        document.getElementById("power-shop-back-btn").addEventListener("click", () => returnFromPowerShop());
        document.getElementById("rewards-back-btn").addEventListener("click", () => openMainMenu("Welcome"));
        document.getElementById("settings-back-btn").addEventListener("click", () => openMainMenu("Welcome"));
        document.getElementById("exit-btn").addEventListener("click", () => {
            resetSkinShopOnExit();
            window.close();
            menuStatus.textContent = "If this tab did not close, close it manually.";
        });

        menuBtn.addEventListener("click", e => {
            e.stopPropagation();
            toggleGameQuickMenu();
        });
        gameMenuPanel.addEventListener("click", e => e.stopPropagation());
        gameMenuNewBtn.addEventListener("click", () => {
            closeGameQuickMenu();
            startNewRun();
        });
        gameMenuContinueBtn.addEventListener("click", () => {
            closeGameQuickMenu();
            continueRun();
        });
        if (gameMenuPowerBtn) {
            gameMenuPowerBtn.addEventListener("click", () => {
                closeGameQuickMenu();
                openPowerShopScreen();
            });
        }
        gameMenuTimeBtn.addEventListener("click", () => {
            closeGameQuickMenu();
            showTimeStats();
        });
        if (gameMenuSaveBtn) {
            gameMenuSaveBtn.addEventListener("click", () => {
                manualSaveGame();
                closeGameQuickMenu();
            });
        }
        gameMenuBackBtn.addEventListener("click", () => {
            closeGameQuickMenu();
            openMainMenu("Welcome");
        });
        victoryBackBtn.addEventListener("click", () => openMainMenu("Welcome"));
        document.addEventListener("click", () => closeGameQuickMenu());
        powerBtn.addEventListener("click", useSelectedPowerUpInGame);
        if (powerShopBtn) {
            powerShopBtn.addEventListener("click", () => {
                openPowerShopScreen();
            });
        }

        window.addEventListener("keydown", e => {
            keys[e.code] = true;
            if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
                e.preventDefault();
            }
            if (["ArrowUp", "KeyW", "Space"].includes(e.code)) {
                jumpQueued = true;
            }
            if (showingMathQuestion && ["Digit1", "Digit2", "Digit3", "Digit4"].includes(e.code)) {
                const answerIndex = parseInt(e.code.slice(-1)) - 1;
                const selectedAnswer = currentMathQuestion.options[answerIndex];
                if (selectedAnswer === currentMathQuestion.answer) {
                    // Correct answer
                    achievements.mathQuestionsCorrect += 1;
                    checkAchievements();
                    points += timeLeft * 8;
                    showingMathQuestion = false;
                    currentMathQuestion = null;
                    gamePaused = false; // Resume game after correct answer
                    if (currentLevel < MAX_LEVELS) {
                        achievements.levelsCompleted += 1;
                        if (currentLevel >= 10) achievements.level10Reached = true;
                        const levelTimeUsed = Math.max(0, levelTimeLimit - timeLeft);
                        if (levelTimeUsed <= 60) achievements.fastLevelComplete = true;
                        if (health === achievements.levelStartHealth) {
                            achievements.perfectLevels += 1;
                        }
                        achievements.highScoreRun = Math.max(achievements.highScoreRun, points);
                        checkAchievements();
                        currentLevel += 1;
                        achievements.levelStartHealth = health;
                        buildLevel(currentLevel);
                        saveGameState();
                    } else {
                        achievements.gameCompleted = true;
                        if (runElapsedFrames < 20 * 60 * 60) achievements.fastGameComplete = true; // 20 minutes
                        checkAchievements();
                        points += 1000000;
                        gameWon = true;
                        gamePaused = true;
                        lastRunTimeFrames = runElapsedFrames;
                        if (bestTimeFrames === 0 || runElapsedFrames < bestTimeFrames) {
                            bestTimeFrames = runElapsedFrames;
                            localStorage.setItem("mrp_best_time_frames", String(bestTimeFrames));
                        }
                        clearSavedRun();
                        updateUI();
                        openMainMenu("Victory!", true);
                    }
                } else {
                    // Wrong answer - harsher penalty
                    health -= 1; // Lose 2 hearts instead of 1
                    timeLeft = Math.max(30, timeLeft - 30); // Lose 30 seconds
                    if (health <= 0) {
                        gameOver = true;
                        gamePaused = true;
                        updateUI();
                        openMainMenu("Game Over");
                    } else {
                        showingMathQuestion = false;
                        currentMathQuestion = null;
                        gamePaused = false;
                        // Reset player position after wrong answer
                        resetPlayerPosition();
                    }
                }
                return;
            }
            if (e.code === "KeyM" && !screens.game.classList.contains("hidden")) {
                openMainMenu("Welcome");
            }
            if (e.code === "KeyR" && hasStartedRun) {
                startNewRun();
            }
            if (e.code === "KeyE") {
                useSelectedPowerUpInGame();
            }
            if (e.code === "KeyQ") {
                if (!screens.powerShop.classList.contains("hidden")) {
                    returnFromPowerShop();
                } else {
                    openPowerShopScreen();
                }
            }
        });

        window.addEventListener("keyup", e => {
            keys[e.code] = false;
            if (["ArrowUp", "KeyW", "Space"].includes(e.code)) {
                jumpQueued = false;
            }
        });

        window.addEventListener("beforeunload", saveGameState);

        // Resize canvas to full screen
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);

        loadShopState();
        updateUI();
        openMainMenu("Welcome");
        gameLoop();
    
