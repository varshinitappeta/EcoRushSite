// =====================================================
// ECORUSH - MAIN JAVASCRIPT
// Frontend functionality
// =====================================================


// =====================================================
// PAGE INITIALIZATION
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    updateNavbar();

    initializePage();

    updateGlobalStats();
});


// =====================================================
// PAGE DETECTION
// =====================================================

function initializePage() {

    const page =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();

    switch (page) {

        case "":
        case "index.html":
            initializeDashboard();
            break;

        case "challenges.html":
            initializeChallengesPage();
            break;

        case "challenge.html":
            initializeChallengePage();
            break;

        case "leaderboard.html":
            initializeLeaderboard();
            break;

        case "profile.html":
            initializeProfile();
            break;
    }
}


// =====================================================
// NAVBAR
// =====================================================

function updateNavbar() {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase();

    const navLinks =
        document.querySelectorAll(".nav-links a");

    navLinks.forEach(link => {

        const href =
            link.getAttribute("href");

        if (!href) return;

        const linkPage =
            href.split("/").pop().toLowerCase();

        if (
            linkPage === currentPage ||
            (currentPage === "" && linkPage === "index.html")
        ) {
            link.classList.add("active");
        }
    });
}


// =====================================================
// GLOBAL STATS
// =====================================================

function updateGlobalStats() {

    const completed =
        getCompletedChallenges();

    const completedCount =
        completed.length;

    const xp =
        calculateCurrentXP();

    // Elements that may exist on different pages
    // are updated only if they exist.

    document.querySelectorAll("[data-user-name]")
        .forEach(element => {
            element.textContent = currentUser.name;
        });

    document.querySelectorAll("[data-user-xp]")
        .forEach(element => {
            element.textContent = `${xp} XP`;
        });

    document.querySelectorAll("[data-user-level]")
        .forEach(element => {
            element.textContent =
                `Level ${getLevelFromXP(xp).level}`;
        });

    document.querySelectorAll("[data-completed-count]")
        .forEach(element => {
            element.textContent = completedCount;
        });
}


// =====================================================
// CURRENT XP
// =====================================================

function calculateCurrentXP() {

    const completed =
        getCompletedChallenges();

    let totalXP = 0;

    completed.forEach(id => {

        const challenge =
            getChallengeById(id);

        if (challenge) {
            totalXP += challenge.xp;
        }
    });

    /*
     * Add the user's starting XP.
     * This makes the demo feel populated initially.
     */
    const startingXP = 700;

    return startingXP + totalXP;
}


// =====================================================
// DASHBOARD
// =====================================================

function initializeDashboard() {

    renderDailyChallenge();

    renderDashboardStats();

    renderRecentActivity();

    renderDashboardBadges();

    renderMotivation();

    updateLevelInformation();
}


// -----------------------------------------------------
// Daily Challenge
// -----------------------------------------------------

function renderDailyChallenge() {

    const container =
        document.querySelector("#daily-challenge");

    if (!container) return;

    const challenge =
        getChallengeById(dailyChallenge.challengeId);

    if (!challenge) return;

    const completed =
        isChallengeCompleted(challenge.id);

    container.innerHTML = `

        <div class="daily-challenge-card">

            <div class="daily-icon">
                ${challenge.icon}
            </div>

            <div class="daily-content">

                <span class="eyebrow">
                    TODAY'S CHALLENGE
                </span>

                <h2>
                    ${challenge.title}
                </h2>

                <p>
                    ${dailyChallenge.subtitle}
                </p>

                <div class="challenge-meta">

                    <span>
                        ${challenge.categoryIcon}
                        ${challenge.categoryName}
                    </span>

                    <span>
                        ⭐ ${challenge.xp} XP
                    </span>

                    <span>
                        ⏱ ${challenge.duration}
                    </span>

                </div>

                <a
                    href="challenge.html?id=${challenge.id}"
                    class="btn btn-primary"
                >
                    ${completed ? "View Challenge" : "Start Challenge"}
                </a>

            </div>

        </div>
    `;
}


// -----------------------------------------------------
// Dashboard Stats
// -----------------------------------------------------

