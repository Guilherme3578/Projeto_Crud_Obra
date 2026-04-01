import * as repo from '../repository/clienteRepository.js';

export async function criar(cliente) {
    if (!cliente.nome) {
        throw new Error('Nome obrigatório');
    }
    return await repo.inserir(cliente);
}

export async function listar() {
    return await repo.listar();
}

export async function buscar(id) {
    let cliente = await repo.buscar(id);

    if (!cliente) {
        throw new Error('Cliente não encontrado');
    }

    return cliente;
}

export async function atualizar(id, cliente) {
    await buscar(id);
    await repo.atualizar(id, cliente);
}

export async function remover(id) {
    await buscar(id);
    await repo.remover(id);
}

export async function criarCliente(connection, cliente) {
  const existente = await repo.buscarPorEmailOuCpf(
    connection,
    cliente.email,
    cliente.cpf
  );

  if (existente.length > 0) {
    throw new Error('Cliente já cadastrado com este email ou CPF');
  }

  return await repo.inserirCliente(connection, cliente);
}