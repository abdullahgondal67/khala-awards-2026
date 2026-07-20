function showDialog(options = {}) {

    const {

        title = "",
        message = "",
        html = "",
        confirmText = "OK",
        cancelText = null,
        onConfirm = () => {},
        onCancel = () => {}
    
    } = options;

    const oldDialog = document.getElementById("dialogOverlay");

    if (oldDialog) oldDialog.remove();

    const overlay = document.createElement("div");

    overlay.id = "dialogOverlay";

    overlay.innerHTML = `

        <div class="dialog">

            <h2>${title}</h2>

            ${html || `<p>${message}</p>`}

            <div class="dialogButtons">

                ${cancelText
                    ? `<button class="secondary dialogCancel">${cancelText}</button>`
                    : ""}

                <button class="primary dialogConfirm">${confirmText}</button>

            </div>

        </div>

    `;

    document.body.appendChild(overlay);

    overlay
        .querySelector(".dialogConfirm")
        .onclick = () => {

            overlay.remove();

            onConfirm();

        };

    if (cancelText) {

        overlay
            .querySelector(".dialogCancel")
            .onclick = () => {

                overlay.remove();

                onCancel();

            };

    }

}
function showKhalaProfile(khala) {

    const oldSheet = document.getElementById("khalaOverlay");

    if (oldSheet) oldSheet.remove();

    const overlay = document.createElement("div");

    overlay.id = "khalaOverlay";

    overlay.innerHTML = `

        <div class="khalaSheet">

            <div class="sheetHandle"></div>

            <div id="khalaContent">

                <div class="loadingSpinner"></div>

            </div>

        </div>

    `;

    document.body.appendChild(overlay);

    requestAnimationFrame(() => {

        overlay.classList.add("show");

    });

    overlay.onclick = e => {

        if (e.target === overlay) {

            hideKhalaProfile();

        }

    };

}

function hideKhalaProfile() {

    const overlay = document.getElementById("khalaOverlay");

    if (!overlay) return;

    overlay.classList.remove("show");

    setTimeout(() => {

        overlay.remove();

    },300);

}