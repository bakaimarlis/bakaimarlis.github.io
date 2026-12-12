window.MathApp = window.MathApp || {};

window.MathApp.Storage = (function () {
  const KEY = 'cosmo_math_v1';

  const REWARDS = [
    { id: 'oren', universe: 'Спрунки', universeKey: 'sprunki', name: 'Орен', cost: 20 },
    { id: 'kitten', universe: 'Животные', universeKey: 'animals', name: 'Котёнок', cost: 45 },
    { id: 'luffy', universe: 'One Piece', universeKey: 'onepiece', name: 'Луффи', cost: 75 },
    { id: 'wenda', universe: 'Спрунки', universeKey: 'sprunki', name: 'Венда', cost: 110 },
    { id: 'naruto', universe: 'Naruto', universeKey: 'naruto', name: 'Наруто', cost: 150 },
    { id: 'whale', universe: 'Животные', universeKey: 'animals', name: 'Кит', cost: 195 },
    { id: 'brud', universe: 'Спрунки', universeKey: 'sprunki', name: 'Бруд', cost: 245 },
    { id: 'batman', universe: 'Герои', universeKey: 'heroes', name: 'Бэтмен', cost: 300 },
    { id: 'snake', universe: 'Животные', universeKey: 'animals', name: 'Змея', cost: 360 },
    { id: 'chopper', universe: 'One Piece', universeKey: 'onepiece', name: 'Тони Тони Чоппер', cost: 425 },
    { id: 'vineria', universe: 'Спрунки', universeKey: 'sprunki', name: 'Винерия', cost: 495 },
    { id: 'lion', universe: 'Животные', universeKey: 'animals', name: 'Лев', cost: 570 },
    { id: 'sasuke', universe: 'Naruto', universeKey: 'naruto', name: 'Саске', cost: 650 },
    { id: 'simon', universe: 'Спрунки', universeKey: 'sprunki', name: 'Саймон', cost: 735 },
    { id: 'trex', universe: 'Динозавры', universeKey: 'dino', name: 'Ти-Рекс', cost: 825 },
    { id: 'hulk', universe: 'Герои', universeKey: 'heroes', name: 'Халк', cost: 920 },
    { id: 'jollyroger', universe: 'One Piece', universeKey: 'onepiece', name: 'Флаг Мугивар', cost: 1020 },
    { id: 'zoro', universe: 'One Piece', universeKey: 'onepiece', name: 'Зоро', cost: 1130 },
    { id: 'raddy', universe: 'Спрунки', universeKey: 'sprunki', name: 'Рэдди', cost: 1250 },
    { id: 'roblox', universe: 'Roblox', universeKey: 'roblox', name: 'Герой Роблокс', cost: 1380 },
    { id: 'kitsune', universe: 'Roblox', universeKey: 'roblox', name: 'Китсунэ (Украсть яйцо)', cost: 1520 },
    { id: 'deer99', universe: 'Roblox', universeKey: 'roblox', name: 'Олень (99 ночей)', cost: 1700 }
  ];

  function defaultData() {
    return {
      stars: 0,
      sound: true,
      maxRange: 20,
      columnRange: 20,
      selectedHero: null,
      stats: {
        add_sub: { solved: 0, firstTry: 0 },
        compare: { solved: 0, firstTry: 0 },
        missing: { solved: 0, firstTry: 0 },
        column: { solved: 0, firstTry: 0 },
        sequence: { solved: 0, firstTry: 0 }
      }
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return defaultData();
      const parsed = JSON.parse(raw);
      const base = defaultData();
      return {
        ...base,
        ...parsed,
        stats: {
          add_sub: { ...base.stats.add_sub, ...(parsed.stats && parsed.stats.add_sub) },
          compare: { ...base.stats.compare, ...(parsed.stats && parsed.stats.compare) },
          missing: { ...base.stats.missing, ...(parsed.stats && parsed.stats.missing) },
          column: { ...base.stats.column, ...(parsed.stats && parsed.stats.column) },
          sequence: { ...base.stats.sequence, ...(parsed.stats && parsed.stats.sequence) }
        }
      };
    } catch (_) {
      return defaultData();
    }
  }

  function save(data) {
    try {
      localStorage.setItem(KEY, JSON.stringify(data));
    } catch (_) {}
  }

  return {
    REWARDS,
    load,
    save,
    reset() {
      const fresh = defaultData();
      save(fresh);
      return fresh;
    },
    getUnlockedRewards(stars) {
      return REWARDS.filter((r) => stars >= r.cost);
    },
    getActiveHeroId(data) {
      const unlocked = REWARDS.filter((r) => data.stars >= r.cost);
      if (unlocked.length === 0) return null;
      if (data.selectedHero && unlocked.some((r) => r.id === data.selectedHero)) {
        return data.selectedHero;
      }
      return unlocked[0].id;
    }
  };
})();
