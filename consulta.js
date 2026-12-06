/* Formularios de consulta. Cada envío llega por mail (Web3Forms) y queda registrado en la base del agente
   de inteligencia (Supabase, solo inserción) para priorizarlo y preparar una respuesta preliminar que
   Augusto revisa antes de contestar. */
(function () {
  var SUPABASE_URL = 'https://mekewkezftmxspraomnn.supabase.co/rest/v1/consultas';
  var SUPABASE_KEY = 'sb_publishable_6k66fzBhJRNlLJBd-nnefA_XZQcT-wk';
  var CAMPOS = ['nombre', 'cargo', 'institucion', 'pais', 'sector', 'email', 'servicio', 'necesidad', 'fecha_estimada', 'presupuesto'];

  function registrar(datos) {
    var fila = { pagina: location.pathname };
    CAMPOS.forEach(function (c) { if (datos.get(c)) fila[c] = String(datos.get(c)).slice(0, 4000); });
    return fetch(SUPABASE_URL, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(fila)
    }).catch(function () {});
  }

  document.querySelectorAll('form.form-consulta').forEach(function (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      var btn = form.querySelector('.btn-submit');
      var msg = form.querySelector('.form-msg');
      var datos = new FormData(form);
      if (datos.get('botcheck')) return;
      btn.textContent = 'Enviando...';
      btn.disabled = true;
      try {
        var res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: datos });
        var r = await res.json();
        registrar(datos);
        if (r.success) {
          msg.style.display = 'block';
          form.reset();
          btn.textContent = 'Enviado';
        } else {
          btn.textContent = 'Error, intentá de nuevo';
          btn.disabled = false;
        }
      } catch (err) {
        btn.textContent = 'Error, intentá de nuevo';
        btn.disabled = false;
      }
    });
  });
})();
