// Desenha o buquê em SVG. A ordem de desenho é de trás para a frente; --d é o atraso da animação.
const NO = [400, 690]; // ponto onde o laço amarra
const PETALA = "M0 0C-9-13-28-38-22-67C-18-85-8-95 4-106C9-92 21-81 23-62C26-38 9-13 0 0Z";
const METADE = "M0 0C2-30-3-70 4-106C9-92 21-81 23-62C26-38 9-13 0 0Z";
const PINTAS = [[-6,-26],[6,-29],[-10,-38],[9,-41],[-4,-40],[-12,-50],[11,-53],[4,-50]]
  .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5"/>`).join("");

const petala = (angulo, largura, cor, d) => `
  <g class="petala" style="--a:${angulo}deg;--w:${largura};--d:${d}s">
    <path d="${PETALA}" fill="url(#${cor})" stroke="#8d2450" stroke-opacity=".28" stroke-width=".8"/>
    <path d="${METADE}" fill="#8d2450" opacity=".1"/>
    <path d="M0-6C2-34-2-68 3-94" fill="none" stroke="${cor === "branco" ? "#b9c97a" : "#a81f57"}" stroke-width="1.8" stroke-linecap="round" opacity=".55"/>
    ${cor !== "branco" ? `<g fill="#8f1747" opacity=".75">${PINTAS}</g>` : ""}
  </g>`;

const estames = d => `<g class="brota" style="--d:${d}s">
  ${[-118, -70, -28, 22, 66, 112].map((a, i) => {
    const r = 44 + (i % 3) * 5;
    return `<g transform="rotate(${a})"><path d="M0 0Q5-${r / 2} 0-${r}" fill="none" stroke="#dbe6b0" stroke-width="2.4"/>
      <ellipse cy="-${r}" rx="7.5" ry="3" fill="#a8481f" transform="rotate(${a / 5} 0-${r})"/></g>`;
  }).join("")}
  <path d="M0 0Q-5 28 5 56" fill="none" stroke="#c3d589" stroke-width="3.2"/><circle cx="5" cy="57" r="4.6" fill="#7b8f3d"/></g>`;

const lirio = ([x, y, s, giro, cor], d) => {
  return `<g transform="translate(${x} ${y}) rotate(${giro}) scale(${s} ${s * 0.88})"><g class="flor">
    ${[62, -58, 178].map((a, j) => petala(a, 0.78, cor, d + j * 0.07)).join("")}
    ${[2, 121, -119].map((a, j) => petala(a, 1.08, cor, d + 0.2 + j * 0.07)).join("")}
    ${estames(d + 0.9)}</g></g>`;
};

const botao = ([x, y, giro], i) => `<g transform="translate(${x} ${y}) rotate(${giro})"><g class="flor"><g class="brota" style="--d:${1.5 + i * 0.2}s">
  <path d="M0 10C-17-8-15-46 0-76C15-46 17-8 0 10Z" fill="#eab4c8"/>
  <path d="M0 10C-5-18-4-48 0-76C15-46 17-8 0 10Z" fill="#d6779c"/>
  <path d="M0 12C-13 0-13-18-9-30C-4-18 4-18 9-30C13-18 13 0 0 12Z" fill="#8fb063"/></g></g></g>`;

