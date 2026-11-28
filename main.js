const pizzas = [
  { nome: "Margherita", descricao: "Molho de tomate pelado, muçarela de búfala, manjericão fresco e azeite.", tags: ["vegetariana"] },
  { nome: "Marinara", descricao: "Molho de tomate, alho, orégano e azeite extravirgem. Sem queijo, pura tradição.", tags: ["vegetariana"] },
  { nome: "Quattro Formaggi", descricao: "Muçarela, gorgonzola, parmesão e provolone sobre molho branco.", tags: ["vegetariana"] },
  { nome: "Calabresa Rustica", descricao: "Calabresa artesanal, cebola roxa, muçarela e orégano.", tags: [] },
  { nome: "Prosciutto e Rucola", descricao: "Muçarela, presunto cru, rúcula fresca e lascas de parmesão.", tags: [] },
  { nome: "Funghi", descricao: "Mix de cogumelos salteados, muçarela, tomilho e um toque de trufa.", tags: ["vegetariana"] },
  { nome: "Napolitana", descricao: "Tomate fatiado, muçarela, parmesão, alho dourado e manjericão.", tags: ["vegetariana"] },
  { nome: "Diavola", descricao: "Salame picante, muçarela, pimenta calabresa e azeite.", tags: [] },
  { nome: "Pesto e Burrata", descricao: "Molho pesto, burrata cremosa, tomate seco e folhas de manjericão.", tags: ["vegetariana"] },
  { nome: "Horta Mediterrânea", descricao: "Abobrinha, berinjela, pimentão assado, muçarela e orégano.", tags: ["vegetariana"] },
  { nome: "Nutella e Morango", descricao: "Opção doce com creme de avelã e morangos frescos.", tags: ["vegetariana", "doce"] },
  { nome: "Romeu e Julieta", descricao: "Opção doce com muçarela e goiabada cremosa.", tags: ["vegetariana", "doce"] },
  { nome: "Banana com Canela", descricao: "Opção doce com banana, canela e açúcar caramelizado.", tags: ["vegetariana", "doce"] },
];

const bebidas = [
  { nome: "Refrigerantes", descricao: "Cola, guaraná e limão. Lata 350 ml ou garrafa 2 L.", tags: [] },
  { nome: "Água Mineral", descricao: "Com ou sem gás, garrafa 500 ml.", tags: [] },
  { nome: "Limonata Italiana", descricao: "Limão siciliano, hortelã e água com gás.", tags: [] },
  { nome: "Suco Natural", descricao: "Laranja, maracujá ou abacaxi com hortelã.", tags: [] },
  { nome: "Vinho Tinto da Casa", descricao: "Taça ou garrafa. Seleção italiana.", tags: [] },
  { nome: "Cerveja Artesanal", descricao: "Pilsen ou IPA, long neck 355 ml.", tags: [] },
  { nome: "Chá Gelado de Pêssego", descricao: "Chá preto, pêssego e gelo. Jarra ou copo.", tags: [] },
  { nome: "Café Espresso", descricao: "Café curto e encorpado, ideal depois da pizza.", tags: [] },
];

const combos = [
  { nome: "Combo Individual", descricao: "1 pizza média à sua escolha + 1 refrigerante lata.", tags: [] },
  { nome: "Combo Casal", descricao: "1 pizza grande + 2 bebidas + 1 pizza doce pequena de sobremesa.", tags: [] },
  { nome: "Combo Família", descricao: "2 pizzas grandes + refrigerante 2 L + 1 pizza doce média.", tags: [] },
  { nome: "Combo Amigos", descricao: "3 pizzas médias de sabores diferentes + 3 bebidas.", tags: [] },
  { nome: "Combo Executivo", descricao: "1 pizza individual + 1 suco natural.", tags: [] },
];

const categorias = { pizzas, bebidas, combos };

const botaoTema = document.querySelector("#theme-toggle");
const botaoMenu = document.querySelector("#menu-toggle");
const listaMenu = document.querySelector("#menu-links");
const barraMenu = document.querySelector(".menu-header");
const botaoTopo = document.querySelector("#voltar-topo");

const abas = document.querySelectorAll(".tab");
const botoesFiltro = document.querySelectorAll(".filtro");
const grupoFiltros = document.querySelector("#filtros");
const campoBusca = document.querySelector("#busca-cardapio");
const contadorCardapio = document.querySelector("#cardapio-contador");
const avisoCardapio = document.querySelector("#cardapio-vazio");

