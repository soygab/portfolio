const $ = id => document.getElementById(id);
const cria = (tag, texto = "", ...filhos) => {
  const e = document.createElement(tag);
  e.textContent = texto;
  e.append(...filhos);
  return e;
};

const imagem = (src, alt, foco = "") => {
  const img = cria("img");
  img.alt = alt;
  img.style.objectPosition = foco;
  img.onerror = () => {
    const aviso = cria("div", `Falta a foto ${src}`);
    aviso.className = "falta";
    (img.closest("button") ?? img).replaceWith(aviso);
  };
  img.src = src;
  return img;
};

const idSpotify = link => link.match(/track[/:](\w+)/)?.[1];
console.assert(idSpotify("https://open.spotify.com/intl-pt/track/4uLU6hMC?si=x") === "4uLU6hMC", "link do Spotify");

const tocador = m => {
  const id = idSpotify(m.spotify ?? "");
  if (id) {
    const f = cria("iframe");
    f.src = `https://open.spotify.com/embed/track/${id}`;
    f.title = `Tocar ${m.titulo}`;
    f.height = 152;
    f.allow = "encrypted-media; autoplay; clipboard-write; fullscreen";
    f.loading = "lazy";
    return f;
  }
  if (m.arquivo) {
    const a = cria("audio");
    a.controls = true;
    a.preload = "none";
    a.src = m.arquivo;
    a.setAttribute("aria-label", `Tocar ${m.titulo}`);
    a.onplay = () => document.querySelectorAll("audio").forEach(o => o !== a && o.pause());
    return a;
  }
  const aviso = cria("div", "Falta o link do Spotify ou o arquivo desta música");
  aviso.className = "falta";
  return aviso;
};

const C = CONTEUDO;

const SVG = "http://www.w3.org/2000/svg";
const desenho = (caixa, conteudo) => {
  const s = document.createElementNS(SVG, "svg");
  s.setAttribute("viewBox", caixa);
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = conteudo;
  return s;
};
const CORES = ["rosa", "coral", "branco"];

document.title = `Feliz aniversário, ${C.nome}`;
document.querySelectorAll("[data-texto]").forEach(e => {
  const nome = e.dataset.texto;
  if (C[nome] === undefined) avisa(`Falta "${nome}" no conteudo.js. O nome antes dos dois-pontos não pode mudar.`);
  e.textContent = C[nome] ?? "";
});

// Se uma parte der erro, ela some e o resto do site continua.
const parte = (lista, secao, monta) => {
  const e = document.querySelector(secao);
  if (Array.isArray(C[lista]) && !C[lista].length) return e.hidden = true;
  try { monta(); } catch (erro) {
    e.hidden = true;
    avisa(`A parte "${lista}" do conteudo.js tem um erro e ficou escondida. (${erro.message})`);
  }
};

parte("historia", ".historia", () => {
  $("historia").append(...C.historia.map((h, i) =>
    cria("li", "", desenho("-110 -110 220 220", lirio([0, 0, 1, i * 25, ["rosa", "branco", "branco", "rosa", "coral"][i % 5]], 0.3)), cria("div", "", ...(h.data ? [cria("p", h.data)] : []), cria("h3", h.titulo), cria("p", h.texto)))));
});

