function createVote() {

    return {

        voter: APP.currentVoter.name,

        mother: APP.currentVoter.mother,

        ranking: APP.currentBallot.map(khala => khala.name),

        submittedAt: new Date().toISOString()

    };

}