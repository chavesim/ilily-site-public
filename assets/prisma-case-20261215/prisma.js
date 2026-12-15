
(() => {
  const by = (id) => document.getElementById('prisma-' + id);
  const request = by('request'), form = by('form'), reset = by('reset');
  const log = by('log'), protocol = by('protocol');
  if (!request || !form || !reset) return;
  let reserved = false;
  request.addEventListener('click', () => {
    request.hidden = true; form.hidden = false;
    log.textContent = 'O RH pediu um admissional. A Unidade Centro tem 14h e 15h disponíveis. A clínica ainda não reservou nenhuma vaga.';
    form.querySelector('input').focus();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const time = new FormData(form).get('horario');
    if (reserved || !['14:00','15:00'].includes(time)) return;
    reserved = true;
    const hour = time.slice(0,2);
    const slot = by(hour);
    slot.textContent = 'Reservado'; slot.classList.add('is-booked');
    log.textContent = 'Agendado às ' + hour + 'h. Seu protocolo é PRS-DEMO-0001.';
    protocol.textContent = 'PRS-DEMO-0001 · Oficina Aurora · ' + hour + 'h';
    form.hidden = true; reset.hidden = false; reset.focus();
  });
  reset.addEventListener('click', () => {
    reserved = false; form.reset(); reset.hidden = true;
    for (const hour of ['14','15']) {
      by(hour).textContent = 'Livre'; by(hour).classList.remove('is-booked');
    }
    log.textContent = 'O RH precisa marcar um exame admissional na Unidade Centro.';
    protocol.textContent = 'Nenhuma vaga reservada.';
    request.hidden = false; request.focus();
  });
})();