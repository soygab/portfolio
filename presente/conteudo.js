// TODOS OS TEXTOS DO SITE FICAM AQUI, na ordem em que aparecem na tela.
//
// COMO EDITAR
//   1. Mude só o que está entre crases: `assim`. Pode usar aspas e pular linha à vontade.
//   2. Não apague as crases nem a vírgula depois delas.
//   3. Para criar um item, copie uma linha inteira da lista e cole embaixo. Para tirar, apague a linha inteira.
//   4. Lista vazia, como  fotos: [],  esconde aquela parte do site.
//   5. Salve (Ctrl+S). Se algo quebrar, uma faixa no topo do site diz a linha. Ctrl+Z desfaz.
//
// O que ainda falta preencher está entre [colchetes].
const CONTEUDO = {
  // ============================================================
  // 1. ABERTURA
  // ============================================================
  nome: `Isabelly`, // aparece na aba do navegador
  tituloAbertura: `Feliz aniversário, mi amore!`,
  mensagemAbertura: ``,
  botaoComecar: `Começar`,

  // ============================================================
  // 2. NOSSA HISTÓRIA
  // Cada linha ocupa uma tela inteira: título curto, uma ou duas frases.
  // Para pôr uma data em cima do título, acrescente  data: `...`,  na linha.
  // ============================================================
  tituloHistoria: `Nossa história`,
  historia: [
    { titulo: `Estressada e encrenqueira.`, texto: `Foi a primeira coisa que pensei quando te vi no Tony. Continuo achando. Só que agora eu gosto.` },
    { titulo: `Era só zoeira.`, texto: `Você me enchia o saco, eu enchia o seu. Eu tinha certeza de que não ia dar em nada. Péssimo palpite.` },
    { titulo: `Hora do almoço.`, texto: `O primeiro beijo foi assim, no intervalo do serviço. Voltei pro trabalho com cara de quem não tinha feito nada e não consegui pensar em mais nada o resto do dia.` },
    { titulo: `As fugidas.`, texto: `Depois disso todo intervalo virou missão. Cinco minutinhos aqui, uma desculpa ali, e a gente fingindo muito mal que era só coincidência.` },
    { titulo: `De noite era outra história.`, texto: `Rua escura sinistra, lanche fora de hora, volta pra casa tarde demais e aquela vontade de esticar só mais um pouquinho.` },
    { titulo: `Idas e vindas.`, texto: `Teve briga, teve sumiço, teve vez que achei que tinha acabado. E mesmo nas piores, nunca consegui te tirar da cabeça.` },
    { titulo: `Férias sem você.`, texto: `Era pra ser descanso. Passei metade do tempo no celular esperando resposta e a outra metade contando os dias pra voltar ao seu lado.` },
    { titulo: `Depois disso grudou.`, texto: `Virou praia, chalé, cinema, dias agarrados e uma quantidade preocupante de lanche.` },
    { titulo: `As besteiras.`, texto: `Piada interna que ninguém entende, apelido ridículo, implicância de graça e crise de riso por nada. É a minha parte favorita.` },
    { titulo: `Saí do Tony. De você, não.`, texto: `Troquei de emprego e perdi a colega de trabalho. Mas fiquei com a melhor parte.` },
    { titulo: `21 anos.`, texto: `Feliz aniversário, meu neném grande.` },
  ],

  // ============================================================
  // 3. MÁQUINA DE PELÚCIAS
  // Cada memória é uma pelúcia, e sai nesta ordem. Cabem de 6 a 12.
  // ============================================================
  tituloMaquina: `Pega uma memória`,
  textoMaquina: `Você sabe quanto eu já gastei nessas máquinas. Esta é de graça, e cada pelúcia guarda uma coisa nossa.`,
  letreiroMaquina: `Só mais uma ficha`, // até umas 20 letras
  botaoJogar: `Jogar`,
  botaoJogarDeNovo: `Mais uma`,
  botaoAcabou: `Zerou!`,
  // Na segunda jogada a pelúcia sempre escapa, e aparece isto:
  tituloEscapou: `Quase!`,
  textoEscapou: `Eu disse que era de graça, não que era fácil. Tenta de novo.`,
  momentos: [
    { titulo: `A viagem para praia juntos`, texto: `Tudo planejado de última hora e de forma inesperada, mas será um dia que sempre lembrarei.` },
    { titulo: `A primeira vez na sua casa`, texto: `Seria cômico se não fosse trágico, pelo menos arranquei risada com a flexão.` },
    { titulo: `O chalé em Penedo`, texto: `Repetiria fácil todos os finais de semana, mesmo carregando tudo e andando pra caçar ovo.` },
    { titulo: `O primeiro "eu te amo".`, texto: `Algo que parece simples, porém com significado enorme pra mim.` },
    { titulo: `Conhecer a sua família`, texto: `Estava só um pouco nervoso, mas acho que deu bom.` },
    { titulo: `Primeiro dia dos namorados`, texto: `Acho que esse ainda não conta, mas o suspense pra falar os presentes foi legal.` },
    { titulo: `Todas sonecas, filmes e lanches`, texto: `Já perdi a conta, porém não irei enjoar nunca disso.` },
    { titulo: `A pulseira com os seus olhos`, texto: `O primeiro presente que você me deu. Estragou, mas mesmo assim continua guardada.` },
    { titulo: `A nossa família`, texto: `Toda de pelúcia até eu comprar um golden. Prefiro não somar quanto deixei nessas máquinas.` },
    { titulo: `As próximas`, texto: `Esta pelúcia ainda está vazia. Quero encher de viagem, de conquista sua, de conquista minha e de foto tremida. Tudo com você do lado.` },
  ],
  fimDaMaquina: `Você zerou a máquina. A nossa lista, nem perto.`,

  // ============================================================
  // 4. SOBRE ELA
  // ============================================================
  tituloSobre: `Sobre você`,
  textoSobre: `Primeiro vem a cara de brava. Depois a gente descobre o resto, e aí já era.`,
  // Parágrafos que vêm embaixo do texto acima. Lista vazia, []  , esconde.
  maisSobre: [
    `Quem te vê de longe acha que você vai brigar com o mundo. Quem chega perto descobre que você ri alto, faz piada ruim de propósito e implica só com quem gosta. Eu sou prova viva disso.`,
    `Você é teimosa, fala o que pensa e não leva desaforo pra casa. E é exatamente isso que me faz confiar em você de olho fechado: quando você diz que gosta, é porque gosta mesmo.`,
    `E quando ninguém está olhando, a encrenqueira some e sobra uma pessoa carinhosa, cheia de manha, que quer colo, lanche e cochilo. Nessa ordem.`,
  ],
  // Uma ficha de brincadeira. Cada linha: o que é, e a resposta.
  tituloFicha: `Ficha técnica`,
  ficha: [
    { item: `Nível de brabeza`, valor: `Alto. Recomenda-se não acordar.` },
    { item: `Nível de carinho`, valor: `Escondido, mas infinito.` },
    { item: `Combustível`, valor: `Lanche e cochilo.` },
    { item: `Ponto fraco`, valor: `Apertar o bochechão. Por sua conta e risco.` },
    { item: `Superpoder`, valor: `Ganhar qualquer discussão só com o olhar.` },
    { item: `Modo de uso`, valor: `Paciência, comida e muito carinho.` },
  ],
  fotoDela: `fotos/ela.webp`,
  focoDela: `50% 65%`, // parte da foto que aparece: horizontal e vertical
  sobrelinhaAmo: `Bem me quer, muito me quer`, // linha pequena em cima do título
  tituloAmo: `O que eu amo em você`,
  botaoPetala: `Puxe uma pétala`,
  // Cada linha vira uma pétala do lírio. Fica melhor com 6 a 9.
  amo: [
    `O sorriso. Com ele você consegue o que quiser de mim.`,
    `O humor meio quebrado. Preocupante é eu achar graça.`,
    `A criança perturbada e implicante que tem dentro de você.`,
    `O bochechão. Independente se você não gosta.`,
    `Sua forma de lidar com crianças (exceto quando é criança chata).`,
    `O tanto que você se dedica com oque almeja.`,
    `O carinho. Ninguém desconfia com essa cara.`,
    `A encrenqueira que vira neném quando está comigo.`,
  ],
  amoVazio: `Cada pétala que você puxar vira uma linha aqui.`,
  ultimaPetala: `E isso não é nem um terço se equiparado ao que você me transmite.`,

  // ============================================================
  // 5. FOTOS
  // Coloque o arquivo na pasta "fotos" e escreva o nome igualzinho, com .jpg, .png ou .webp.
  // "foco" escolhe a parte que aparece no quadro (horizontal vertical) e "zoom" aproxima.
  // Os dois são opcionais. Ao tocar, a foto abre inteira.
  // ============================================================
  tituloFotos: `Nossas fotos`,
  fotos: [
    { foto: `fotos/praia-bico.webp`, legenda: ``, foco: `73% 50%` },
    { foto: `fotos/praia-sorriso.webp`, legenda: ``, foco: `50% 100%` },
    { foto: `fotos/espelho-1.webp`, legenda: ``, foco: `0% 43%`, zoom: 1.7 },
    { foto: `fotos/espelho-2.webp`, legenda: ``, foco: `0% 35%`, zoom: 1.25 },
    { foto: `fotos/espelho-3.webp`, legenda: ``, foco: `50% 90%` },
  ],

  // ============================================================
  // 6. MÚSICAS
  // Em cada música use UM dos dois:
  //   spotify: `link copiado em Compartilhar > Copiar link da música`
  //   arquivo: `musicas/nome.mp3`
  // ============================================================
  tituloMusicas: `Músicas que me lembram você`,
  musicas: [
    { titulo: `Uma Criança Com Seu Olhar`, artista: `Charlie Brown Jr.`, dedicatoria: `É fácil perceber que meu amor é seu.`, spotify: `https://open.spotify.com/intl-pt/track/4C8kAJTejMtjoRFXYrDFkU` },
    { titulo: `Blessed`, artista: `Daniel Caesar`, dedicatoria: `Me sinto abençoado por estar conectado a você.`, spotify: `https://open.spotify.com/intl-pt/track/0KyzXQhY2yzcb1FYCHkZc2` },
    { titulo: `Luz Que Me Traz Paz`, artista: `Maneva`, dedicatoria: `Você é luz.`, spotify: `https://open.spotify.com/intl-pt/track/4fg8WPI8JiVml405WiK9z9` },
  ],

  // ============================================================
  // 7. PRESENTES
  // Cada toque na caixa mostra uma dica. Depois da última, a caixa pede a palavra secreta.
  // Com  palavra: ``  ela abre logo depois das dicas. A foto é opcional.
  // Com  roleta: [ ... ]  aparece uma roleta que gira uma vez. De 4 a 10 prêmios, até umas 20 letras cada.
  // ============================================================
  tituloPresentes: `Seus presentes`,
  textoPresentes: `Cada toque na caixa solta uma dica. Depois da última, ela abre. Tenta adivinhar antes.`,
  palavraErrada: `Não é essa. Tente outra palavra.`,
  botaoRoleta: `Girar`,
  saiuNaRoleta: `Saiu:`, // o prêmio aparece logo depois
  presentes: [
    { dicas: [`É pequeno por fora e grande por dentro.`, `Tem um pouquinho de tudo que me lembra você.`, `Vem fechado, e só abre na sua frente.`], palavra: ``,
      presente: `Uma caixa surpresa, montada por mim com coisinhas escolhidas a dedo. Não adianta perguntar o que tem dentro: abre e descobre.`, foto: `` },
    { dicas: [`Não é uma coisa. É um dia inteiro.`, `Nesse dia, a palavra "não" sai do meu vocabulário.`], palavra: ``,
      presente: `Um dia do sim. Por 24 horas você manda e eu só digo sim: o lugar, a comida, o filme, o passeio, o que quiser comprar. Dentro do razoável. Mais ou menos.`, foto: `` },
    { dicas: [`Esse nem eu sei o que é.`, `Quem decide é a sorte. Reclama com ela.`], palavra: ``, presente: `Gira. A experiência que sair, a gente vive junto.`, foto: ``,
      roleta: [
        `Dia de beleza`,
        `Final de semana em chalé`,
        `Passeio em Paraty`,
        `Excursão`,
        `Acampamento na serrinha`,
        `Corrida de Kart`,
        `Dia na praia`,
        `Sua escolha`,
      ],
    },
  ],

  // ============================================================
  // 8. FINAL
  // Uma linha em branco começa outro parágrafo.
  // ============================================================
  tituloFinal: `Agora falando sério`,
  declaracao: `Por mais que tenha sido algo bobo e simples o que eu fiz aqui,
  tentei de coração demonstrar oque sinto e vejo em você.
  
  Admito que não seja muito fácil lidar comigo, porém saiba que eu te amo muito senhora Isabelly.
  
  E você querendo ou não, ainda vai ter que me aturar por bastante tempo, pois pretendo passar a vida inteira com você,
  construindo nosso futuro, viajando por lugares e países diferentes, criando memórias e compartilhando momentos especiais ao seu lado.
  
  Saiba que sempre estarei te apoiando em qualquer decisão que venha a tomar, sempre te estenderei a mão nos tempos difíceis e sempre serei o primeiro a te aplaudir em todas suas conquistas.
  
  Feliz aniversário meu amor, eu amo você!`,
  assinatura: `Gabriel`,
};
