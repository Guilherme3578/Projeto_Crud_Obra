import connection from './connection.js';

export async function inserir(cliente) {
    let comando = `
        INSERT INTO cliente (nome, cpf, email, telefone, cadastro)
        VALUES (?, ?, ?, ?, NOW())
    `;
    let [resposta] = await connection.query(comando, [
        cliente.nome, 
        cliente.cpf, 
        cliente.email, 
        cliente.telefone
    ]);
    return resposta.insertId;
}

export async function listar() {
    let [resposta] = await connection.query(`SELECT * FROM cliente`);
    return resposta;
}

export async function buscar(id) {
    let [resposta] = await connection.query(`SELECT * FROM cliente WHERE id=?`, [id]);
    return resposta[0];
}

export async function atualizar(id, cliente) {
    let comando = `
        UPDATE cliente SET nome=?, cpf=?, email=?, telefone=?, bloqueadoAte=?
        WHERE id=?
    `;
    await connection.query(comando, [
        cliente.nome, 
        cliente.cpf, 
        cliente.email,
        cliente.telefone, 
        cliente.bloqueadoAte, 
        id
    ]);
}

export async function remover(id) {
    await connection.query(`DELETE FROM cliente WHERE id=?`, [id]);
}

export async function buscarPorEmailOuCpf(connection, email, cpf) {
  const [rows] = await connection.execute(
    'SELECT * FROM cliente WHERE email = ? OR cpf = ?',
    [email, cpf]
  );
  return rows;
}

export async function listarClientes(connection, nome) {
  let query = 'SELECT * FROM cliente';
  let params = [];

  if (nome) {
    query += ' WHERE nome LIKE ?';
    params.push(`%${nome}%`);
  }

  const [rows] = await connection.execute(query, params);
  return rows;
}