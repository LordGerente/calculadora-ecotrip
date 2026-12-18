# 🌿 Calculadora EcoTrip

Simulador de impacto ambiental para viagens, criado para o projeto final do bootcamp **CI&T - Do Prompt ao Agente** da DIO.

## Objetivo

Permitir que o usuário estime a emissão de CO₂ de uma viagem entre duas cidades, compare meios de transporte e calcule quantos créditos de carbono seriam necessários para compensar a emissão.

## Funcionalidades

- Formulário com cidade de origem, cidade de destino e autocomplete de cidades conhecidas.
- Rotas pré-calculadas (dados mockados) com preenchimento automático da distância, incluindo São Paulo → Rio de Janeiro (430 km).
- Opção de inserir a distância manualmente quando a rota não está no mapa.
- Seleção do meio de transporte: bicicleta, carro, ônibus ou caminhão.
- Resultado com rota, distância, meio escolhido e emissão em kg de CO₂.
- Comparação visual da emissão entre os quatro meios de transporte.
- Cálculo de créditos de carbono (1 crédito = 1.000 kg de CO₂) e custo estimado de compensação entre R$ 50 e R$ 150 por crédito.
- Interface responsiva em HTML, CSS e JavaScript puros, sem dependências.

## Fatores de emissão utilizados

| Meio de transporte | kg de CO₂ por km |
| --- | ---: |
| Bicicleta | 0 |
| Carro | 0,12 |
| Ônibus | 0,089 |
| Caminhão | 0,96 |

## Como executar

Abra o arquivo `index.html` no navegador ou acesse a versão publicada no GitHub Pages:

https://lordgerente.github.io/calculadora-ecotrip/

Exemplo de teste: origem **São Paulo**, destino **Rio de Janeiro**, meio **carro** → distância de 430 km e emissão de **51,60 kg de CO₂**.

## Estrutura

- `index.html` — estrutura semântica da página (header, formulário, resultado, comparação, créditos e footer).
- `style.css` — paleta de cores, cards, barras de comparação e responsividade.
- `app.js` — rotas mockadas (`RoutesDB`), configuração de fatores (`Config`), lógica de cálculo (`Calculator`) e renderização da interface.

## Aprendizados aplicados

- Engenharia de prompts: descrever o produto passo a passo (HTML → CSS → dados → cálculo → UI → deploy), com assinaturas de funções e contexto, em vez de pedir tudo de uma vez.
- GitHub Copilot como copiloto: revisar e validar o código gerado, sem confiar cegamente.
- Separação de responsabilidades e manutenção simples de um projeto front-end.
- Publicação com GitHub Pages para compartilhar o projeto.

## Melhorias futuras

- Integrar uma API de mapas para calcular a distância real entre endereços.
- Adicionar mais rotas e fatores de emissão por tipo de combustível.
- Histórico de viagens e soma de emissões.
