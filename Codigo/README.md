# Declaração de uso de IA
Durante o desenvolvimento do projeto, foi utilizado o chatGPT como ferramente de apoio à programação, organização e resolução de problemas técnicos.
A utilização da ferramenta foi dividida em duas categorias:
  -Desenvolvimento ativo: trechos em que houve participação direta da IA na elaboração de códigos e funções.
  -Sugestão de implementação: situações em que a IA atuou como instrutora, sugerindo caminhos, métodos ou formas de solucionar problemas, enquanto o aluno ficou responsável pela implementação e depuração do código.

Do arquivo "index.html":
  -Linhas 408 a 473 — Sugestão de implementação:
    A IA foi utilizada para sugerir formas de implementar corretamente os métodos do OpenCV.js e contornar problemas relacionados ao gerenciamento de memória. Pela natureza da biblioteca, objetos utilizados no processamento de imagens precisam ter seu ciclo de vida gerenciado corretamente. Problemas iniciais nesse processo ocasionaram erros e mau funcionamento do código. A ferramenta auxiliou na identificação de possíveis causas e na sugestão de soluções.
  
  -Linhas 729 a 738 — Desenvolvimento ativo:
    Houve participação direta da IA na elaboração da função responsável pela conversão de arquivos de imagem para Base64. O aluno inicialmente apresentou dificuldades em compreender como realizar essa conversão em uma aplicação HTML e JavaScript, sendo necessário o auxílio da ferramenta para implementar a funcionalidade corretamente.
  
  -Linhas 777 a 872 — Desenvolvimento ativo
    A implementação do histórico de processamento e da integração entre as etapas de comparação das imagens recebeu auxílio direto da IA. A ideia e a lógica geral da funcionalidade foram definidas pelo aluno, enquanto a ferramenta auxiliou na construção e organização das funções necessárias. O código foi posteriormente integrado e testado pelo aluno.
  
  -Linhas 965 a 979 — Sugestão de implementação
    Após identificar um comportamento inesperado relacionado ao evento de clique do usuário, o aluno solicitou sugestões de implementação para o método addEventListener. A IA sugeriu a utilização de uma função assíncrona para permitir o funcionamento esperado do evento durante o processamento das requisições.

Do arquivo "backend.js":
  -No desenvolvimento do backend, o ChatGPT foi utilizado principalmente como ferramenta de orientação e apoio na implementação das integrações com as APIs da Replicate e da OpenAI. Devido à complexidade da comunicação
  entre frontend e backend e à pouca familiaridade inicial do aluno com JavaScript e consumo de APIs, foi necessário auxílio na organização da lógica das requisições, autenticação dos serviços e tratamento de erros. 
  
  -A ferramenta também auxiliou na identificação de problemas relacionados à validação dos dados, comunicação entre as aplicações, configuração de CORS e formatos das imagens enviados aos serviços externos. O aluno foi responsável por compreender, adaptar e integrar as soluções ao projeto, executar os testes e analisar os erros apresentados durante o desenvolvimento, realizando ajustes conforme os resultados obtidos.
