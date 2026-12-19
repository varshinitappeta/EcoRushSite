// =====================================================
// ECORUSH - DATA FILE
// All static project data is stored here.
// Backend can replace this later.
// =====================================================


// =====================================================
// CURRENT USER
// =====================================================

const currentUser = {
    id: 1,
    name: "Eco Explorer",
    username: "eco_explorer",
    avatar: "🌱",

    level: 5,
    xp: 1240,
    nextLevelXP: 1500,

    streak: 7,
    completedChallenges: 18,

    rank: 12,

    stats: {
        treesSaved: 24,
        plasticAvoided: 8.5,
        waterSaved: 1260,
        co2Reduced: 42
    }
};


// =====================================================
// CATEGORIES
// =====================================================

const categories = [
    {
        id: "all",
        name: "All",
        icon: "🌍"
    },
    {
        id: "waste",
        name: "Waste",
        icon: "♻️"
    },
    {
        id: "energy",
        name: "Energy",
        icon: "⚡"
    },
    {
        id: "water",
        name: "Water",
        icon: "💧"
    },
    {
        id: "transport",
        name: "Transport",
        icon: "🚲"
    },
    {
        id: "food",
        name: "Food",
        icon: "🥗"
    },
    {
        id: "nature",
        name: "Nature",
        icon: "🌳"
    }
];


// =====================================================
// CHALLENGES
// =====================================================

