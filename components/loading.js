let loadingElement = null;

function showLoading(text = "Please wait...") {

    if (loadingElement) return;

    loadingElement = document.createElement("div");

    loadingElement.id = "dialogOverlay";

    loadingElement.innerHTML = `
        <div class="dialog">

            <div class="loadingSpinner"></div>

            <p style="margin-top:18px;">
                ${text}
            </p>

        </div>
    `;

    document.body.appendChild(loadingElement);

}

function hideLoading() {

    if (!loadingElement) return;

    loadingElement.remove();

    loadingElement = null;

}