function setButtonLoading(button, loading = true) {

    if (!button) return;

    if (loading) {

        if (button.dataset.loading === "true") return;

        button.dataset.loading = "true";

        button.dataset.originalText = button.innerHTML;

        button.disabled = true;

        button.innerHTML = `

            <span class="buttonSpinner"></span>

        `;

    }

    else {

        button.innerHTML = button.dataset.originalText;

        button.disabled = false;

        button.dataset.loading = "false";

    }

}