// Memórias: uma máquina de pelúcias. Cada pelúcia que sai traz a próxima memória da lista.
const pelucia = k => {
  const [cor, clara] = [["#c98a5b", "#f3d9bd"], ["#f3a3b8", "#fff0f3"], ["#a98bd6", "#eee4ff"], ["#f6c768", "#fff3d1"], ["#8fb8d8", "#e8f4fc"]][k % 5];
  const orelhas = [
    `<circle cx="-16" cy="-15" r="9"/><circle cx="16" cy="-15" r="9"/>`,
    `<ellipse cx="-9" cy="-30" rx="6.5" ry="17" transform="rotate(-9 -9 -30)"/><ellipse cx="9" cy="-30" rx="6.5" ry="17" transform="rotate(9 9 -30)"/>`,
    `<path d="M-21-6L-19-28L-3-18ZM21-6L19-28L3-18Z" stroke="${cor}" stroke-width="4" stroke-linejoin="round"/>`,
    `<ellipse cx="-21" cy="0" rx="7" ry="15" transform="rotate(14 -21 0)"/><ellipse cx="21" cy="0" rx="7" ry="15" transform="rotate(-14 21 0)"/>`,
  ][k % 4];
  return `<g fill="${cor}"><ellipse cx="-20" cy="29" rx="7" ry="11" transform="rotate(35 -20 29)"/><ellipse cx="20" cy="29" rx="7" ry="11" transform="rotate(-35 20 29)"/>
    <ellipse cy="33" rx="19" ry="18"/><circle cx="-12" cy="47" r="8"/><circle cx="12" cy="47" r="8"/>${k % 4 === 3 ? "" : orelhas}<circle r="22"/></g>
    <g fill="${clara}"><ellipse cy="35" rx="11" ry="11"/><ellipse cy="8" rx="10" ry="7.5"/></g>${k % 4 === 3 ? `<g fill="${cor}" stroke="${clara}">${orelhas}</g>` : ""}
    <g fill="#4b1030"><circle cx="-8" cy="-3" r="2.6"/><circle cx="8" cy="-3" r="2.6"/><ellipse cy="5" rx="3" ry="2.2"/></g><path d="M-4 10Q0 14 4 10" fill="none" stroke="#4b1030" stroke-width="1.6" stroke-linecap="round"/>`;
};
parte("momentos", ".momentos", () => {
  const n = C.momentos.length, ALTO = 178, CALHA = 78;
  const lugar = k => { const fila = Math.floor(k / 4); return [148 + (k % 4) * 54 + (fila % 2) * 18, 336 - fila * 44]; };
  const luzes = Array.from({ length: 12 }, (_, i) => `<circle class="luz" cx="${40 + i * 29.1}" cy="82" r="4" style="--d:${-(i % 3) * 0.4}s"/>`).join("");
  const maquina = desenho("0 0 400 560", `<defs><clipPath id="vidro"><rect x="36" y="100" width="328" height="292" rx="6"/></clipPath></defs>
    <path d="M40 545H80V560H40ZM320 545H360V560H320Z" fill="#4b1030"/>
    <rect x="14" y="14" width="372" height="536" rx="26" fill="#b3204f"/><rect x="28" y="26" width="344" height="46" rx="14" fill="#ffefb8"/>
    <text x="200" y="59" text-anchor="middle" font-size="30" font-weight="600" fill="#b3204f" id="letreiro"></text>${luzes}
    <rect x="36" y="100" width="328" height="292" rx="6" fill="#efe6ff"/>
    <g clip-path="url(#vidro)"><path d="M36 112H364" stroke="#8d6bc7" stroke-width="8"/>
      ${C.momentos.map((_, k) => `<g class="pelucia" style="transform:translate(${lugar(k)[0]}px,${lugar(k)[1]}px)"><g transform="rotate(${(k * 37) % 25 - 12})">${pelucia(k)}</g></g>`).reverse().join("")}
      <path d="M36 318H116V392H36Z" fill="#d8c8f3" opacity=".75"/><path d="M116 314V392" stroke="#8d6bc7" stroke-width="5"/>
      <g id="garra" style="transform:translate(${CALHA}px,${ALTO}px)"><path d="M0-36V-500" stroke="#6b5b7d" stroke-width="4"/><rect x="-13" y="-46" width="26" height="16" rx="5" fill="#4b1030"/>
        <g fill="none" stroke="#6b5b7d" stroke-width="5" stroke-linecap="round"><path class="dedo" style="--v:1" d="M-7-32C-38-24-36 4-17 14"/><path class="dedo" style="--v:-1" d="M7-32C38-24 36 4 17 14"/></g></g>
      <path d="M60 100H110L50 392H0ZM125 100H138L78 392H65Z" fill="#fff" opacity=".28"/></g>
    <rect x="28" y="406" width="344" height="128" rx="14" fill="#8f1f4c"/><rect x="46" y="432" width="96" height="78" rx="10" fill="#4b1030"/><path d="M54 440H134V474H54Z" fill="#fff" opacity=".12"/>`);
  $("maquina").prepend(maquina);
  $("letreiro").textContent = C.letreiroMaquina;
  const garra = $("garra"), bichos = [...maquina.querySelectorAll(".pelucia")].reverse(), botao = $("jogar"), caixa = $("lembranca");
  const vai = (e, x, y, ms, easing = "ease-in-out") => {
    const fim = `translate(${x}px,${y}px)`, a = e.animate({ transform: [getComputedStyle(e).transform, fim] }, { duration: ms, easing });
    e.style.transform = fim;
    return a.finished;
  };
  const espera = ms => new Promise(r => setTimeout(r, ms));
  const mostra = i => {
    const m = C.momentos[i], texto = cria("div", "", cria("h3", m.titulo), cria("p", m.texto));
    if (!bichos.length) texto.append(cria("p", C.fimDaMaquina));
    caixa.replaceChildren(texto);
  };
  let jogadas = 0, pegas = 0;
  const joga = async () => {
    if (garra.dataset.ocupada || !bichos.length) return;
    garra.dataset.ocupada = 1;
    const k = bichos.length - 1, bicho = bichos[k], [x, y] = lugar(k);
    const escapa = ++jogadas === 2; // como na vida real, uma escapa
    await vai(garra, x, ALTO, 700);
    await vai(garra, x, y, 750);
    garra.classList.add("fechada");
    await espera(320);
    if (escapa) {
      await Promise.all([vai(garra, x, ALTO, 800), vai(bicho, x, y - 45, 400).then(() => vai(bicho, x, y, 350, "ease-in"))]);
      caixa.replaceChildren(cria("div", "", cria("h3", C.tituloEscapou), cria("p", C.textoEscapou)));
    } else {
      await Promise.all([vai(garra, x, ALTO, 800), vai(bicho, x, ALTO, 800)]);
      await Promise.all([vai(garra, CALHA, ALTO, 700), vai(bicho, CALHA, ALTO, 700)]);
    }
    garra.classList.remove("fechada");
    if (!escapa) {
      await vai(bicho, CALHA, 460, 550, "ease-in");
      bicho.remove();
      bichos.pop();
      const i = pegas++, lembra = cria("button", "", desenho("-34 -50 68 108", pelucia(k)));
      lembra.type = "button";
      lembra.setAttribute("aria-label", C.momentos[i].titulo);
      lembra.onclick = () => mostra(i);
      $("prateleira").append(lembra);
      mostra(i);
      botao.textContent = pegas < n ? C.botaoJogarDeNovo : C.botaoAcabou;
      botao.disabled = pegas === n;
    }
    caixa.scrollIntoView({ block: "nearest" });
    delete garra.dataset.ocupada;
  };
  botao.onclick = joga;
});

