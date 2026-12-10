# Escopo e Requisitos

## Escopo da solução

O projeto consiste no desenvolvimento de uma aplicação web, composta por frontend em HTML, CSS e JavaScript e backend em Node.js. A solução permite o envio e análise de imagens, definição de parâmetros de processamento, ampliação por inteligência artificial, análise posterior e comparação entre as imagens original e processada, com geração de relatórios textuais. Não envolve desenvolvimento de hardware.

---

## Fora do escopo

-Desenvolvimento de aplicativo mobile ou sistema embarcado.
-Armazenamento permanente de imagens e histórico de processamento.
-Processamento simultâneo de múltiplas imagens.
-Criação ou treinamento de modelos próprios de inteligência artificial.
-Edição manual de imagens e ajustes avançados.
-Garantia de recuperação fiel de detalhes perdidos ou comprovação de autenticidade das imagens.
-Utilização para fins médicos, judiciais ou forenses.

## Restrições

-Necessidade de conexão com a internet para acessar as APIs externas.
-Dependência da disponibilidade dos serviços Replicate e OpenAI.
-Necessidade de chaves de API válidas para utilizar os serviços.
-Custos e limites de utilização condicionados às contas e aos planos dos provedores.
-Dependência de um ambiente com Node.js para execução do backend.
-Aceitação de imagens nos formatos PNG e JPEG pela interface.
-Limitação do histórico ao período da sessão, sem armazenamento permanente.
-Resultados sujeitos às limitações dos modelos de inteligência artificial utilizados.

---

## Critérios de sucesso

-Realizar o upload e a análise de imagens nos formatos PNG e JPEG.
-Calcular e apresentar corretamente as métricas de resolução, nitidez, luminosidade, contraste e estimativa de ruído.
-Executar o upscale utilizando a Replicate, verificando o aumento da resolução da imagem.
-Gerar relatórios comparativos entre imagens originais e processadas utilizando a OpenAI.
-Manter o histórico dos processamentos durante a sessão.
-Validar o funcionamento das integrações por meio de testes com diferentes imagens, observando melhorias, limitações e possíveis artefatos introduzidos pela IA.

O projeto será considerado satisfatório quando o fluxo de processamento funcionar de ponta a ponta e os resultados forem apresentados corretamente ao usuário.