const challenges = [

    {
        id: 1,
        title: "Plastic-Free Day",
        shortTitle: "Plastic-Free Day",

        category: "waste",
        categoryName: "Waste",
        categoryIcon: "♻️",

        icon: "🥤",

        difficulty: "Easy",
        difficultyClass: "easy",

        duration: "1 Day",

        xp: 100,

        description:
            "Avoid single-use plastic items for an entire day. Carry reusable alternatives whenever possible.",

        shortDescription:
            "Go one full day without using single-use plastic.",

        impact:
            "Reducing single-use plastic helps lower plastic waste and keeps harmful materials away from landfills and waterways.",

        steps: [
            "Carry a reusable water bottle.",
            "Avoid plastic cups, straws and spoons.",
            "Use a reusable shopping bag.",
            "Choose products with less plastic packaging."
        ],

        tips: [
            "Keep a reusable bottle in your bag.",
            "Carry a cloth shopping bag.",
            "Say no to unnecessary plastic packaging."
        ],

        reward: {
            xp: 100,
            badge: "Plastic Fighter"
        }
    },


    {
        id: 2,
        title: "Switch It Off",
        shortTitle: "Switch It Off",

        category: "energy",
        categoryName: "Energy",
        categoryIcon: "⚡",

        icon: "💡",

        difficulty: "Easy",
        difficultyClass: "easy",

        duration: "1 Day",

        xp: 80,

        description:
            "Reduce unnecessary electricity use by switching off lights, fans and devices when they are not needed.",

        shortDescription:
            "Save energy by switching off unused appliances.",

        impact:
            "Using electricity responsibly reduces energy demand and can help lower greenhouse gas emissions.",

        steps: [
            "Switch off lights when leaving a room.",
            "Turn off fans when nobody is using them.",
            "Unplug chargers after use.",
            "Check your room before going to sleep."
        ],

        tips: [
            "Make switching things off a habit.",
            "Use natural light during the day.",
            "Avoid leaving devices on standby."
        ],

        reward: {
            xp: 80,
            badge: "Energy Saver"
        }
    },


    {
        id: 3,
        title: "Water Guardian",
        shortTitle: "Water Guardian",

        category: "water",
        categoryName: "Water",
        categoryIcon: "💧",

        icon: "🚰",

        difficulty: "Easy",
        difficultyClass: "easy",

        duration: "1 Day",

        xp: 90,

        description:
            "Take simple actions throughout the day to reduce unnecessary water consumption.",

        shortDescription:
            "Protect water by reducing everyday wastage.",

        impact:
            "Saving water helps conserve an essential natural resource and reduces the energy needed to pump and treat water.",

        steps: [
            "Turn off the tap while brushing.",
            "Take shorter showers.",
            "Fix or report leaking taps.",
            "Reuse water where it is safe and practical."
        ],

        tips: [
            "Do not leave taps running.",
            "Use only the water you need.",
            "Report leaks at home or school."
        ],

        reward: {
            xp: 90,
            badge: "Water Guardian"
        }
    },


    {
        id: 4,
        title: "Walk or Cycle",
        shortTitle: "Walk or Cycle",

        category: "transport",
        categoryName: "Transport",
        categoryIcon: "🚲",

        icon: "🚶",

        difficulty: "Medium",
        difficultyClass: "medium",

        duration: "1 Day",

        xp: 120,

        description:
            "Replace a short vehicle journey with walking or cycling whenever it is safe and practical.",

        shortDescription:
            "Choose active transport for a short journey.",

        impact:
            "Walking and cycling can reduce fuel consumption and vehicle emissions while supporting active lifestyles.",

        steps: [
            "Choose a short trip you normally make by vehicle.",
            "Walk or cycle instead when it is safe.",
            "Avoid unnecessary vehicle trips.",
            "Encourage a friend or family member to join you."
        ],

        tips: [
            "Start with short distances.",
            "Plan your route before leaving.",
            "Use safe roads and follow traffic rules."
        ],

        reward: {
            xp: 120,
            badge: "Green Traveler"
        }
    },


    {
        id: 5,
        title: "Meatless Meal",
        shortTitle: "Meatless Meal",

        category: "food",
        categoryName: "Food",
        categoryIcon: "🥗",

        icon: "🥕",

        difficulty: "Medium",
        difficultyClass: "medium",

        duration: "1 Meal",

        xp: 100,

        description:
            "Choose a nutritious vegetarian meal and explore a plant-based alternative to one of your usual meals.",

        shortDescription:
            "Try a plant-based meal today.",

        impact:
            "Food choices can affect land, water and energy use. Exploring plant-based meals can be one way to reduce environmental impact.",

        steps: [
            "Choose a vegetarian meal.",
            "Include vegetables, grains or pulses.",
            "Avoid unnecessary food waste.",
            "Share your meal idea with someone."
        ],

        tips: [
            "Try local seasonal ingredients.",
            "Use leftovers creatively.",
            "Take only the amount you can finish."
        ],

        reward: {
            xp: 100,
            badge: "Green Eater"
        }
    },


    {
        id: 6,
        title: "Plant a Tree",
        shortTitle: "Plant a Tree",

        category: "nature",
        categoryName: "Nature",
        categoryIcon: "🌳",

        icon: "🌱",

        difficulty: "Hard",
        difficultyClass: "hard",

        duration: "1 Day",

        xp: 200,

        description:
            "Plant and care for a suitable tree or native plant in your home, school or community.",

        shortDescription:
            "Add more green to your surroundings.",

        impact:
            "Plants support biodiversity, provide habitat and contribute to healthier local environments.",

        steps: [
            "Choose a suitable native plant or tree.",
            "Find an appropriate place to plant it.",
            "Plant it carefully.",
            "Create a simple watering and care routine."
        ],

        tips: [
            "Choose plants suitable for your local climate.",
            "Learn about the plant before planting.",
            "Remember that caring for a plant is just as important as planting it."
        ],

        reward: {
            xp: 200,
            badge: "Green Guardian"
        }
    },


    {
        id: 7,
        title: "Waste Sorting Hero",
        shortTitle: "Waste Sorting Hero",

        category: "waste",
        categoryName: "Waste",
        categoryIcon: "♻️",

        icon: "🗑️",

        difficulty: "Medium",
        difficultyClass: "medium",

        duration: "1 Day",

        xp: 130,

        description:
            "Learn how to separate different types of waste and practice proper waste segregation.",

        shortDescription:
            "Sort waste correctly at home or school.",

        impact:
            "Proper segregation makes recycling and waste processing more effective and helps reduce mixed waste.",

        steps: [
            "Identify recyclable materials.",
            "Separate wet and dry waste where applicable.",
            "Keep hazardous waste separate.",
            "Dispose of each category through the appropriate system."
        ],

        tips: [
            "Check your local waste collection rules.",
            "Keep recyclable materials clean where required.",
            "Never mix batteries or electronic waste with regular waste."
        ],

        reward: {
            xp: 130,
            badge: "Waste Warrior"
        }
    },


    {
        id: 8,
        title: "Digital Detox for Energy",
        shortTitle: "Digital Detox",

        category: "energy",
        categoryName: "Energy",
        categoryIcon: "⚡",

        icon: "📱",

        difficulty: "Easy",
        difficultyClass: "easy",

        duration: "2 Hours",

        xp: 70,

        description:
            "Take a break from unnecessary screen use and switch off devices that are not needed.",

        shortDescription:
            "Reduce unnecessary device and screen use.",

        impact:
            "Reducing unnecessary device use can lower electricity consumption and encourage more mindful technology habits.",

        steps: [
            "Choose a two-hour period.",
            "Switch off unnecessary devices.",
            "Avoid leaving chargers connected.",
            "Spend the time on an offline activity."
        ],

        tips: [
            "Read a book.",
            "Go outside.",
            "Spend time with family or friends."
        ],

        reward: {
            xp: 70,
            badge: "Power Saver"
        }
    },


    {
        id: 9,
        title: "Reusable Bottle Challenge",
        shortTitle: "Reusable Bottle",

        category: "waste",
        categoryName: "Waste",
        categoryIcon: "♻️",

        icon: "🧴",

        difficulty: "Easy",
        difficultyClass: "easy",

        duration: "1 Day",

        xp: 60,

        description:
            "Carry and use a reusable water bottle instead of buying disposable plastic bottles.",

        shortDescription:
            "Replace disposable bottles with a reusable one.",

        impact:
            "Reusable bottles can reduce the need for disposable plastic bottles when used regularly.",

        steps: [
            "Fill your reusable bottle.",
            "Carry it throughout the day.",
            "Refill it when needed.",
            "Clean it after use."
        ],

        tips: [
            "Keep your bottle somewhere easy to remember.",
            "Refill it before leaving home.",
            "Choose a durable reusable bottle."
        ],

        reward: {
            xp: 60,
            badge: "Bottle Boss"
        }
    },


    {
        id: 10,
        title: "Clean Your Campus",
        shortTitle: "Clean Your Campus",

        category: "nature",
        categoryName: "Nature",
        categoryIcon: "🌳",

        icon: "🧹",

        difficulty: "Hard",
        difficultyClass: "hard",

        duration: "2 Hours",

        xp: 180,

        description:
            "Work with friends or classmates to clean a safe public or campus area and dispose of collected waste responsibly.",

        shortDescription:
            "Make your campus or community cleaner.",

        impact:
            "Community clean-up activities can improve local surroundings and encourage responsible waste management.",

        steps: [
            "Choose a safe area.",
            "Work with a group if possible.",
            "Collect waste using appropriate safety precautions.",
            "Separate and dispose of the collected waste properly."
        ],

        tips: [
            "Do not handle dangerous or unknown objects.",
            "Use gloves where appropriate.",
            "Ask an adult or responsible authority for help with hazardous waste."
        ],

        reward: {
            xp: 180,
            badge: "Community Hero"
        }
    },


    {
        id: 11,
        title: "Food Waste Fighter",
        shortTitle: "Food Waste Fighter",

        category: "food",
        categoryName: "Food",
        categoryIcon: "🥗",

        icon: "🍎",

        difficulty: "Medium",
        difficultyClass: "medium",

        duration: "1 Day",

        xp: 110,

        description:
            "Reduce food waste by planning portions, storing food properly and using leftovers.",

        shortDescription:
            "Make sure good food does not go to waste.",

        impact:
            "Reducing food waste also reduces the resources wasted in producing, transporting and preparing that food.",

        steps: [
            "Take only the portion you can finish.",
            "Store leftovers properly.",
            "Use older ingredients first.",
            "Compost suitable food scraps where available."
        ],

        tips: [
            "Plan meals before shopping.",
            "Check what you already have.",
            "Use leftovers for another meal."
        ],

        reward: {
            xp: 110,
            badge: "Food Saver"
        }
    },


    {
        id: 12,
        title: "Nature Observation",
        shortTitle: "Nature Observation",

        category: "nature",
        categoryName: "Nature",
        categoryIcon: "🌳",

        icon: "🔎",

        difficulty: "Easy",
        difficultyClass: "easy",

        duration: "30 Minutes",

        xp: 75,

        description:
            "Spend time observing plants, birds, insects or other forms of life around you.",

        shortDescription:
            "Explore and observe the biodiversity around you.",

        impact:
            "Learning about local biodiversity can increase awareness and encourage people to protect natural habitats.",

        steps: [
            "Find a safe outdoor location.",
            "Observe plants and animals.",
            "Identify at least three different forms of life.",
            "Record what you discovered."
        ],

        tips: [
            "Do not disturb animals.",
            "Avoid damaging plants.",
            "Use observation rather than touching wildlife."
        ],

        reward: {
            xp: 75,
            badge: "Nature Explorer"
        }
    }
];


