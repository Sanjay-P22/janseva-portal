const stateSelect = document.getElementById("state");
const rationLink = document.getElementById("rationLink");

// Ration card state selection
if (stateSelect && rationLink) {

    stateSelect.addEventListener("change", function () {

        const selectedUrl = stateSelect.value;

        rationLink.href = selectedUrl;

        if (selectedUrl.includes("nfsa.gov.in")) {

            rationLink.textContent =
                "Find Your State Food Portal ↗";

        } else {

            rationLink.textContent =
                "Open Karnataka Ration Services ↗";

        }

    });

}

// Automatic copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}