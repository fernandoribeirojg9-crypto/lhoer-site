/* L’Hoèr — configurações do site. Edite apenas os valores entre aspas. */
window.LHOER = {
  // Dia da inauguração (ano-mês-dia). Até esse dia o site mostra o aviso
  // de inauguração e o formulário; no dia seguinte, tudo isso some sozinho.
  inauguracao: '2027-02-01',

  // URL do formulário de inscrições (Apps Script). Veja formulario/LEIA-ME.txt.
  inscricoesUrl: 'https://script.google.com/macros/s/AKfycbzS9vV7V3m7-D3x8zJTc85gnWBvDiGWImuLSnGsxeb5TkAti4dSxmoOflYLmysn1BB_NA/exec',

  // Telefone/WhatsApp só com números e DDD, ex.: '11912345678'.
  // Deixe vazio para não aparecer no site.
  telefone: ''
};

/* Define a fase do site: 'pre' (antes), 'dia' (dia da inauguração) ou 'aberto'.
   Para conferir cada fase, adicione ?fase=pre, ?fase=dia ou ?fase=aberto ao endereço. */
(function () {
  var c = window.LHOER;
  var inicio = Date.parse(c.inauguracao + 'T00:00:00-03:00');
  var agora = Date.now();
  var fase = agora < inicio ? 'pre' : agora < inicio + 864e5 ? 'dia' : 'aberto';
  try {
    var q = new URLSearchParams(location.search).get('fase');
    if (/^(pre|dia|aberto)$/.test(q)) fase = q;
  } catch (e) {}
  c.inicio = inicio;
  c.fase = fase;
  document.documentElement.setAttribute('data-fase', fase);
})();
