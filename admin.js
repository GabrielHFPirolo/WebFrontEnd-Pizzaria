const chaveUsuarios = "allitaliana_usuarios";

const formAdmin = document.querySelector("#form-admin");
const campoNome = document.querySelector("#admin-nome");
const campoEmail = document.querySelector("#admin-email");
const botaoLimpar = document.querySelector("#btn-limpar");
const botaoExcluirTodos = document.querySelector("#btn-excluir-todos");
const campoPesquisa = document.querySelector("#admin-pesquisa");
const listaUsuarios = document.querySelector("#lista-usuarios");
const avisoVazio = document.querySelector("#lista-vazia");
const contadorUsuarios = document.querySelector("#admin-contador");
const textoMensagem = document.querySelector("#mensagem");

let timerConfirmacao = null;

function lerDados() {
  return JSON.parse(localStorage.getItem(chaveUsuarios)) || { usuarios: [] };
}

function salvarDados(dados) {
  localStorage.setItem(chaveUsuarios, JSON.stringify(dados));
}

function mostrarMensagem(texto, erro) {
  textoMensagem.textContent = texto;
  textoMensagem.classList.toggle("erro", Boolean(erro));
}

function normalizarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function emailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function formatarData(iso) {
  return new Date(iso)
    .toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })
    .replace(",", "");
}

function gerarId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

function criarItemLista(usuario) {
  const li = document.createElement("li");

  const info = document.createElement("div");
  info.className = "usuario-info";

  const data = document.createElement("span");
  data.className = "usuario-data";
  data.textContent = formatarData(usuario.data);

  const nome = document.createElement("span");
  nome.className = "usuario-nome";
  nome.textContent = usuario.nome;

  const email = document.createElement("span");
  email.className = "usuario-email";
  email.textContent = usuario.email;

  info.append(data, nome, email);

  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "btn btn-pequeno";
  botao.textContent = "Excluir";
  botao.setAttribute("aria-label", "Excluir " + usuario.nome);
  botao.addEventListener("click", () => excluirUsuario(usuario.id));

  li.append(info, botao);
  return li;
}

function mostrarLista() {
  const usuarios = lerDados().usuarios;
  const termo = normalizarTexto(campoPesquisa.value.trim());

  const visiveis = usuarios.filter((usuario) => {
    return normalizarTexto(usuario.nome).includes(termo) || normalizarTexto(usuario.email).includes(termo);
  });

  listaUsuarios.replaceChildren(...visiveis.map(criarItemLista));

  if (usuarios.length === 0) {
    avisoVazio.textContent = "Nenhum usuário cadastrado ainda.";
    contadorUsuarios.textContent = "";
  } else {
    avisoVazio.textContent = "Nenhum usuário encontrado para essa pesquisa.";
    contadorUsuarios.textContent = "Mostrando " + visiveis.length + " de " + usuarios.length;
  }

  avisoVazio.hidden = visiveis.length > 0;
  botaoExcluirTodos.disabled = usuarios.length === 0;
}

function cadastrarUsuario(evento) {
  evento.preventDefault();

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();

  if (nome.length < 2) {
    mostrarMensagem("Informe o nome do usuário (mínimo 2 letras).", true);
    campoNome.focus();
    return;
  }

  if (!emailValido(email)) {
    mostrarMensagem("Informe um e-mail válido.", true);
    campoEmail.focus();
    return;
  }

  const dados = lerDados();
  const jaExiste = dados.usuarios.some((usuario) => usuario.email.toLowerCase() === email.toLowerCase());

  if (jaExiste) {
    mostrarMensagem("Este e-mail já está cadastrado.", true);
    campoEmail.focus();
    return;
  }

  dados.usuarios.push({
    id: gerarId(),
    nome: nome,
    email: email,
    data: new Date().toISOString(),
  });
  salvarDados(dados);

  formAdmin.reset();
  campoPesquisa.value = "";
  mostrarLista();
  mostrarMensagem("Usuário cadastrado com sucesso!", false);
}

function limparCampos() {
  formAdmin.reset();
  campoNome.focus();
  mostrarMensagem("", false);
}

function excluirUsuario(id) {
  const dados = lerDados();
  dados.usuarios = dados.usuarios.filter((usuario) => usuario.id !== id);
  salvarDados(dados);
  mostrarLista();
  mostrarMensagem("Usuário excluído.", false);
}

function cancelarConfirmacao() {
  clearTimeout(timerConfirmacao);
  timerConfirmacao = null;
  botaoExcluirTodos.textContent = "Excluir todos";
}

function excluirTodos() {
  if (timerConfirmacao === null) {
    botaoExcluirTodos.textContent = "Clique de novo para confirmar";
    timerConfirmacao = setTimeout(cancelarConfirmacao, 4000);
    return;
  }

  cancelarConfirmacao();
  localStorage.removeItem(chaveUsuarios);
  mostrarLista();
  mostrarMensagem("Todos os usuários foram excluídos.", false);
}

if (formAdmin) {
  formAdmin.addEventListener("submit", cadastrarUsuario);
  botaoLimpar.addEventListener("click", limparCampos);
  botaoExcluirTodos.addEventListener("click", excluirTodos);
  campoPesquisa.addEventListener("input", mostrarLista);
  mostrarLista();
}
