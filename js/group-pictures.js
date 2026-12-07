(function () {
    'use strict';

    var root = document.getElementById('groupies');
    if (!root) return;

    var photos = Array.prototype.slice.call(root.querySelectorAll('.groupies[data-authors]'));
    if (!photos.length) return;

    var lightbox = document.getElementById('g-lightbox');
    var lbTitle = document.getElementById('g-lb-title');
    var lbGrid = document.getElementById('g-lb-grid');
    var closeBtn = document.getElementById('g-lb-close');
    var basePath = root.getAttribute('data-author-base') || '/assets/author-images/';
    var lastFocus = null;

    /* built with createElement/textContent, not innerHTML — same as comics */
    function render(photo) {
        lbTitle.textContent = photo.dataset.issue;
        lbGrid.textContent = '';

        photo.dataset.authors.split(',').forEach(function (entry) {
            var parts = entry.split('|');
            var name = parts[0].trim();
            var file = parts[1].trim();

            var card = document.createElement('div');
            card.className = 'g-lb-author';

            var img = document.createElement('img');
            img.src = basePath + file;
            img.alt = name;
            img.loading = 'lazy';
            img.decoding = 'async';

            var label = document.createElement('p');
            label.textContent = name;

            card.appendChild(img);
            card.appendChild(label);
            lbGrid.appendChild(card);
        });
    }

    function open(photo) {
        lastFocus = document.activeElement;
        render(photo);
        lightbox.hidden = false;
        lightbox.classList.add('open');
        document.body.classList.add('is-locked');
        closeBtn.focus();
    }

    function close() {
        lightbox.classList.remove('open');
        lightbox.hidden = true;
        lbGrid.textContent = '';
        document.body.classList.remove('is-locked');
        if (lastFocus) lastFocus.focus();
    }

    photos.forEach(function (photo) {
        photo.addEventListener('click', function () {
            open(photo);
        });
        photo.addEventListener('keydown', function (event) {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                open(photo);
            }
        });
    });

    closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) close();   /* click the fog to close */
    });
    document.addEventListener('keydown', function (event) {
        if (lightbox.hidden) return;
        if (event.key === 'Escape') close();
        if (event.key === 'Tab') {
            event.preventDefault();
            closeBtn.focus();           /* the close button is the only control */
        }
    });
})();