function renderDashboardStats() {

    const completed =
        getCompletedChallenges();

    const xp =
        calculateCurrentXP();

    const stats = {

        completed:
            completed.length,

        xp:
            xp,

        streak:
            currentUser.streak,

        level:
            getLevelFromXP(xp).level
    };


    const completedElement =
        document.querySelector("#completed-count");

    const xpElement =
        document.querySelector("#xp-count");

    const streakElement =
        document.querySelector("#streak-count");

    const levelElement =
        document.querySelector("#level-count");


    if (completedElement)
        completedElement.textContent = stats.completed;

    if (xpElement)
        xpElement.textContent = stats.xp;

    if (streakElement)
        streakElement.textContent = stats.streak;

    if (levelElement)
        levelElement.textContent = stats.level;
}


// -----------------------------------------------------
// Level Information
// -----------------------------------------------------

function updateLevelInformation() {

    const xp =
        calculateCurrentXP();

    const currentLevel =
        getLevelFromXP(xp);

    const nextLevel =
        getNextLevel(xp);

    const progress =
        getLevelProgress(xp);


    const levelNumber =
        document.querySelector("#current-level");

    const levelName =
        document.querySelector("#level-name");

    const xpText =
        document.querySelector("#level-xp");

    const progressBar =
        document.querySelector("#level-progress");


    if (levelNumber)
        levelNumber.textContent =
            currentLevel.level;

    if (levelName)
        levelName.textContent =
            currentLevel.name;

    if (xpText) {

        if (nextLevel) {

            xpText.textContent =
                `${xp} / ${nextLevel.requiredXP} XP`;

        } else {

            xpText.textContent =
                `${xp} XP`;
        }
    }

    if (progressBar) {

        progressBar.style.width =
            `${progress}%`;
    }
}


// -----------------------------------------------------
// Recent Activity
// -----------------------------------------------------

function renderRecentActivity() {

    const container =
        document.querySelector("#recent-activity");

    if (!container) return;

    const completed =
        getCompletedChallenges();

    if (completed.length === 0) {

        container.innerHTML = `
            <div class="empty-state">
                <span>🌱</span>
                <h3>No challenges completed yet</h3>
                <p>
                    Complete your first challenge to see
                    your activity here.
                </p>
            </div>
        `;

        return;
    }


    const latest =
        completed
            .slice()
            .reverse()
            .slice(0, 5);


    container.innerHTML = latest.map(id => {

        const challenge =
            getChallengeById(id);

        if (!challenge) return "";

        return `

            <div class="activity-item">

                <div class="activity-icon">
                    ${challenge.icon}
                </div>

                <div class="activity-info">

                    <strong>
                        ${challenge.title}
                    </strong>

                    <span>
                        Challenge completed
                    </span>

                </div>

                <div class="activity-xp">
                    +${challenge.xp} XP
                </div>

            </div>

        `;

    }).join("");
}


// -----------------------------------------------------
// Dashboard Badges
// -----------------------------------------------------

function renderDashboardBadges() {

    const container =
        document.querySelector("#dashboard-badges");

    if (!container) return;

    const completed =
        getCompletedChallenges();

    const earnedBadges =
        badges.filter(badge => {

            const challenge =
                challenges.find(
                    item =>
                        item.reward.badge === badge.name &&
                        completed.includes(item.id)
                );

            return challenge !== undefined;
        });


    const displayBadges =
        earnedBadges.slice(0, 4);


    if (displayBadges.length === 0) {

        container.innerHTML = `

            <div class="badge-empty">

                <span>🏅</span>

                <p>
                    Complete challenges to unlock badges!
                </p>

            </div>

        `;

        return;
    }


    container.innerHTML =
        displayBadges.map(badge => `

            <div class="badge-card">

                <div class="badge-icon">
                    ${badge.icon}
                </div>

                <strong>
                    ${badge.name}
                </strong>

                <small>
                    ${badge.description}
                </small>

            </div>

        `).join("");
}


// -----------------------------------------------------
// Motivation
// -----------------------------------------------------

