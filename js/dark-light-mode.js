const themeToggleGroups = [
    {
        indicator: document.getElementById('theme-toggle-indicator-desktop'),
        lightBtn: document.getElementById('theme-light-btn-desktop'),
        darkBtn: document.getElementById('theme-dark-btn-desktop'),
    },
    {
        indicator: document.getElementById('theme-toggle-indicator-mobile'),
        lightBtn: document.getElementById('theme-light-btn-mobile'),
        darkBtn: document.getElementById('theme-dark-btn-mobile'),
    },
].filter((group) => group.indicator && group.lightBtn && group.darkBtn);

if (themeToggleGroups.length) {

    const THEME_STORAGE_KEY = 'theme';

    const prefersDarkScheme = () => window.matchMedia('(prefers-color-scheme: dark)').matches;

    const getStoredTheme = () => {
        try {
            return localStorage.getItem(THEME_STORAGE_KEY);
        } catch (error) {
            return null;
        }
    };

    const storeTheme = (theme) => {
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch (error) {
        }
    };


    const moveIndicator = (group, theme, animate) => {
        const activeBtn = theme === 'dark' ? group.darkBtn : group.lightBtn;

        if (!animate) {
            group.indicator.style.transition = 'none';
        }

        group.indicator.style.width = `${activeBtn.offsetWidth}px`;
        group.indicator.style.height = `${activeBtn.offsetHeight}px`;
        group.indicator.style.top = `${activeBtn.offsetTop}px`;
        group.indicator.style.left = `${activeBtn.offsetLeft}px`;

        if (!animate) {
            group.indicator.offsetHeight;
            group.indicator.style.transition = '';
        }
    };

    const applyTheme = (theme, animate) => {
        document.documentElement.classList.toggle('dark', theme === 'dark');
        themeToggleGroups.forEach((group) => moveIndicator(group, theme, animate));
    };

    const setTheme = (theme) => {
        applyTheme(theme, true);
        storeTheme(theme);
    };

    const initialTheme = getStoredTheme() || (prefersDarkScheme() ? 'dark' : 'light');
    applyTheme(initialTheme, false);

    themeToggleGroups.forEach((group) => {
        group.lightBtn.addEventListener('click', () => setTheme('light'));
        group.darkBtn.addEventListener('click', () => setTheme('dark'));
    });

    window.addEventListener('resize', () => {
        const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
        themeToggleGroups.forEach((group) => moveIndicator(group, currentTheme, false));
    });
}