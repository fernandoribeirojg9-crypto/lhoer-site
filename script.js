(function () {
  var C = window.LHOER || {};

  function cada(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }

  function formatarTelefone(v) {
    var d = String(v).replace(/\D/g, '').slice(0, 11);
    if (!d) return '';
    if (d.length <= 2) return '(' + d;
    var ddd = '(' + d.slice(0, 2) + ') ', r = d.slice(2);
    if (d.length === 11) return ddd + r[0] + ' ' + r.slice(1, 5) + '-' + r.slice(5);
    if (r.length <= 4) return ddd + r;
    return ddd + r.slice(0, 4) + '-' + r.slice(4);
  }

  // Ano no rodapé
  cada('[data-ano]', function (el) { el.textContent = new Date().getFullYear(); });

  // Contagem até a inauguração
  if (C.inicio) {
    var dias = Math.max(0, Math.ceil((C.inicio - Date.now()) / 864e5));
    cada('[data-dias]', function (el) { el.textContent = dias; });
    cada('[data-dias-label]', function (el) { el.textContent = dias === 1 ? 'dia' : 'dias'; });
    cada('[data-faltam]', function (el) { el.textContent = dias === 1 ? 'falta 1 dia' : 'faltam ' + dias + ' dias'; });
  }

  // Telefone (só aparece se estiver preenchido em config.js)
  var tel = String(C.telefone || '').replace(/\D/g, '');
  cada('[data-telefone]', function (el) {
    if (tel.length < 10) { el.hidden = true; return; }
    var a = el.querySelector('a');
    a.href = 'https://wa.me/55' + tel;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = formatarTelefone(tel);
    el.hidden = false;
  });

  // Formulário de inscrição
  var form = document.getElementById('form-inscricao');
  if (form) {
    var campoTel = form.elements.telefone;
    campoTel.addEventListener('input', function () { campoTel.value = formatarTelefone(campoTel.value); });

    var status = form.querySelector('[data-status]');
    var botao = form.querySelector('button[type="submit"]');
    var textoBotao = botao.textContent;
    var erroPadrao = 'Não foi possível enviar agora. Tente de novo em instantes ou escreva para contato@lhoer.com.';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';

      if (!C.inscricoesUrl) {
        status.textContent = 'As inscrições abrem em instantes. Enquanto isso, escreva para contato@lhoer.com.';
        return;
      }

      botao.disabled = true;
      botao.textContent = 'Enviando…';

      fetch(C.inscricoesUrl, { method: 'POST', body: new URLSearchParams(new FormData(form)) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j.ok) {
            throw new Error(j.erro === 'encerradas'
              ? 'As inscrições para a inauguração estão encerradas.'
              : 'Confira os dados e tente de novo.');
          }
          var primeiro = form.elements.nome.value.trim().split(/\s+/)[0];
          cada('[data-primeiro-nome]', function (el) { el.textContent = primeiro ? ', ' + primeiro : ''; });
          form.hidden = true;
          var ok = document.getElementById('sucesso');
          ok.hidden = false;
          ok.focus();
        })
        .catch(function (err) {
          status.textContent = (err && err.message && !/fetch|json|network/i.test(err.message)) ? err.message : erroPadrao;
          botao.disabled = false;
          botao.textContent = textoBotao;
        });
    });
  }

  // Aviso de privacidade (lembra que foi fechado)
  var aviso = document.getElementById('aviso-lgpd');
  if (aviso) {
    var visto = false;
    try { visto = localStorage.getItem('lhoer-aviso') === '1'; } catch (e) {}
    if (!visto) aviso.hidden = false;
    var fechar = aviso.querySelector('[data-fechar-aviso]');
    fechar.addEventListener('click', function () {
      aviso.hidden = true;
      try { localStorage.setItem('lhoer-aviso', '1'); } catch (e) {}
    });
  }
})();