function renderMotivation() {

    const container =
        document.querySelector("#motivation");

    if (!container) return;

    const quote =
        getRandomQuote();

    container.innerHTML = `

        <div class="quote-mark">
            “
        </div>

        <p>
            ${quote.quote}
        </p>

        <span>
            — ${quote.author}
        </span>

    `;
}


// =====================================================
// CHALLENGES PAGE
// =====================================================

function initializeChallengesPage() {

    renderCategories();

    renderChallenges(challenges);

    setupChallengeSearch();

    setupCategoryFilters();
}


// -----------------------------------------------------
// Render Categories
// -----------------------------------------------------

function renderCategories() {

    const container =
        document.querySelector("#category-filters");

    if (!container) return;

    container.innerHTML =
        categories.map(category => `

            <button
                class="category-filter ${category.id === "all" ? "active" : ""}"
                data-category="${category.id}"
            >
                <span>
                    ${category.icon}
                </span>

                ${category.name}

            </button>

        `).join("");
}


// -----------------------------------------------------
// Render Challenges
// -----------------------------------------------------

function renderChallenges(list) {

    const container =
        document.querySelector("#challenges-grid");

    if (!container) return;


    if (list.length === 0) {

        container.innerHTML = `

            <div class="no-results">

                <div class="no-results-icon">
                    🔎
                </div>

                <h2>
                    No challenges found
                </h2>

                <p>
                    Try another search or category.
                </p>

            </div>

        `;

        return;
    }


    container.innerHTML =
        list.map(challenge => {

            const completed =
                isChallengeCompleted(challenge.id);

            return `

                <article
                    class="challenge-card
                    ${completed ? "completed" : ""}"
                >

                    <div class="challenge-card-top">

                        <div class="challenge-icon">
                            ${challenge.icon}
                        </div>

                        <span class="
                            difficulty
                            ${challenge.difficultyClass}
                        ">
                            ${challenge.difficulty}
                        </span>

                    </div>


                    <div class="challenge-card-content">

                        <span class="challenge-category">
                            ${challenge.categoryIcon}
                            ${challenge.categoryName}
                        </span>

                        <h3>
                            ${challenge.title}
                        </h3>

                        <p>
                            ${challenge.shortDescription}
                        </p>

                    </div>


                    <div class="challenge-card-footer">

                        <span>
                            ⭐ ${challenge.xp} XP
                        </span>

                        <span>
                            ⏱ ${challenge.duration}
                        </span>

                    </div>


                    <a
                        href="challenge.html?id=${challenge.id}"
                        class="challenge-card-link"
                    >
                        ${completed
                            ? "Completed ✓"
                            : "View Challenge →"
                        }
                    </a>

                </article>

            `;

        }).join("");
}


// -----------------------------------------------------
// Search
// -----------------------------------------------------

function setupChallengeSearch() {

    const searchInput =
        document.querySelector("#challenge-search");

    if (!searchInput) return;


    searchInput.addEventListener("input", () => {

        const searchTerm =
            searchInput.value
                .trim()
                .toLowerCase();


        const activeCategory =
            document.querySelector(
                ".category-filter.active"
            );


        const category =
            activeCategory
                ? activeCategory.dataset.category
                : "all";


        filterChallenges(
            searchTerm,
            category
        );
    });
}


// -----------------------------------------------------
// Category Filters
// -----------------------------------------------------

function setupCategoryFilters() {

    const buttons =
        document.querySelectorAll(
            ".category-filter"
        );


    buttons.forEach(button => {

        button.addEventListener("click", () => {

            buttons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");


            const searchInput =
                document.querySelector(
                    "#challenge-search"
                );


            const searchTerm =
                searchInput
                    ? searchInput.value
                        .trim()
                        .toLowerCase()
                    : "";


            filterChallenges(
                searchTerm,
                button.dataset.category
            );

        });

    });
}


// -----------------------------------------------------
// Filter Challenges
// -----------------------------------------------------

function filterChallenges(
    searchTerm,
    category
) {

    let filtered =
        challenges.filter(challenge => {

            const matchesSearch =
                challenge.title
                    .toLowerCase()
                    .includes(searchTerm) ||

                challenge.description
                    .toLowerCase()
                    .includes(searchTerm) ||

                challenge.categoryName
                    .toLowerCase()
                    .includes(searchTerm);


            const matchesCategory =
                category === "all" ||
                challenge.category === category;


            return matchesSearch &&
                   matchesCategory;
        });


    renderChallenges(filtered);
}


