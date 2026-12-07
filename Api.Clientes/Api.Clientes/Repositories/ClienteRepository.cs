using Api.Clientes.Entities;
using Dapper;
using Microsoft.Data.SqlClient;

namespace Api.Clientes.Repositories
{
    public class ClienteRepository(string connectionString)
    {
        private SqlConnection CriarConexao() => new(connectionString);

        public void GarantirTabelaCriada()
        {
            const string sql = """
                    IF OBJECT_ID('dbo.CLIENTES', 'U') IS NULL
                    BEGIN
                        CREATE TABLE dbo.CLIENTES(
                            ID           UNIQUEIDENTIFIER PRIMARY KEY,
                            NOME         VARCHAR(150)     NOT NULL,
                            EMAIL        VARCHAR(100)     NOT NULL,
                            CPF          VARCHAR(14)      NOT NULL,
                            DATACADASTRO DATETIME         DEFAULT GETDATE()
                        );
                    END
                """;

            using var connection = CriarConexao();
            connection.Execute(sql);
        }

        public void Inserir(Cliente cliente)
        {
            const string sql = """
                    INSERT INTO CLIENTES (ID, NOME, EMAIL, CPF, DATACADASTRO)
                    VALUES (@Id, @Nome, @Email, @Cpf, @DataCadastro)
                """;

            using var connection = CriarConexao();
            connection.Execute(sql, cliente);
        }

        public void Atualizar(Cliente cliente)
        {
            const string sql = """
                    UPDATE CLIENTES
                    SET
                        NOME = @Nome,
                        EMAIL = @Email,
                        CPF = @Cpf
                    WHERE
                        ID = @Id
                """;

            using var connection = CriarConexao();
            connection.Execute(sql, cliente);
        }

        public void Excluir(Guid id)
        {
            const string sql = """
                    DELETE FROM CLIENTES
                    WHERE ID = @Id
                """;

            using var connection = CriarConexao();
            connection.Execute(sql, new { Id = id });
        }

        public List<Cliente> ObterTodos()
        {
            const string sql = """
                    SELECT * FROM CLIENTES
                    ORDER BY NOME
                """;

            using var connection = CriarConexao();
            return connection.Query<Cliente>(sql).ToList();
        }

        public Cliente? ObterPorId(Guid id)
        {
            const string sql = """
                    SELECT * FROM CLIENTES
                    WHERE ID = @Id
                """;

            using var connection = CriarConexao();
            return connection.QuerySingleOrDefault<Cliente>(sql, new { Id = id });
        }
    }
}
