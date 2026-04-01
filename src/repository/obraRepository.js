import connection from './connection.js';

export async function inserir(obra) {
    let comando = `
        INSERT INTO obra 
        (titulo, autor, editora, isbn, anoPublicacao, estoque, ativo, cadastro)
        VALUES (?, ?, ?, ?, ?, ?, true, NOW())
    `;

    let [resposta] = await connection.query(comando, [
        obra.titulo,
        obra.autor,
        obra.editora,
        obra.isbn,
        obra.anoPublicacao,
        obra.estoque
    ]);

    return resposta.insertId;
}

export async function listar() {
    let [resposta] = await connection.query(
        `SELECT * FROM obra WHERE ativo = true`
    );
    return resposta;
}

export async function buscarPorId(id) {
    let [resposta] = await connection.query(
        `SELECT * FROM obra WHERE id = ? AND ativo = true`,
        [id]
    );
    return resposta[0];
}

export async function atualizar(id, obra) {
    let comando = `
        UPDATE obra 
        SET titulo=?, autor=?, editora=?, isbn=?, anoPublicacao=?, estoque=?
        WHERE id=? AND ativo = true
    `;

    await connection.query(comando, [
        obra.titulo,
        obra.autor,
        obra.editora,
        obra.isbn,
        obra.anoPublicacao,
        obra.estoque,
        id
    ]);
}

export async function remover(id) {
    await connection.query(
        `UPDATE obra SET ativo=false WHERE id=?`,
        [id]
    );
}

export async function buscarPorIsbn(isbn) {
    let [rows] = await connection.query(
        `SELECT * FROM obra WHERE isbn = ? AND ativo = true`,
        [isbn]
    );
    return rows;
}

export async function listarObras(filtros) {

  let query = 'SELECT * FROM obra WHERE ativo = true';
  let params = [];

  if (filtros?.titulo) {
    query += ' AND titulo LIKE ?';
    params.push(`%${filtros.titulo}%`);
  }

  if (filtros?.autor) {
    query += ' AND autor LIKE ?';
    params.push(`%${filtros.autor}%`);
  }

  if (filtros?.estoqueMinimo) {
    query += ' AND estoque >= ?';
    params.push(filtros.estoqueMinimo);
  }

  if (filtros?.publicacaoInicio && filtros?.publicacaoFim) {
    query += ' AND anoPublicacao BETWEEN ? AND ?';
    params.push(filtros.publicacaoInicio, filtros.publicacaoFim);
  }

  let [rows] = await connection.query(query, params);
  return rows;
}