// =====================================================
// CHALLENGE DETAIL PAGE
// =====================================================

function initializeChallengePage() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    const challengeId =
        params.get("id");


    if (!challengeId) {

        renderChallengeNotFound();

        return;
    }


    const challenge =
        getChallengeById(challengeId);


    if (!challenge) {

        renderChallengeNotFound();

        return;
    }


    renderChallengeDetail(challenge);

    setupCompleteChallenge(challenge);
}


// -----------------------------------------------------
// Challenge Detail
// -----------------------------------------------------

function renderChallengeDetail(challenge) {

    const container =
        document.querySelector(
            "#challenge-detail"
        );


    if (!container) return;


    const completed =
        isChallengeCompleted(challenge.id);


    container.innerHTML = `

        <div class="challenge-detail-header">

            <a
                href="challenges.html"
                class="back-link"
            >
                ← Back to Challenges
            </a>

        </div>


        <div class="challenge-detail-card">

            <div class="detail-visual">

                <div class="detail-icon">
                    ${challenge.icon}
                </div>

                <div class="detail-category">
                    ${challenge.categoryIcon}
                    ${challenge.categoryName}
                </div>

            </div>


            <div class="detail-content">

                <div class="detail-tags">

                    <span class="
                        difficulty
                        ${challenge.difficultyClass}
                    ">
                        ${challenge.difficulty}
                    </span>

                    <span class="duration">
                        ⏱ ${challenge.duration}
                    </span>

                </div>


                <h1>
                    ${challenge.title}
                </h1>


                <p class="detail-description">
                    ${challenge.description}
                </p>


                <div class="reward-box">

                    <div>

                        <span>
                            REWARD
                        </span>

                        <strong>
                            ⭐ ${challenge.xp} XP
                        </strong>

                    </div>

                    <div>

                        <span>
                            BADGE
                        </span>

                        <strong>
                            🏅 ${challenge.reward.badge}
                        </strong>

                    </div>

                </div>


                <button
                    id="complete-challenge"
                    class="btn btn-primary complete-btn"
                    ${completed ? "disabled" : ""}
                >
                    ${
                        completed
                            ? "✓ Challenge Completed"
                            : "Complete Challenge"
                    }
                </button>

            </div>

        </div>


        <div class="detail-main-content">

            <div class="detail-main">

                <section class="detail-section">

                    <h2>
                        🌍 Why It Matters
                    </h2>

                    <p>
                        ${challenge.impact}
                    </p>

                </section>


                <section class="detail-section">

                    <h2>
                        🎯 Your Mission
                    </h2>

                    <div class="mission-steps">

                        ${challenge.steps.map(
                            (step, index) => `

                                <div class="mission-step">

                                    <div class="step-number">
                                        ${index + 1}
                                    </div>

                                    <p>
                                        ${step}
                                    </p>

                                </div>

                            `
                        ).join("")}

                    </div>

                </section>


                <section class="detail-section">

                    <h2>
                        💡 Tips
                    </h2>

                    <ul class="tips-list">

                        ${challenge.tips.map(
                            tip => `
                                <li>
                                    ${tip}
                                </li>
                            `
                        ).join("")}

                    </ul>

                </section>

            </div>


            <aside class="detail-sidebar">

                <div class="sidebar-card">

                    <h3>
                        Challenge Reward
                    </h3>

                    <div class="sidebar-reward">
                        ⭐ ${challenge.xp} XP
                    </div>

                    <p>
                        Complete this challenge and
                        earn the ${challenge.reward.badge}
                        badge.
                    </p>

                </div>


                <div class="sidebar-card">

                    <h3>
                        Your Progress
                    </h3>

                    <p>
                        Level ${getLevelFromXP(
                            calculateCurrentXP()
                        ).level}
                    </p>

                    <div class="progress-track">

                        <div
                            class="progress-bar"
                            style="
                                width:
                                ${getLevelProgress(
                                    calculateCurrentXP()
                                )}%
                            "
                        ></div>

                    </div>

                </div>

            </aside>

        </div>

    `;
}


