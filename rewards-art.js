window.MathApp = window.MathApp || {};

window.MathApp.RewardsArt = (function () {
  const SVGS = {
    // 1. Орен (Спрунки — оранжевый в голубых наушниках с антенной)
    oren: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#261f47"/>
        <!-- Две тонкие антенны / чубчик как у Орена -->
        <path d="M60 28 C60 15 68 12 72 15" fill="none" stroke="#18122b" stroke-width="6" stroke-linecap="round"/>
        <path d="M60 28 C60 15 68 12 72 15" fill="none" stroke="#ff7a18" stroke-width="3.5" stroke-linecap="round"/>
        <circle cx="72" cy="15" r="4.5" fill="#ffd166" stroke="#18122b" stroke-width="2"/>
        <!-- Туловище-конус Спрунки -->
        <path d="M35 108 L43 72 L77 72 L85 108 Z" fill="#ff7a18" stroke="#18122b" stroke-width="3" stroke-linejoin="round"/>
        <!-- Дужка наушников -->
        <path d="M27 56 C27 28 93 28 93 56" fill="none" stroke="#18122b" stroke-width="9" stroke-linecap="round"/>
        <path d="M27 56 C27 28 93 28 93 56" fill="none" stroke="#36d6e7" stroke-width="5" stroke-linecap="round"/>
        <!-- Голова -->
        <circle cx="60" cy="56" r="27" fill="#ff8c24" stroke="#18122b" stroke-width="3"/>
        <!-- Амбушюры наушников -->
        <rect x="21" y="44" width="13" height="24" rx="6" fill="#2cc4d6" stroke="#18122b" stroke-width="2.8"/>
        <rect x="24" y="48" width="4" height="16" rx="2" fill="#89f0fa"/>
        <rect x="86" y="44" width="13" height="24" rx="6" fill="#2cc4d6" stroke="#18122b" stroke-width="2.8"/>
        <rect x="92" y="48" width="4" height="16" rx="2" fill="#89f0fa"/>
        <!-- Расслабленные глаза Орена (веки сверху) -->
        <circle cx="49" cy="55" r="7" fill="#ffffff" stroke="#18122b" stroke-width="2.2"/>
        <circle cx="71" cy="55" r="7" fill="#ffffff" stroke="#18122b" stroke-width="2.2"/>
        <circle cx="50" cy="56" r="3.4" fill="#18122b"/>
        <circle cx="72" cy="56" r="3.4" fill="#18122b"/>
        <path d="M42 51 Q49 48 56 51" fill="none" stroke="#18122b" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M64 51 Q71 48 78 51" fill="none" stroke="#18122b" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Улыбка -->
        <path d="M49 68 Q60 75 71 68" fill="none" stroke="#18122b" stroke-width="3" stroke-linecap="round"/>
      </svg>`,

    // 2. Монки Д. Луффи (One Piece)
    luffy: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#1c4980"/>
        <!-- Красная жилетка и шея -->
        <path d="M30 110 C34 86 44 82 60 82 C76 82 86 86 90 110 Z" fill="#e63946" stroke="#1a1a2e" stroke-width="2.8"/>
        <path d="M51 82 L60 105 L69 82 Z" fill="#ffd9b3"/>
        <rect x="52" y="74" width="16" height="12" rx="4" fill="#ffd1a6"/>
        <!-- Чёрные волосы сзади -->
        <path d="M32 52 L26 64 L36 66 L32 76 L44 74 L76 74 L88 76 L84 66 L94 64 L88 52 Z" fill="#1a1d29"/>
        <!-- Лицо -->
        <path d="M36 48 C36 32 84 32 84 48 C84 69 72 80 60 80 C48 80 36 69 36 48 Z" fill="#ffd9b3" stroke="#1a1a2e" stroke-width="2.5"/>
        <!-- Пряди чёрных волос из-под шляпы -->
        <path d="M34 45 L42 54 L47 44 L55 55 L61 44 L69 54 L76 44 L85 52 L85 38 L34 38 Z" fill="#1a1d29"/>
        <!-- Большие решительные глаза -->
        <circle cx="49" cy="56" r="4.8" fill="#ffffff" stroke="#1a1a2e" stroke-width="1.8"/>
        <circle cx="71" cy="56" r="4.8" fill="#ffffff" stroke="#1a1a2e" stroke-width="1.8"/>
        <circle cx="49" cy="56" r="2.4" fill="#1a1a2e"/>
        <circle cx="71" cy="56" r="2.4" fill="#1a1a2e"/>
        <!-- Шрам под левым глазом (справа на рисунке) -->
        <path d="M66 64 Q72 67 77 63" fill="none" stroke="#8b2635" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="69" y1="63" x2="69" y2="67" stroke="#8b2635" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="74" y1="63" x2="74" y2="67" stroke="#8b2635" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Широкая улыбка Луффи -->
        <path d="M47 68 Q60 79 73 68 Z" fill="#ffffff" stroke="#1a1a2e" stroke-width="2" stroke-linejoin="round"/>
        <!-- Знаменитая соломенная шляпа -->
        <ellipse cx="60" cy="40" rx="43" ry="11" fill="#f5c542" stroke="#9e6b0b" stroke-width="2.5"/>
        <path d="M34 37 C34 15 86 15 86 37 Z" fill="#ffd866" stroke="#9e6b0b" stroke-width="2.5"/>
        <path d="M34 32 Q60 39 86 32 L86 38 Q60 45 34 38 Z" fill="#e63946"/>
      </svg>`,

    // 3. Наруто Узумаки (Naruto)
    naruto: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#1e356b"/>
        <!-- Оранжевая куртка с высоким воротником -->
        <path d="M28 110 C32 85 44 82 60 82 C76 82 88 85 92 110 Z" fill="#ff7b00" stroke="#1b1b2f" stroke-width="2.6"/>
        <path d="M42 82 L60 98 L78 82 L75 74 L45 74 Z" fill="#1d2436"/>
        <rect x="52" y="73" width="16" height="12" fill="#ffd4a8"/>
        <!-- Жёлтые колючие волосы -->
        <polygon points="60,8 50,24 36,12 38,30 22,26 30,43 20,52 34,55 86,55 100,52 90,43 98,26 82,30 84,12 70,24" fill="#ffd60a" stroke="#c99300" stroke-width="2" stroke-linejoin="round"/>
        <!-- Лицо -->
        <path d="M36 46 C36 33 84 33 84 46 C84 68 72 80 60 80 C48 80 36 68 36 46 Z" fill="#ffd9b3" stroke="#1b1b2f" stroke-width="2.4"/>
        <!-- Повязка Конохи -->
        <path d="M34 37 Q60 33 86 37 L86 48 Q60 44 34 48 Z" fill="#25488e" stroke="#1b1b2f" stroke-width="2"/>
        <rect x="43" y="34" width="34" height="15" rx="3" fill="#dce5ef" stroke="#6c7a89" stroke-width="2"/>
        <path d="M60 44 C56 44 55 41 56 39 C57 37 61 36 63 39 C64 41 62 43 59 42" fill="none" stroke="#1b1b2f" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M63 39 L67 37 L64 41" fill="none" stroke="#1b1b2f" stroke-width="1.6" stroke-linecap="round"/>
        <!-- Жёлтые пряди на повязку -->
        <polygon points="36,42 43,53 46,43" fill="#ffd60a"/>
        <polygon points="84,42 77,53 74,43" fill="#ffd60a"/>
        <!-- Голубые глаза -->
        <ellipse cx="48" cy="56" rx="5.5" ry="4.5" fill="#ffffff" stroke="#1b1b2f" stroke-width="1.6"/>
        <ellipse cx="72" cy="56" rx="5.5" ry="4.5" fill="#ffffff" stroke="#1b1b2f" stroke-width="1.6"/>
        <circle cx="48" cy="56" r="2.8" fill="#2ec4ff"/>
        <circle cx="72" cy="56" r="2.8" fill="#2ec4ff"/>
        <circle cx="48" cy="56" r="1.3" fill="#1b1b2f"/>
        <circle cx="72" cy="56" r="1.3" fill="#1b1b2f"/>
        <!-- 3 полоски на каждой щеке -->
        <line x1="39" y1="62" x2="45" y2="63" stroke="#9b663f" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="38" y1="65" x2="45" y2="66" stroke="#9b663f" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="40" y1="68" x2="46" y2="69" stroke="#9b663f" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="81" y1="62" x2="75" y2="63" stroke="#9b663f" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="82" y1="65" x2="75" y2="66" stroke="#9b663f" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="80" y1="68" x2="74" y2="69" stroke="#9b663f" stroke-width="1.8" stroke-linecap="round"/>
        <!-- Улыбка -->
        <path d="M51 70 Q60 77 69 70" fill="none" stroke="#1b1b2f" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,

    // 4. Бруд (Спрунки — коричневый с металлическим ведёрком на голове!)
    brud: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#271c3a"/>
        <!-- Туловище Спрунки -->
        <path d="M35 108 L43 72 L77 72 L85 108 Z" fill="#8b5a2b" stroke="#1a120b" stroke-width="3" stroke-linejoin="round"/>
        <!-- Голова Бруда -->
        <circle cx="60" cy="58" r="27" fill="#9c6631" stroke="#1a120b" stroke-width="3"/>
        <!-- Знаменитое серое ведёрко набекрень! -->
        <g transform="rotate(14 64 33)">
          <path d="M39 38 L44 13 L80 13 L85 38 Z" fill="#adb5bd" stroke="#1a120b" stroke-width="2.8" stroke-linejoin="round"/>
          <ellipse cx="62" cy="38" rx="25" ry="6" fill="#ced4da" stroke="#1a120b" stroke-width="2.6"/>
          <path d="M46 18 L78 18" stroke="#dee2e6" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M38 38 C36 50 86 50 86 38" fill="none" stroke="#495057" stroke-width="2.2"/>
        </g>
        <!-- Смешные косящие глаза Бруда разного размера -->
        <circle cx="49" cy="57" r="7.5" fill="#ffffff" stroke="#1a120b" stroke-width="2.4"/>
        <circle cx="71" cy="58" r="6.5" fill="#ffffff" stroke="#1a120b" stroke-width="2.4"/>
        <circle cx="47" cy="57" r="3" fill="#1a120b"/>
        <circle cx="73" cy="58" r="2.8" fill="#1a120b"/>
        <!-- Глуповатая улыбка с зубиком -->
        <path d="M47 71 Q60 79 73 70" fill="none" stroke="#1a120b" stroke-width="3" stroke-linecap="round"/>
        <rect x="57" y="72" width="6" height="5" rx="1" fill="#ffffff" stroke="#1a120b" stroke-width="1.6"/>
      </svg>`,

    // 5. Тони Тони Чоппер (One Piece)
    chopper: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#2d2054"/>
        <!-- Оленьи рога по бокам -->
        <path d="M32 54 L18 42 M23 47 L17 55 M26 49 L24 38" fill="none" stroke="#6f4518" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M88 54 L102 42 M97 47 L103 55 M94 49 L96 38" fill="none" stroke="#6f4518" stroke-width="4.5" stroke-linecap="round"/>
        <!-- Ушки -->
        <ellipse cx="32" cy="61" rx="8" ry="5" transform="rotate(-20 32 61)" fill="#d49b63" stroke="#1f162b" stroke-width="2"/>
        <ellipse cx="88" cy="61" rx="8" ry="5" transform="rotate(20 88 61)" fill="#d49b63" stroke="#1f162b" stroke-width="2"/>
        <!-- Тело и лицо -->
        <path d="M40 108 L45 84 L75 84 L80 108 Z" fill="#c68b59" stroke="#1f162b" stroke-width="2.4"/>
        <circle cx="60" cy="68" r="23" fill="#d49b63" stroke="#1f162b" stroke-width="2.5"/>
        <!-- Огромная розовая шляпа Чоппера с белым крестом! -->
        <ellipse cx="60" cy="48" rx="34" ry="9" fill="#ff75a0" stroke="#9e2a55" stroke-width="2.5"/>
        <path d="M34 46 C33 17 87 17 86 46 Z" fill="#ff85ad" stroke="#9e2a55" stroke-width="2.5"/>
        <!-- Белый крест на шляпе -->
        <rect x="56" y="24" width="8" height="20" rx="2" fill="#ffffff"/>
        <rect x="50" y="30" width="20" height="8" rx="2" fill="#ffffff"/>
        <!-- Большие милые глаза -->
        <circle cx="49" cy="64" r="5.5" fill="#ffffff" stroke="#1f162b" stroke-width="1.8"/>
        <circle cx="71" cy="64" r="5.5" fill="#ffffff" stroke="#1f162b" stroke-width="1.8"/>
        <circle cx="49" cy="64" r="3" fill="#1f162b"/>
        <circle cx="71" cy="64" r="3" fill="#1f162b"/>
        <circle cx="48" cy="62.5" r="1.1" fill="#ffffff"/>
        <circle cx="70" cy="62.5" r="1.1" fill="#ffffff"/>
        <!-- Фирменный СИНИЙ носик и улыбка -->
        <ellipse cx="60" cy="72" rx="5.5" ry="4" fill="#2b8cff" stroke="#1f162b" stroke-width="1.8"/>
        <path d="M54 79 Q60 84 66 79" fill="none" stroke="#1f162b" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,

    // 6. Саске Учиха (Naruto)
    sasuke: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#1b2042"/>
        <!-- Высокий синий воротник клана Учиха -->
        <path d="M28 110 L35 72 L46 76 L60 84 L74 76 L85 72 L92 110 Z" fill="#2c3e8c" stroke="#11152c" stroke-width="2.6" stroke-linejoin="round"/>
        <rect x="52" y="72" width="16" height="14" fill="#ffe6d5"/>
        <!-- Тёмно-синие торчащие волосы сзади -->
        <polygon points="60,10 47,25 32,16 35,34 21,36 31,52 24,66 36,68 84,68 96,66 89,52 99,36 85,34 88,16 73,25" fill="#191e38" stroke="#0d1021" stroke-width="2"/>
        <!-- Лицо -->
        <path d="M38 42 C38 28 82 28 82 42 C82 65 71 78 60 78 C49 78 38 65 38 42 Z" fill="#ffe6d5" stroke="#11152c" stroke-width="2.4"/>
        <!-- Две длинные боковые пряди у щёк и чёлка -->
        <path d="M36 38 L34 78 L42 66 L44 44 Z" fill="#191e38"/>
        <path d="M84 38 L86 78 L78 66 L76 44 Z" fill="#191e38"/>
        <polygon points="44,34 52,50 58,36 64,51 75,35 75,26 44,26" fill="#191e38"/>
        <!-- Глаза (правый Шаринган красный!) -->
        <ellipse cx="49" cy="54" rx="5.5" ry="3.8" fill="#ffffff" stroke="#11152c" stroke-width="1.6"/>
        <ellipse cx="71" cy="54" rx="5.5" ry="3.8" fill="#ffffff" stroke="#11152c" stroke-width="1.6"/>
        <circle cx="49" cy="54" r="2.8" fill="#11152c"/>
        <circle cx="71" cy="54" r="3.2" fill="#e63946"/>
        <circle cx="71" cy="54" r="1.2" fill="#11152c"/>
        <!-- Серьёзный рот -->
        <path d="M53 68 Q60 66 67 68" fill="none" stroke="#11152c" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,

    // 7. Саймон (Спрунки — жёлтый с 2 антеннами, шипами по бокам и широкой улыбкой)
    simon: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#1e2754"/>
        <!-- Две длинные антенны сверху -->
        <path d="M48 31 C45 20 40 15 37 13" fill="none" stroke="#1a1500" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M48 31 C45 20 40 15 37 13" fill="none" stroke="#ffd60a" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M72 31 C75 20 80 15 83 13" fill="none" stroke="#1a1500" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M72 31 C75 20 80 15 83 13" fill="none" stroke="#ffd60a" stroke-width="3.8" stroke-linecap="round"/>
        <!-- Боковые шипы/плавники Саймона -->
        <polygon points="35,47 19,40 33,54" fill="#ffd60a" stroke="#1a1500" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="34,58 18,60 35,66" fill="#ffd60a" stroke="#1a1500" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="85,47 101,40 87,54" fill="#ffd60a" stroke="#1a1500" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="86,58 102,60 85,66" fill="#ffd60a" stroke="#1a1500" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Туловище -->
        <path d="M35 108 L43 72 L77 72 L85 108 Z" fill="#f2bc00" stroke="#1a1500" stroke-width="3" stroke-linejoin="round"/>
        <!-- Голова -->
        <circle cx="60" cy="56" r="27" fill="#ffd60a" stroke="#1a1500" stroke-width="3"/>
        <!-- Широкие весёлые глаза -->
        <circle cx="49" cy="52" r="7" fill="#ffffff" stroke="#1a1500" stroke-width="2.2"/>
        <circle cx="71" cy="52" r="7" fill="#ffffff" stroke="#1a1500" stroke-width="2.2"/>
        <circle cx="50" cy="52" r="3.3" fill="#1a1500"/>
        <circle cx="72" cy="52" r="3.3" fill="#1a1500"/>
        <!-- Широкая зубастая улыбка -->
        <path d="M46 65 Q60 78 74 65 Z" fill="#ffffff" stroke="#1a1500" stroke-width="2.4" stroke-linejoin="round"/>
      </svg>`,

    // 8. Флаг Мугивар (One Piece)
    jollyroger: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#14182e"/>
        <line x1="28" y1="36" x2="92" y2="92" stroke="#f1f5f9" stroke-width="8" stroke-linecap="round"/>
        <line x1="92" y1="36" x2="28" y2="92" stroke="#f1f5f9" stroke-width="8" stroke-linecap="round"/>
        <circle cx="60" cy="62" r="22" fill="#ffffff" stroke="#14182e" stroke-width="2"/>
        <rect x="49" y="76" width="22" height="12" rx="4" fill="#ffffff" stroke="#14182e" stroke-width="2"/>
        <circle cx="52" cy="62" r="5" fill="#14182e"/>
        <circle cx="68" cy="62" r="5" fill="#14182e"/>
        <path d="M51 82 L69 82" stroke="#14182e" stroke-width="2.5"/>
        <ellipse cx="60" cy="46" rx="34" ry="8" fill="#ffd166" stroke="#b57f10" stroke-width="2"/>
        <path d="M40 44 C40 24 80 24 80 44 Z" fill="#ffd166" stroke="#b57f10" stroke-width="2"/>
        <path d="M40 39 Q60 44 80 39 L80 44 Q60 49 40 44 Z" fill="#e63946"/>
      </svg>`,

    // 9. Ророноа Зоро (One Piece)
    zoro: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#14362d"/>
        <!-- Рукоять катаны за плечом -->
        <rect x="82" y="20" width="9" height="44" rx="3" transform="rotate(28 86 42)" fill="#2b2d42" stroke="#ffd166" stroke-width="2"/>
        <!-- Зелёное пальто -->
        <path d="M28 110 C32 85 44 82 60 82 C76 82 88 85 92 110 Z" fill="#1b6b45" stroke="#0d261a" stroke-width="2.6"/>
        <rect x="52" y="74" width="16" height="12" fill="#f7cfa8"/>
        <!-- Зелёные короткие колючие волосы -->
        <polygon points="34,48 31,32 42,30 46,18 57,24 65,16 74,25 84,21 84,34 90,42 84,50 36,50" fill="#38b000" stroke="#134611" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Лицо -->
        <path d="M38 44 C38 30 82 30 82 44 C82 67 71 78 60 78 C49 78 38 67 38 44 Z" fill="#f7cfa8" stroke="#0d261a" stroke-width="2.4"/>
        <!-- Зелёная чёлка -->
        <polygon points="38,44 46,35 53,45 62,34 69,46 82,40 82,32 38,32" fill="#38b000"/>
        <!-- Три золотые серёжки в левом ухе (слева на рисунке) -->
        <circle cx="34" cy="60" r="2.2" fill="#ffd166" stroke="#9e6b0b" stroke-width="1"/>
        <circle cx="34" cy="66" r="2.2" fill="#ffd166" stroke="#9e6b0b" stroke-width="1"/>
        <circle cx="34" cy="72" r="2.2" fill="#ffd166" stroke="#9e6b0b" stroke-width="1"/>
        <!-- Правый глаз открыт, левый со шрамом закрыт! -->
        <ellipse cx="49" cy="54" rx="5.2" ry="3.8" fill="#ffffff" stroke="#0d261a" stroke-width="1.6"/>
        <circle cx="49" cy="54" r="2.4" fill="#1b4332"/>
        <line x1="65" y1="54" x2="77" y2="54" stroke="#0d261a" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="69" y1="44" x2="74" y2="66" stroke="#8b2635" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Уверенная ухмылка -->
        <path d="M51 67 Q61 72 70 65" fill="none" stroke="#0d261a" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,

    // 10. Рэдди (Спрунки — красный с рогами и хмурыми бровями)
    raddy: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#2e1326"/>
        <!-- 5 острых красных рогов Рэдди! -->
        <polygon points="44,32 34,11 53,27" fill="#ef233c" stroke="#1a0509" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="76,32 86,11 67,27" fill="#ef233c" stroke="#1a0509" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="34,47 17,37 32,54" fill="#ef233c" stroke="#1a0509" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="86,47 103,37 88,54" fill="#ef233c" stroke="#1a0509" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="56,28 60,12 64,28" fill="#ef233c" stroke="#1a0509" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Туловище -->
        <path d="M35 108 L43 72 L77 72 L85 108 Z" fill="#d90429" stroke="#1a0509" stroke-width="3" stroke-linejoin="round"/>
        <!-- Голова -->
        <circle cx="60" cy="56" r="27" fill="#ef233c" stroke="#1a0509" stroke-width="3"/>
        <!-- Сердитые глаза и толстые брови -->
        <circle cx="49" cy="55" r="7" fill="#ffffff" stroke="#1a0509" stroke-width="2.2"/>
        <circle cx="71" cy="55" r="7" fill="#ffffff" stroke="#1a0509" stroke-width="2.2"/>
        <circle cx="49" cy="56" r="3.2" fill="#1a0509"/>
        <circle cx="71" cy="56" r="3.2" fill="#1a0509"/>
        <line x1="40" y1="44" x2="56" y2="50" stroke="#1a0509" stroke-width="4" stroke-linecap="round"/>
        <line x1="80" y1="44" x2="64" y2="50" stroke="#1a0509" stroke-width="4" stroke-linecap="round"/>
        <!-- Хмурый рот -->
        <path d="M49 71 Q60 66 71 71" fill="none" stroke="#1a0509" stroke-width="3" stroke-linecap="round"/>
      </svg>`,

    // 11. Классический персонаж Roblox (Noob — блочный герой)
    roblox: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#182b4d"/>
        <!-- Ноги (зелёные блоки) -->
        <rect x="42" y="84" width="16" height="24" rx="2" fill="#4aa936" stroke="#162212" stroke-width="2.4"/>
        <rect x="62" y="84" width="16" height="24" rx="2" fill="#4aa936" stroke="#162212" stroke-width="2.4"/>
        <!-- Руки (жёлтые блоки) -->
        <rect x="26" y="53" width="13" height="30" rx="3" fill="#f7c825" stroke="#162212" stroke-width="2.4"/>
        <rect x="81" y="53" width="13" height="30" rx="3" fill="#f7c825" stroke="#162212" stroke-width="2.4"/>
        <!-- Торс (синий блок) -->
        <rect x="40" y="51" width="40" height="35" rx="3" fill="#1d84e5" stroke="#162212" stroke-width="2.6"/>
        <!-- Значок квадрата Roblox на груди -->
        <rect x="54" y="61" width="12" height="12" rx="2" transform="rotate(14 60 67)" fill="#ffffff" stroke="#162212" stroke-width="1.8"/>
        <rect x="58" y="65" width="4" height="4" transform="rotate(14 60 67)" fill="#1d84e5"/>
        <!-- Голова (классический жёлтый цилиндр/блок Roblox) -->
        <rect x="43" y="20" width="34" height="30" rx="8" fill="#ffd43b" stroke="#162212" stroke-width="2.6"/>
        <!-- Классическое лицо Roblox :) -->
        <ellipse cx="53" cy="33" rx="2.3" ry="3.5" fill="#162212"/>
        <ellipse cx="67" cy="33" rx="2.3" ry="3.5" fill="#162212"/>
        <path d="M51 41 Q60 46 69 41" fill="none" stroke="#162212" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,

    // 12. Олень из «99 ночей в лесу» (Roblox)
    deer99: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#121e1a"/>
        <!-- Ночные силуэты ёлок и луна на фоне -->
        <circle cx="90" cy="28" r="10" fill="#ffe8a3" opacity="0.75"/>
        <polygon points="18,98 28,62 38,98" fill="#1b3329"/>
        <polygon points="84,98 95,60 106,98" fill="#1b3329"/>
        <!-- Большие ветвистые рога Оленя -->
        <path d="M44 43 C32 32 22 20 20 12 M29 26 L16 26 M35 34 L34 17" fill="none" stroke="#6f4e37" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M76 43 C88 32 98 20 100 12 M91 26 L104 26 M85 34 L86 17" fill="none" stroke="#6f4e37" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Уши оленя -->
        <ellipse cx="32" cy="51" rx="9" ry="4.5" transform="rotate(-22 32 51)" fill="#5c3a21" stroke="#1b1109" stroke-width="2"/>
        <ellipse cx="88" cy="51" rx="9" ry="4.5" transform="rotate(22 88 51)" fill="#5c3a21" stroke="#1b1109" stroke-width="2"/>
        <!-- Высокая шея и плечи -->
        <path d="M41 110 L46 72 L74 72 L79 110 Z" fill="#4a2e19" stroke="#140c06" stroke-width="2.6"/>
        <!-- Вытянутая голова Оленя -->
        <path d="M38 48 C38 34 82 34 82 48 C82 62 74 76 60 84 C46 76 38 62 38 48 Z" fill="#633d22" stroke="#140c06" stroke-width="2.6"/>
        <!-- Большие круглые светящиеся глаза (фишка 99 ночей!) -->
        <circle cx="49" cy="52" r="7.5" fill="#fff9d6" stroke="#140c06" stroke-width="2.4"/>
        <circle cx="71" cy="52" r="7.5" fill="#fff9d6" stroke="#140c06" stroke-width="2.4"/>
        <circle cx="49" cy="52" r="2.6" fill="#140c06"/>
        <circle cx="71" cy="52" r="2.6" fill="#140c06"/>
        <!-- Чёрный олений нос -->
        <ellipse cx="60" cy="65" rx="6" ry="4" fill="#140c06"/>
        <!-- Широкая зубастая ухмылка Оленя -->
        <path d="M47 72 Q60 82 73 72" fill="#140c06" stroke="#140c06" stroke-width="2"/>
        <path d="M49 73 Q60 80 71 73" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="3 3" stroke-linecap="round"/>
      </svg>`,

    // 13. Бэтмен (Герои)
    batman: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#131936"/>
        <!-- Жёлтое свечение/луна -->
        <circle cx="60" cy="48" r="34" fill="#ffd166" opacity="0.16"/>
        <!-- Плащ и костюм -->
        <path d="M22 110 L36 74 L84 74 L98 110 Z" fill="#1f2438" stroke="#0b0e1a" stroke-width="2.6"/>
        <!-- Значок Бэтмена на груди -->
        <ellipse cx="60" cy="92" rx="17" ry="10" fill="#ffd166" stroke="#0b0e1a" stroke-width="2"/>
        <path d="M47 92 C50 88 54 88 57 90 L60 86 L63 90 C66 88 70 88 73 92 C69 94 65 94 63 96 L60 93 L57 96 C55 94 51 94 47 92 Z" fill="#0b0e1a"/>
        <!-- Острые уши маски -->
        <polygon points="37,42 35,14 48,34" fill="#23293d" stroke="#0b0e1a" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="83,42 85,14 72,34" fill="#23293d" stroke="#0b0e1a" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Голова в маске -->
        <path d="M36 46 C36 29 84 29 84 46 L82 68 C82 77 72 82 60 82 C48 82 38 77 38 68 Z" fill="#23293d" stroke="#0b0e1a" stroke-width="2.6"/>
        <!-- Открытый подбородок -->
        <path d="M41 61 L50 64 L70 64 L79 61 L77 75 C72 80 66 82 60 82 C54 82 48 80 43 75 Z" fill="#f2c9a0" stroke="#0b0e1a" stroke-width="2"/>
        <!-- Белые глаза маски -->
        <polygon points="42,48 55,53 44,55" fill="#ffffff"/>
        <polygon points="78,48 65,53 76,55" fill="#ffffff"/>
        <!-- Серьёзный рот -->
        <line x1="53" y1="71" x2="67" y2="71" stroke="#0b0e1a" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,

    // 14. Халк (Герои)
    hulk: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#281845"/>
        <!-- Могучие зелёные плечи -->
        <path d="M18 110 C22 80 38 76 60 76 C82 76 98 80 102 110 Z" fill="#44b830" stroke="#13380d" stroke-width="2.8"/>
        <path d="M44 82 L60 95 L76 82" fill="none" stroke="#246e18" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Тёмные взъерошенные волосы -->
        <path d="M34 45 L31 27 L44 26 L51 16 L60 23 L70 16 L77 27 L88 28 L85 45 Z" fill="#1b1f24" stroke="#0c0e12" stroke-width="2.2" stroke-linejoin="round"/>
        <!-- Зелёное лицо -->
        <rect x="35" y="34" width="50" height="47" rx="15" fill="#52d13c" stroke="#13380d" stroke-width="2.8"/>
        <!-- Чёлка -->
        <polygon points="36,42 46,35 55,44 64,34 73,44 84,38 84,30 36,30" fill="#1b1f24"/>
        <!-- Нахмуренные брови и глаза -->
        <line x1="41" y1="47" x2="55" y2="52" stroke="#13380d" stroke-width="3.6" stroke-linecap="round"/>
        <line x1="79" y1="47" x2="65" y2="52" stroke="#13380d" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="48" cy="55" r="3.6" fill="#ffffff"/>
        <circle cx="72" cy="55" r="3.6" fill="#ffffff"/>
        <circle cx="48" cy="55" r="1.9" fill="#13380d"/>
        <circle cx="72" cy="55" r="1.9" fill="#13380d"/>
        <!-- Зубы Халка -->
        <rect x="46" y="65" width="28" height="9" rx="3" fill="#ffffff" stroke="#13380d" stroke-width="2.2"/>
        <line x1="53" y1="65" x2="53" y2="74" stroke="#cbd5e1" stroke-width="1.5"/>
        <line x1="60" y1="65" x2="60" y2="74" stroke="#cbd5e1" stroke-width="1.5"/>
        <line x1="67" y1="65" x2="67" y2="74" stroke="#cbd5e1" stroke-width="1.5"/>
      </svg>`,

    // 15. Ти-Рекс (Динозавры)
    trex: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#2c2218"/>
        <!-- Оранжевые шипы вдоль спины/затылка -->
        <polygon points="34,54 21,50 32,64" fill="#ff9f1c" stroke="#1b2d18" stroke-width="2"/>
        <polygon points="32,70 19,69 30,80" fill="#ff9f1c" stroke="#1b2d18" stroke-width="2"/>
        <polygon points="31,86 19,88 31,96" fill="#ff9f1c" stroke="#1b2d18" stroke-width="2"/>
        <!-- Тело и шея -->
        <path d="M28 110 C28 74 34 52 50 48 L74 70 L70 110 Z" fill="#3fa34d" stroke="#143618" stroke-width="2.6"/>
        <!-- Светлый животик -->
        <path d="M56 76 C66 84 68 98 66 110 L50 110 C50 96 50 84 56 76 Z" fill="#a7e883"/>
        <!-- Маленькая лапка Ти-Рекса -->
        <path d="M62 84 L77 84 L74 90" fill="none" stroke="#143618" stroke-width="4" stroke-linecap="round"/>
        <!-- Большая голова с пастью -->
        <path d="M36 42 C36 22 66 20 88 28 C96 31 98 44 92 50 L64 52 L88 58 C86 68 72 72 52 68 C40 66 36 56 36 42 Z" fill="#4cc95b" stroke="#143618" stroke-width="2.6" stroke-linejoin="round"/>
        <!-- Острые белые зубки -->
        <polygon points="68,51 72,58 76,51" fill="#ffffff"/>
        <polygon points="78,51 82,58 86,50" fill="#ffffff"/>
        <polygon points="73,63 77,57 81,62" fill="#ffffff"/>
        <!-- Глаз и ноздря -->
        <circle cx="57" cy="36" r="5.5" fill="#ffd166" stroke="#143618" stroke-width="2"/>
        <circle cx="58" cy="36" r="2.5" fill="#143618"/>
        <circle cx="86" cy="34" r="2" fill="#143618"/>
      </svg>`,

    // 16. Китсунэ из Roblox «Украсть яйцо»
    kitsune: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#171e45"/>
        <!-- Веер пушистых хвостов с голубым сиянием -->
        <path d="M24 88 C10 66 16 40 34 44 C32 58 34 74 40 88 Z" fill="#e8fbff" stroke="#38bdf8" stroke-width="2.2"/>
        <path d="M96 88 C110 66 104 40 86 44 C88 58 86 74 80 88 Z" fill="#e8fbff" stroke="#38bdf8" stroke-width="2.2"/>
        <path d="M18 98 C8 84 14 66 28 68 C30 78 34 88 42 96 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <path d="M102 98 C112 84 106 66 92 68 C90 78 86 88 78 96 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <!-- Блочно-милое тело Roblox-питомца -->
        <rect x="42" y="72" width="36" height="30" rx="9" fill="#ffffff" stroke="#1e293b" stroke-width="2.4"/>
        <!-- Уши Китсунэ с голубыми кончиками -->
        <polygon points="36,46 28,16 54,32" fill="#ffffff" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="84,46 92,16 66,32" fill="#ffffff" stroke="#1e293b" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="34,37 31,21 44,29" fill="#38bdf8"/>
        <polygon points="86,37 89,21 76,29" fill="#38bdf8"/>
        <!-- Голова лисички -->
        <rect x="33" y="34" width="54" height="44" rx="16" fill="#ffffff" stroke="#1e293b" stroke-width="2.6"/>
        <!-- Мистические сине-золотые отметины на лбу и щеках -->
        <polygon points="60,38 56,46 60,50 64,46" fill="#38bdf8"/>
        <path d="M36 58 L44 59" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M84 58 L76 59" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Светящиеся голубые глаза -->
        <circle cx="48" cy="54" r="5.5" fill="#0ea5e9" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="72" cy="54" r="5.5" fill="#0ea5e9" stroke="#1e293b" stroke-width="1.8"/>
        <circle cx="47" cy="52" r="2" fill="#ffffff"/>
        <circle cx="71" cy="52" r="2" fill="#ffffff"/>
        <!-- Носик и улыбка -->
        <polygon points="57,62 63,62 60,66" fill="#1e293b"/>
        <path d="M54 69 Q60 73 66 69" fill="none" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>
      </svg>`,

    // 17. Кит (Животные)
    whale: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#123866"/>
        <!-- Волны -->
        <path d="M10 86 Q28 78 46 86 Q64 94 82 86 Q98 79 110 86 L110 112 L10 112 Z" fill="#0096c7"/>
        <!-- Фонтанчик воды -->
        <path d="M56 36 C56 22 44 16 38 22" fill="none" stroke="#90e0ef" stroke-width="4" stroke-linecap="round"/>
        <path d="M60 36 C60 22 72 16 78 22" fill="none" stroke="#90e0ef" stroke-width="4" stroke-linecap="round"/>
        <circle cx="36" cy="24" r="2.8" fill="#caf0f8"/>
        <circle cx="80" cy="24" r="2.8" fill="#caf0f8"/>
        <!-- Хвост кита -->
        <path d="M84 74 L98 56 C106 54 106 64 96 68 C104 72 102 82 92 78 Z" fill="#4cc9f0" stroke="#0a2444" stroke-width="2.4" stroke-linejoin="round"/>
        <!-- Тело кита -->
        <path d="M22 66 C22 40 84 40 88 68 C88 84 68 92 48 92 C30 92 22 82 22 66 Z" fill="#4cc9f0" stroke="#0a2444" stroke-width="2.6"/>
        <!-- Белое брюшко -->
        <path d="M26 74 C36 74 58 76 74 84 C64 91 46 92 34 88 C28 85 25 80 26 74 Z" fill="#e0fbfc"/>
        <!-- Глаз, румянец и улыбка -->
        <circle cx="40" cy="61" r="4" fill="#0a2444"/>
        <circle cx="39" cy="59.5" r="1.4" fill="#ffffff"/>
        <ellipse cx="46" cy="67" rx="4" ry="2.2" fill="#ff8fab" opacity="0.7"/>
        <path d="M26 68 Q34 73 42 69" fill="none" stroke="#0a2444" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,

    // 18. Лев (Животные)
    lion: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#2e2414"/>
        <!-- Пышная грива -->
        <circle cx="60" cy="58" r="38" fill="#c95b14" stroke="#5e2404" stroke-width="2.8" stroke-dasharray="10 4"/>
        <circle cx="60" cy="58" r="34" fill="#d96b1f"/>
        <!-- Ушки -->
        <circle cx="38" cy="36" r="8" fill="#f7b731" stroke="#5e2404" stroke-width="2.2"/>
        <circle cx="82" cy="36" r="8" fill="#f7b731" stroke="#5e2404" stroke-width="2.2"/>
        <!-- Мордочка -->
        <circle cx="60" cy="60" r="24" fill="#ffd166" stroke="#5e2404" stroke-width="2.4"/>
        <!-- Глаза -->
        <circle cx="50" cy="54" r="4.2" fill="#2d1606"/>
        <circle cx="70" cy="54" r="4.2" fill="#2d1606"/>
        <circle cx="49" cy="52.5" r="1.5" fill="#ffffff"/>
        <circle cx="69" cy="52.5" r="1.5" fill="#ffffff"/>
        <!-- Нос и добрая улыбка -->
        <ellipse cx="60" cy="69" rx="11" ry="8" fill="#fff0c2"/>
        <polygon points="55,63 65,63 60,69" fill="#5e2404"/>
        <path d="M53 71 Q60 76 67 71" fill="none" stroke="#5e2404" stroke-width="2.4" stroke-linecap="round"/>
      </svg>`,

    // 19. Венда (Спрунки — белая кошечка с острыми ушками и щёчками)
    wenda: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#2b2640"/>
        <!-- Большие острые кошачьи ушки Венды -->
        <polygon points="34,46 25,13 53,33" fill="#ffffff" stroke="#181826" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="86,46 95,13 67,33" fill="#ffffff" stroke="#181826" stroke-width="3" stroke-linejoin="round"/>
        <polygon points="34,40 29,21 47,33" fill="#e2e8f0"/>
        <polygon points="86,40 91,21 73,33" fill="#e2e8f0"/>
        <!-- Пушистые треугольники на щёчках -->
        <polygon points="34,55 18,52 33,63" fill="#ffffff" stroke="#181826" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="86,55 102,52 87,63" fill="#ffffff" stroke="#181826" stroke-width="2.5" stroke-linejoin="round"/>
        <!-- Туловище -->
        <path d="M35 108 L43 72 L77 72 L85 108 Z" fill="#f1f5f9" stroke="#181826" stroke-width="3" stroke-linejoin="round"/>
        <!-- Голова -->
        <circle cx="60" cy="57" r="27" fill="#ffffff" stroke="#181826" stroke-width="3"/>
        <!-- Большие глаза с ресничками -->
        <circle cx="49" cy="54" r="7" fill="#ffffff" stroke="#181826" stroke-width="2.4"/>
        <circle cx="71" cy="54" r="7" fill="#ffffff" stroke="#181826" stroke-width="2.4"/>
        <circle cx="50" cy="54" r="3.4" fill="#181826"/>
        <circle cx="72" cy="54" r="3.4" fill="#181826"/>
        <line x1="41" y1="49" x2="45" y2="51" stroke="#181826" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="79" y1="49" x2="75" y2="51" stroke="#181826" stroke-width="2.4" stroke-linecap="round"/>
        <!-- Кошачий ротик -->
        <path d="M51 67 Q55 72 60 68 Q65 72 69 67" fill="none" stroke="#181826" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`,

    // 20. Винерия (Спрунки — зелёная с цветочками и ветками)
    vineria: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#1d2b3a"/>
        <!-- Ветвистый рог-лоза -->
        <path d="M50 32 C46 18 35 14 29 19" fill="none" stroke="#5c4033" stroke-width="5" stroke-linecap="round"/>
        <path d="M70 32 C74 18 85 14 91 19" fill="none" stroke="#5c4033" stroke-width="5" stroke-linecap="round"/>
        <!-- Розовый цветок на макушке -->
        <circle cx="60" cy="24" r="6" fill="#ff75a0"/>
        <circle cx="52" cy="29" r="5" fill="#ff75a0"/>
        <circle cx="68" cy="29" r="5" fill="#ff75a0"/>
        <circle cx="60" cy="28" r="4" fill="#ffd166"/>
        <!-- Зелёное туловище и свисающие листья-пряди -->
        <path d="M35 108 L43 72 L77 72 L85 108 Z" fill="#2ea44f" stroke="#122b18" stroke-width="3" stroke-linejoin="round"/>
        <path d="M33 50 C25 65 25 84 32 94" fill="none" stroke="#22863a" stroke-width="8" stroke-linecap="round"/>
        <path d="M87 50 C95 65 95 84 88 94" fill="none" stroke="#22863a" stroke-width="8" stroke-linecap="round"/>
        <!-- Голова -->
        <circle cx="60" cy="57" r="27" fill="#34c759" stroke="#122b18" stroke-width="3"/>
        <!-- Глаза и улыбка -->
        <circle cx="49" cy="55" r="6.8" fill="#ffffff" stroke="#122b18" stroke-width="2.2"/>
        <circle cx="71" cy="55" r="6.8" fill="#ffffff" stroke="#122b18" stroke-width="2.2"/>
        <circle cx="50" cy="55" r="3.2" fill="#122b18"/>
        <circle cx="72" cy="55" r="3.2" fill="#122b18"/>
        <path d="M50 68 Q60 74 70 68" fill="none" stroke="#122b18" stroke-width="2.8" stroke-linecap="round"/>
      </svg>`,

    // 21. Змея (Животные)
    snake: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#1a2c24"/>
        <!-- Свёрнутое тело змейки -->
        <ellipse cx="60" cy="86" rx="34" ry="13" fill="#2b9348" stroke="#10381c" stroke-width="2.6"/>
        <ellipse cx="60" cy="74" rx="26" ry="11" fill="#55a630" stroke="#10381c" stroke-width="2.6"/>
        <path d="M36 88 Q60 95 84 88" fill="none" stroke="#ffd166" stroke-width="4" stroke-linecap="round"/>
        <!-- Шея и голова -->
        <path d="M52 72 L52 46 L68 46 L68 72 Z" fill="#55a630" stroke="#10381c" stroke-width="2.4"/>
        <ellipse cx="60" cy="40" rx="20" ry="15" fill="#70e000" stroke="#10381c" stroke-width="2.6"/>
        <!-- Красный раздвоенный язычок -->
        <path d="M60 53 L60 64 M60 64 L55 69 M60 64 L65 69" fill="none" stroke="#ff3366" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Большие глаза змейки -->
        <circle cx="50" cy="37" r="5.5" fill="#ffffff" stroke="#10381c" stroke-width="2"/>
        <circle cx="70" cy="37" r="5.5" fill="#ffffff" stroke="#10381c" stroke-width="2"/>
        <ellipse cx="50" cy="37" rx="1.8" ry="3.6" fill="#10381c"/>
        <ellipse cx="70" cy="37" rx="1.8" ry="3.6" fill="#10381c"/>
        <path d="M51 47 Q60 52 69 47" fill="none" stroke="#10381c" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`,

    // 22. Котёнок (Животные)
    kitten: `
      <svg viewBox="0 0 120 120" class="reward-svg" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#2c2247"/>
        <!-- Ушки котёнка -->
        <polygon points="34,47 28,20 53,34" fill="#ff9f43" stroke="#542c08" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="86,47 92,20 67,34" fill="#ff9f43" stroke="#542c08" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="35,41 32,26 46,34" fill="#ff8fab"/>
        <polygon points="85,41 88,26 74,34" fill="#ff8fab"/>
        <!-- Туловище и хвостик -->
        <path d="M84 96 C98 92 100 72 90 66" fill="none" stroke="#ff9f43" stroke-width="8" stroke-linecap="round"/>
        <path d="M40 108 C42 84 48 78 60 78 C72 78 78 84 80 108 Z" fill="#ff9f43" stroke="#542c08" stroke-width="2.4"/>
        <!-- Голова -->
        <ellipse cx="60" cy="56" rx="28" ry="24" fill="#ffb15e" stroke="#542c08" stroke-width="2.6"/>
        <!-- Полоски на лбу -->
        <line x1="60" y1="33" x2="60" y2="41" stroke="#cc6b19" stroke-width="3" stroke-linecap="round"/>
        <line x1="53" y1="35" x2="54" y2="41" stroke="#cc6b19" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="67" y1="35" x2="66" y2="41" stroke="#cc6b19" stroke-width="2.6" stroke-linecap="round"/>
        <!-- Большие зелёные глазки -->
        <circle cx="49" cy="54" r="5.5" fill="#2ecc71" stroke="#542c08" stroke-width="1.8"/>
        <circle cx="71" cy="54" r="5.5" fill="#2ecc71" stroke="#542c08" stroke-width="1.8"/>
        <circle cx="49" cy="54" r="2.7" fill="#1d1d1d"/>
        <circle cx="71" cy="54" r="2.7" fill="#1d1d1d"/>
        <circle cx="47.5" cy="52" r="1.3" fill="#ffffff"/>
        <circle cx="69.5" cy="52" r="1.3" fill="#ffffff"/>
        <!-- Розовый носик, ротик и усики -->
        <polygon points="57,61 63,61 60,65" fill="#ff6b8b"/>
        <path d="M53 67 Q56.5 71 60 67 Q63.5 71 67 67" fill="none" stroke="#542c08" stroke-width="2.2" stroke-linecap="round"/>
        <line x1="28" y1="59" x2="41" y2="61" stroke="#542c08" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="28" y1="65" x2="41" y2="64" stroke="#542c08" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="92" y1="59" x2="79" y2="61" stroke="#542c08" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="92" y1="65" x2="79" y2="64" stroke="#542c08" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`
  };

  return {
    getSvg(id) {
      return SVGS[id] || '';
    }
  };
})();