$("retrato").append(imagem(C.fotoDela, C.nome, C.focoDela));
parte("maisSobre", "#mais-sobre", () => $("mais-sobre").append(...C.maisSobre.map(t => cria("p", t))));
parte("ficha", ".ficha", () => $("ficha").append(...C.ficha.flatMap(f => [cria("dt", f.item), cria("dd", f.valor)])));

// Bem-me-quer: uma pétala para cada item de "amo".
parte("amo", ".bemmequer", () => {
  const amo = C.amo, flor = $("puxar").querySelector("svg"), rotulo = $("puxar").querySelector("span");
  flor.innerHTML = amo.map((_, i) => `<g class="solta">${petala(i * 360 / amo.length, Math.min(1.5, 7.5 / amo.length), CORES[i % 2], 0)}</g>`).join("") + estames(0.3);
  $("amo").dataset.vazio = C.amoVazio ?? "";
  const pontos = amo.map(() => cria("span"));
  $("contagem").append(...pontos);
  let tiradas = 0;
  $("puxar").onclick = () => {
    flor.querySelectorAll(".solta")[tiradas].classList.add("caiu");
    pontos[tiradas].classList.add("cheio");
    // a nova fica no topo: no celular o fim da lista sai da tela
    $("amo").prepend(cria("li", "", cria("span", String(tiradas + 1).padStart(2, "0")), cria("p", amo[tiradas++])));
    if (tiradas < amo.length) return;
    $("puxar").disabled = true;
    rotulo.textContent = C.ultimaPetala;
  };
});

