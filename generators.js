window.MathApp = window.MathApp || {};

window.MathApp.Generators = (function () {
  const recentKeys = [];

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[randInt(0, arr.length - 1)];
  }

  function rememberKey(key) {
    recentKeys.push(key);
    if (recentKeys.length > 8) {
      recentKeys.shift();
    }
  }

  function generateAddSub(maxRange) {
    const isAdd = Math.random() < 0.52;
    if (isAdd) {
      const minSum = maxRange >= 20 ? 6 : 3;
      const total = randInt(minSum, maxRange);
      const a = randInt(1, total - 1);
      const b = total - a;
      return {
        type: 'add_sub',
        op: '+',
        a,
        b,
        answer: total,
        key: `as:+:${a}:${b}`,
        tag: 'Сложение',
        instruction: 'Посчитай, сколько получится'
      };
    }
    const minTop = maxRange >= 20 ? 6 : 3;
    const a = randInt(minTop, maxRange);
    const b = randInt(1, a - 1);
    return {
      type: 'add_sub',
      op: '-',
      a,
      b,
      answer: a - b,
      key: `as:-:${a}:${b}`,
      tag: 'Вычитание',
      instruction: 'Вычти и введи ответ'
    };
  }

  function generateCompare(maxRange) {
    const roll = Math.random();
    let left = randInt(1, maxRange);
    let right;
    if (roll < 0.24) {
      right = left;
    } else {
      const delta = randInt(1, Math.min(6, maxRange - 1));
      if (roll < 0.62) {
        right = Math.min(maxRange, left + delta);
        if (right === left) left = Math.max(1, left - delta);
      } else {
        right = Math.max(1, left - delta);
        if (right === left) left = Math.min(maxRange, left + delta);
      }
    }
    const answer = left < right ? '<' : left > right ? '>' : '=';
    return {
      type: 'compare',
      left,
      right,
      answer,
      key: `cmp:${left}:${right}`,
      tag: 'Сравнение чисел',
      instruction: 'Какой знак нужно поставить?'
    };
  }

  function generateMissing(maxRange) {
    const variant = randInt(0, 3);
    const minTotal = maxRange >= 20 ? 6 : 4;
    const total = randInt(minTotal, maxRange);
    const part1 = randInt(1, total - 1);
    const part2 = total - part1;

    if (variant === 0) {
      // part1 + ? = total
      return {
        type: 'missing',
        variant: 'add_right',
        a: part1,
        b: null,
        total,
        op: '+',
        answer: part2,
        key: `mis:ar:${part1}:${total}`,
        tag: 'Пропущенное число',
        instruction: 'Какое число спряталось в окошке?'
      };
    }
    if (variant === 1) {
      // ? + part2 = total
      return {
        type: 'missing',
        variant: 'add_left',
        a: null,
        b: part2,
        total,
        op: '+',
        answer: part1,
        key: `mis:al:${part2}:${total}`,
        tag: 'Пропущенное число',
        instruction: 'Какое число спряталось в окошке?'
      };
    }
    if (variant === 2) {
      // total - ? = part2
      return {
        type: 'missing',
        variant: 'sub_right',
        a: total,
        b: null,
        total: part2,
        op: '-',
        answer: part1,
        key: `mis:sr:${total}:${part2}`,
        tag: 'Пропущенное число',
        instruction: 'Какое число вычли?'
      };
    }
    // ? - part1 = part2  (answer = total)
    return {
      type: 'missing',
      variant: 'sub_left',
      a: null,
      b: part1,
      total: part2,
      op: '-',
      answer: total,
      key: `mis:sl:${part1}:${part2}`,
      tag: 'Пропущенное число',
      instruction: 'Из какого числа вычли?'
    };
  }

  function generateColumn(columnRange) {
    const isAdd = Math.random() < 0.55;
    let top, bottom;

    if (columnRange <= 20) {
      if (isAdd) {
        // Примеры до 20 без перехода (например 12 + 5 или 6 + 13)
        const tensNum = randInt(10, 17);
        const onesMax = 19 - tensNum;
        const smallNum = randInt(1, onesMax);
        if (Math.random() < 0.7) {
          top = tensNum;
          bottom = smallNum;
        } else {
          top = smallNum;
          bottom = tensNum;
        }
      } else {
        // Вычитание до 20 без заёма (единицы верхнего >= единицы нижнего)
        top = randInt(12, 19);
        const topOnes = top % 10;
        if (Math.random() < 0.75) {
          bottom = randInt(1, Math.max(1, topOnes));
        } else {
          bottom = 10 + randInt(0, topOnes);
          if (bottom >= top) bottom = 10;
        }
      }
    } else {
      // Уровень до 99
      if (isAdd) {
        top = randInt(12, 78);
        bottom = randInt(11, 99 - top);
      } else {
        top = randInt(25, 98);
        bottom = randInt(11, top - 2);
      }
    }

    const op = isAdd ? '+' : '-';
    const answer = isAdd ? top + bottom : top - bottom;
    const topOnes = top % 10;
    const botOnes = bottom % 10;
    const needsHelper = isAdd ? (topOnes + botOnes >= 10) : (topOnes < botOnes);

    return {
      type: 'column',
      op,
      top,
      bottom,
      answer,
      needsHelper,
      key: `col:${op}:${top}:${bottom}`,
      tag: isAdd ? 'Сложение столбиком' : 'Вычитание столбиком',
      instruction: 'Посчитай столбиком и введи ответ'
    };
  }

  function generateSequence(maxRange) {
    const patterns = maxRange <= 10
      ? [
          { step: 1, len: 5, minStart: 1, maxStart: 6 },
          { step: -1, len: 5, minStart: 5, maxStart: 10 },
          { step: 2, len: 5, minStart: 1, maxStart: 2 }
        ]
      : [
          { step: 1, len: 5, minStart: 1, maxStart: 16 },
          { step: -1, len: 5, minStart: 6, maxStart: 20 },
          { step: 2, len: 5, minStart: 1, maxStart: 12 },
          { step: -2, len: 5, minStart: 10, maxStart: 20 },
          { step: 3, len: 5, minStart: 1, maxStart: 8 },
          { step: 5, len: 4, minStart: 5, maxStart: 5 }
        ];

    const pat = pick(patterns);
    const start = randInt(pat.minStart, pat.maxStart);
    const items = [];
    for (let i = 0; i < pat.len; i++) {
      items.push(start + i * pat.step);
    }

    // При длине 4 пропускаем индекс 1 или 2, чтобы всегда оставались 2 соседних числа с шагом
    const minIdx = pat.len <= 4 ? 1 : 0;
    const maxIdx = pat.len <= 4 ? pat.len - 2 : pat.len - 1;
    const blankIndex = randInt(minIdx, maxIdx);
    const answer = items[blankIndex];

    return {
      type: 'sequence',
      items,
      blankIndex,
      step: pat.step,
      answer,
      key: `seq:${pat.step}:${start}:${blankIndex}`,
      tag: 'Числовой ряд',
      instruction: 'Заполни пустую ячейку по порядку'
    };
  }

  function createTask(mode, settings, stepIndex) {
    let actualMode = mode;
    if (mode === 'mix') {
      const pool = ['add_sub', 'compare', 'missing', 'column', 'sequence'];
      actualMode = pool[stepIndex % pool.length];
    }

    const maxRange = settings.maxRange || 20;
    const columnRange = settings.columnRange || 20;

    for (let attempt = 0; attempt < 16; attempt++) {
      let task;
      if (actualMode === 'add_sub') task = generateAddSub(maxRange);
      else if (actualMode === 'compare') task = generateCompare(maxRange);
      else if (actualMode === 'missing') task = generateMissing(maxRange);
      else if (actualMode === 'sequence') task = generateSequence(maxRange);
      else task = generateColumn(columnRange);

      if (!recentKeys.includes(task.key) || attempt === 15) {
        rememberKey(task.key);
        return task;
      }
    }
    return generateAddSub(maxRange);
  }

  return {
    createTask,
    pick
  };
})();
