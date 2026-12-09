"""Demonstra a TechLibrary no terminal com dados fictícios."""

from modelos import Emprestimo, Livro, Revista


def main():
    """Lista o acervo, mostra empréstimos e trata dados inválidos."""
    itens = [
        Livro("A Ilha das Árvores", "Ana Lima"),
        Livro("Caderno de Viagem", "Rui Alves"),
        Livro("O Jardim da Lua", "Lia Castro"),
        Livro("Chuva no Sertão", "Bia Ramos"),
        Livro("Histórias do Rio", "Caio Dias"),
        Revista("Ciência em Pauta", 12),
        Revista("Caderno de Cultura", 8),
        Revista("Olhar Digital", 3),
        Revista("Natureza em Foco", 15),
        Revista("Diálogos da História", 2),
    ]

    print("TechLibrary - Acervo")
    # A mesma chamada retorna o prazo definido por cada classe.
    for item in itens:
        print(f"{item} | Prazo: {item.prazo_emprestimo()} dias")

    print("\nEmpréstimos")
    emprestimos = [
        Emprestimo(itens[0], "Marina"),
        Emprestimo(itens[5], "Pedro"),
    ]
    for emprestimo in emprestimos:
        print(emprestimo)

    print("\nEntradas inválidas")
    try:
        Revista("Ciência em Pauta", 0)
    except ValueError as erro:
        print(f"Cadastro recusado: {erro}")

    # Uma atribuição recusada mantém o valor que já estava no objeto.
    try:
        itens[0].titulo = "   "
    except ValueError as erro:
        print(f"Alteração recusada: {erro}")
        print(f"Título preservado: {itens[0].titulo}")


if __name__ == "__main__":
    main()
