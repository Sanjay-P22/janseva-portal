```javascript
const stateSelect = document.getElementById("state");
const rationLink = document.getElementById("rationLink");

stateSelect.addEventListener("change", () => {
    rationLink.href = stateSelect.value;

    rationLink.textContent = stateSelect.value.includes("nfsa.gov.in")
        ? "Open NFSA state directory ↗"
        : "Open state portal ↗";
});

rationLink.addEventListener("click", (event) => {
    const url = rationLink.href;

    if (!url || url === window.location.href) {
        event.preventDefault();
        alert("Please select a state first.");
    }
});

document.getElementById("year").textContent = new Date().getFullYear();
```