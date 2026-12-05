const nav = document.querySelector('#primary-navigation');
const menuToggle = document.querySelector('#menu-toggle');
const darkModeToggle = document.querySelector('#dark-mode-switch');
const currentYear = document.querySelector('#currentyear');
const lastModified = document.querySelector('#lastModified');

function closeNavigation() {
    if (!nav || !menuToggle) {
        return;
    }

    nav.classList.remove('show');
    menuToggle.setAttribute('aria-expanded', 'false');
}

if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('show');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', (event) => {
        if (event.target instanceof Element && event.target.closest('a')) {
            closeNavigation();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && nav.classList.contains('show')) {
            closeNavigation();
            menuToggle.focus();
        }
    });

    window.matchMedia('(min-width: 768px)').addEventListener('change', closeNavigation);
}

if (darkModeToggle) {
    let savedDarkMode = false;
    try {
        savedDarkMode = localStorage.getItem('darkMode') === 'true';
    } catch (error) {
        savedDarkMode = false;
        console.warn('Dark mode preference could not be read from browser storage.', error);
    }

    darkModeToggle.checked = savedDarkMode;
    document.body.classList.toggle('dark-mode', savedDarkMode);

    darkModeToggle.addEventListener('change', () => {
        const isDarkMode = darkModeToggle.checked;
        document.body.classList.toggle('dark-mode', isDarkMode);
        try {
            localStorage.setItem('darkMode', String(isDarkMode));
        } catch (error) {
            console.warn('Dark mode preference could not be saved in browser storage.', error);
        }
    });
}

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if (lastModified) {
    lastModified.textContent = new Date(document.lastModified).toLocaleDateString();
}
