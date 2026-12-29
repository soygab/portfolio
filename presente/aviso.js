// Faixa que mostra os erros de edição. Só aparece no seu computador, nunca no site publicado.
const avisa = texto => {
  console.error(texto);
  if (!["", "localhost", "127.0.0.1"].includes(location.hostname)) return;
  let faixa = document.getElementById("aviso");
  if (!faixa) {
    faixa = document.createElement("div");
    faixa.id = "aviso";
    faixa.setAttribute("role", "alert");
    document.body.append(faixa);
  }
  const p = document.createElement("p");
  p.textContent = texto;
  faixa.append(p);
};

addEventListener("error", e => {
  if (!e.message || e.message.includes("CONTEUDO")) return; // foto que falta, ou eco do erro já mostrado
  const arquivo = e.filename.split("/").pop().split("?")[0];
  avisa(arquivo === "conteudo.js"
    ? `Erro no conteudo.js, perto da linha ${e.lineno}. Veja nela e na de cima se falta uma vírgula, uma crase ou uma chave. (${e.message})`
    : `Erro em ${arquivo || "um arquivo"}, linha ${e.lineno}: ${e.message}`);
});
