// Entrada: o envelope abre, as flores jorram dele até cobrir a tela e se soltam revelando o site.
// As flores são pintadas uma vez em telas pequenas e depois só carimbadas, para rodar bem no celular.
const sorteia = (a, b) => a + Math.random() * (b - a);
const limita = v => Math.min(1, Math.max(0, v));

const tela = (pinta, lado = 300) => {
  const c = document.createElement("canvas");
  c.width = c.height = lado;
  const x = c.getContext("2d");
  x.translate(lado / 2, lado / 2);
  pinta(x);
  return c;
};

const pintaLirio = ([garganta, base, meio, borda, veio]) => tela(x => {
  x.scale(1.28, 1.28 * sorteia(0.84, 1));
  const forma = new Path2D(PETALA), metade = new Path2D(METADE);
  [62, -58, 178, 2, 121, -119].forEach((angulo, i) => {
    x.save();
    x.rotate((angulo + sorteia(-6, 6)) * Math.PI / 180);
    x.scale(i < 3 ? 0.85 : 1.2, sorteia(0.93, 1.02));
    const g = x.createRadialGradient(0, 0, 4, 0, 0, 106);
    [[0, garganta], [0.24, base], [0.6, meio], [1, borda]].forEach(p => g.addColorStop(...p));
    x.shadowColor = "rgba(75,16,48,.45)"; x.shadowBlur = 9; x.shadowOffsetY = 3;
    x.fillStyle = g; x.fill(forma);
    x.shadowColor = "transparent";
    x.clip(forma);
    x.globalAlpha = 0.1; x.fillStyle = veio; x.fill(metade);
    // Pinceladas da base à ponta dão a textura de pintura.
    for (let k = 0; k < 34; k++) {
      const lado = sorteia(-26, 26);
      x.globalAlpha = sorteia(0.05, 0.2);
      x.strokeStyle = k % 2 ? "#fff" : veio;
      x.lineWidth = sorteia(0.5, 2);
      x.beginPath(); x.moveTo(lado * 0.1, 0); x.quadraticCurveTo(lado * 1.25, -55, lado * 0.25 + 3, -104); x.stroke();
    }
    x.globalAlpha = 0.6; x.fillStyle = veio;
    for (let k = 0; k < 11; k++) { x.beginPath(); x.arc(sorteia(-11, 11), sorteia(-54, -20), sorteia(0.7, 1.5), 0, 7); x.fill(); }
    x.restore();
  });
  [-118, -70, -28, 22, 66, 112].forEach(a => {
    x.save(); x.rotate(a * Math.PI / 180);
    const r = sorteia(42, 56);
    x.strokeStyle = "#eef0c4"; x.lineWidth = 2.2;
    x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(6, -r / 2, 0, -r); x.stroke();
    x.fillStyle = "#8c3216"; x.beginPath(); x.ellipse(0, -r, 7.5, 3, 0.3, 0, 7); x.fill();
    x.restore();
  });
});

const pintaPeonia = (escuro, claro) => tela(x => {
  for (let anel = 0; anel < 8; anel++) {
    const r = 134 - anel * 15.5, n = Math.max(4, 10 - anel), giro = sorteia(0, 6);
    for (let i = 0; i < n; i++) {
      x.save();
      x.rotate(giro + i * 2 * Math.PI / n + sorteia(-0.12, 0.12));
      const g = x.createRadialGradient(0, 0, r * 0.35, 0, 0, r);
      g.addColorStop(0, escuro); g.addColorStop(1, claro);
      x.fillStyle = g;
      x.shadowColor = escuro; x.shadowBlur = 8;
      const l = r * sorteia(0.62, 0.78);
      x.beginPath(); x.moveTo(0, 0);
      x.bezierCurveTo(-l, -r * 0.35, -l, -r * 1.02, -r * 0.08, -r * 0.94);
      x.bezierCurveTo(l * 0.4, -r * 1.08, l * 1.1, -r * 0.6, 0, 0);
      x.fill(); x.restore();
    }
  }
});

const pintaHortensia = (escuro, claro) => tela(x => {
  for (let i = 70; i >= 0; i--) {
    const r = 13.5 * Math.sqrt(i);
    x.save();
    x.rotate(i * 2.4); x.translate(r, 0); x.rotate(sorteia(0, 6));
    x.shadowColor = "rgba(75,16,48,.35)"; x.shadowBlur = 4;
    x.fillStyle = i % 3 ? claro : escuro;
    for (let p = 0; p < 4; p++) { x.rotate(Math.PI / 2); x.beginPath(); x.ellipse(0, -9, 8, 9.5, 0, 0, 7); x.fill(); }
    x.fillStyle = "#fff6d8"; x.beginPath(); x.arc(0, 0, 2.6, 0, 7); x.fill();
    x.restore();
  }
});

