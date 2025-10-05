function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('dark-mode-btn').addEventListener('click', toggleDarkMode);
});