const florzinha = ([x, y, s], i) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="flor"><g class="brota" style="--d:${3.4 + i * 0.12}s">
  ${[0, 72, 144, 216, 288].map(a => `<path d="M0 0C-15-9-13-29 0-26C13-29 15-9 0 0Z" fill="#c9b4e6" stroke="#8b6bb8" stroke-width=".7" transform="rotate(${a + i * 17})"/>`).join("")}
  <circle r="5.5" fill="#f3d36b"/></g></g></g>`;

// Mosquitinho: pontinhos brancos em volta da ponta do ramo.
const mosquitinho = ([x, y], i) => `<g transform="translate(${x} ${y})"><g class="brota" style="--d:${2.8 + i * 0.15}s">
  ${Array.from({ length: 13 }, (_, k) => {
    const a = k * 2.4, r = 13 * Math.sqrt(k), px = Math.cos(a) * r, py = Math.sin(a) * r;
    return `<path d="M0 42L${px} ${py}" stroke="#8fb063" stroke-width=".9"/><circle cx="${px}" cy="${py}" r="${4 + (k % 3)}" fill="#fffcfd"/>`;
  }).join("")}</g></g>`;

const haste = ([x, y], i) =>
  `<path class="haste" pathLength="1" style="--d:${(i % 6) * 0.1}s" d="M${400 - (x - 400) * 0.17} 862C${400 - (x - 400) * 0.05} 720 ${400 + (x - 400) * 0.35} 560 ${x} ${y}"/>`;

const folha = ([giro, comp, cor], i) => `<g transform="translate(400 500) rotate(${giro})"><g class="brota" style="--d:${0.9 + i * 0.07}s">
  <path d="M0 0C-34-${comp * 0.35}-24-${comp * 0.75} 6-${comp}C30-${comp * 0.7} 28-${comp * 0.3} 0 0Z" fill="${cor}"/>
  <path d="M0 0Q-4-${comp / 2} 5-${comp * 0.94}" fill="none" stroke="#f0f5dd" stroke-width="1.4" opacity=".55"/></g></g>`;

const LIRIOS = [
  [400, 152, 1, 4, "rosa"], [262, 232, 1, -24, "branco"], [540, 226, 1, 26, "coral"],
  [172, 356, 0.92, -52, "coral"], [630, 350, 0.92, 54, "branco"],
  [322, 380, 1.14, -12, "rosa"], [486, 378, 1.14, 16, "branco"],
];
const BOTOES = [[128, 226, -38], [676, 216, 40], [492, 74, 14]];
const RAMOS = [[208, 118], [606, 108], [78, 316], [724, 310], [318, 56]];
const FLORES = [[402, 268, 1.15], [234, 462, 1.1], [566, 468, 1.1], [404, 478, 1.25], [146, 446, 0.9], [656, 446, 0.9], [330, 262, 0.8]];
const FOLHAS = [-84, -66, -49, -33, -17, 0, 16, 32, 48, 65, 83]
  .map((g, i) => [g, 350 + (i % 3) * 38, ["#4f7f45", "#76a052", "#648f4c"][i % 3]]);

document.getElementById("buque").innerHTML = `
  <defs>
    <radialGradient id="rosa" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="108">
      <stop offset=".04" stop-color="#cfdd93"/><stop offset=".2" stop-color="#d23c77"/><stop offset=".55" stop-color="#e0628f"/><stop offset=".84" stop-color="#f6bfd1"/><stop offset="1" stop-color="#fff3f7"/>
    </radialGradient>
    <radialGradient id="coral" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="108">
      <stop offset=".04" stop-color="#e8dc8c"/><stop offset=".22" stop-color="#ee5c4d"/><stop offset=".58" stop-color="#f98a74"/><stop offset=".86" stop-color="#ffd0bf"/><stop offset="1" stop-color="#fff3ec"/>
    </radialGradient>
    <radialGradient id="branco" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="108">
      <stop offset=".04" stop-color="#b8cc6e"/><stop offset=".3" stop-color="#eff3d6"/><stop offset=".6" stop-color="#fffcfd"/><stop offset="1" stop-color="#fbe3eb"/>
    </radialGradient>
  </defs>
  <path class="papel" style="--g:0deg" d="M112 418L196 336L292 372L400 318L508 372L604 336L688 418L422 690L378 690Z" fill="#a98bd6"/>
  ${[...LIRIOS, ...BOTOES, ...RAMOS].map(haste).join("")}
  ${FOLHAS.map(folha).join("")}
  ${RAMOS.map(mosquitinho).join("")}
  ${BOTOES.map(botao).join("")}
  ${LIRIOS.map((l, i) => lirio(l, 1.7 + i * 0.32)).join("")}
  ${FLORES.map(florzinha).join("")}
  <path class="papel" style="--g:-35deg" d="M112 418Q280 500 486 516L422 690L378 690Z" fill="#c3abea"/>
  <path class="papel" style="--g:35deg" d="M688 418Q520 506 306 520L378 690L422 690Z" fill="#dccdf7"/>
  <path class="papel" style="--g:0deg" d="M380 688L322 806Q362 786 400 804Q440 786 478 806L420 688Z" fill="#c3abea"/>
  <g transform="translate(${NO})"><g class="brota" style="--d:4s" fill="#8f1f4c">
    <path d="M-4 4C-22 40-44 70-62 112L-40 104L-30 122C-18 80 0 44 6 6Z" fill="#6f1238"/><path d="M4 4C22 40 40 66 52 104L32 98L20 116C12 80 2 44-6 6Z" fill="#6f1238"/>
    <path d="M0 0C-30-46-92-48-96-10C-98 28-34 30 0 0Z"/><path d="M0 0C30-46 92-48 96-10C98 28 34 30 0 0Z"/>
    <path d="M0 0C-26-20-62-24-70-8C-66 12-28 10 0 0ZM0 0C26-20 62-24 70-8C66 12 28 10 0 0Z" fill="#8f1f4c"/>
    <rect x="-15" y="-15" width="30" height="30" rx="8" fill="#b83a68"/></g></g>`;
