
const corpo = document.querySelector('#lista-projetos');
const estado = document.querySelector('#estado-projetos');
const seletorCadastro = document.querySelector('#projeto-usuario');
const seletorFiltro = document.querySelector('#filtro-projetos');

function criarOpcao(valor, texto) {
  const opcao = document.createElement('option');
  opcao.value = valor;
  opcao.textContent = texto;
  return opcao;
}

export function preencherUsuarios(usuarios, selecionado = '') {
  const valorAtual = String(selecionado || seletorCadastro.value);

  seletorCadastro.replaceChildren(
    criarOpcao('', 'Selecione um usuário')
  );

  seletorFiltro.replaceChildren(
    criarOpcao('', 'Todos os usuários')
  );

  usuarios.forEach((usuario) => {
    seletorCadastro.append(
      criarOpcao(usuario.id, usuario.nome)
    );

    seletorFiltro.append(
      criarOpcao(usuario.id, usuario.nome)
    );
  });

  if (usuarios.some((usuario) => String(usuario.id) === valorAtual)) {
    seletorCadastro.value = valorAtual;
  }
}

export function renderizarProjetos(
  projetos,
  usuarios,
  carregando = false,
  erro = ''
) {
  corpo.replaceChildren();

  if (carregando) {
    estado.textContent = 'Carregando projetos...';
    return;
  }

  if (erro) {
    estado.textContent = erro;
    return;
  }

  if (projetos.length === 0) {
    estado.textContent = 'Nenhum projeto encontrado.';
    return;
  }

  estado.textContent = `${projetos.length} projeto(s) encontrado(s).`;

  projetos.forEach((projeto) => {
    const linha = document.createElement('tr');

    const nome = document.createElement('td');
    nome.textContent = projeto.nome;

    const descricao = document.createElement('td');
    descricao.textContent = projeto.descricao || '—';

    const responsavel = document.createElement('td');
    const usuario = usuarios.find(
      (item) => Number(item.id) === Number(projeto.usuarioId)
    );
    responsavel.textContent = usuario ? usuario.nome : 'Usuário não encontrado';

    const acoes = document.createElement('td');
    acoes.className = 'text-nowrap';

    const editar = document.createElement('button');
    editar.type = 'button';
    editar.className = 'btn btn-sm btn-outline-primary me-1';
    editar.textContent = 'Editar';
    editar.dataset.acao = 'editar';
    editar.dataset.id = projeto.id;

    const excluir = document.createElement('button');
    excluir.type = 'button';
    excluir.className = 'btn btn-sm btn-outline-danger';
    excluir.textContent = 'Excluir';
    excluir.dataset.acao = 'excluir';
    excluir.dataset.id = projeto.id;

    acoes.append(editar, excluir);
    linha.append(nome, descricao, responsavel, acoes);
    corpo.append(linha);
  });
}
