document.getElementById('btn').addEventListener('click', () => {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=21.88&longitude=-102.29&daily=temperature_2m_max,temperature_2m_min&timezone=America/Mexico_City')
    .then(res => res.json())
    .then(data => {
      const dias = data.daily.time.slice(0, 3);
      const max = data.daily.temperature_2m_max.slice(0, 3);
      let html = '';

      dias.forEach((dia, i) => {
        html += `
          <div class="card">
            <h4>${dia}</h4>
            <p> Máx: ${max[i]}°C</p>
          </div>`;
      });

      document.getElementById('cards').innerHTML = html;
    })
    .catch(() => {
      document.getElementById('cards').innerHTML = '<p>Error al cargar los datos.</p>';
    });
});