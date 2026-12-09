"""Modelos do sistema de empréstimos da TechLibrary."""

from abc import ABC, abstractmethod


def _validar_texto(valor, campo):
    """Retorna o texto sem espaços nas pontas ou rejeita um campo vazio."""
    if not isinstance(valor, str) or not valor.strip():
        raise ValueError(f"{campo} deve ser um texto não vazio.")
    return valor.strip()


class ItemBiblioteca(ABC):
    """Define os dados e o comportamento comuns aos itens do acervo."""

    def __init__(self, titulo):
        """Inicializa o item pelo mesmo setter usado nas atualizações."""
        self.titulo = titulo

    @property
    def titulo(self):
        """Retorna o título do item."""
        return self._titulo

    @titulo.setter
    def titulo(self, valor):
        """Valida o título antes de armazená-lo."""
        self._titulo = _validar_texto(valor, "O título")

    @abstractmethod
    def prazo_emprestimo(self):
        """Retorna o prazo em dias, definido por cada tipo de item."""

    def __str__(self):
        """Mostra o título do item para o usuário."""
        return self.titulo


class Livro(ItemBiblioteca):
    """Representa um livro do acervo."""

    def __init__(self, titulo, autor):
        """Reaproveita a validação do título e registra o autor."""
        super().__init__(titulo)
        self.autor = autor

    @property
    def autor(self):
        """Retorna o nome do autor."""
        return self._autor

    @autor.setter
    def autor(self, valor):
        """Valida o nome do autor antes de armazená-lo."""
        self._autor = _validar_texto(valor, "O autor")

    def prazo_emprestimo(self):
        """Retorna o prazo de 14 dias para livros."""
        return 14

    def __str__(self):
        """Exibe o título e o autor."""
        return f"Livro: {super().__str__()} ({self.autor})"

    def __repr__(self):
        """Mostra os dados necessários para recriar o livro."""
        return f"Livro({self.titulo!r}, {self.autor!r})"


class Revista(ItemBiblioteca):
    """Representa uma edição de revista do acervo."""

    def __init__(self, titulo, edicao):
        """Reaproveita a validação do título e registra a edição."""
        super().__init__(titulo)
        self.edicao = edicao

    @property
    def edicao(self):
        """Retorna o número da edição."""
        return self._edicao

    @edicao.setter
    def edicao(self, valor):
        """Aceita somente um número inteiro positivo como edição."""
        # Em Python, bool é um subtipo de int. Uma edição deve ser um inteiro.
        if type(valor) is not int or valor <= 0:
            raise ValueError("A edição deve ser um número inteiro positivo.")
        self._edicao = valor

    def prazo_emprestimo(self):
        """Retorna o prazo de 7 dias para revistas."""
        return 7

    def __str__(self):
        """Exibe o título e o número da edição."""
        return f"Revista: {super().__str__()} (edição {self.edicao})"

    def __repr__(self):
        """Mostra os dados necessários para recriar a revista."""
        return f"Revista({self.titulo!r}, {self.edicao})"


class Emprestimo:
    """Relaciona um item do acervo a um leitor."""

    def __init__(self, item, leitor):
        """Inicializa o empréstimo com um item e um leitor válidos."""
        self.item = item
        self.leitor = leitor

    @property
    def item(self):
        """Retorna o item emprestado."""
        return self._item

    @item.setter
    def item(self, valor):
        """Aceita um livro, uma revista ou outro item da biblioteca."""
        if not isinstance(valor, ItemBiblioteca):
            raise ValueError("O empréstimo exige um item da biblioteca.")
        self._item = valor

    @property
    def leitor(self):
        """Retorna o nome do leitor."""
        return self._leitor

    @leitor.setter
    def leitor(self, valor):
        """Valida o nome do leitor antes de armazená-lo."""
        self._leitor = _validar_texto(valor, "O nome do leitor")

    def prazo_em_dias(self):
        """Consulta a regra de prazo do item emprestado."""
        return self.item.prazo_emprestimo()

    def __str__(self):
        """Exibe o leitor, o item e o prazo do empréstimo."""
        return f"{self.leitor} | {self.item} | {self.prazo_em_dias()} dias"

    def __repr__(self):
        """Mostra o item e o leitor em formato de depuração."""
        return f"Emprestimo({self.item!r}, {self.leitor!r})"