// =====================================================
// BADGES
// =====================================================

const badges = [

    {
        id: 1,
        name: "Plastic Fighter",
        icon: "🥤",
        description: "Completed a plastic reduction challenge.",
        requirement: "Complete Plastic-Free Day"
    },

    {
        id: 2,
        name: "Energy Saver",
        icon: "⚡",
        description: "Started reducing unnecessary electricity use.",
        requirement: "Complete an energy challenge"
    },

    {
        id: 3,
        name: "Water Guardian",
        icon: "💧",
        description: "Took action to conserve water.",
        requirement: "Complete a water challenge"
    },

    {
        id: 4,
        name: "Green Traveler",
        icon: "🚲",
        description: "Chose a greener way to travel.",
        requirement: "Complete a transport challenge"
    },

    {
        id: 5,
        name: "Green Eater",
        icon: "🥗",
        description: "Explored an environmentally conscious food choice.",
        requirement: "Complete a food challenge"
    },

    {
        id: 6,
        name: "Green Guardian",
        icon: "🌳",
        description: "Helped add more greenery to the environment.",
        requirement: "Complete Plant a Tree"
    },

    {
        id: 7,
        name: "Waste Warrior",
        icon: "♻️",
        description: "Practiced responsible waste segregation.",
        requirement: "Complete a waste challenge"
    },

    {
        id: 8,
        name: "Community Hero",
        icon: "🧹",
        description: "Took action to improve the local environment.",
        requirement: "Complete a community challenge"
    },

    {
        id: 9,
        name: "Food Saver",
        icon: "🍎",
        description: "Helped reduce unnecessary food waste.",
        requirement: "Complete Food Waste Fighter"
    },

    {
        id: 10,
        name: "Nature Explorer",
        icon: "🔎",
        description: "Explored and observed local biodiversity.",
        requirement: "Complete Nature Observation"
    }
];


