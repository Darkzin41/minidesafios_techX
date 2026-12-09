# TechLibrary

Atividade de Desenvolvimento em Python da Semana 06 (Desafio Sprint 6).
A TechLibrary modela os itens de uma biblioteca e consulta seus prazos de
empréstimo. A demonstração cria cinco livros, cinco revistas e dois empréstimos
com dados fictícios.

## Como executar

Execute os comandos abaixo na pasta `semana06`, usando Python 3. O projeto usa
somente módulos da biblioteca padrão.

```text
python main.py
python -m unittest -v
python -m compileall -q .
```

O primeiro comando executa a demonstração. O segundo roda os testes
automatizados. O terceiro verifica a compilação dos arquivos Python para
bytecode. No Windows, também é possível usar `py` no lugar de `python`.

## Diagrama de classes

```mermaid
classDiagram
    ItemBiblioteca <|-- Livro
    ItemBiblioteca <|-- Revista
    Emprestimo --> ItemBiblioteca : item
    class ItemBiblioteca {
        <<abstract>>
        +titulo
        +prazo_emprestimo() int
    }
    class Livro {
        +autor
        +prazo_emprestimo() int
    }
    class Revista {
        +edicao
        +prazo_emprestimo() int
    }
    class Emprestimo {
        +item
        +leitor
        +prazo_em_dias() int
    }
```

`Livro` e `Revista` herdam de `ItemBiblioteca` porque ambos são itens do
acervo. Os construtores usam `super()` para reaproveitar a inicialização e a
validação do título. A classe abstrata exige `prazo_emprestimo()`. A mesma
chamada retorna 14 dias para livros e 7 dias para revistas.

`Emprestimo` tem uma referência a um item já existente. O item pode existir
independentemente do empréstimo, que consulta o prazo por meio do método do
item. Cada classe tem `__init__` e `__str__`. As classes concretas também
implementam `__repr__` para mostrar os dados do objeto durante a depuração.

## Validações com `@property`

Os construtores atribuem os dados pelas propriedades, de modo que as mesmas
validações também são executadas ao alterar um objeto.

| Propriedade | Regra |
| --- | --- |
| `titulo`, `autor` e `leitor` | Exigem texto com conteúdo e removem espaços das pontas. |
| `edicao` | Exige um inteiro positivo. |
| `item` | Exige uma instância de uma classe derivada de `ItemBiblioteca`. |

Os setters validam antes de atualizar o atributo. Quando uma atribuição é
recusada, levantam `ValueError` e preservam o valor anterior.

## Exemplo de uso

```python
from modelos import Emprestimo, Livro, Revista

itens = [Livro("Caderno de Viagem", "Rui Alves"), Revista("Ciência em Pauta", 12)]
for item in itens:
    print(item.prazo_emprestimo())  # 14 para o livro e 7 para a revista.

emprestimo = Emprestimo(itens[0], "Marina")
print(emprestimo)

try:
    itens[1].edicao = 0
except ValueError as erro:
    print(erro)
```
