# Eu como engenheiro orçamentista quero visualizar meus desvios de orçamento de forma rápida e prática. Evitando assim gasto de tempo procurando maiores pontos para atuação.

Quero visualizar meus itens de orçamento numa tabela com as seguintes colunas:
- Código EAP
- Descrição
- Orçado
- Avanço físico
- Pago
- Tendência
- Desvio

- [X] Apresentar inicialmente apenas primeiro nível

- [X] Apresentar todos os valores do item
- [X] A tendência do item é a projeção linear entre o percentual de avanço físico e o valor pago corrente
  - [X] Se percentual for zero?
  - [X] Se percentual for 100%?
  - [X] Se percentual for 50%?
  - [X] Se orçado for 0?
  - [X] Se pago for 0?

- [X] O desvio é a diferença entre a tendência e o orçado

- [X] Os níveis são condicionados pelo código EAP, onde nível 1 seria "01", e os níveis 2 desse item seriam "01.01", "01.02" e assim por diante.
- [X] Ao clicar numa linha fechada, deve abrir o seus níveis inferiores
  - [X] Deve mostrar apenas um nível abaixo
- [X] Ao clicar numa linha aberta, deve fechar o seus níveis inferiores
  - [X] Deve fechar todos os níveis inferiores

- [ ] Desvio negativo deve ser exibido em vermelho
- [ ] Desvio positivo deve ser exibido em verde
