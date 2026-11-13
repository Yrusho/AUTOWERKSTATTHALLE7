(function () {
    'use strict';

    var CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var CODE_LENGTH = 5;
    var COLORS = ['#e8edf1', '#ff8a5c', '#ffb37a', '#c7d2da', '#ff5a1f'];

    function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function generateCode() {
        var code = '';
        for (var i = 0; i < CODE_LENGTH; i++) {
            code += CHARS.charAt(randomInt(0, CHARS.length - 1));
        }
        return code;
    }

    function drawNoise(ctx, width, height) {
        var i;

        for (i = 0; i < 10; i++) {
            ctx.strokeStyle = 'rgba(255,255,255,' + (Math.random() * 0.14 + 0.03) + ')';
            ctx.lineWidth = randomInt(1, 3);
            ctx.beginPath();
            ctx.moveTo(randomInt(0, width), randomInt(0, height));
            ctx.lineTo(randomInt(0, width), randomInt(0, height));
            ctx.stroke();
        }

        for (i = 0; i < 220; i++) {
            ctx.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.2 + 0.04) + ')';
            ctx.beginPath();
            ctx.arc(randomInt(0, width), randomInt(0, height), Math.random() * 2.2 + 0.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function drawCode(ctx, code, width, height) {
        var slot = width / (code.length + 1);

        for (var i = 0; i < code.length; i++) {
            ctx.save();
            ctx.translate(slot * (i + 1), height / 2 + randomInt(-8, 8));
            ctx.rotate((Math.random() - 0.5) * 0.5);
            ctx.font = 'bold ' + randomInt(88, 118) + 'px "Archivo", "Arial", sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillStyle = COLORS[randomInt(0, COLORS.length - 1)];
            ctx.fillText(code.charAt(i), 0, 0);
            ctx.restore();
        }
    }

    function init() {
        var container = document.querySelector('[data-captcha]');
        if (!container) {
            return;
        }

        var canvas = container.querySelector('[data-captcha-canvas]');
        var input = document.querySelector('#captcha');
        var refreshButton = container.querySelector('[data-captcha-refresh]');
        var verify = container.querySelector('[data-captcha-verify]');
        var challenge = container.querySelector('[data-captcha-challenge]');
        var form = container.closest ? container.closest('form') : null;
        var error = form
            ? form.querySelector('[data-captcha-error]')
            : document.querySelector('[data-captcha-error]');

        if (!canvas || !input || !verify || !challenge) {
            return;
        }

        var ctx = canvas.getContext('2d');
        var code = '';

        function hideError() {
            input.removeAttribute('aria-invalid');
            verify.removeAttribute('aria-invalid');
            if (error) {
                error.hidden = true;
            }
        }

        function showError() {
            if (error) {
                error.hidden = false;
            }
        }

        function newChallenge() {
            code = generateCode();
            input.value = '';
            input.removeAttribute('aria-invalid');

            if (ctx) {
                var width = canvas.width;
                var height = canvas.height;
                ctx.clearRect(0, 0, width, height);
                ctx.fillStyle = '#121518';
                ctx.fillRect(0, 0, width, height);
                drawNoise(ctx, width, height);
                drawCode(ctx, code, width, height);
            }
        }

        function refresh() {
            newChallenge();
            hideError();
            input.focus();
        }

        function validate(value) {
            if (!verify.checked) {
                verify.setAttribute('aria-invalid', 'true');
                showError();
                verify.focus();
                return false;
            }

            var normalized = String(value || '').replace(/\s+/g, '').toUpperCase();

            if (normalized === code) {
                hideError();
                return true;
            }

            input.setAttribute('aria-invalid', 'true');
            showError();
            newChallenge();
            input.focus();
            return false;
        }

        verify.addEventListener('change', function () {
            if (verify.checked) {
                challenge.hidden = false;
                newChallenge();
                hideError();
                input.focus();
            } else {
                challenge.hidden = true;
                input.value = '';
                hideError();
            }
        });

        if (refreshButton) {
            refreshButton.addEventListener('click', refresh);
        }

        input.addEventListener('input', hideError);
        newChallenge();

        window.ContactCaptcha = {
            validate: validate,
            refresh: refresh
        };
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