// -----------------------------------------------------
// Challenge Not Found
// -----------------------------------------------------

function renderChallengeNotFound() {

    const container =
        document.querySelector(
            "#challenge-detail"
        );

    if (!container) return;


    container.innerHTML = `

        <div class="empty-state">

            <div class="empty-icon">
                😕
            </div>

            <h1>
                Challenge Not Found
            </h1>

            <p>
                We couldn't find the challenge you're
                looking for.
            </p>

            <a
                href="challenges.html"
                class="btn btn-primary"
            >
                View All Challenges
            </a>

        </div>

    `;
}


// -----------------------------------------------------
// Complete Challenge
// -----------------------------------------------------

function setupCompleteChallenge(challenge) {

    const button =
        document.querySelector(
            "#complete-challenge"
        );


    if (!button) return;


    if (isChallengeCompleted(challenge.id)) {
        return;
    }


    button.addEventListener("click", () => {

        const newlyCompleted =
            completeChallenge(challenge.id);


        if (!newlyCompleted) return;


        button.textContent =
            "✓ Challenge Completed";


        button.disabled = true;

        button.classList.add("completed");


        showCompletionMessage(
            challenge
        );


        updateGlobalStats();
    });
}


// -----------------------------------------------------
// Completion Message
// -----------------------------------------------------

function showCompletionMessage(challenge) {

    const message =
        document.createElement("div");


    message.className =
        "completion-popup";


    message.innerHTML = `

        <div class="popup-icon">
            🎉
        </div>

        <div>

            <strong>
                Challenge Complete!
            </strong>

            <p>
                +${challenge.xp} XP earned
            </p>

        </div>

    `;


    document.body.appendChild(message);


    setTimeout(() => {

        message.classList.add("show");

    }, 50);


    setTimeout(() => {

        message.classList.remove("show");

        setTimeout(() => {
            message.remove();
        }, 300);

    }, 3000);
}


// =====================================================
// LEADERBOARD
// =====================================================

function initializeLeaderboard() {

    renderLeaderboard();

    updateLeaderboardUser();

    setupLeaderboardTabs();
}


// -----------------------------------------------------
// Render Leaderboard
// -----------------------------------------------------

function renderLeaderboard() {

    const container =
        document.querySelector(
            "#leaderboard-table"
        );


    if (!container) return;


    const currentXP =
        calculateCurrentXP();


    const currentCompleted =
        getCompletedChallenges().length;


    const users =
        leaderboard.map(user => {

            if (user.isCurrentUser) {

                return {
                    ...user,
                    xp: currentXP,
                    challenges: currentCompleted,
                    level:
                        getLevelFromXP(currentXP).level
                };

            }

            return user;

        });


    users.sort(
        (a, b) => b.xp - a.xp
    );


    users.forEach((user, index) => {
        user.rank = index + 1;
    });


    container.innerHTML =
        users.map(user => `

            <div class="
                leaderboard-row
                ${user.isCurrentUser
                    ? "current-user"
                    : ""
                }
            ">

                <div class="rank">
                    ${getRankDisplay(user.rank)}
                </div>

                <div class="leader-user">

                    <div class="leader-avatar">
                        ${user.avatar}
                    </div>

                    <div>

                        <strong>
                            ${user.name}
                        </strong>

                        <span>
                            @${user.username}
                        </span>

                    </div>

                </div>

                <div class="leader-level">
                    Level ${user.level}
                </div>

                <div class="leader-challenges">
                    ${user.challenges}
                </div>

                <div class="leader-xp">
                    ${formatNumber(user.xp)} XP
                </div>

            </div>

        `).join("");
}


// -----------------------------------------------------
// Rank Display
// -----------------------------------------------------

function getRankDisplay(rank) {

    if (rank === 1) return "🥇";

    if (rank === 2) return "🥈";

    if (rank === 3) return "🥉";

    return rank;
}


// -----------------------------------------------------
// Update Current User Leaderboard
// -----------------------------------------------------

