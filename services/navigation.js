function goTo(screen, data = null) {
    if (APP.leaderboardListener) {

        APP.leaderboardListener();
    
        APP.leaderboardListener = null;
    
    }

    switch (screen) {

        case "home":

             app.innerHTML = HomeScreen();

            break;

        
            case "name":

             app.innerHTML = NameScreen();

            break;

            case "review":

             app.innerHTML = ReviewScreen();
        
            break;

            case "leaderboard":

    app.innerHTML = LeaderboardScreen();

    loadLeaderboard();

    break;

            case "voting":

    APP.currentVoter = data;

    // Only build a fresh ballot the first time we arrive for this voter.
    // If we're navigating back from Review, keep the order they already made.
    const alreadyBuilt =
        APP.currentBallot.length > 0 &&
        !APP.currentBallot.some(k => k.name === data.mother);

    if (!alreadyBuilt) {

        buildBallot(data);

    }

    app.innerHTML = VotingScreen();

    initializeVoting();

    console.log("VotingScreen rendered");

    return;

         default:
        console.error("Unknown screen:", screen);

    }

}