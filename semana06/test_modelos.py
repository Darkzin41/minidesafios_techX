"""Testes dos modelos usados no sistema de empréstimos."""

import unittest

from modelos import Emprestimo, ItemBiblioteca, Livro, Revista


class TestModelos(unittest.TestCase):
    """Verifica as regras da biblioteca."""

    def test_classe_abstrata(self):
        """A classe base exige uma implementação do prazo."""
        with self.assertRaises(TypeError):
            ItemBiblioteca("Título")

    def test_prazo_polimorfico(self):
        """A mesma chamada retorna o prazo de cada tipo de item."""
        itens = [Livro("A Ilha", "Ana Lima"), Revista("Ciência Hoje", 12)]
        prazos = [item.prazo_emprestimo() for item in itens]
        self.assertEqual(prazos, [14, 7])

    def test_emprestimo_usa_o_prazo_do_item(self):
        """O empréstimo aplica a regra do item que está associado a ele."""
        livro = Livro("A Ilha", "Ana Lima")
        emprestimo = Emprestimo(livro, "  Marina  ")
        self.assertIs(emprestimo.item, livro)
        self.assertEqual(emprestimo.leitor, "Marina")
        self.assertEqual(emprestimo.prazo_em_dias(), 14)

    def test_dados_invalidos_no_construtor(self):
        """Os construtores rejeitam títulos, autores e edições inválidos."""
        with self.assertRaises(ValueError):
            Livro(" ", "Ana Lima")
        with self.assertRaises(ValueError):
            Livro("A Ilha", "")
        for edicao in (0, -1, 1.5, "2", True):
            with self.subTest(edicao=edicao), self.assertRaises(ValueError):
                Revista("Ciência Hoje", edicao)

    def test_emprestimo_invalido(self):
        """O empréstimo exige um item da biblioteca e um leitor."""
        with self.assertRaises(ValueError):
            Emprestimo("A Ilha", "Marina")
        with self.assertRaises(ValueError):
            Emprestimo(Livro("A Ilha", "Ana Lima"), " ")

    def test_setters_preservam_estado_anterior(self):
        """Uma alteração inválida preserva os dados já validados."""
        revista = Revista("Ciência Hoje", 12)
        emprestimo = Emprestimo(revista, "Marina")
        revista.titulo = "  Revista de Ciência  "
        revista.edicao = 13
        with self.assertRaises(ValueError):
            revista.titulo = None
        with self.assertRaises(ValueError):
            revista.edicao = -1
        with self.assertRaises(ValueError):
            emprestimo.item = None
        with self.assertRaises(ValueError):
            emprestimo.leitor = ""
        self.assertEqual(revista.titulo, "Revista de Ciência")
        self.assertEqual(revista.edicao, 13)
        self.assertIs(emprestimo.item, revista)
        self.assertEqual(emprestimo.leitor, "Marina")

    def test_representacoes(self):
        """As representações identificam o item e o empréstimo."""
        livro = Livro("A Ilha", "Ana Lima")
        emprestimo = Emprestimo(livro, "Marina")
        self.assertEqual(str(livro), "Livro: A Ilha (Ana Lima)")
        self.assertEqual(repr(livro), "Livro('A Ilha', 'Ana Lima')")
        self.assertIn("Marina", str(emprestimo))
        self.assertEqual(
            repr(emprestimo),
            "Emprestimo(Livro('A Ilha', 'Ana Lima'), 'Marina')",
        )


if __name__ == "__main__":
    unittest.main()
