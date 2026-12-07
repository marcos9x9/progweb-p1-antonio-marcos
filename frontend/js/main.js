
import { criarStore } from './state/store.js';
import { aviso } from './ui/aviso.js';
import { usuarioService } from './services/usuarioService.js';
import { projetoService } from './services/projetoService.js';
import { renderizarUsuarios } from './ui/usuarioView.js';
import {
  preencherUsuarios,
  renderizarProjetos,
} from './ui/projetoView.js';

const formUsuario = document.querySelector('#form-usuario');
const formProjeto = document.querySelector('#form-projeto');
const listaUsuarios = document.querySelector('#lista-usuarios');
const listaProjetos = document.querySelector('#lista-projetos');
const filtroProjetos = document.querySelector('#filtro-projetos');

const btnSalvarUsuario = document.querySelector('#btn-salvar-usuario');
const btnCancelarUsuario = document.querySelector('#btn-cancelar-usuario');
const btnSalvarProjeto = document.querySelector('#btn-salvar-projeto');
const btnCancelarProjeto = document.querySelector('#btn-cancelar-projeto');

const store = criarStore({
  usuarios: [],
  projetos: [],
  carregandoUsuarios: true,
  carregandoProjetos: true,
  erroUsuarios: '',
  erroProjetos: '',
});

store.assinar((estado) => {
  renderizarUsuarios(
    estado.usuarios,
    estado.carregandoUsuarios,
    estado.erroUsuarios
  );

  preencherUsuarios(estado.usuarios);

  renderizarProjetos(
    estado.projetos,
    estado.usuarios,
    estado.carregandoProjetos,
    estado.erroProjetos
  );
});

function dadosDoFormulario(formulario) {
  return Object.fromEntries(new FormData(formulario));
}

function limparFormularioUsuario() {
  formUsuario.reset();
  formUsuario.elements.namedItem('id').value = '';
  btnSalvarUsuario.textContent = 'Cadastrar usuário';
  btnCancelarUsuario.hidden = true;
}

function limparFormularioProjeto() {
  formProjeto.reset();
  formProjeto.elements.namedItem('id').value = '';
  btnSalvarProjeto.textContent = 'Cadastrar projeto';
  btnCancelarProjeto.hidden = true;
}

async function carregarUsuarios() {
  store.set({
    carregandoUsuarios: true,
    erroUsuarios: '',
  });

  try {
    const usuarios = await usuarioService.listar();

    store.set({
      usuarios,
      carregandoUsuarios: false,
    });
  } catch (erro) {
    store.set({
      carregandoUsuarios: false,
      erroUsuarios: erro.message,
    });
  }
}

async function carregarProjetos() {
  store.set({
    carregandoProjetos: true,
    erroProjetos: '',
  });

  try {
    const projetos = await projetoService.listar(filtroProjetos.value);

    store.set({
      projetos,
      carregandoProjetos: false,
    });
  } catch (erro) {
    store.set({
      carregandoProjetos: false,
      erroProjetos: erro.message,
    });
  }
}

async function carregarTudo() {
  await carregarUsuarios();
  await carregarProjetos();
}

formUsuario.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  aviso.limpar();

  const dados = dadosDoFormulario(formUsuario);
  const id = dados.id;
  delete dados.id;

  try {
    if (id) {
      await usuarioService.atualizar(id, dados);
      aviso.sucesso('Usuário atualizado com sucesso!');
    } else {
      await usuarioService.criar(dados);
      aviso.sucesso('Usuário cadastrado com sucesso!');
    }

    limparFormularioUsuario();
    await carregarTudo();
  } catch (erro) {
    aviso.erro(erro.message);
  }
});

formProjeto.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  aviso.limpar();

  const dados = dadosDoFormulario(formProjeto);
  const id = dados.id;
  delete dados.id;
  dados.usuarioId = Number(dados.usuarioId);

  try {
    if (id) {
      await projetoService.atualizar(id, dados);
      aviso.sucesso('Projeto atualizado com sucesso!');
    } else {
      await projetoService.criar(dados);
      aviso.sucesso('Projeto cadastrado com sucesso!');
    }

    limparFormularioProjeto();
    await carregarProjetos();
  } catch (erro) {
    aviso.erro(erro.message);
  }
});

listaUsuarios.addEventListener('click', async (evento) => {
  const botao = evento.target.closest('button[data-acao]');
  if (!botao) return;

  const id = Number(botao.dataset.id);
  const estado = store.get();
  const usuario = estado.usuarios.find((item) => Number(item.id) === id);

  if (!usuario) return;

  if (botao.dataset.acao === 'editar') {
    formUsuario.elements.namedItem('id').value = usuario.id;
    formUsuario.elements.namedItem('nome').value = usuario.nome;
    formUsuario.elements.namedItem('email').value = usuario.email;

    btnSalvarUsuario.textContent = 'Salvar alterações';
    btnCancelarUsuario.hidden = false;
    formUsuario.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  if (botao.dataset.acao === 'excluir') {
    if (!confirm(`Deseja excluir o usuário "${usuario.nome}"?`)) return;

    aviso.limpar();

    try {
      await usuarioService.remover(id);
      limparFormularioUsuario();
      aviso.sucesso('Usuário excluído com sucesso!');
      await carregarTudo();
    } catch (erro) {
      aviso.erro(erro.message);
    }
  }
});

listaProjetos.addEventListener('click', async (evento) => {
  const botao = evento.target.closest('button[data-acao]');
  if (!botao) return;

  const id = Number(botao.dataset.id);
  const projeto = store.get().projetos.find(
    (item) => Number(item.id) === id
  );

  if (!projeto) return;

  if (botao.dataset.acao === 'editar') {
    formProjeto.elements.namedItem('id').value = projeto.id;
    formProjeto.elements.namedItem('nome').value = projeto.nome;
    formProjeto.elements.namedItem('descricao').value =
      projeto.descricao || '';
    formProjeto.elements.namedItem('usuarioId').value = projeto.usuarioId;

    btnSalvarProjeto.textContent = 'Salvar alterações';
    btnCancelarProjeto.hidden = false;
    formProjeto.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }

  if (botao.dataset.acao === 'excluir') {
    if (!confirm(`Deseja excluir o projeto "${projeto.nome}"?`)) return;

    aviso.limpar();

    try {
      await projetoService.remover(id);
      limparFormularioProjeto();
      aviso.sucesso('Projeto excluído com sucesso!');
      await carregarProjetos();
    } catch (erro) {
      aviso.erro(erro.message);
    }
  }
});

btnCancelarUsuario.addEventListener('click', limparFormularioUsuario);
btnCancelarProjeto.addEventListener('click', limparFormularioProjeto);

filtroProjetos.addEventListener('change', carregarProjetos);

carregarTudo();
