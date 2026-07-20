let leaderboardMode = "points";
function LeaderboardScreen() {

    return `

<div class="screen leaderboardScreen">

    <div class="leaderboardTop">

        <div class="leaderboardHeader">

            <div class="leaderboardTrophy">
                👑
            </div>

            <h1>Khala Awards</h1>

            <p id="leaderboardSubtitle">

    Live Results 2026

</p>

<p
    id="leaderboardHint"
    class="leaderboardHint"
>

    🏆 Higher points = More people ranked this Khala near the top.

</p>

        </div>

        <div class="leaderboardToggle">

            <button
                id="pointsButton"
                class="primary"
                onclick="changeLeaderboardMode('points')"
            >
                🏆 Points
            </button>

            <button
                id="averageButton"
                class="secondary"
                onclick="changeLeaderboardMode('average')"
            >
                📊 Average
            </button>

        </div>

    </div>

    <div class="topFade"></div>

    <div id="leaderboardList">

        <p>Loading Results...</p>

    </div>

    <div class="bottomFade"></div>

    <div class="leaderboardBottom">

        <button
            class="secondary"
            onclick="goTo('home')"
        >
            ← Back
        </button>

    </div>

</div>

`;

}

function loadLeaderboard() {

    APP.leaderboardListener = watchVotes(votes => {
        APP.latestVotes = votes;

        const data = calculateLeaderboard(votes);

const leaderboard = data.leaderboard;

const allVotes = data.votes;
        document.getElementById("leaderboardSubtitle").textContent =

    leaderboardMode === "points"

        ? "🏆 Points Leaderboard"

        : "📊 Average Leaderboard";

document.getElementById("leaderboardHint").innerHTML =

    leaderboardMode === "points"

        ? "🏆 Higher points = More people ranked this Khala near the top."

        : "📊 Higher average = This Khala was consistently ranked closer to #1.";

if (leaderboardMode === "average") {

    leaderboard.sort((a, b) => {

        return Number(b.average) - Number(a.average);
    
    });

}

        if (leaderboard.length === 0) {

            document.getElementById("leaderboardList").innerHTML = `

                <div class="winnerCard">

                    <div class="winnerTitle">
                        No Votes Yet
                    </div>

                    <div class="winnerAverage">
                        Be the first family member to vote 👑
                    </div>

                </div>

            `;

            return;

        }

        const winner = leaderboard[0];
        const second = leaderboard[1];
        const third = leaderboard[2];
        const remaining = leaderboard.slice(3);

        document.getElementById("leaderboardList").innerHTML = `

            <section class="championSection">

                <div
    class="winnerCard"
    onclick="showKhalaDetails('${winner.name}')"
>

                    <div class="winnerCrown">
                        👑
                    </div>

                    <div class="winnerTitle">
                        CHAMPION
                    </div>

                    <div class="winnerName">
                        ${winner.name}
                    </div>

                    <div class="leaderStars">
                        ★★★★★
                    </div>

                    ${leaderboardMode === "points"

                        ? `
                        
                        <div class="winnerPoints">
                        
                            🏆 ${winner.borda} Points
                        
                        </div>
                        
                        <div class="winnerAverage">
                        
                            📊 Average ${winner.average}
                        
                        </div>
                        
                        `
                        
                        : `
                        
                        <div class="winnerPoints">
                        
                            📊 ${winner.average} Average
                        
                        </div>
                        
                        <div class="winnerAverage">
                        
                            🏆 ${winner.borda} Points
                        
                        </div>
                        
                        `
                        
                        }

                </div>

            </section>

            <section class="podiumSection">

                ${second ? `

                <div
    class="leaderCard silver"
    onclick="showKhalaDetails('${second.name}')"
>

                    <div class="leaderRank">
                        🥈
                    </div>

                    <div class="leaderInfo">

                        <div class="leaderName">
                            ${second.name}
                        </div>

                        <div class="leaderStats">

    ${
        leaderboardMode === "points"

        ? `

            <div class="primaryStat">

                🏆 ${second.borda} Points

            </div>

            <div class="secondaryStat">

                📊 Avg ${second.average}

            </div>

        `

        : `

            <div class="primaryStat">

                📊 Avg ${second.average}

            </div>

            <div class="secondaryStat">

                🏆 ${second.borda} Points

            </div>

        `
    }

</div>
                    </div>

                </div>

                ` : ""}

                ${third ? `

                <div
    class="leaderCard bronze"
    onclick="showKhalaDetails('${third.name}')"
>

                    <div class="leaderRank">
                        🥉
                    </div>

                    <div class="leaderInfo">

                        <div class="leaderName">
                            ${third.name}
                        </div>

                        <div class="leaderStats">

    ${
        leaderboardMode === "points"

        ? `

            <div class="primaryStat">

                🏆 ${third.borda} Points

            </div>

            <div class="secondaryStat">

                📊 Avg ${third.average}

            </div>

        `

        : `

            <div class="primaryStat">

                📊 Avg ${third.average}

            </div>

            <div class="secondaryStat">

                🏆 ${third.borda} Points

            </div>

        `
    }

</div>

                    </div>

                </div>

                ` : ""}

            </section>

            <section class="remainingSection">

                ${remaining.length ? `

                <div class="remainingTitle">

                    Remaining Rankings

                </div>

                ` : ""}

                ${remaining.map((item,index)=>`

                    <div
    class="leaderCard"
    onclick="showKhalaDetails('${item.name}')"
>

                        <div class="leaderRank">

                            #${index+4}

                        </div>

                        <div class="leaderInfo">

                            <div class="leaderName">

                                ${item.name}

                            </div>

                            <div class="leaderStats">

    ${
        leaderboardMode === "points"

        ? `

            <div class="primaryStat">

                🏆 ${item.borda} Points

            </div>

            <div class="secondaryStat">

                📊 Avg ${item.average}

            </div>

        `

        : `

            <div class="primaryStat">

                📊 Avg ${item.average}

            </div>

            <div class="secondaryStat">

                🏆 ${item.borda} Points

            </div>

        `
    }

</div>

                        </div>

                    </div>

                `).join("")}

            </section>

        `;

    });

}
function changeLeaderboardMode(mode){

    leaderboardMode = mode;
    document
        .getElementById("pointsButton")
        .className =
            mode === "points"
            ? "primary"
            : "secondary";

    document
        .getElementById("averageButton")
        .className =
            mode === "average"
            ? "primary"
            : "secondary";

    loadLeaderboard();

}
function showKhalaDetails(khalaName) {

    const data = calculateLeaderboard(APP.latestVotes);

    const leaderboard = data.leaderboard;

    const votes = data.votes;

    const khala = leaderboard.find(x => x.name === khalaName);

    if (!khala) return;

    const rank = leaderboard.findIndex(x => x.name === khalaName) + 1;

    const grouped = {
        1: [],
        2: [],
        3: [],
        4: [],
        5: []
    };

    votes.forEach(vote => {

        const index = vote.ranking.indexOf(khalaName);

        if (index !== -1) {

            grouped[index + 1].push(vote.voter);

        }

    });

    showDialog({

        title: `👑 ${khala.name}`,
    
        message: `
    
    🥇 <b>Ranked #1 by</b>
    
    <br><br>
    
    ${grouped[1].join("<br>") || "Nobody"}
    
    <hr>
    
    🥈 <b>Ranked #2 by</b>
    
    <br><br>
    
    ${grouped[2].join("<br>") || "Nobody"}
    
    <hr>
    
    🥉 <b>Ranked #3 by</b>
    
    <br><br>
    
    ${grouped[3].join("<br>") || "Nobody"}
    
    <hr>
    
    4️⃣ <b>Ranked #4 by</b>
    
    <br><br>
    
    ${grouped[4].join("<br>") || "Nobody"}
    
    <hr>
    
    5️⃣ <b>Ranked #5 by</b>
    
    <br><br>
    
    ${grouped[5].join("<br>") || "Nobody"}
    
    `,
    
        confirmText: "Close"
    
    });

}
