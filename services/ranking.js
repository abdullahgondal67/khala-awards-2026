function buildBallot(person) {

    APP.currentVoter = person;

    APP.currentBallot = FAMILY.khalas
        .filter(khala => khala !== person.mother)
        .map(khala => ({
            name: khala
        }));

}
function calculateLeaderboard(votes) {

    const leaderboard = {

        Nasreen: {
            name: "Nasreen",
            borda: 0,
            totalRank: 0,
            votes: 0
        },

        Asia: {
            name: "Asia",
            borda: 0,
            totalRank: 0,
            votes: 0
        },

        Amtal: {
            name: "Amtal",
            borda: 0,
            totalRank: 0,
            votes: 0
        },

        Bushra: {
            name: "Bushra",
            borda: 0,
            totalRank: 0,
            votes: 0
        },

        Farkhanda: {
            name: "Farkhanda",
            borda: 0,
            totalRank: 0,
            votes: 0
        },

        Guria: {
            name: "Guria",
            borda: 0,
            totalRank: 0,
            votes: 0
        }

    };

    votes.forEach(vote => {

        vote.ranking.forEach((khala, index) => {

            const item = leaderboard[khala];

            if (!item) return;

            const points = 5 - index;

            item.borda += points;

            item.totalRank += (index + 1);

            item.votes++;

        });

    });

    const result = Object
    .values(leaderboard)
    .filter(item => item.votes > 0);

    result.forEach(item => {

        item.average =
    (6 - (item.totalRank / item.votes)).toFixed(2);
    
    });

    result.sort((a, b) => {

        if (b.borda !== a.borda)
            return b.borda - a.borda;

        return a.average - b.average;

    });

    return {
        leaderboard: result,
        votes
    };

}
