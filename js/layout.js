async function loadComponent(selector, url) {
    const container = document.querySelector(selector);
    if (!container) return;

    const response = await fetch(url);
    if (response.ok) {
        container.innerHTML = await response.text();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadComponent("#header-placeholder", "/componentes/header.html");
    loadComponent("#footer-placeholder", "/componentes/footer.html");
});