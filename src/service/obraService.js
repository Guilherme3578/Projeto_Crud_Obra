import * as repo from '../repository/obraRepository.js';

export async function criar(obra) {

    // 🔥 VALIDA BODY
    if (!obra) {
        throw new Error('Body da requisição não enviado');
    }

    if (!obra.titulo) {
        throw new Error('Título obrigatório');
    }

    if (!obra.isbn) {
        throw new Error('ISBN obrigatório');
    }

    // 🔥 VALIDA ISBN DUPLICADO
    const existente = await repo.buscarPorIsbn(obra.isbn);

    if (existente.length > 0) {
        throw new Error('Obra já cadastrada com este ISBN');
    }

    // 🔥 VALIDA ESTOQUE
    if (obra.estoque < 0) {
        throw new Error('Estoque não pode ser negativo');
    }

    return await repo.inserir(obra);
}

export async function listar() {
    return await repo.listar();
}

export async function buscar(id) {
    let obra = await repo.buscarPorId(id);

    if (!obra) { 
        throw new Error('Obra não encontrada');
    }

    return obra;
}

export async function atualizar(id, obra) {

    if (!obra) {
        throw new Error('Body não enviado');
    }

    await buscar(id);

    if (obra.estoque < 0) {
        throw new Error('Estoque não pode ser negativo');
    }

    await repo.atualizar(id, obra);
}

export async function remover(id) {
    await buscar(id);
    await repo.remover(id);
}

// 🔥 MASSA CORRIGIDO
export async function inserirEmMassa(lista) {

    if (!Array.isArray(lista)) {
        throw new Error('Envie uma lista de obras');
    }

    for (const obra of lista) {

        if (!obra.titulo) {
            throw new Error('Título obrigatório na lista');
        }

        if (obra.estoque < 0) {
            throw new Error(`Estoque inválido para ISBN ${obra.isbn}`);
        }

        const existente = await repo.buscarPorIsbn(obra.isbn);

        if (existente.length > 0) {
            throw new Error(`ISBN duplicado: ${obra.isbn}`);
        }

        await repo.inserir(obra);
    }

    return { mensagem: 'Obras inseridas com sucesso' };
}

export async function listarComFiltro(filtros) {


    // 🔥 GARANTE QUE NÃO É NULL
    if (!filtros) {
        filtros = {};
    }

    return await repo.listarObras(filtros);
}
