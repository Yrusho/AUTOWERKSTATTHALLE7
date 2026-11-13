document.addEventListener('DOMContentLoaded', function () {
    var galleryItems = document.querySelectorAll('.gallery-item');

    if (galleryItems.length > 0) {
        var lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.innerHTML =
            '<button type="button" class="lightbox__close" aria-label="Schließen">&times;</button>' +
            '<img alt="">';
        document.body.appendChild(lightbox);

        var lightboxImage = lightbox.querySelector('img');
        var closeButton = lightbox.querySelector('.lightbox__close');
        var lastFocusedElement = null;

        function closeLightbox() {
            lightbox.classList.remove('is-open');
            lightboxImage.removeAttribute('src');
            if (lastFocusedElement) {
                lastFocusedElement.focus();
            }
        }

        function openLightbox(item) {
            var image = item.querySelector('img');
            if (!image) {
                return;
            }
            lastFocusedElement = item;
            lightboxImage.src = item.getAttribute('href');
            lightboxImage.alt = image.getAttribute('alt') || '';
            lightbox.classList.add('is-open');
            closeButton.focus();
        }

        galleryItems.forEach(function (item) {
            item.addEventListener('click', function (event) {
                event.preventDefault();
                openLightbox(item);
            });
        });

        closeButton.addEventListener('click', closeLightbox);

        lightbox.addEventListener('click', function (event) {
            if (event.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
                closeLightbox();
            }
        });
    }

    var contactForm = document.querySelector('[data-contact-form]');

    if (contactForm) {
        var captchaInput = contactForm.querySelector('#captcha');

        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();

            if (
                window.ContactCaptcha &&
                captchaInput &&
                !window.ContactCaptcha.validate(captchaInput.value)
            ) {
                return;
            }

            var data = new FormData(contactForm);
            var name = data.get('name') || '';
            var email = data.get('email') || '';
            var phone = data.get('phone') || '';
            var vehicle = data.get('vehicle') || '';
            var message = data.get('message') || '';

            var subject = 'Terminanfrage über die Website';
            var body =
                'Name: ' + name + '\n' +
                'E-Mail: ' + email + '\n' +
                'Telefon: ' + phone + '\n' +
                'Fahrzeug: ' + vehicle + '\n\n' +
                'Nachricht:\n' + message;

            window.location.href =
                'mailto:autowerkstatt.halle7@gmx.de' +
                '?subject=' + encodeURIComponent(subject) +
                '&body=' + encodeURIComponent(body);
        });
    }
});