function updateLeaderboardUser() {

    const currentXP =
        calculateCurrentXP();


    const currentLevel =
        getLevelFromXP(currentXP);


    document.querySelectorAll(
        "[data-leaderboard-rank]"
    ).forEach(element => {

        element.textContent =
            `#${currentUser.rank}`;

    });


    document.querySelectorAll(
        "[data-leaderboard-xp]"
    ).forEach(element => {

        element.textContent =
            `${formatNumber(currentXP)} XP`;

    });


    document.querySelectorAll(
        "[data-leaderboard-level]"
    ).forEach(element => {

        element.textContent =
            `Level ${currentLevel.level}`;

    });
}


// -----------------------------------------------------
// Leaderboard Tabs
// -----------------------------------------------------

function setupLeaderboardTabs() {

    const tabs =
        document.querySelectorAll(
            ".leaderboard-tab"
        );


    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            tabs.forEach(item =>
                item.classList.remove("active")
            );

            tab.classList.add("active");

            const type =
                tab.dataset.type;

            sortLeaderboard(type);
        });

    });
}


// -----------------------------------------------------
// Sort Leaderboard
// -----------------------------------------------------

function sortLeaderboard(type) {

    const container =
        document.querySelector(
            "#leaderboard-table"
        );


    if (!container) return;


    let users =
        [...leaderboard];


    if (type === "xp") {

        users.sort(
            (a, b) => b.xp - a.xp
        );

    } else if (type === "challenges") {

        users.sort(
            (a, b) =>
                b.challenges - a.challenges
        );

    } else {

        users.sort(
            (a, b) => a.rank - b.rank
        );
    }


    container.innerHTML =
        users.map((user, index) => `

            <div class="
                leaderboard-row
                ${user.isCurrentUser
                    ? "current-user"
                    : ""
                }
            ">

                <div class="rank">
                    ${getRankDisplay(index + 1)}
                </div>

                <div class="leader-user">

                    <div class="leader-avatar">
                        ${user.avatar}
                    </div>

                    <div>

                        <strong>
                            ${user.name}
                        </strong>

                        <span>
                            @${user.username}
                        </span>

                    </div>

                </div>

                <div class="leader-level">
                    Level ${user.level}
                </div>

                <div class="leader-challenges">
                    ${user.challenges}
                </div>

                <div class="leader-xp">
                    ${formatNumber(user.xp)} XP
                </div>

            </div>

        `).join("");
}


// =====================================================
// PROFILE PAGE
// =====================================================

function initializeProfile() {

    renderProfileInfo();

    renderProfileStats();

    renderProfileBadges();

    renderProfileActivity();

    updateProfileLevel();
}


// -----------------------------------------------------
// Profile Information
// -----------------------------------------------------

function renderProfileInfo() {

    const name =
        document.querySelector("#profile-name");

    const username =
        document.querySelector("#profile-username");

    const avatar =
        document.querySelector("#profile-avatar");


    if (name)
        name.textContent =
            currentUser.name;

    if (username)
        username.textContent =
            `@${currentUser.username}`;

    if (avatar)
        avatar.textContent =
            currentUser.avatar;
}


// -----------------------------------------------------
// Profile Stats
// -----------------------------------------------------

function renderProfileStats() {

    const completed =
        getCompletedChallenges();

    const xp =
        calculateCurrentXP();


    const completedElement =
        document.querySelector(
            "#profile-completed"
        );

    const xpElement =
        document.querySelector(
            "#profile-xp"
        );

    const streakElement =
        document.querySelector(
            "#profile-streak"
        );

    const rankElement =
        document.querySelector(
            "#profile-rank"
        );


    if (completedElement)
        completedElement.textContent =
            completed.length;

    if (xpElement)
        xpElement.textContent =
            formatNumber(xp);

    if (streakElement)
        streakElement.textContent =
            currentUser.streak;

    if (rankElement)
        rankElement.textContent =
            `#${currentUser.rank}`;
}


// -----------------------------------------------------
// Profile Level
// -----------------------------------------------------