const fotos = document.querySelectorAll(".galeria-item");
const lightbox = document.querySelector("#lightbox");

const linkWhatsapp = document.querySelector("#whatsapp");
const statusAberto = document.querySelector("#status-aberto");

const formCadastro = document.querySelector("#form-cadastro");

let categoriaAtual = "pizzas";
let filtrosAtivos = [];
let fotoAtual = 0;

const numeroWhatsapp = "5543999990000";
const mensagemWhatsapp = "Olá! Gostaria de fazer um pedido na All'Italiana.";

const horarios = {
  0: [17 * 60, 23 * 60],
  1: null,
  2: [18 * 60, 23 * 60],
  3: [18 * 60, 23 * 60],
  4: [18 * 60, 23 * 60],
  5: [18 * 60, 24 * 60],
  6: [18 * 60, 24 * 60],
};

function atualizarBotaoTema() {
  const escuro = document.documentElement.getAttribute("data-theme") === "dark";
  botaoTema.textContent = escuro ? "\u2600" : "\u263E";
  botaoTema.setAttribute("aria-label", escuro ? "Ativar modo claro" : "Ativar modo escuro");
}

function abrirFecharMenu(abrir) {
  listaMenu.classList.toggle("open", abrir);
  botaoMenu.classList.toggle("aberto", abrir);
  botaoMenu.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
}

function tirarAcentos(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function criarCartao(item) {
  const li = document.createElement("li");
  li.className = "menu-item";

  const titulo = document.createElement("h4");
  titulo.textContent = item.nome;

  const texto = document.createElement("p");
  texto.textContent = item.descricao;

  li.append(titulo, texto);
  return li;
}

function mostrarCardapio() {
  const termo = tirarAcentos(campoBusca.value.trim());

  const itens = categorias[categoriaAtual].filter((item) => {
    const achouBusca = tirarAcentos(item.nome + " " + item.descricao).includes(termo);
    const achouFiltros = filtrosAtivos.every((filtro) => item.tags.includes(filtro));
    return achouBusca && achouFiltros;
  });

  const lista = document.querySelector("#" + categoriaAtual + " .menu-list");
  lista.replaceChildren(...itens.map(criarCartao));

  avisoCardapio.hidden = itens.length > 0;

  if (itens.length === 0) {
    contadorCardapio.textContent = "";
  } else {
    contadorCardapio.textContent = itens.length + (itens.length === 1 ? " item exibido" : " itens exibidos");
  }
}

function trocarCategoria(nome) {
  categoriaAtual = nome;

  document.querySelectorAll(".menu-group").forEach((grupo) => {
    grupo.classList.toggle("active", grupo.id === nome);
  });

  abas.forEach((aba) => {
    aba.classList.toggle("active", aba.getAttribute("href") === "#" + nome);
  });

  grupoFiltros.hidden = nome !== "pizzas";

  if (nome !== "pizzas") {
    filtrosAtivos = [];
    botoesFiltro.forEach((botao) => botao.classList.remove("ativo"));
  }

  mostrarCardapio();
}

function mostrarFoto(indice) {
  fotoAtual = (indice + fotos.length) % fotos.length;

  const imagem = fotos[fotoAtual].querySelector("img");
  lightbox.querySelector(".lightbox-img").src = imagem.src;
  lightbox.querySelector(".lightbox-img").alt = imagem.alt;
  lightbox.querySelector(".lightbox-legenda").textContent =
    fotoAtual + 1 + " de " + fotos.length + " - " + imagem.alt;
}

function abrirLightbox(indice) {
  mostrarFoto(indice);
  lightbox.hidden = false;
  document.body.classList.add("sem-rolagem");
  lightbox.querySelector(".lightbox-fechar").focus();
}

function fecharLightbox() {
  lightbox.hidden = true;
  document.body.classList.remove("sem-rolagem");
  fotos[fotoAtual].focus();
}

function estaAberto() {
  const agora = new Date();
  const minutos = agora.getHours() * 60 + agora.getMinutes();
  const dia = agora.getDay();

  const hoje = horarios[dia];
  if (hoje && minutos >= hoje[0] && minutos < hoje[1]) {
    return true;
  }

  const ontem = horarios[(dia + 6) % 7];
  if (ontem && ontem[1] > 24 * 60 && minutos < ontem[1] - 24 * 60) {
    return true;
  }

  return false;
}

function atualizarStatus() {
  const aberto = estaAberto();
  statusAberto.textContent = aberto ? "Aberto agora" : "Fechado";
  statusAberto.classList.toggle("aberto", aberto);
  statusAberto.classList.toggle("fechado", !aberto);
}

atualizarBotaoTema();

botaoTema.addEventListener("click", () => {
  const atual = document.documentElement.getAttribute("data-theme");
  const novo = atual === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", novo);
  localStorage.setItem("tema", novo);
  atualizarBotaoTema();
});

botaoMenu.addEventListener("click", () => {
  abrirFecharMenu(!listaMenu.classList.contains("open"));
});

listaMenu.addEventListener("click", (evento) => {
  if (evento.target.closest("a")) {
    abrirFecharMenu(false);
  }
});

document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape") {
    abrirFecharMenu(false);
  }
});

