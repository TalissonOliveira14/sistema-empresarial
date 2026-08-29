using Microsoft.AspNetCore.Mvc;

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VendasController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        var lista = new[]
        {
            new { id = 1, nomeProduto = "Teclado Mecânico", valor = 250.00 },
            new { id = 2, nomeProduto = "Mouse Gamer", valor = 155.50 }
        };
        return Ok(lista);
    }
}