// =====================================================
// LEADERBOARD
// =====================================================

const leaderboard = [

    {
        rank: 1,
        name: "Green Ninja",
        username: "green_ninja",
        avatar: "🥷",
        level: 12,
        xp: 3420,
        challenges: 48
    },

    {
        rank: 2,
        name: "Eco Warrior",
        username: "eco_warrior",
        avatar: "🌿",
        level: 11,
        xp: 3150,
        challenges: 44
    },

    {
        rank: 3,
        name: "Planet Hero",
        username: "planet_hero",
        avatar: "🌎",
        level: 10,
        xp: 2890,
        challenges: 41
    },

    {
        rank: 4,
        name: "Green Mind",
        username: "green_mind",
        avatar: "🧠",
        level: 9,
        xp: 2650,
        challenges: 37
    },

    {
        rank: 5,
        name: "Tree Hugger",
        username: "tree_hugger",
        avatar: "🌳",
        level: 9,
        xp: 2480,
        challenges: 35
    },

    {
        rank: 6,
        name: "Eco Champ",
        username: "eco_champ",
        avatar: "🏆",
        level: 8,
        xp: 2240,
        challenges: 31
    },

    {
        rank: 7,
        name: "Nature Nerd",
        username: "nature_nerd",
        avatar: "🦋",
        level: 8,
        xp: 2080,
        challenges: 29
    },

    {
        rank: 8,
        name: "Green Spark",
        username: "green_spark",
        avatar: "✨",
        level: 7,
        xp: 1920,
        challenges: 27
    },

    {
        rank: 9,
        name: "Earth Kid",
        username: "earth_kid",
        avatar: "🌍",
        level: 7,
        xp: 1760,
        challenges: 25
    },

    {
        rank: 10,
        name: "Eco Brain",
        username: "eco_brain",
        avatar: "🌱",
        level: 6,
        xp: 1600,
        challenges: 22
    },

    {
        rank: 11,
        name: "Planet Pal",
        username: "planet_pal",
        avatar: "🌎",
        level: 6,
        xp: 1450,
        challenges: 20
    },

    {
        rank: 12,
        name: "Eco Explorer",
        username: "eco_explorer",
        avatar: "🌱",
        level: 5,
        xp: 1240,
        challenges: 18,
        isCurrentUser: true
    },

    {
        rank: 13,
        name: "Green Starter",
        username: "green_starter",
        avatar: "🌿",
        level: 5,
        xp: 1180,
        challenges: 16
    },

    {
        rank: 14,
        name: "Eco Friend",
        username: "eco_friend",
        avatar: "🌻",
        level: 4,
        xp: 980,
        challenges: 14
    },

    {
        rank: 15,
        name: "Earth Lover",
        username: "earth_lover",
        avatar: "💚",
        level: 4,
        xp: 860,
        challenges: 12
    }
];


