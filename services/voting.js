async function continueVoting(button) {

    setButtonLoading(button, true);

    try {

        const input = document
            .getElementById("nameInput")
            .value
            .trim();

        if (input === "") {

            showDialog({

                title: "Name Required",

                message: "Please enter your name."

            });

            return;

        }

        const exact = findExactMatch(input);

        if (exact) {

            goTo("voting", exact);

            return;

        }

        const suggestion = findBestMatch(input);

        if (suggestion) {

            showDialog({

                title: "Did you mean?",

                message: suggestion.name,

                confirmText: "YES",

                cancelText: "NO",

                onConfirm() {

                    goTo("voting", suggestion);

                }

            });

            return;

        }

        showDialog({

            title: "Not Found",

            message: "Your name isn't in the family list."

        });

    }

    finally {

        setButtonLoading(button, false);

    }

}