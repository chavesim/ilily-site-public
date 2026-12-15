    (function () {
      var scenarios = {
        agendar: {
          channelTitle: 'WhatsApp · Ateliê Clara',
          timeBadge: '21:14',
          messages: [
            { sender: 'client', text: 'Tem horário para avaliação na quinta à tarde?', time: '21:13' },
            { sender: 'ilily', text: 'Tenho às 15h ou às 16h30. Qual prefere?', time: '21:14' }
          ],
          quickReplies: [
            {
              label: 'Quinta às 15h',
              reply: 'Quero quinta às 15h00, por favor!',
              ililyFollowUp: 'Perfeito! Horário confirmado para quinta-feira às 15h00. Já deixei tudo anotado por aqui.',
              panel: {
                atendimento: { status: 'Confirmado', tone: 'emerald', title: 'Marina Costa', desc: 'WhatsApp · Triagem concluída' },
                agenda: { status: 'Confirmado', tone: 'emerald', title: 'Quinta, 15:00', desc: 'Avaliação presencial · Sala 2' },
                planilha: { status: 'Registrado', tone: 'emerald', title: 'Linha #148 atualizada', desc: 'Nome, telefone e horário salvos' },
                pendencias: { status: 'Sem pendências', tone: 'sage', title: 'Fluxo 100% autônomo', desc: 'Nenhuma ação manual necessária' }
              }
            },
            {
              label: 'Quinta às 16h30',
              reply: 'Pode ser às 16h30 na quinta!',
              ililyFollowUp: 'Combinado! Reservei quinta-feira às 16h30 para você e já enviei o lembrete.',
              panel: {
                atendimento: { status: 'Confirmado', tone: 'emerald', title: 'Marina Costa', desc: 'WhatsApp · Triagem concluída' },
                agenda: { status: 'Confirmado', tone: 'emerald', title: 'Quinta, 16:30', desc: 'Avaliação presencial · Sala 2' },
                planilha: { status: 'Registrado', tone: 'emerald', title: 'Linha #148 atualizada', desc: 'Nome, telefone e horário salvos' },
                pendencias: { status: 'Sem pendências', tone: 'sage', title: 'Fluxo 100% autônomo', desc: 'Nenhuma ação manual necessária' }
              }
            }
          ],
          initialPanel: {
            atendimento: { status: 'Em atendimento', tone: 'sage', title: 'Marina Costa', desc: 'WhatsApp · Escolhendo horário' },
            agenda: { status: 'Consultado', tone: 'sage', title: 'Quinta · 2 vagas', desc: '15:00 e 16:30 disponíveis' },
            planilha: { status: 'Aguardando', tone: 'sage', title: 'Pré-cadastro ativo', desc: 'Aguardando confirmação do horário' },
            pendencias: { status: 'Sem pendências', tone: 'sage', title: 'Fluxo autônomo', desc: 'iLily conduzindo a reserva' }
          }
        },
        duvidas: {
          channelTitle: 'Instagram Direct · Estúdio Luz',
          timeBadge: '19:42',
          messages: [
            { sender: 'client', text: 'Vocês atendem aos sábados e enviam as fotos editadas em quantos dias?', time: '19:41' },
            { sender: 'ilily', text: 'Oi, Rafael! Atendemos aos sábados das 9h às 14h e entregamos a galeria editada em até 5 dias úteis.', time: '19:42' }
          ],
          quickReplies: [
            {
              label: 'Quero ver valores',
              reply: 'Legal! Qual o valor do ensaio corporativo?',
              ililyFollowUp: 'O ensaio corporativo sai por R$ 480 com 15 fotos tratadas. Quer que eu veja um sábado livre?',
              panel: {
                atendimento: { status: 'Respondido', tone: 'emerald', title: 'Rafael Mendes', desc: 'Instagram DM · Dúvida comercial' },
                agenda: { status: 'Consultado', tone: 'sage', title: 'Sábado · 10:00', desc: 'Consulta de horário oferecida ao cliente' },
                planilha: { status: 'Registrado', tone: 'emerald', title: 'Lead #89 registrado', desc: 'Interesse: Ensaio corporativo' },
                pendencias: { status: 'Sem pendências', tone: 'sage', title: 'Fluxo 100% autônomo', desc: 'Tabela de preços enviada' }
              }
            }
          ],
          initialPanel: {
            atendimento: { status: 'Respondido', tone: 'emerald', title: 'Rafael Mendes', desc: 'Instagram DM · Dúvida de prazo' },
            agenda: { status: 'Disponível', tone: 'sage', title: 'Sábados 09h–14h', desc: 'Pronto para oferecer horários' },
            planilha: { status: 'Registrado', tone: 'emerald', title: 'Lead #89 registrado', desc: 'Origem: Instagram Direct' },
            pendencias: { status: 'Sem pendências', tone: 'sage', title: 'Fluxo autônomo', desc: 'Pergunta respondida na hora' }
          }
        },
        pendencia: {
          channelTitle: 'WhatsApp · Ateliê Clara',
          timeBadge: '22:05',
          messages: [
            { sender: 'client', text: 'Preciso de um orçamento personalizado para 12 pessoas no mesmo dia.', time: '22:04' },
            { sender: 'ilily', text: 'Anotei tudo, Camila! Como é um grupo especial, passei seu pedido para nossa equipe montar a proposta amanhã cedo.', time: '22:05' }
          ],
          quickReplies: [
            {
              label: 'Prefiro retorno pela manhã',
              reply: 'Ótimo, podem me chamar amanhã às 9h30!',
              ililyFollowUp: 'Combinado! A equipe vai te chamar amanhã às 9h30 com a proposta pronta.',
              panel: {
                atendimento: { status: 'Registrado', tone: 'emerald', title: 'Camila Duarte', desc: 'WhatsApp · Grupo de 12 pessoas' },
                agenda: { status: 'Bloqueio prévio', tone: 'amber', title: 'Retorno às 09:30', desc: 'Lembrete criado para a equipe' },
                planilha: { status: 'Registrado', tone: 'emerald', title: 'Linha #149 atualizada', desc: 'Orçamento especial · 12 vagas' },
                pendencias: { status: 'Aguardando equipe', tone: 'amber', title: 'Proposta personalizada', desc: 'Atribuída à equipe · Prazo 09:30' }
              }
            }
          ],
          initialPanel: {
            atendimento: { status: 'Registrado', tone: 'emerald', title: 'Camila Duarte', desc: 'WhatsApp · Pedido complexo' },
            agenda: { status: 'Em análise', tone: 'sage', title: 'Reserva em grupo', desc: 'Depende de confirmação da equipe' },
            planilha: { status: 'Registrado', tone: 'emerald', title: 'Linha #149 atualizada', desc: 'Contexto completo anexado' },
            pendencias: { status: 'Aguardando equipe', tone: 'amber', title: 'Orçamento 12 pessoas', desc: 'Tarefa aberta com prioridade' }
          }
        }
      };

      var chatBox = document.getElementById('sim-chat-messages');
      var quickBox = document.getElementById('sim-quick-replies');
      var channelTitle = document.getElementById('chat-channel-title');
      var timeBadge = document.getElementById('chat-time-badge');
      var tabButtons = document.querySelectorAll('.sim-tab');
      var resetButton = document.getElementById('sim-reset');
      var simResult = document.getElementById('sim-result');
      var currentScenario;

      function applyBadgeTone(el, tone) {
        el.classList.remove('bg-botanical-emerald', 'text-on-botanical-emerald', 'bg-warm-nectar', 'text-on-warm-nectar', 'bg-sage-dew', 'text-on-sage-dew');
        if (tone === 'emerald') {
          el.classList.add('bg-botanical-emerald', 'text-on-botanical-emerald');
        } else if (tone === 'amber') {
          el.classList.add('bg-warm-nectar', 'text-on-warm-nectar');
        } else {
          el.classList.add('bg-sage-dew', 'text-on-sage-dew');
        }
      }

      function updatePanel(panelData) {
        ['atendimento', 'agenda', 'planilha', 'pendencias'].forEach(function (key) {
          var item = panelData[key];
          var statusEl = document.getElementById('tile-' + key + '-status');
          var titleEl = document.getElementById('tile-' + key + '-title');
          var descEl = document.getElementById('tile-' + key + '-desc');
          if (statusEl && titleEl && descEl && item) {
            statusEl.textContent = item.status;
            applyBadgeTone(statusEl, item.tone);
            titleEl.textContent = item.title;
            descEl.textContent = item.desc;
          }
        });
      }

      function appendMessage(sender, text, time) {
        var wrapper = document.createElement('div');
        wrapper.className = sender === 'ilily'
          ? 'self-end max-w-[85%] rounded-2xl bg-dark-surface text-dark-on-surface px-md py-3 flex flex-col gap-1'
          : 'self-start max-w-[85%] rounded-2xl bg-light-surface-container border border-light-outline text-light-on-surface px-md py-3 flex flex-col gap-1';

        var p = document.createElement('p');
        p.className = 'font-body text-body-md';
        p.setAttribute('data-design-text-token', 'body-md');
        p.textContent = text;

        var meta = document.createElement('span');
        meta.className = sender === 'ilily'
          ? 'font-label text-label-md text-dark-on-surface-variant self-end tabular-nums'
          : 'font-label text-label-md text-light-on-surface-variant self-end tabular-nums';
        meta.textContent = time;

        wrapper.appendChild(p);
        wrapper.appendChild(meta);
        chatBox.appendChild(wrapper);
      }

      function renderScenario(key) {
        var data = scenarios[key];
        if (!data) return;

        currentScenario = key;
        resetButton.hidden = true;
        simResult.textContent = '';
        channelTitle.textContent = data.channelTitle;
        timeBadge.textContent = data.timeBadge;
        chatBox.innerHTML = '';
        data.messages.forEach(function (m) {
          appendMessage(m.sender, m.text, m.time);
        });

        updatePanel(data.initialPanel);

        quickBox.innerHTML = '';
        data.quickReplies.forEach(function (qr) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'rounded-full bg-sage-dew text-on-sage-dew border border-light-outline px-md py-1.5 font-label text-label-md hover:bg-botanical-linen transition-colors duration-state-change ease-state-change';
          btn.textContent = qr.label;
          btn.addEventListener('click', function () {
            appendMessage('client', qr.reply, 'Agora');
            appendMessage('ilily', qr.ililyFollowUp, 'Agora');
            updatePanel(qr.panel);
            quickBox.querySelectorAll('button').forEach(function (replyButton) {
              replyButton.disabled = true;
              replyButton.classList.add('opacity-50', 'cursor-default');
            });
            var result = { agendar: qr.panel.agenda.title, duvidas: qr.panel.atendimento.desc, pendencia: qr.panel.pendencias.title };
            simResult.textContent = 'Painel atualizado. ' + result[key] + '.';
            resetButton.hidden = false;
            resetButton.focus({ preventScroll: true });
            if (resetButton.getBoundingClientRect().bottom > window.innerHeight) {
              resetButton.scrollIntoView({ block: 'center' });
            }
          });
          quickBox.appendChild(btn);
        });
      }

      tabButtons.forEach(function (tab) {
        tab.addEventListener('click', function () {
          tabButtons.forEach(function (t) {
            t.setAttribute('aria-pressed', 'false');
            t.classList.remove('bg-light-primary', 'text-light-on-primary');
            t.classList.add('text-light-on-surface-variant');
          });
          tab.setAttribute('aria-pressed', 'true');
          tab.classList.add('bg-light-primary', 'text-light-on-primary');
          tab.classList.remove('text-light-on-surface-variant');
          renderScenario(tab.getAttribute('data-scenario'));
        });
      });

      resetButton.addEventListener('click', function () {
        renderScenario(currentScenario);
        quickBox.querySelector('button').focus();
      });

      renderScenario('agendar');
    })();

// Reserve the video dimensions in CSS and fetch each poster near its section.
(function () {
  const videos = document.querySelectorAll('video[data-poster]');
  function showPoster(video) {
    if (video.paused && !video.currentTime) video.poster = video.dataset.poster;
  }
  if (!('IntersectionObserver' in window)) return videos.forEach(showPoster);
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      showPoster(entry.target);
      observer.unobserve(entry.target);
    });
  }, {rootMargin: '480px 0px'});
  videos.forEach(video => observer.observe(video));
})();
