/* Temática navideña temporal para ProfeTools GT
 * Activa automáticamente del 1 de diciembre al 2 de enero inclusive.
 * A partir del 3 de enero a las 00:00 regresa automáticamente a la normalidad.
 * Parámetros opcionales de prueba en URL: ?navidad=1 (activar) | ?navidad=0 (desactivar)
 */
(function () {
  'use strict';

  var params;
  try {
    params = new URLSearchParams(window.location.search);
  } catch (e) {
    params = null;
  }

  var force = params ? params.get('navidad') : null;
  if (force === '0') return;

  var now = new Date();
  var month = now.getMonth(); // 0 = enero, 11 = diciembre
  var day = now.getDate();

  var isHolidaySeason = (month === 11) || (month === 0 && day <= 2);
  if (!isHolidaySeason && force !== '1') return;

  var SANTA_HAT_SVG =
    '<svg viewBox="0 0 64 64" width="38" height="38" aria-hidden="true" style="display:block;filter:drop-shadow(0 3px 5px rgba(0,0,0,0.35));">' +
    '<path d="M10 42 C14 18, 36 10, 52 24 C46 28, 44 36, 46 42 Z" fill="#d32f2f"/>' +
    '<path d="M16 40 C20 22, 36 15, 48 25" fill="none" stroke="#ef5350" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="7" y="39" width="42" height="10" rx="5" fill="#ffffff"/>' +
    '<circle cx="53" cy="24" r="6.5" fill="#ffffff"/>' +
    '</svg>';

  var HOLLY_SVG =
    '<svg viewBox="0 0 80 50" width="66" height="42" aria-hidden="true">' +
    '<path d="M38 26 C26 14, 10 14, 4 24 C12 28, 14 36, 10 42 C22 40, 32 34, 38 26 Z" fill="#1b5e20"/>' +
    '<path d="M42 26 C54 14, 70 14, 76 24 C68 28, 66 36, 70 42 C58 40, 48 34, 42 26 Z" fill="#2e7d32"/>' +
    '<circle cx="40" cy="28" r="6" fill="#d32f2f"/>' +
    '<circle cx="33" cy="34" r="5.2" fill="#e53935"/>' +
    '<circle cx="47" cy="34" r="5.2" fill="#c62828"/>' +
    '<circle cx="38" cy="26" r="1.6" fill="#ffcdd2"/>' +
    '<circle cx="31.5" cy="32.5" r="1.3" fill="#ffcdd2"/>' +
    '<circle cx="45.5" cy="32.5" r="1.3" fill="#ffcdd2"/>' +
    '</svg>';

  function initHolidayTheme() {
    if (document.getElementById('pt-navidad-styles')) return;

    var isNewYearWeek = (month === 11 && day >= 26) || (month === 0);
    var nextYear = month === 11 ? now.getFullYear() + 1 : now.getFullYear();

    var css = '' +
      /* Ambiente navideño en Hub oscuro y páginas internas */
      'body.pt-navidad-activa .orb-1 { background: #c62828 !important; }' +
      'body.pt-navidad-activa .orb-2 { background: #1b5e20 !important; }' +
      'body.pt-navidad-activa .orb-3 { background: #ffb300 !important; opacity: 0.42 !important; }' +
      'body.pt-navidad-activa .sidebar { background: linear-gradient(175deg, #5c0f18 0%, #163b29 58%, #0a2a52 100%) !important; border-right: 1px solid rgba(255, 202, 40, 0.28); }' +
      'body.pt-navidad-activa .sidebar-brand { position: relative; }' +
      'body.pt-navidad-activa .hero { position: relative; border: 1.5px solid rgba(255, 193, 7, 0.45) !important; box-shadow: 0 10px 36px rgba(183, 28, 28, 0.16), 0 0 0 1px rgba(255, 202, 40, 0.3) !important; }' +
      'body.pt-navidad-activa .section { border-top: 3px solid rgba(198, 40, 40, 0.28); }' +
      'body.pt-navidad-activa .module-card { border-color: rgba(27, 94, 32, 0.22); position: relative; }' +
      'body.pt-navidad-activa .module-card:hover { border-color: #d32f2f; box-shadow: 0 10px 24px rgba(183, 28, 28, 0.12); }' +
      'body.pt-navidad-activa .app-card-h { border-color: rgba(255, 202, 40, 0.28) !important; }' +
      /* Guirnalda superior de pino y luces */
      '.pt-xmas-garland { position: fixed; top: 0; left: 0; right: 0; height: 34px; pointer-events: none; z-index: 9998; overflow: hidden; }' +
      '.pt-xmas-pine { position: absolute; top: 0; left: 0; right: 0; height: 10px; background: repeating-linear-gradient(90deg, #14532d 0px, #166534 14px, #1b5e20 28px, #0f3d21 42px); box-shadow: 0 2px 10px rgba(0, 0, 0, 0.35); border-bottom: 2px solid rgba(255, 202, 40, 0.65); }' +
      '.pt-xmas-lights { position: relative; display: flex; justify-content: space-around; align-items: flex-start; padding: 0 6px; }' +
      '.pt-xmas-bulb { position: relative; width: 11px; height: 16px; border-radius: 50% 50% 58% 58%; margin-top: 10px; flex-shrink: 0; animation: ptBulbGlow 2.1s ease-in-out infinite alternate; }' +
      '.pt-xmas-bulb::before { content: ""; position: absolute; top: -5px; left: 2.5px; width: 6px; height: 5px; background: #263238; border-radius: 2px 2px 0 0; }' +
      '.pt-xmas-bulb.c1 { background: #ef5350; box-shadow: 0 0 12px rgba(239, 83, 80, 0.95); animation-delay: 0s; }' +
      '.pt-xmas-bulb.c2 { background: #ffca28; box-shadow: 0 0 12px rgba(255, 202, 40, 0.95); animation-delay: 0.45s; }' +
      '.pt-xmas-bulb.c3 { background: #43a047; box-shadow: 0 0 12px rgba(67, 160, 71, 0.95); animation-delay: 0.9s; }' +
      '.pt-xmas-bulb.c4 { background: #4fc3f7; box-shadow: 0 0 12px rgba(79, 195, 247, 0.95); animation-delay: 1.35s; }' +
      '.pt-xmas-bulb.c5 { background: #f06292; box-shadow: 0 0 12px rgba(240, 98, 146, 0.95); animation-delay: 1.8s; }' +
      '@keyframes ptBulbGlow { 0% { opacity: 0.5; transform: scale(0.9) rotate(-4deg); } 100% { opacity: 1; transform: scale(1.1) rotate(4deg); } }' +
      /* Copos de nieve abundantes y suaves */
      '.pt-xmas-snow { position: fixed; inset: 0; pointer-events: none; z-index: 9997; overflow: hidden; }' +
      '.pt-xmas-flake { position: absolute; top: -12%; color: #ffffff; text-shadow: 0 0 8px rgba(144, 202, 249, 0.95), 0 0 2px rgba(13, 71, 161, 0.45); user-select: none; will-change: transform; animation-name: ptSnowFall; animation-timing-function: linear; animation-iteration-count: infinite; }' +
      '@keyframes ptSnowFall { 0% { transform: translate3d(0, -10vh, 0) rotate(0deg); } 50% { transform: translate3d(22px, 50vh, 0) rotate(180deg); } 100% { transform: translate3d(-16px, 112vh, 0) rotate(360deg); } }' +
      /* Banner festivo principal */
      '.pt-xmas-banner { position: relative; margin: 16px 0 22px; padding: 15px 46px 15px 20px; border-radius: 14px; background: linear-gradient(135deg, #8e1515 0%, #b71c1c 42%, #14532d 100%); color: #ffffff; border: 1.5px solid rgba(255, 213, 79, 0.72); box-shadow: 0 8px 26px rgba(142, 21, 21, 0.28); display: flex; align-items: center; gap: 14px; font-family: "Inter", "Nunito", system-ui, sans-serif; overflow: hidden; }' +
      '.pt-xmas-banner::after { content: "❄  ✦  ❄  ✦  ❄"; position: absolute; right: 54px; top: 6px; font-size: 11px; letter-spacing: 6px; color: rgba(255, 255, 255, 0.25); pointer-events: none; }' +
      '.pt-xmas-banner-icon { font-size: 32px; line-height: 1; flex-shrink: 0; animation: ptBounce 2.6s ease-in-out infinite; }' +
      '@keyframes ptBounce { 0%, 100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-3px) rotate(3deg); } }' +
      '.pt-xmas-banner-text strong { display: block; font-size: 15.5px; font-weight: 800; color: #ffe082; margin-bottom: 2px; }' +
      '.pt-xmas-banner-text span { font-size: 13.5px; color: #f8fafc; line-height: 1.45; display: block; }' +
      '.pt-xmas-banner-close { position: absolute; top: 10px; right: 10px; background: rgba(255,255,255,0.18); border: none; color: #ffffff; width: 26px; height: 26px; border-radius: 50%; cursor: pointer; font-size: 13px; display: inline-flex; align-items: center; justify-content: center; transition: background 0.2s; }' +
      '.pt-xmas-banner-close:hover { background: rgba(255,255,255,0.32); }' +
      /* Insignia navideña en sidebar */
      '.pt-xmas-sidebar-pill { display: inline-flex; align-items: center; gap: 6px; margin-bottom: 12px; padding: 5px 11px; border-radius: 999px; background: rgba(255, 202, 40, 0.18); border: 1px solid rgba(255, 202, 40, 0.5); color: #ffe082; font-size: 11.5px; font-weight: 800; letter-spacing: 0.3px; }' +
      /* Gorrito de Santa en logos */
      '.pt-xmas-hat-wrap { position: relative; display: inline-flex; flex-shrink: 0; }' +
      '.pt-xmas-hat { position: absolute; top: -18px; left: -10px; pointer-events: none; z-index: 5; transform: rotate(-16deg); }' +
      /* Ramitas de acebo en .hero */
      '.pt-xmas-holly { position: absolute; top: -14px; right: 16px; pointer-events: none; z-index: 4; filter: drop-shadow(0 3px 6px rgba(0,0,0,0.22)); }' +
      /* Esfera flotante de regalo / trineo decorativo en esquina inferior izquierda */
      '.pt-xmas-corner-badge { position: fixed; left: 16px; bottom: 16px; z-index: 9996; pointer-events: none; background: linear-gradient(135deg, rgba(183,28,28,0.92), rgba(20,83,45,0.92)); color: #ffe082; border: 1px solid rgba(255,213,79,0.55); border-radius: 999px; padding: 6px 13px; font-size: 12px; font-weight: 800; font-family: "Inter", "Nunito", system-ui, sans-serif; box-shadow: 0 6px 18px rgba(0,0,0,0.28); display: inline-flex; align-items: center; gap: 6px; }' +
      /* Saludo flotante esquina inferior derecha */
      '.pt-xmas-toast { position: fixed; right: 18px; bottom: 18px; z-index: 9999; max-width: 345px; background: linear-gradient(135deg, #7f1d1d 0%, #14532d 55%, #0f294a 100%); color: #ffffff; border: 1.5px solid rgba(255, 202, 40, 0.65); border-radius: 14px; padding: 14px 16px; box-shadow: 0 12px 32px rgba(0, 0, 0, 0.38); font-family: "Inter", "Nunito", system-ui, sans-serif; display: flex; align-items: flex-start; gap: 11px; animation: ptToastIn 0.45s ease-out; }' +
      '.pt-xmas-toast-icon { font-size: 26px; line-height: 1.1; flex-shrink: 0; }' +
      '.pt-xmas-toast-body { font-size: 12.8px; line-height: 1.45; color: #f1f5f9; }' +
      '.pt-xmas-toast-title { display: block; font-size: 13.8px; font-weight: 800; color: #ffd54f; margin-bottom: 3px; }' +
      '.pt-xmas-toast-close { background: rgba(255,255,255,0.16); border: none; color: #ffffff; width: 24px; height: 24px; border-radius: 50%; cursor: pointer; font-size: 13px; line-height: 1; flex-shrink: 0; display: inline-flex; align-items: center; justify-content: center; transition: background 0.2s; }' +
      '.pt-xmas-toast-close:hover { background: rgba(255,255,255,0.3); }' +
      '@keyframes ptToastIn { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }' +
      '@media (max-width: 768px) { .pt-xmas-corner-badge { display: none; } .pt-xmas-toast { left: 12px; right: 12px; bottom: 12px; max-width: none; } .pt-xmas-banner { flex-direction: column; align-items: flex-start; gap: 8px; } }' +
      '@media (prefers-reduced-motion: reduce) { .pt-xmas-snow, .pt-xmas-bulb, .pt-xmas-banner-icon { animation: none !important; } .pt-xmas-snow { display: none !important; } }';

    var style = document.createElement('style');
    style.id = 'pt-navidad-styles';
    style.textContent = css;
    document.head.appendChild(style);
    document.body.classList.add('pt-navidad-activa');

    // 1. Guirnalda superior de pino + luces navideñas
    var garland = document.createElement('div');
    garland.className = 'pt-xmas-garland';
    garland.setAttribute('aria-hidden', 'true');

    var pine = document.createElement('div');
    pine.className = 'pt-xmas-pine';
    garland.appendChild(pine);

    var lights = document.createElement('div');
    lights.className = 'pt-xmas-lights';
    var bulbCount = window.innerWidth < 640 ? 16 : 30;
    var colors = ['c1', 'c2', 'c3', 'c4', 'c5'];
    for (var i = 0; i < bulbCount; i++) {
      var bulb = document.createElement('span');
      bulb.className = 'pt-xmas-bulb ' + colors[i % colors.length];
      lights.appendChild(bulb);
    }
    garland.appendChild(lights);
    document.body.appendChild(garland);

    // 2. Copos de nieve abundantes y ligeros
    var snow = document.createElement('div');
    snow.className = 'pt-xmas-snow';
    snow.setAttribute('aria-hidden', 'true');
    var glyphs = ['❄', '❅', '❆', '✻', '•', '✦'];
    var flakeCount = window.innerWidth < 640 ? 24 : 44;
    for (var j = 0; j < flakeCount; j++) {
      var flake = document.createElement('span');
      flake.className = 'pt-xmas-flake';
      flake.textContent = glyphs[j % glyphs.length];
      var left = ((j * 29) % 98) + 1;
      var size = 11 + ((j * 7) % 13);
      var duration = 8 + ((j * 5) % 11);
      var delay = -((j * 1.4) % duration);
      var opacity = (0.35 + ((j % 5) * 0.12)).toFixed(2);
      flake.style.left = left + '%';
      flake.style.fontSize = size + 'px';
      flake.style.opacity = opacity;
      flake.style.animationDuration = duration + 's';
      flake.style.animationDelay = delay + 's';
      snow.appendChild(flake);
    }
    document.body.appendChild(snow);

    // 3. Banner festivo dentro del contenido principal (.main o main.container)
    var bannerDismissed = false;
    try {
      bannerDismissed = sessionStorage.getItem('pt_navidad_banner_cerrado') === '1';
    } catch (e) { }

    if (!bannerDismissed) {
      var container = document.querySelector('.main') || document.querySelector('main.container');
      if (container) {
        var banner = document.createElement('div');
        banner.className = 'pt-xmas-banner';
        banner.setAttribute('role', 'status');
        if (container.tagName === 'MAIN') {
          banner.style.marginTop = '96px';
          banner.style.marginBottom = '-40px';
        }

        var bIcon = document.createElement('span');
        bIcon.className = 'pt-xmas-banner-icon';
        bIcon.textContent = isNewYearWeek ? '🎆' : '🎄';

        var bText = document.createElement('div');
        bText.className = 'pt-xmas-banner-text';

        var bTitle = document.createElement('strong');
        bTitle.textContent = isNewYearWeek
          ? '✨ ¡Felices Fiestas y Próspero Año Nuevo ' + nextYear + '! 🥂'
          : '🎅 ¡Feliz Navidad y Felices Fiestas de Fin de Año! 🎁';

        var bSub = document.createElement('span');
        bSub.textContent = isNewYearWeek
          ? 'Gracias a todos los docentes e instituciones de Guatemala por confiar en ProfeTools GT.'
          : 'Todo el equipo de ProfeTools GT te desea una Navidad llena de paz, alegría y bendiciones junto a tu familia.';

        bText.appendChild(bTitle);
        bText.appendChild(bSub);

        var bClose = document.createElement('button');
        bClose.type = 'button';
        bClose.className = 'pt-xmas-banner-close';
        bClose.setAttribute('aria-label', 'Cerrar banner navideño');
        bClose.textContent = '✕';
        bClose.addEventListener('click', function () {
          banner.remove();
          try {
            sessionStorage.setItem('pt_navidad_banner_cerrado', '1');
          } catch (e) { }
        });

        banner.appendChild(bIcon);
        banner.appendChild(bText);
        banner.appendChild(bClose);
        container.insertBefore(banner, container.firstChild);
      }
    }

    // 4. Gorrito de Santa sobre el logo del Hero (.app-logo) y acebo en .hero
    var hero = document.querySelector('.hero');
    if (hero) {
      var holly = document.createElement('div');
      holly.className = 'pt-xmas-holly';
      holly.innerHTML = HOLLY_SVG;
      hero.appendChild(holly);

      var appLogo = hero.querySelector('.app-logo');
      if (appLogo && appLogo.parentNode && !appLogo.parentNode.classList.contains('pt-xmas-hat-wrap')) {
        var wrap = document.createElement('span');
        wrap.className = 'pt-xmas-hat-wrap';
        appLogo.parentNode.insertBefore(wrap, appLogo);
        wrap.appendChild(appLogo);
        var hat = document.createElement('span');
        hat.className = 'pt-xmas-hat';
        hat.innerHTML = SANTA_HAT_SVG;
        wrap.appendChild(hat);
      }
    }

    // 5. Insignia festiva en sidebar (si existe)
    var sidebarSub = document.querySelector('.sidebar-sub');
    if (sidebarSub && sidebarSub.parentNode) {
      var pill = document.createElement('div');
      pill.className = 'pt-xmas-sidebar-pill';
      pill.textContent = isNewYearWeek ? '✨ ¡Feliz Año Nuevo ' + nextYear + '!' : '🎄 Edición Navideña';
      sidebarSub.parentNode.insertBefore(pill, sidebarSub);
    }

    // 6. Detalle flotante inferior izquierdo (solo escritorio y si no hay sidebar fijo)
    if (!document.querySelector('.sidebar')) {
      var corner = document.createElement('div');
      corner.className = 'pt-xmas-corner-badge';
      corner.setAttribute('aria-hidden', 'true');
      corner.textContent = isNewYearWeek ? '✨ ¡Próspero ' + nextYear + '!' : '🎅 ¡Felices Fiestas!';
      document.body.appendChild(corner);
    }

    // 7. Tarjeta flotante de saludo cerrable en esquina inferior derecha
    var toastDismissed = false;
    try {
      toastDismissed = sessionStorage.getItem('pt_navidad_toast_cerrado') === '1';
    } catch (e) { }

    if (!toastDismissed) {
      var toast = document.createElement('div');
      toast.className = 'pt-xmas-toast';
      toast.setAttribute('role', 'status');

      var icon = document.createElement('span');
      icon.className = 'pt-xmas-toast-icon';
      icon.textContent = isNewYearWeek ? '🥂' : '🎁';

      var body = document.createElement('div');
      body.className = 'pt-xmas-toast-body';

      var title = document.createElement('strong');
      title.className = 'pt-xmas-toast-title';
      title.textContent = isNewYearWeek
        ? '¡Próspero ' + nextYear + ', Docente!'
        : '¡Felices Fiestas, Docente!';

      var msg = document.createTextNode(
        isNewYearWeek
          ? 'Que este nuevo ciclo escolar llegue cargado de éxitos. — ProfeTools GT'
          : 'Gracias por acompañarnos este año. ¡Disfruta estas fiestas! — ProfeTools GT'
      );

      body.appendChild(title);
      body.appendChild(msg);

      var closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'pt-xmas-toast-close';
      closeBtn.setAttribute('aria-label', 'Cerrar saludo navideño');
      closeBtn.textContent = '✕';
      closeBtn.addEventListener('click', function () {
        toast.remove();
        try {
          sessionStorage.setItem('pt_navidad_toast_cerrado', '1');
        } catch (e) { }
      });

      toast.appendChild(icon);
      toast.appendChild(body);
      toast.appendChild(closeBtn);
      document.body.appendChild(toast);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHolidayTheme);
  } else {
    initHolidayTheme();
  }
})();
