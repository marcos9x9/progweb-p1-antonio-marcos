
const corpo = document.querySelector('#lista-usuarios');
const estado = document.querySelector('#estado-usuarios');

export function renderizarUsuarios(usuarios, carregando = false, erro = '') {
  corpo.replaceChildren();

  if (carregando) {
    estado.textContent = 'Carregando usuários...';
    return;
  }

  if (erro) {
    estado.textContent = erro;
    return;
  }

  if (usuarios.length === 0) {
    estado.textContent = 'Nenhum usuário cadastrado.';
    return;
  }

  estado.textContent = `${usuarios.length} usuário(s) encontrado(s).`;

  usuarios.forEach((usuario) => {
    const linha = document.createElement('tr');

    const nome = document.createElement('td');
    nome.textContent = usuario.nome;

    const email = document.createElement('td');
    email.textContent = usuario.email;

    const acoes = document.createElement('td');
    acoes.className = 'text-nowrap';

    const editar = document.createElement('button');
    editar.type = 'button';
    editar.className = 'btn btn-sm btn-outline-primary me-1';
    editar.textContent = 'Editar';
    editar.dataset.acao = 'editar';
    editar.dataset.id = usuario.id;

    const excluir = document.createElement('button');
    excluir.type = 'button';
    excluir.className = 'btn btn-sm btn-outline-danger';
    excluir.textContent = 'Excluir';
    excluir.dataset.acao = 'excluir';
    excluir.dataset.id = usuario.id;

    acoes.append(editar, excluir);
    linha.append(nome, email, acoes);
    corpo.append(linha);
  });
}
