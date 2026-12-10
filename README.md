# Image Upscaler - Análise e aprimoramento de imagens

## Informações gerais

* **Disciplina:** TI II
* **Ano/Semestre:** 2026/2

## Alunos integrantes da equipe

* Pedro Henrique Mendes Souza Lima

## Professores responsáveis

* Sandro Jerônimo de Almeida

## Resumo

O projeto tem como objetivo disponibilizar uma ferramenta cujo propósito é analisar e aprimorar resolução de imagens.

## Problema

As vezes temos alguma foto guardada a muito tempo como recordação, e aí a imagem por ser antiga, não tem boa resolução e possui muitos ruídos... está aí então um caso usual onde o usuário poderia procurar pela ferramenta disponibilizada ou algum termo semelhante. Portanto essa ferramenta visa resolver pequenos problemas como esse. 

## Solução proposta

O projeto consiste no desenvolvimento de uma aplicação web para análise e melhoria da qualidade e resolução de imagens, utilizando técnicas de visão computacional e inteligência artificial.

## Arquitetura da solução

1. Análise inicial da imagem
- O usuário envia uma imagem pelo navegador.
- O OpenCV.js analisa suas características.
- São extraídas informações como resolução, quantidade de megapixels e nitidez estimada pela variância do Laplaciano.
  
2. Processamento inteligente
- Um algoritmo de decisão interpreta os resultados da análise.
- Com base nas características identificadas, seleciona parâmetros adequados para o processamento.
- A imagem é enviada ao backend, desenvolvido com Node.js e Express, que se comunica com a API da Replicate.
- O modelo P-Image-Upscale realiza o processo de Super-Resolution baseada em IA, aumentando a resolução e buscando preservar ou melhorar os detalhes.
  
3. Análise e apresentação do resultado
- O OpenCV.js analisa novamente a imagem processada.
- Os resultados antes e depois são comparados.
- Via geração de texto, uma I.A faz um relatório comparando ambas imagens.
- A aplicação apresenta as imagens, as métricas obtidas e permite que o usuário baixe a versão processada.

## Tecnologias utilizadas

* **Linguagens:** Frontend: HTML, CSS e JavaScript
* **Frameworks/Bibliotecas:** Node.js nativo, OpenCV.js
* **Ferramentas:** VS Code

## Instruções de utilização

Acesse a aplicação: abra o protótipo pelo navegador.

Envie uma imagem: clique na área de upload ou arraste uma imagem para ela. São aceitas imagens nos formatos PNG e JPEG.

Visualize a imagem: após o envio, a aplicação apresenta uma prévia da imagem selecionada e suas dimensões.

Aguarde a análise: o sistema utiliza OpenCV.js para identificar características da imagem, como resolução, quantidade de megapixels e nitidez estimada.

Realize o processamento: a imagem é encaminhada ao backend, que utiliza a API da Replicate para executar o modelo de Super-Resolução.

Visualize o resultado: após o processamento, o usuário poderá visualizar a imagem aprimorada e comparar os resultados com a imagem original.

Baixe a imagem: o resultado final poderá ser salvo no dispositivo do usuário.

Observação: o processamento depende da disponibilidade do servidor backend e da comunicação com a API da Replicate.

## Estrutura do repositório

* **`/Codigo`** — Firmware, aplicações, scripts, simulações, testes e demais arquivos necessários para executar ou reproduzir a solução. Organize esta pasta conforme as exigências da disciplina e a natureza do projeto.
* **`/Documentacao`** — Relatórios, requisitos, arquitetura, testes e documentação técnica.
* **`/Artefatos`** — Atas, canvas, diagramas, protótipos, especificações e demais artefatos produzidos.
* **`/Divulgacao`** — Apresentações, vídeos, fotos e materiais de divulgação.
