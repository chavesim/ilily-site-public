// 03 · Pet shop: simulação de banho e tosa. Nomes fictícios, sem rede e sem armazenamento.
(() => {
  const log = document.getElementById('pet-log');
  const ask = document.getElementById('pet-ask');
  const start = document.getElementById('pet-start');
  const options = document.getElementById('pet-options');
  const conflict = document.getElementById('pet-conflict');
  let busyCounter = null;
  const confirmButton = document.getElementById('pet-confirm');
  const status = document.getElementById('pet-status');
  const seeAgenda = document.getElementById('pet-see');
  const restart = document.getElementById('pet-restart');
  const slots = [...document.querySelectorAll('#pet-slots li')];
  const legend = options.querySelector('legend');
  const note = log.firstElementChild;
  let chosen = null;
  let booked = null;

  // Duplo clique/toque: o segundo clique é descartado, mesmo que o layout tenha mudado sob o ponteiro.
  log.closest('.pet-chat').addEventListener('click', e => {
    if (e.detail > 1) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  function say(who, text, time) {
    const bubble = document.createElement('div');
    const p = document.createElement('p');
    const sender = document.createElement('span');
    const meta = document.createElement('small');
    bubble.className = 'pet-msg ' + who;
    sender.className = 'sr-only';
    sender.textContent = who === 'ilily' ? 'iLily: ' : 'Tutor: ';
    p.append(sender, text);
    meta.textContent = time;
    bubble.append(p, meta);
    log.append(bubble);
  }

  function paintAgenda() {
    slots.forEach(li => {
      li.dataset.state = li === booked ? 'new' : li.dataset.pet ? 'busy' : 'free';
      li.querySelector('span').textContent =
        li === booked ? 'Reservado · Paçoca' : li.dataset.pet ? 'Reservado · ' + li.dataset.pet : 'Livre';
    });
  }

  function option(li) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'pet-horario';
    input.addEventListener('change', () => {
      chosen = li;
      conflict.hidden = !!busyCounter;
      confirmButton.setAttribute('aria-disabled', 'false');
      status.textContent = 'Sábado, ' + li.dataset.label + ' selecionado. Ainda não está reservado.';
    });
    label.append(input, 'Sábado, ' + li.dataset.label);
    return label;
  }

  start.addEventListener('click', () => {
    // As opções saem da agenda: horários livres antes do meio-dia.
    const free = slots.filter(li => li.dataset.state === 'free' && li.dataset.time < '12:00').slice(0, 2);
    say('tutor', 'Oi! Tem horário para banho e tosa do Paçoca no sábado de manhã?', '20:41');
    say('ilily', 'Oi, Caio! Olhei a agenda: no sábado de manhã tenho ' + free.map(li => li.dataset.label).join(' ou ') + '. Qual prefere?', '20:41');
    options.replaceChildren(legend, ...free.map(option));
    ask.hidden = true;
    options.hidden = confirmButton.hidden = restart.hidden = false;
    status.textContent = 'Escolha um horário. Nada é reservado antes de você confirmar.';
    options.querySelector('input').focus();
  });

  conflict.addEventListener('click', () => {
    if (!chosen || booked || busyCounter) return;
    busyCounter = chosen;
    busyCounter.dataset.pet = 'Balcão';
    chosen = null;
    paintAgenda();
    const alternatives = slots.filter(li => li.dataset.state === 'free').slice(0, 2);
    options.replaceChildren(legend, ...alternatives.map(option));
    legend.textContent = 'Outros horários livres no sábado';
    conflict.hidden = true;
    confirmButton.setAttribute('aria-disabled', 'true');
    say('ilily', 'O balcão acabou de reservar ' + busyCounter.dataset.label + '. Posso oferecer ' + alternatives.map(li => li.dataset.label).join(' ou ') + '.', '20:42');
    status.textContent = 'O primeiro horário foi ocupado pelo balcão. Escolha outro para confirmar.';
    options.querySelector('input')?.focus();
  });

  confirmButton.addEventListener('click', () => {
    conflict.hidden = true;
    if (booked) return; // clique ou Enter repetido: a reserva já existe e não é duplicada
    if (!chosen) {
      status.textContent = 'Escolha um horário antes de confirmar.';
      return;
    }
    booked = chosen;
    options.disabled = true;
    confirmButton.setAttribute('aria-disabled', 'true');
    confirmButton.textContent = 'Reserva confirmada';
    say('tutor', 'Pode ser às ' + booked.dataset.label + '.', '20:43');
    say('ilily', 'Pronto, Caio! Reservei banho e tosa para o Paçoca no sábado, às ' + booked.dataset.label + '. Até lá!', '20:43');
    paintAgenda();
    status.textContent = 'Reserva confirmada: sábado, ' + booked.dataset.label + ', Paçoca. Agenda atualizada.';
    seeAgenda.hidden = false;
  });

  restart.addEventListener('click', () => {
    if (busyCounter) delete busyCounter.dataset.pet;
    busyCounter = null;
    conflict.hidden = true;
    legend.textContent = 'Horários livres no sábado de manhã';
    chosen = booked = null;
    log.replaceChildren(note);
    options.replaceChildren(legend);
    options.disabled = false;
    options.hidden = confirmButton.hidden = seeAgenda.hidden = restart.hidden = true;
    confirmButton.setAttribute('aria-disabled', 'true');
    confirmButton.textContent = 'Confirmar reserva';
    status.textContent = '';
    paintAgenda();
    ask.hidden = false;
    start.focus();
  });
})();
