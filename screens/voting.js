function VotingScreen() {

    return `

    <div class="screen">

        <h2>

            Hello,
            ${APP.currentVoter.name}
            👋

        </h2>

        <p>

            Rank the khalas below.

        </p>

        <div id="ballotList">

${APP.currentBallot.map((khala,index)=>`

    <div
        class="voteCard"
        data-khala="${khala.name}"
    >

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
    onclick="goTo('review')"
>

    Continue

</button>

    </div>

    `;

}

function initializeVoting() {

    console.log("initializeVoting started");

    const list = document.getElementById("ballotList");

    console.log("ballotList:", list);

    console.log("Sortable:", typeof Sortable);

    if (!list) return;

    Sortable.create(list, {

        animation: 250,

        ghostClass: "dragGhost",

        chosenClass: "dragChosen",

        dragClass: "dragging",

        onEnd() {

            APP.currentBallot = [

                ...list.querySelectorAll(".voteCard")
            
            ].map(card => ({
            
                name: card.dataset.khala
            
            }));

            updateRankNumbers();

            console.log(APP.currentBallot);

        }

    });

}

function updateRankNumbers() {

    document
        .querySelectorAll(".rankNumber")
        .forEach((rank, index) => {

            rank.textContent = (index + 1) + ".";

        });

}