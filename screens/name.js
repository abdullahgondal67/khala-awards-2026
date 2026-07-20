function NameScreen() {

    return `

    <div class="screen">


        <div class="logo">

            👋

        </div>


        <h2>

            What's your name?

        </h2>


        <p>

            Enter your first name to continue

        </p>



        <div class="card nameCard">


            <input

                id="nameInput"

                type="text"

                placeholder="Your name"

                autocomplete="off"

                autocapitalize="words"

            >



            <button

                class="primary"

                onclick="continueVoting(this)"

            >

                Continue

            </button>



            <button

                class="secondary"

                onclick="goTo('home')"

            >

                Back

            </button>


        </div>


    </div>

    `;

}