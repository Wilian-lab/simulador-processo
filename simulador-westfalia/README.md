# Simulador de Processo Industrial

Projeto de simulação de engenharia para representar o comportamento operacional de duas máquinas em série:

- Westfalia (separadora)
- Merco de glúten
- Tanque de glúten leve como buffer/apoio

## Objetivo

Validar visualmente e conceitualmente o comportamento de um processo industrial em operação estável que, em um ponto de falha, altera os estados de:

- pressão
- abertura do underflow
- vazão de alimentação
- automação da Merco
- alarme de processo

## Regras do processo

1. Operação normal:

   - pressão estável em torno de 410 kPa
   - under Westfalia em cerca de 41%
   - under Glúten em cerca de 42%
   - vazão em 80%
2. Falha operacional:

   - pressão cai para 200 kPa
   - Westfalia abre seu under para 50%
   - Merco entra em automação
   - under Glúten vai para 100%
   - alimentação reduz para 35%
3. Separação de máquinas:

   - Westfalia e Merco não compartilham o mesmo under
   - cada unidade tem seu próprio controle e indicação

## Estrutura do projeto

- `index.html` — interface principal da planta
- `style.css` — visual industrial e indicadores
- `script.js` — lógica de simulação e animação
- `simulador_processo.py` — versão em Python/Tkinter
- `test_simulador_processo.py` — testes de lógica de falha e automação
- `docs/` — documentação de engenharia do processo

## Como executar

### Web

Abra o arquivo `index.html` em um navegador, ou execute:

```bash
python -m http.server 8000
```

Depois acesse:

```text
http://localhost:8000
```

### Python

```bash
python simulador_processo.py
```

### Testes

```bash
python -m pytest -q
```

## Visão de engenharia

Este protótipo foi estruturado como um demonstrador de processo industrial, com foco em:

- operação normal;
- transição para falha;
- atuação de automação;
- visualização analógica de pressão;
- interpretação do comportamento da planta em cenário dinâmico.

## Observações

É um protótipo funcional, voltado para apresentação, análise e discussão de lógica de processo. A intenção é servir como base para evolução para:

- painel HMI mais completo;
- histórico de eventos;
- alarmes categorizados;
- integração com dados reais;
- dashboard de performance e KPI.
