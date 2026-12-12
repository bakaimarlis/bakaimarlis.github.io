window.MathApp = window.MathApp || {};

window.MathApp.Hints = (function () {
  function makeDots(count, cls) {
    let html = '<div class="hint-group">';
    for (let i = 0; i < count; i++) {
      html += `<span class="dot ${cls}"></span>`;
    }
    html += '</div>';
    return html;
  }

  function renderAddSubHint(task) {
    if (task.op === '+') {
      return `
        <p class="hint-text">Посчитай все кружочки вместе: ${task.a} голубых и ${task.b} жёлтых</p>
        <div class="hint-dots-wrap">
          ${makeDots(task.a, 'a')}
          <span style="font-size:22px;font-weight:900">+</span>
          ${makeDots(task.b, 'b')}
        </div>
      `;
    }
    let dots = '<div class="hint-group">';
    const leftCount = task.a - task.b;
    for (let i = 0; i < task.a; i++) {
      dots += `<span class="dot ${i < leftCount ? 'a' : 'crossed'}"></span>`;
    }
    dots += '</div>';
    return `
      <p class="hint-text">Было ${task.a} кружочков, убрали ${task.b}. Сколько голубых осталось?</p>
      <div class="hint-dots-wrap">${dots}</div>
    `;
  }

  function renderCompareHint(task) {
    return `
      <p class="hint-text">Уголок знака &lt; или &gt; всегда раскрыт в сторону большего числа!</p>
      <div class="hint-dots-wrap">
        ${makeDots(task.left, 'a')}
        <span style="font-size:20px;font-weight:900;color:#ffd166">и</span>
        ${makeDots(task.right, 'b')}
      </div>
    `;
  }

  function renderMissingHint(task) {
    if (task.op === '+') {
      const known = task.a !== null ? task.a : task.b;
      const missing = task.total - known;
      return `
        <p class="hint-text">Всего должно быть ${task.total} кружочков. Уже есть ${known}, сколько не хватает?</p>
        <div class="hint-dots-wrap">
          ${makeDots(known, 'a')}
          ${makeDots(missing, 'target')}
        </div>
      `;
    }
    if (task.variant === 'sub_right') {
      return `
        <p class="hint-text">Было ${task.a}, осталось ${task.total}. Посчитай пустые кружочки, которые убрали!</p>
        <div class="hint-dots-wrap">
          ${makeDots(task.total, 'a')}
          ${makeDots(task.a - task.total, 'crossed')}
        </div>
      `;
    }
    return `
      <p class="hint-text">Чтобы найти большое число в начале, сложи ${task.total} и ${task.b}!</p>
      <div class="hint-dots-wrap">
        ${makeDots(task.total, 'a')}
        <span style="font-size:22px;font-weight:900">+</span>
        ${makeDots(task.b, 'b')}
      </div>
    `;
  }

  function renderColumnHint(task) {
    const topOnes = task.top % 10;
    const botOnes = task.bottom % 10;
    const topTens = Math.floor(task.top / 10);
    const botTens = Math.floor(task.bottom / 10);

    if (task.op === '+') {
      const onesSum = topOnes + botOnes;
      if (onesSum < 10) {
        return `
          <p class="hint-text">1️⃣ Единицы: ${topOnes} + ${botOnes} = ${onesSum} (пишем в правую клеточку)</p>
          <p class="hint-text" style="margin:0">2️⃣ Десятки: ${topTens} + ${botTens} = ${topTens + botTens} (пишем в левую клеточку)</p>
        `;
      }
      return `
        <p class="hint-text">1️⃣ Единицы: ${topOnes} + ${botOnes} = ${onesSum}. Пишем ${onesSum % 10}, а 1 десяток запоминаем (+1)!</p>
        <p class="hint-text" style="margin:0">2️⃣ Десятки: ${topTens} + ${botTens} + 1 = ${topTens + botTens + 1}</p>
      `;
    }
    if (topOnes >= botOnes) {
      return `
        <p class="hint-text">1️⃣ Единицы: ${topOnes} − ${botOnes} = ${topOnes - botOnes} (пишем справа)</p>
        <p class="hint-text" style="margin:0">2️⃣ Десятки: ${topTens} − ${botTens} = ${topTens - botTens} (пишем слева)</p>
      `;
    }
    return `
      <p class="hint-text">1️⃣ ${topOnes} меньше ${botOnes} — занимаем десяток! Считаем: ${10 + topOnes} − ${botOnes} = ${10 + topOnes - botOnes}</p>
      <p class="hint-text" style="margin:0">2️⃣ Из десятков остаётся ${topTens - 1} − ${botTens} = ${topTens - 1 - botTens}</p>
    `;
  }

  function renderSequenceHint(task) {
    const absStep = Math.abs(task.step);
    const dirWord = task.step > 0 ? `увеличиваются на +${absStep}` : `уменьшаются на −${absStep}`;
    if (task.blankIndex > 0) {
      const prev = task.items[task.blankIndex - 1];
      const opSign = task.step > 0 ? '+' : '−';
      return `
        <p class="hint-text">Числа в ряду ${dirWord}.</p>
        <p class="hint-text" style="margin:0">Посчитай: ${prev} ${opSign} ${absStep} = ?</p>
      `;
    }
    const next = task.items[1];
    const revOp = task.step > 0 ? '−' : '+';
    return `
      <p class="hint-text">Числа в ряду ${dirWord}.</p>
      <p class="hint-text" style="margin:0">Перед числом ${next} стоит: ${next} ${revOp} ${absStep} = ?</p>
    `;
  }

  return {
    render(task) {
      if (task.type === 'add_sub') return renderAddSubHint(task);
      if (task.type === 'compare') return renderCompareHint(task);
      if (task.type === 'missing') return renderMissingHint(task);
      if (task.type === 'column') return renderColumnHint(task);
      if (task.type === 'sequence') return renderSequenceHint(task);
      return '';
    }
  };
})();
