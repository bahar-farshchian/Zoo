// هدر مشترک همه ی صفحات

var header = document.querySelector('.zh-header');
var nav = document.querySelector('.zh-nav');
var menuButton = document.querySelector('.zh-toggle');
var dropdowns = document.querySelectorAll('.zh-drop');


// باز و بسته کردن منوی موبایل

menuButton.onclick = function () {
    var isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', isOpen);
};


// منوهای کشویی

for (var i = 0; i < dropdowns.length; i++) {
    (function (drop) {
        var button = drop.querySelector('.zh-trigger');

        button.onclick = function (event) {
            event.stopPropagation();

            // بقیه منوها بسته بشن
            for (var j = 0; j < dropdowns.length; j++) {
                if (dropdowns[j] !== drop) {
                    dropdowns[j].classList.remove('open');
                }
            }

            drop.classList.toggle('open');
        };
    })(dropdowns[i]);
}


// بستن منوها وقتی روی بیرون هدر کلیک می‌شه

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


// مشخص کردن صفحه ی فعلی در منو

var currentPage = location.pathname.split('/').pop();
var navLinks = document.querySelectorAll('.zh-nav a');

for (var k = 0; k < navLinks.length; k++) {
    if (navLinks[k].getAttribute('href') === currentPage) {
        navLinks[k].classList.add('current');
    }
}
