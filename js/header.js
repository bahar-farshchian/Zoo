var header = document.querySelector('.zh-header');
var nav = document.querySelector('.zh-nav');
var menuButton = document.querySelector('.zh-toggle');
var dropdowns = document.querySelectorAll('.zh-drop');

menuButton.onclick = function () {
    var isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
};

for (var i = 0; i < dropdowns.length; i++) {
    (function (drop) {
        var button = drop.querySelector('.zh-trigger');

        button.onclick = function (event) {
            event.stopPropagation();

            for (var j = 0; j < dropdowns.length; j++) {
                if (dropdowns[j] !== drop) {
                    dropdowns[j].classList.remove('open');
                }
            }

            drop.classList.toggle('open');
        };
    })(dropdowns[i]);
}

document.onclick = function (event) {
    if (header.contains(event.target)) {
        return;
    }

    for (var i = 0; i < dropdowns.length; i++) {
        dropdowns[i].classList.remove('open');
    }

    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
};

var currentPage = location.pathname.split('/').pop() || 'index.html';
var navLinks = document.querySelectorAll('.zh-nav a');

for (var k = 0; k < navLinks.length; k++) {
    var linkPage = navLinks[k].getAttribute('href').split('/').pop();
    if (linkPage === currentPage) {
        navLinks[k].classList.add('current');
    }
}
