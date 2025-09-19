// Simula dados de geração em kW
// Mantém histórico para gráfico simples

const solarValueEl = document.getElementById('solar-value');
const windValueEl = document.getElementById('wind-value');
const solarChartEl = document.getElementById('solar-chart');
const windChartEl = document.getElementById('wind-chart');

const maxPoints = 30; // número de pontos no gráfico
const solarData = [];
const windData = [];

// Função para gerar valor aleatório dentro de um intervalo
function randomRange(min, max) {
  return +(Math.random() * (max - min) + min).toFixed(2);
}

// Atualiza os dados e a interface
function updateData() {
  // Simula geração solar entre 0 e 100 kW
  const solar = randomRange(10, 100);
  // Simula geração eólica entre 0 e 150 kW
  const wind = randomRange(20, 150);

  // Atualiza valores
  solarValueEl.textContent = `${solar} kW`;
  windValueEl.textContent = `${wind} kW`;

  // Atualiza histórico
  if (solarData.length >= maxPoints) solarData.shift();
  if (windData.length >= maxPoints) windData.shift();

  solarData.push(solar);
  windData.push(wind);

  drawChart(solarChartEl, solarData, '#f39c12'); // amarelo solar
  drawChart(windChartEl, windData, '#2980b9'); // azul vento
}

// Desenha gráfico simples de linha no elemento div usando canvas
function drawChart(container, data, color) {
  // Limpa container
  container.innerHTML = '';

  const canvas = document.createElement('canvas');
  canvas.width = container.clientWidth;
  canvas.height = container.clientHeight;
  container.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Configurações
  const padding = 20;
  const w = canvas.width - padding * 2;
  const h = canvas.height - padding * 2;

  // Encontra máximo para escala vertical
  const maxVal = Math.max(...data, 150);

  // Desenha eixo Y (linhas horizontais)
  ctx.strokeStyle = '#ddd';
  ctx.lineWidth = 1;
  ctx.font = '10px Arial';
  ctx.fillStyle = '#666';

  for (let i = 0; i <= 5; i++) {
    const y = padding + (h / 5) * i;
    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(padding + w, y);
    ctx.stroke();

    // Label eixo Y
    const label = ((maxVal * (5 - i)) / 5).toFixed(0);
    ctx.fillText(label, 2, y + 3);
  }

  // Desenha linha do gráfico
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();

  data.forEach((val, i) => {
    const x = padding + (w / (maxPoints - 1)) * i;
    const y = padding + h - (val / maxVal) * h;

    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });

  ctx.stroke();

  // Desenha pontos
  ctx.fillStyle = color;
  data.forEach((val, i) => {
    const x = padding + (w / (maxPoints - 1)) * i;
    const y = padding + h - (val / maxVal) * h;
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  });
}

// Atualiza a cada 5 segundos
updateData();
setInterval(updateData, 5000);