// =====================================================
// RECENT ACTIVITY
// =====================================================

const recentActivity = [

    {
        icon: "🥤",
        title: "Plastic-Free Day",
        text: "Challenge completed",
        xp: "+100 XP",
        time: "Today"
    },

    {
        icon: "💧",
        title: "Water Guardian",
        text: "Challenge completed",
        xp: "+90 XP",
        time: "Yesterday"
    },

    {
        icon: "⚡",
        title: "Switch It Off",
        text: "Challenge completed",
        xp: "+80 XP",
        time: "2 days ago"
    },

    {
        icon: "🚲",
        title: "Walk or Cycle",
        text: "Challenge completed",
        xp: "+120 XP",
        time: "4 days ago"
    }
];


// =====================================================
// DAILY CHALLENGE
// =====================================================

const dailyChallenge = {
    challengeId: 3,

    title: "Water Guardian",

    subtitle:
        "Today's mission: save water wherever you can.",

    xp: 90,

    icon: "💧"
};


// =====================================================
// MOTIVATIONAL QUOTES
// =====================================================

const ecoQuotes = [
    {
        quote: "Small actions can create big environmental changes.",
        author: "EcoRush"
    },

    {
        quote: "The planet does not need a few perfect people. It needs millions of people trying.",
        author: "EcoRush"
    },

    {
        quote: "Every sustainable choice is a step toward a healthier planet.",
        author: "EcoRush"
    },

    {
        quote: "Your everyday habits can become part of the solution.",
        author: "EcoRush"
    },

    {
        quote: "Start small. Stay consistent. Make an impact.",
        author: "EcoRush"
    }
];


// =====================================================
// LEVEL SYSTEM
// =====================================================

const levels = [
    {
        level: 1,
        name: "Eco Beginner",
        requiredXP: 0
    },

    {
        level: 2,
        name: "Green Starter",
        requiredXP: 250
    },

    {
        level: 3,
        name: "Eco Explorer",
        requiredXP: 500
    },

    {
        level: 4,
        name: "Planet Friend",
        requiredXP: 800
    },

    {
        level: 5,
        name: "Green Guardian",
        requiredXP: 1200
    },

    {
        level: 6,
        name: "Eco Warrior",
        requiredXP: 1600
    },

    {
        level: 7,
        name: "Earth Champion",
        requiredXP: 2100
    },

    {
        level: 8,
        name: "Planet Protector",
        requiredXP: 2700
    },

    {
        level: 9,
        name: "Climate Hero",
        requiredXP: 3400
    },

    {
        level: 10,
        name: "Eco Legend",
        requiredXP: 4200
    }
];


// =====================================================
// HELPER FUNCTIONS
// =====================================================

