using Microsoft.AspNetCore.Mvc;
using backend.Models; // Importante para reconhecer seus modelos

namespace backend.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    [HttpGet]
    public IActionResult GetResumo()
    {
        // Aqui você pode retornar dados para os "cards" do topo do seu dashboard
        var resumo = new
        {
            totalVendas = 1500.50,
            quantidadeVendas = 45,
            clientesAtivos = 12,
            metaMensal = 5000.00
        };

        return Ok(resumo);
    }
}