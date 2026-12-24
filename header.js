/* SHARED HEADER BEHAVIOR */

(function () {

    var header = document.querySelector('.zh-header');
    if (!header) return;

    var nav = header.querySelector('.zh-nav');
    var toggle = header.querySelector('.zh-toggle');
    var drops = Array.prototype.slice.call(header.querySelectorAll('.zh-drop'));


    /* MOBILE MENU */

    function closeMobile() {
        if (!nav) return;
        nav.classList.remove('open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }

    if (toggle && nav) {
        toggle.addEventListener('click', function () {
            var open = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }


    /* DROPDOWN MENUS */

    function closeDrops(except) {
        drops.forEach(function (drop) {
            if (drop === except) return;
            drop.classList.remove('open');
            var btn = drop.querySelector('.zh-trigger');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    }

    drops.forEach(function (drop) {
        var btn = drop.querySelector('.zh-trigger');
        if (!btn) return;

        btn.addEventListener('click', function (event) {
            event.stopPropagation();
            var willOpen = !drop.classList.contains('open');
            closeDrops(drop);
            drop.classList.toggle('open', willOpen);
            btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
    });


    /* CLOSE ON OUTSIDE CLICK */

    document.addEventListener('click', function (event) {
        if (!event.target.closest('.zh-drop')) {
            closeDrops();
        }
        if (!event.target.closest('.zh-header')) {
            closeMobile();
        }
    });


    /* CLOSE ON ESCAPE */

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            closeDrops();
            closeMobile();
        }
    });


    /* CLOSE MOBILE MENU AFTER CHOOSING A LINK */

    header.querySelectorAll('.zh-nav a').forEach(function (link) {
        link.addEventListener('click', function () {
            closeDrops();
            closeMobile();
        });
    });


    /* MARK THE CURRENT PAGE */

    var page = decodeURI(location.pathname).split('/').pop() || 'index.html';

    header.querySelectorAll('.zh-nav a[href]').forEach(function (link) {
        var href = link.getAttribute('href');
        if (!href || href.indexOf('#') === 0) return;
        if (href.split('#')[0] === page) {
            link.classList.add('current');
            var drop = link.closest('.zh-drop');
            if (drop) {
                var trigger = drop.querySelector('.zh-trigger');
                if (trigger) trigger.classList.add('has-current');
            }
        }
    });

})();
