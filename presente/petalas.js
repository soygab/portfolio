// Pétalas soltas pela tela inteira. O mouse sopra as que estão perto, e a carta e as flores soltam mais.
const rato = { x: innerWidth / 2, y: innerHeight / 2, sx: innerWidth / 2, sy: innerHeight / 2, vx: 0, vy: 0 };
let soltas = [], ligadas = false;

const pintaPetala = ([, base, meio, borda, veio]) => tela(x => {
  x.scale(0.8, 0.8); x.translate(0, 53);
  const forma = new Path2D(PETALA), g = x.createLinearGradient(0, 0, 0, -106);
  [[0, base], [0.62, meio], [1.0, borda]].forEach(p => g.addColorStop(...p));
  x.shadowColor = "rgba(75,16,48,.3)"; x.shadowBlur = 5;
  x.fillStyle = g; x.fill(forma); x.shadowColor = "transparent"; x.clip(forma);
  for (let k = 0; k < 16; k++) {
    const l = sorteia(-26, 26);
    x.globalAlpha = sorteia(0.08, 0.25); x.strokeStyle = k % 2 ? "#fff" : veio;
    x.beginPath(); x.moveTo(l * 0.1, 0); x.quadraticCurveTo(l * 1.25, -55, l * 0.25 + 3, -104); x.stroke();
  }
}, 100);
const figurasPetala = [0, 0, 2, 2, 4, 1].map(i => pintaPetala(TONS[i]));

const novaPetala = (x, y, vx, vy, fixa) => ({
  x, y, vx, vy, fixa, figura: figurasPetala[Math.floor(Math.random() * figurasPetala.length)],
  lado: sorteia(34, 66), giro: sorteia(0, 6.3), gira: sorteia(-0.9, 0.9), fase: sorteia(0, 6.3), queda: sorteia(32, 70), idade: 0,
});
const solta = (x, y, n, forca = 170) => {
  if (!ligadas) return;
  for (let i = 0; i < n && soltas.length < 55; i++) {
    const a = sorteia(0, 6.3), f = sorteia(0.3, 1) * forca;
    soltas.push(novaPetala(x, y, Math.cos(a) * f, Math.sin(a) * f - forca * 0.45));
  }
};

const ligaPetalas = () => {
  if (ligadas) return;
  ligadas = true;
  const canvas = $("petalas"), x = canvas.getContext("2d"), dpr = Math.min(devicePixelRatio || 1, 1.5);
  const mede = () => { canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr; };
  mede();
  addEventListener("resize", mede);
  const n = Math.min(14, Math.max(7, innerWidth * innerHeight / 80000));
  for (let i = 0; i < n; i++) soltas.push(novaPetala(sorteia(0, innerWidth), sorteia(-innerHeight * 0.3, innerHeight), 0, 40, true));

  let antes = performance.now(), px = rato.x, py = rato.y, forca = 0.9;
  const quadro = agora => {
    const dt = Math.min(0.05, Math.max(0.001, (agora - antes) / 1000));
    antes = agora;
    const segue = 1 - Math.exp(-7 * dt);
    rato.sx += (rato.x - rato.sx) * segue;
    rato.sy += (rato.y - rato.sy) * segue;
    rato.vx = (rato.sx - px) / dt; rato.vy = (rato.sy - py) / dt;
    px = rato.sx; py = rato.sy;

    // A carta e o buquê se inclinam na direção do mouse.
    const mx = rato.sx / innerWidth * 2 - 1, my = rato.sy / innerHeight * 2 - 1;
    if ($("envelope")) $("envelope").style.transform = `perspective(900px) rotateX(${-my * 16}deg) rotateY(${mx * 20}deg)`;
    else if (scrollY < innerHeight) $("buque").style.translate = `${mx * 16}px ${my * 10}px`;

    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.clearRect(0, 0, innerWidth, innerHeight);
    // Mais transparentes depois da abertura, para não atrapalhar a leitura.
    forca += ((scrollY < innerHeight * 0.6 ? 0.9 : 0.4) - forca) * segue * 0.4;
    const freio = Math.exp(-1.7 * dt);
    soltas = soltas.filter(p => {
      p.idade += dt;
      const dx = p.x - rato.sx, dy = p.y - rato.sy, perto = Math.exp(-(dx * dx + dy * dy) / 26000);
      p.vx = p.vx * freio + (Math.sin(p.idade * 1.1 + p.fase) * 46 + rato.vx * perto * 2.6) * dt;
      p.vy = p.vy * freio + (p.queda * 1.7 + rato.vy * perto * 2.2) * dt;
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.giro += (p.gira + p.vx * 0.006) * dt;
      if (p.y > innerHeight + 50 || p.x < -90 || p.x > innerWidth + 90) {
        if (!p.fixa) return false;
        Object.assign(p, novaPetala(sorteia(0, innerWidth), -50, 0, 30, true));
      }
      x.save();
      x.globalAlpha = forca * Math.min(1, p.idade * 3);
      x.translate(p.x, p.y); x.rotate(p.giro);
      x.scale(0.35 + 0.65 * Math.abs(Math.cos(p.idade * 0.9 + p.fase)), 1); // vira no ar
      x.drawImage(p.figura, -p.lado / 2, -p.lado / 2, p.lado, p.lado);
      x.restore();
      return true;
    });
    requestAnimationFrame(quadro);
  };
  requestAnimationFrame(quadro);
};

let percurso = 0;
addEventListener("pointermove", e => {
  percurso += Math.hypot(e.clientX - rato.x, e.clientY - rato.y);
  rato.x = e.clientX; rato.y = e.clientY;
  const naCarta = e.target.closest?.("#envelope");
  if (percurso > (naCarta ? 90 : 450)) { percurso = 0; solta(rato.x, rato.y, 1, naCarta ? 150 : 50); }
}, { passive: true });
// Entrar na carta ou em uma flor solta um punhado de pétalas (no celular, vale o toque).
addEventListener("pointerover", e => {
  const alvo = e.target.closest?.(".flor, #envelope, #puxar");
  if (alvo && !alvo.contains(e.relatedTarget)) solta(e.clientX, e.clientY, alvo.id === "envelope" ? 7 : 3);
});

ligaPetalas();
