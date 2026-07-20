function HomeScreen() {

    return `

    <div class="screen">

        <div class="logo">

            👑

        </div>


        <h1>

            Khala Awards

        </h1>


        <p>

            2026

        </p>


        <div class="card homeCard">

            <p>

                Celebrate your favourite Khala ✨

            </p>


            <button
                class="primary"
                onclick="goTo('name')"
            >

                Vote Now

            </button>


            <button
                class="secondary"
                onclick="goTo('leaderboard')"
            >

                🏆 Live Leaderboard

            </button>


        </div>


        <div class="stats">

            <span>

                👥 14 Voters

            </span>


            <span>

                👑 6 Khalas

            </span>

        </div>


    </div>

    `;

}