parte("fotos", ".fotos", () => {
  const ampliada = $("ampliada");
  $("fotos").append(...C.fotos.map(f => {
    const img = imagem(f.foto, f.legenda, f.foco);
    img.style.transformOrigin = f.foco;
    img.style.scale = f.zoom ?? 1;
    const b = cria("button", "", img);
    b.type = "button";
    b.onclick = () => {
      const img = ampliada.querySelector("img");
      img.src = f.foto;
      img.alt = f.legenda;
      ampliada.querySelector("p").textContent = f.legenda;
      ampliada.showModal();
    };
    return cria("figure", "", b, cria("figcaption", f.legenda));
  }));
  ampliada.onclick = e => { if (e.target === ampliada || e.target.tagName === "BUTTON") ampliada.close(); };
});

parte("musicas", ".musicas", () => {
  $("musicas").append(...C.musicas.map(m =>
    cria("li", "", cria("div", "", cria("h3", m.titulo), cria("p", m.artista), cria("p", m.dedicatoria)), tocador(m))));
});

// Presentes
// shortcut: a palavra e o presente ficam legíveis no código da página; só um servidor esconderia de verdade.
const simples = t => t.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
console.assert(simples(" Lírio ") === "lirio", "palavra secreta");

const caixa = i => {
  const [frente, tampa, fita] = [["#f4725f", "#ff8d78", "#ffefb8"], ["#8d6bc7", "#a98bd6", "#ffd9c7"], ["#8f1f4c", "#b83a68", "#fff7f5"]][i % 3];
  return desenho("0 0 240 250", `
    <g class="surpresa">${lirio([78, 118, 0.5, -24, "rosa"], 0.2)}${lirio([164, 118, 0.5, 24, "coral"], 0.35)}${lirio([120, 84, 0.6, 0, "branco"], 0.5)}</g>
    <path d="M30 120H210V240H30Z" fill="${frente}"/><path d="M106 120H134V240H106Z" fill="${fita}"/>
    <g class="tampa"><path d="M20 90H220V126H20Z" fill="${tampa}"/><path d="M106 90H134V126H106Z" fill="${fita}"/>
      <path d="M120 90C96 44 44 46 52 72C58 92 100 92 120 90C140 92 182 92 188 72C196 46 144 44 120 90Z" fill="none" stroke="${fita}" stroke-width="12" stroke-linejoin="round"/></g>`);
};

// Roleta: sorteia o prêmio primeiro e depois gira até parar nele. Só vale um giro.
// shortcut: recarregar a página libera outro giro; guardar em localStorage se isso incomodar.
const roleta = premios => {
  const n = premios.length, fatia = 360 / n, R = 120;
  const ponto = graus => { const a = (graus - 90) * Math.PI / 180; return `${R * Math.cos(a)} ${R * Math.sin(a)}`; };
  const cores = [["#8f1f4c", "#fff"], ["#ffefb8", "#4b1030"], ["#f4725f", "#4b1030"], ["#efe6ff", "#4b1030"]];
  const roda = desenho("-130 -138 260 270", `<circle r="128" fill="#4b1030"/>
    <g class="roda">${premios.map((p, i) => `<path d="M0 0L${ponto(i * fatia)}A${R} ${R} 0 0 1 ${ponto((i + 1) * fatia)}Z" fill="${cores[i % 4][0]}" stroke="#4b1030"/>
      <text transform="rotate(${(i + 0.5) * fatia - 90})" x="112" dy=".35em" text-anchor="end" font-weight="600" font-size="${Math.min(15, 195 / p.length)}" fill="${cores[i % 4][1]}"></text>`).join("")}</g>
    <circle r="17" fill="#ffefb8" stroke="#4b1030" stroke-width="4"/><path d="M-13-137H13L0-106Z" fill="#ffefb8" stroke="#4b1030" stroke-width="3" stroke-linejoin="round"/>`);
  roda.querySelectorAll("text").forEach((t, i) => { t.textContent = premios[i]; });
  const girar = cria("button", C.botaoRoleta), caixa = cria("div", "", roda, girar);
  caixa.className = "roleta";
  girar.type = "button";
  girar.onclick = async () => {
    girar.disabled = true;
    const k = Math.floor(Math.random() * n), g = roda.querySelector(".roda");
    const fim = `rotate(${360 * 7 - (k + 0.2 + Math.random() * 0.6) * fatia}deg)`;
    const giro = g.animate({ transform: ["rotate(0deg)", fim] }, { duration: 6000, easing: "cubic-bezier(.12, .7, .1, 1)" });
    g.style.transform = fim;
    await giro.finished;
    girar.replaceWith(cria("p", `${C.saiuNaRoleta} ${premios[k]}`));
  };
  return caixa;
};