const TONS = [
  ["#cfdd93", "#d23c77", "#ee8aaa", "#ffe6ec", "#a81f57"],
  ["#c6d58a", "#f8edc9", "#fffaf1", "#ffeeee", "#cdb98a"],
  ["#e8dc8c", "#ee5c4d", "#fb9c84", "#ffe2d4", "#b3362c"],
  ["#c6d58a", "#f8edc9", "#fffdf8", "#fff0f3", "#d9b6a0"],
  ["#c9c978", "#8a1640", "#bd3460", "#ec8ba4", "#4b1030"],
];
let lirios, fundo;
const pintaTudo = () => {
  lirios = [...TONS, ...TONS].map(pintaLirio);
  fundo = [pintaPeonia("#d0557f", "#ffd3de"), pintaPeonia("#ecc49c", "#fffaf0"), pintaPeonia("#e2604f", "#ffcab6"), pintaPeonia("#9d7cc9", "#ecdffc"),
    pintaHortensia("#c79be0", "#e6cff5"), pintaHortensia("#f08aa5", "#fbbccb")];
};

const COBERTA = 4.5, FIM = 7.3; // segundos: tela toda coberta; última flor sumiu
let campo = [], L, A;
const planta = canvas => {
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  L = innerWidth; A = innerHeight;
  canvas.width = L * dpr; canvas.height = A * dpr;
  canvas.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0);
  const raio = Math.hypot(L, A) / 2;
  // Espiral de girassol: espalha por igual, do centro para as bordas.
  const camada = (figuras, n, tamanho, fase, atraso) => Array.from({ length: n }, (_, i) => {
    const r = Math.sqrt((i + 0.5) / n), a = i * 2.39996 + fase;
    return {
      figura: figuras[Math.floor(Math.random() * figuras.length)],
      x: Math.cos(a) * r * raio, y: Math.sin(a) * r * raio,
      lado: raio * Math.sqrt(Math.PI / n) * tamanho * sorteia(0.85, 1.2),
      giro: sorteia(0, 6.3), nasce: atraso + 2.5 * r + sorteia(0, 0.3), sai: sorteia(0, 0.8),
    };
  });
  campo = [...camada(fundo, 95, 2.3, 0, 0.35), ...camada(lirios, 125, 2.5, 1, 0)];
};

const desenha = (x, t) => {
  x.clearRect(0, 0, L, A);
  x.globalAlpha = limita((t - 2.8) / 0.8) * (1 - limita((t - COBERTA) / 0.9));
  x.fillStyle = "#f2a0ae"; x.fillRect(0, 0, L, A);
  for (const f of campo) {
    const u = limita((t - f.nasce) / 1.25) - 1, v = limita((t - COBERTA - f.sai) / 1.9);
    const p = 1 + u ** 5, s = v * v * (3 - 2 * v);
    if (u === -1 || v === 1) continue;
    const cresce = 1 + 2.2 * u ** 3 + 1.2 * u ** 2; // passa um pouco do tamanho e assenta
    const anda = p * (1 + s * 0.45);
    const lado = f.lado * (0.1 + 0.9 * cresce) * (1 - s * 0.4);
    // As flores se afastam e giram de leve perto do mouse.
    let x0 = L / 2 + f.x * anda, y0 = A / 2 + f.y * anda + s * s * A * 0.22;
    const dx = x0 - rato.sx, dy = y0 - rato.sy, perto = Math.exp(-(dx * dx + dy * dy) / 30000);
    x0 += dx * perto * 0.4; y0 += dy * perto * 0.4;
    x.save();
    x.globalAlpha = limita(p * 4) * (1 - s);
    x.translate(x0, y0);
    x.rotate(f.giro + (1 - p) * 1.6 + s * 0.8 + Math.sin(t * 1.3 + f.giro) * 0.07 + perto * 0.45);
    x.drawImage(f.figura, -lado / 2, -lado / 2, lado, lado);
    x.restore();
  }
};

const revela = () => {
  $("entrada").classList.add("coberta");
  document.body.className = "aberto";
  $("site").inert = false;
};
const encerra = () => {
  revela();
  $("entrada").remove();
  document.querySelector("h1").focus({ preventScroll: true });
};

$("selo").innerHTML = lirio([150, 172, 0.42, 0, "branco"], 0);
pintaTudo();

$("envelope").onclick = () => {
  $("envelope").disabled = true;
  $("entrada").classList.add("abrindo");
  const canvas = $("flores"), x = canvas.getContext("2d");
  planta(canvas);
  let inicio;
  const quadro = agora => {
    if (!canvas.isConnected) return;
    inicio ??= agora + 1100; // tempo da aba e da carta
    const t = (agora - inicio) / 1000;
    if (t >= FIM) return encerra();
    if (t >= COBERTA && document.body.className !== "aberto") {
      revela();
      for (let i = 0; i < Math.min(8, L / 100); i++) solta(sorteia(0, L), sorteia(-60, A * 0.7), 1, 120);
    }
    if (t > 0) desenha(x, t);
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
};
