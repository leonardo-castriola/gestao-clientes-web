using Api.Clientes.DTOs;
using Api.Clientes.Entities;
using Api.Clientes.Repositories;
using Microsoft.AspNetCore.Mvc;

namespace Api.Clientes.Controllers
{
    [Route("api/v1/clientes")]
    [ApiController]
    public class ClienteController(ClienteRepository clienteRepository) : ControllerBase
    {
        [HttpPost]
        public IActionResult Post([FromBody] ClienteRequest request)
        {
            var cliente = new Cliente
            {
                Nome = request.Nome,
                Email = request.Email,
                Cpf = request.Cpf
            };

            clienteRepository.Inserir(cliente);

            return Ok(new
            {
                mensagem = "Cliente cadastrado com sucesso!",
                dados = cliente
            });
        }

        [HttpPut("{id}")]
        public IActionResult Put(Guid id, [FromBody] ClienteRequest request)
        {
            var cliente = clienteRepository.ObterPorId(id);
            if (cliente == null)
            {
                return NotFound(new { mensagem = "Cliente não encontrado para edição." });
            }

            cliente.Nome = request.Nome;
            cliente.Email = request.Email;
            cliente.Cpf = request.Cpf;

            clienteRepository.Atualizar(cliente);

            return Ok(new
            {
                mensagem = "Cliente atualizado com sucesso!",
                dados = cliente
            });
        }

        [HttpDelete("{id}")]
        public IActionResult Delete(Guid id)
        {
            var cliente = clienteRepository.ObterPorId(id);
            if (cliente == null)
            {
                return NotFound(new { mensagem = "Cliente não encontrado para exclusão." });
            }

            clienteRepository.Excluir(id);

            return Ok(new
            {
                mensagem = "Cliente excluído com sucesso!",
                dados = cliente
            });
        }

        [HttpGet]
        public IActionResult Get()
        {
            var clientes = clienteRepository.ObterTodos();

            return Ok(clientes);
        }

        [HttpGet("{id}")]
        public IActionResult GetById(Guid id)
        {
            var cliente = clienteRepository.ObterPorId(id);

            return Ok(cliente);
        }
    }
}