parte("presentes", ".presentes", () => {
  $("presentes").append(...C.presentes.map((p, i) => {
    const rotulo = cria("span"), botao = cria("button", "", caixa(i), rotulo), lista = cria("ol"), fim = cria("div");
    const li = cria("li", "", botao, lista, fim);
    botao.type = "button";
    lista.setAttribute("aria-live", "polite");
    fim.setAttribute("aria-live", "polite");
    let dadas = 0;
    const atualiza = () => {
      rotulo.textContent = dadas < p.dicas.length ? `Presente ${i + 1}: ver dica ${dadas + 1} de ${p.dicas.length}` : `Abrir o presente ${i + 1}`;
    };
    const abre = () => {
      li.classList.add("aberto");
      botao.disabled = true;
      rotulo.textContent = `Presente ${i + 1}`;
      fim.replaceChildren(cria("p", p.presente));
      if (p.foto) fim.append(imagem(p.foto, p.presente));
      if (p.roleta?.length) fim.append(roleta(p.roleta));
    };
    const pedePalavra = () => {
      const campo = cria("input"), erro = cria("p"), envio = cria("button", "Abrir");
      campo.autocomplete = "off";
      const form = cria("form", "", cria("label", "Palavra secreta ", campo), envio, erro);
      form.onsubmit = e => {
        e.preventDefault();
        if (simples(campo.value) === simples(p.palavra)) abre();
        else erro.textContent = C.palavraErrada;
      };
      fim.replaceChildren(form);
      campo.focus();
    };
    botao.onclick = () => {
      if (dadas < p.dicas.length) {
        lista.append(cria("li", p.dicas[dadas++]));
        botao.firstChild.animate({ transform: ["rotate(0)", "rotate(-7deg)", "rotate(6deg)", "rotate(-4deg)", "rotate(0)"] }, 500);
        atualiza();
      } else if (p.palavra) pedePalavra();
      else abre();
    };
    atualiza();
    return li;
  }));
});

// Declaração: as palavras vão aparecendo como se fossem escritas.
parte("declaracao", ".declaracao", () => {
  $("declaracao").append(...C.declaracao.split(/\n\s*\n/).map(t => {
    const p = cria("p");
    t.split(/(\s+)/).forEach((palavra, i) => {
      const s = cria("span", palavra);
      s.style.setProperty("--d", `${i * 0.05}s`);
      p.append(s);
    });
    return p;
  }));
});

// Cada peça se anima quando entra na tela
const olheiro = new IntersectionObserver(vistos => vistos.forEach(v => {
  if (!v.isIntersecting) return;
  v.target.classList.add("visto");
  olheiro.unobserve(v.target);
}), { threshold: 0.2 });
document.querySelectorAll("#historia li, #maquina, #retrato, #puxar, #fotos figure, #musicas > li, #presentes > li, #declaracao p, #assinatura").forEach((e, i) => {
  e.classList.add("espera");
  e.style.setProperty("--i", i % 3);
  olheiro.observe(e);
});
