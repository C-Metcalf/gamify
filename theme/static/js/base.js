(function () {
    var root = document.documentElement;
    var systemDark = matchMedia('(prefers-color-scheme: dark)');
    var themeButton = document.querySelector('[data-theme-toggle]');

    function savedTheme() {
        try { return localStorage.getItem('theme'); } catch (e) { return null; }
    }

    function setTheme(dark) {
        root.classList.toggle('dark', dark);
        themeButton.setAttribute('aria-pressed', String(dark));
    }

    setTheme(root.classList.contains('dark'));

    themeButton.addEventListener('click', function () {
        var dark = !root.classList.contains('dark');
        setTheme(dark);
        try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
    });

    // Keep following the OS until the user has picked a theme.
    systemDark.addEventListener('change', function (event) {
        if (!savedTheme()) setTheme(event.matches);
    });

    var sidebar = document.getElementById('sidebar');
    var menuButton = document.querySelector('[data-sidebar-toggle]');
    var backdrop = document.querySelector('[data-sidebar-backdrop]');

    function setSidebar(open) {
        sidebar.toggleAttribute('data-open', open);
        backdrop.classList.toggle('hidden', !open);
        menuButton.setAttribute('aria-expanded', String(open));
    }

    menuButton.addEventListener('click', function () { setSidebar(true); });
    backdrop.addEventListener('click', function () { setSidebar(false); });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') setSidebar(false);
    });
})();