// Find a challenge using its ID.
function getChallengeById(id) {

    // Convert the URL ID to text
    const challengeId = String(id).toLowerCase().trim();

    // Support the IDs currently used by challenges.html
    const idMap = {
        "plastic-free": 1,
        "plastic-free-day": 1,

        "energy-saver": 2,
        "switch-it-off": 2,

        "save-water": 3,
        "water-guardian": 3,

        "green-transport": 4,
        "walk-or-cycle": 4,

        "meatless-meal": 5,
        "plant-a-tree": 6,
        "waste-sorting": 7,
        "digital-detox": 8,
        "reusable-bottle": 9,
        "clean-your-campus": 10,
        "food-waste-fighter": 11,
        "nature-observation": 12
    };

    // If URL uses one of the names above
    if (idMap[challengeId]) {
        return challenges.find(
            challenge => challenge.id === idMap[challengeId]
        );
    }

    // If URL uses a number such as ?id=1
    const numericId = Number(id);

    if (!isNaN(numericId)) {
        return challenges.find(
            challenge => challenge.id === numericId
        );
    }

    // Finally, automatically match the challenge title
    return challenges.find(challenge => {

        const titleSlug = challenge.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "");

        return titleSlug === challengeId;
    });
}


// Find a category using its ID.
function getCategoryById(id) {
    return categories.find(
        category => category.id === id
    );
}


// Find a badge using its ID.
function getBadgeById(id) {
    return badges.find(
        badge => badge.id === Number(id)
    );
}


// Calculate the current user's level from XP.
function getLevelFromXP(xp) {

    let currentLevel = levels[0];

    for (const level of levels) {

        if (xp >= level.requiredXP) {
            currentLevel = level;
        } else {
            break;
        }
    }

    return currentLevel;
}


// Get the next level.
function getNextLevel(xp) {

    for (const level of levels) {

        if (xp < level.requiredXP) {
            return level;
        }
    }

    return null;
}


// Calculate progress percentage toward the next level.
function getLevelProgress(xp) {

    const currentLevel = getLevelFromXP(xp);
    const nextLevel = getNextLevel(xp);

    if (!nextLevel) {
        return 100;
    }

    const currentXP = xp - currentLevel.requiredXP;
    const requiredXP =
        nextLevel.requiredXP - currentLevel.requiredXP;

    return Math.min(
        100,
        Math.round((currentXP / requiredXP) * 100)
    );
}


// Get a random motivational quote.
function getRandomQuote() {

    const index =
        Math.floor(Math.random() * ecoQuotes.length);

    return ecoQuotes[index];
}


// Format large numbers.
function formatNumber(number) {

    return Number(number).toLocaleString("en-IN");
}


// =====================================================
// LOCAL STORAGE HELPERS
// =====================================================

// Get completed challenges.
function getCompletedChallenges() {

    const saved =
        localStorage.getItem("ecoRushCompleted");

    if (!saved) {
        return [];
    }

    try {
        return JSON.parse(saved);
    } catch (error) {
        return [];
    }
}


// Save completed challenges.
function saveCompletedChallenges(completed) {

    localStorage.setItem(
        "ecoRushCompleted",
        JSON.stringify(completed)
    );
}


// Check whether a challenge is completed.
function isChallengeCompleted(id) {

    const completed =
        getCompletedChallenges();

    return completed.includes(Number(id));
}


// Mark a challenge as completed.
function completeChallenge(id) {

    const challengeId = Number(id);

    const completed =
        getCompletedChallenges();

    if (!completed.includes(challengeId)) {

        completed.push(challengeId);

        saveCompletedChallenges(completed);

        return true;
    }

    return false;
}


// =====================================================
// INITIALISE DEFAULT DATA
// =====================================================

function initializeEcoRushData() {

    if (!localStorage.getItem("ecoRushCompleted")) {

        // Some completed challenges are added
        // so the dashboard looks populated initially.

        const defaultCompleted = [
            1,
            2,
            3,
            4
        ];

        saveCompletedChallenges(defaultCompleted);
    }
}


// Run once when data.js loads.
initializeEcoRushData();
