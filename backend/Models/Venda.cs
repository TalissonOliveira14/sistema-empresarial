namespace backend.Models;

public class Venda
{
    public int Id { get; set; }
    public string NomeProduto { get; set; } = string.Empty;
    public decimal Valor { get; set; }
    public DateTime DataVenda { get; set; }
}