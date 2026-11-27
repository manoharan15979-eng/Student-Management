function checkConnection() {

    const offlinePage = document.getElementById("offlinePage");
    const onlinePage = document.getElementById("onlinePage");

    if (navigator.onLine) {
        offlinePage.style.display = "none";
        onlinePage.style.display = "block";
    } else {
        offlinePage.style.display = "block";
        onlinePage.style.display = "none";
    }
}

checkConnection();

window.addEventListener("offline", checkConnection);
window.addEventListener("online", checkConnection);