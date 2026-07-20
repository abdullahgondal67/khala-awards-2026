function ReviewScreen() {

    return `

    <div class="screen">

        <h2>

            Review Your Vote

        </h2>

        <p>

            Please confirm your final ranking.

        </p>

        <div class="reviewList">

            ${APP.currentBallot.map((khala,index)=>`

                <div class="voteCard">

                    <span class="rankNumber">

                        ${index+1}.

                    </span>

                    <span class="khalaName">

                        ${khala.name}

                    </span>

                </div>

            `).join("")}

        </div>

        <button
            class="primary"
            onclick="submitVote()"
        >

            Submit Vote

        </button>

        <button
            class="secondary"
            onclick="goTo('voting', APP.currentVoter)"
        >

            Back

        </button>

    </div>

    `;

}

let submitting = false;

async function submitVote() {

    if (submitting) return;

    submitting = true;

    showLoading("Submitting your vote...");

    try {

        const vote = createVote();

        const result = await saveVote(vote);

        if (result.success) {

            showDialog({
                title: "🎉 Vote Submitted",
                message: "Thank you for participating!",
                confirmText: "Leaderboard",
                onConfirm() {
                    goTo("leaderboard");
                }
            });

            return;
        }

        if (result.reason === "already-voted") {

            showDialog({
                title: "Already Voted",
                message: "You have already submitted your vote."
            });

            return;
        }

        showDialog({
            title: "Error",
            message: "Unable to save your vote."
        });

    } finally {

        hideLoading();
        submitting = false;

    }

}