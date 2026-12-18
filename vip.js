(() => {
  const dialog = document.getElementById('vip');
  const levels = [...dialog.querySelectorAll('.vip-levels button')];
  const board = document.getElementById('vip-board');
  // Perfiles y resultados de ejemplo, agrupados por categoría.
  const rankings = [
    [['Rafael Méndez', 1, 18, 2, 1], ['Miguel Rosario', 2, 16, 3, 2], ['Antonio Peña', 3, 14, 5, 2]],
    [['Carlos Batista', 4, 15, 1, 2], ['José Ventura', 5, 13, 3, 2], ['Manuel Cabrera', 6, 12, 5, 1]]
  ];
  function select(level) {
    levels.forEach((button, i) => button.setAttribute('aria-pressed', String(i === level)));
    const list = document.createElement('ol');
    list.setAttribute('aria-label', 'Clasificación VIP ' + (level + 1));
    rankings[level].forEach(([name, photo, wins, losses, draws], i) => {
      const row = document.createElement('li');
      row.innerHTML = `
        <span class="vip-place">${i + 1}.º</span>
        <img src="assets/destacados/galleros-${photo}.jpg" alt="">
        <div><strong>${name}</strong>
          <p>${wins} victorias · ${losses} ${losses === 1 ? 'derrota' : 'derrotas'} · ${draws} ${draws === 1 ? 'empate' : 'empates'}</p>
        </div>`;
      list.append(row);
    });
    board.replaceChildren(list);
  }
  levels.forEach((button, i) => button.addEventListener('click', () => select(i)));
  document.getElementById('open-vip').addEventListener('click', () => {
    select(0);
    dialog.showModal();
    levels[0].focus();
  });
})();
