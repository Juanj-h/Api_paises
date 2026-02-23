const input = document.getElementById("pais");
const resultado = document.getElementById("resultado");

// Permitir buscar con Enter
input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    buscarPais();
  }
});

async function buscarPais() {

  const pais = input.value.trim();

  if (pais === "") {
    resultado.innerHTML = `<div class="error">⚠️ Escribe un país</div>`;
    return;
  }

  // Mostrar spinner
  resultado.innerHTML = `<div class="spinner"></div>`;

  setTimeout(async () => {

    const url = `https://restcountries.com/v3.1/name/${pais}`;

    try {
      const respuesta = await fetch(url);

      if (!respuesta.ok) {
        throw new Error("No encontrado");
      }

      const datos = await respuesta.json();
      const info = datos[0];

      const moneda = info.currencies
        ? Object.values(info.currencies)[0].name
        : "No disponible";

      resultado.innerHTML = `
        <div class="card">
          <img src="${info.flags.png}" alt="Bandera">
          <h2>${info.name.common}</h2>
          <p>🏙 Capital: ${info.capital ? info.capital[0] : "No disponible"}</p>
          <p>🌎 Continente: ${info.region}</p>
          <p>👥 Población: ${info.population.toLocaleString()}</p>
          <p>💰 Moneda: ${moneda}</p>
        </div>
      `;

    } catch (error) {
      resultado.innerHTML = `
        <div class="error">
          ❌ País no encontrado
        </div>
      `;
    }

  }, 1500); // 1.5 segundos
}