function updateProfileLevel() {

    const xp =
        calculateCurrentXP();

    const level =
        getLevelFromXP(xp);

    const nextLevel =
        getNextLevel(xp);

    const progress =
        getLevelProgress(xp);


    const levelElement =
        document.querySelector(
            "#profile-level"
        );

    const nameElement =
        document.querySelector(
            "#profile-level-name"
        );

    const xpElement =
        document.querySelector(
            "#profile-level-xp"
        );

    const progressElement =
        document.querySelector(
            "#profile-progress"
        );


    if (levelElement)
        levelElement.textContent =
            `LEVEL ${level.level}`;

    if (nameElement)
        nameElement.textContent =
            level.name;

    if (xpElement) {

        if (nextLevel) {

            xpElement.textContent =
                `${xp} / ${nextLevel.requiredXP} XP`;

        } else {

            xpElement.textContent =
                `${xp} XP`;
        }
    }

    if (progressElement)
        progressElement.style.width =
            `${progress}%`;
}


// -----------------------------------------------------
// Profile Badges
// -----------------------------------------------------

function renderProfileBadges() {

    const container =
        document.querySelector(
            "#profile-badges"
        );


    if (!container) return;


    const completed =
        getCompletedChallenges();


    container.innerHTML =
        badges.map(badge => {

            const earned =
                challenges.some(challenge =>
                    challenge.reward.badge === badge.name &&
                    completed.includes(challenge.id)
                );


            return `

                <div class="
                    profile-badge
                    ${earned ? "earned" : "locked"}
                ">

                    <div class="profile-badge-icon">

                        ${
                            earned
                                ? badge.icon
                                : "🔒"
                        }

                    </div>

                    <strong>
                        ${badge.name}
                    </strong>

                    <p>
                        ${badge.description}
                    </p>

                </div>

            `;

        }).join("");
}


// -----------------------------------------------------
// Profile Activity
// -----------------------------------------------------

function renderProfileActivity() {

    const container =
        document.querySelector(
            "#profile-activity"
        );


    if (!container) return;


    const completed =
        getCompletedChallenges();


    const latest =
        completed
            .slice()
            .reverse()
            .slice(0, 10);


    if (latest.length === 0) {

        container.innerHTML = `

            <div class="empty-state">

                <span>
                    🌱
                </span>

                <h3>
                    No activity yet
                </h3>

                <p>
                    Start completing challenges
                    to build your eco journey.
                </p>

            </div>

        `;

        return;
    }


    container.innerHTML =
        latest.map(id => {

            const challenge =
                getChallengeById(id);

            if (!challenge) return "";


            return `

                <div class="profile-activity-item">

                    <div class="activity-icon">
                        ${challenge.icon}
                    </div>

                    <div>

                        <strong>
                            ${challenge.title}
                        </strong>

                        <span>
                            Completed
                        </span>

                    </div>

                    <strong class="activity-xp">
                        +${challenge.xp} XP
                    </strong>

                </div>

            `;

        }).join("");
}


// =====================================================
// UTILITY FUNCTIONS
// =====================================================


// Show a small notification.
function showNotification(
    message,
    type = "success"
) {

    const notification =
        document.createElement("div");


    notification.className =
        `notification ${type}`;


    notification.textContent =
        message;


    document.body.appendChild(
        notification
    );


    setTimeout(() => {

        notification.classList.add("show");

    }, 50);


    setTimeout(() => {

        notification.classList.remove("show");

        setTimeout(() => {

            notification.remove();

        }, 300);

    }, 2500);
}


// =====================================================
// RESET DEMO DATA
// =====================================================

// Useful during development.
// Open browser console and run:
//
// resetEcoRush()
//
// This clears the saved challenge progress.

function resetEcoRush() {

    localStorage.removeItem(
        "ecoRushCompleted"
    );

    location.reload();
}


// =====================================================
// DEBUG INFORMATION
// =====================================================

function getEcoRushData() {

    return {

        user: currentUser,

        completed:
            getCompletedChallenges(),

        xp:
            calculateCurrentXP(),

        level:
            getLevelFromXP(
                calculateCurrentXP()
            ),

        challenges:
            challenges,

        badges:
            badges

    };
}
