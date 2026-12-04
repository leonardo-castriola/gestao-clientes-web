using Api.Usuarios.Application.DTOs;
using Api.Usuarios.Application.Services;
using FluentValidation;
using Microsoft.AspNetCore.Mvc;

namespace Api.Usuarios.Controllers
{
    [Route("api/v1/usuario")]
    [ApiController]
    public class UsuarioController(UsuarioService usuarioService) : ControllerBase
    {
        [HttpPost("autenticar")]
        public async Task<IActionResult> AutenticarAsync(AutenticarUsuarioRequest request)
        {
            try
            {
                var response = await usuarioService.AutenticarUsuario(request);

                return Ok(response);
            }
            catch (ApplicationException e)
            {
                return StatusCode(401, new { e.Message });
            }
            catch (Exception e)
            {
                return StatusCode(500, new { e.Message });
            }
        }

        [HttpPost("criar")]
        public async Task<IActionResult> CriarAsync(CriarUsuarioRequest request)
        {
            try
            {
                var response = await usuarioService.CriarUsuario(request);

                return StatusCode(201, response);
            }
            catch (ValidationException e)
            {
                return StatusCode(400, e.Errors.Select(error => error.ErrorMessage));
            }
            catch (ApplicationException e)
            {
                return StatusCode(409, new { e.Message });
            }
            catch (Exception e)
            {
                return StatusCode(500, new { e.Message });
            }
        }
    }
}