window.addEventListener("scroll", () => {
  barraMenu.classList.toggle("scrolled", window.scrollY > 10);
  botaoTopo.classList.toggle("visivel", window.scrollY > 400);
});

botaoTopo.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector("#ano").textContent = new Date().getFullYear();

const linksSecoes = document.querySelectorAll("#menu-links a[href^='#']");

if (linksSecoes.length > 0) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          linksSecoes.forEach((link) => {
            link.classList.toggle("ativo", link.getAttribute("href") === "#" + entrada.target.id);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  linksSecoes.forEach((link) => {
    const secao = document.querySelector(link.getAttribute("href"));
    if (secao) {
      observador.observe(secao);
    }
  });
}

if (campoBusca) {
  abas.forEach((aba) => {
    aba.addEventListener("click", (evento) => {
      evento.preventDefault();
      trocarCategoria(aba.getAttribute("href").slice(1));
    });
  });

  campoBusca.addEventListener("input", mostrarCardapio);

  botoesFiltro.forEach((botao) => {
    botao.addEventListener("click", () => {
      const filtro = botao.dataset.filtro;
      const posicao = filtrosAtivos.indexOf(filtro);

      if (posicao === -1) {
        filtrosAtivos.push(filtro);
      } else {
        filtrosAtivos.splice(posicao, 1);
      }

      botao.classList.toggle("ativo");
      mostrarCardapio();
    });
  });

  trocarCategoria("pizzas");
}

if (lightbox) {
  fotos.forEach((foto, indice) => {
    foto.addEventListener("click", () => abrirLightbox(indice));
  });

  lightbox.querySelector(".lightbox-fechar").addEventListener("click", fecharLightbox);
  lightbox.querySelector(".lightbox-ant").addEventListener("click", () => mostrarFoto(fotoAtual - 1));
  lightbox.querySelector(".lightbox-prox").addEventListener("click", () => mostrarFoto(fotoAtual + 1));

  lightbox.addEventListener("click", (evento) => {
    if (evento.target === lightbox) {
      fecharLightbox();
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (lightbox.hidden) {
      return;
    }
    if (evento.key === "Escape") {
      fecharLightbox();
    } else if (evento.key === "ArrowLeft") {
      mostrarFoto(fotoAtual - 1);
    } else if (evento.key === "ArrowRight") {
      mostrarFoto(fotoAtual + 1);
    }
  });
}

if (linkWhatsapp) {
  linkWhatsapp.href = "https://wa.me/" + numeroWhatsapp + "?text=" + encodeURIComponent(mensagemWhatsapp);
}

if (statusAberto) {
  atualizarStatus();
  setInterval(atualizarStatus, 60000);
}

if (formCadastro) {
  const campoSenha = document.querySelector("#senha");
  const campoConfirmar = document.querySelector("#confirmar-senha");

  function conferirSenhas() {
    const iguais = campoSenha.value === campoConfirmar.value;
    campoConfirmar.setCustomValidity(iguais ? "" : "As senhas não são iguais.");
  }

  campoSenha.addEventListener("input", conferirSenhas);
  campoConfirmar.addEventListener("input", conferirSenhas);
  formCadastro.addEventListener("submit", conferirSenhas);
}
