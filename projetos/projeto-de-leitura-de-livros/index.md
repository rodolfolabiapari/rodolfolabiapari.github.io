---
title: Projeto de Leitura de Livros
created: 2026-07-01
updated: 2026-07-01
draft: false
tags:
  - projeto
description: Catalogação dos livros lidos, com o paginômetro e a lista de leitura.
lang: pt-br
enableToc: true
aliases:
  - projetos/books-that-i-read
  - projetos/livros-que-já-li
  - projetos/leitura
---

Acredito que tudo começou por causa desse livro:

![[pasted-image-20261217145609.jpg]]

Antes de começar, algumas curiosidades:

1. Paginômetro: já li cerca de $77000$ páginas até agora;
2. O maior livro que já li até agora foi <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Livro Os Miseráveis</span>, de Victor Hugo, com cerca de 1500 páginas e, sendo volume único, pesa 2,090 kg. Sua foto está logo abaixo.

![[livro-os-miseraveis.jpg]]

Tenho mania de catalogar algumas coisas que faço.
O hábito de ler livros na minha vida veio um pouco tarde, já na minha vida adulta. Dessa forma, já tinha ferramentas suficientes para registrar os livros e a época na qual os li.

## Tentativas de Registros de Leitura

### Calibre + Planilhas - Minha Primeira Catalogação

Eu, já cataloguei usando programas de computador como o [Calibre - ebook Manager](https://calibre-ebook.com/), mas com tenho muitos livros físicos, não deu muito certo, e eu não adaptei com a aplicação. E o pior, não consegui adaptá-la ao meu [[Projeto Homelab]].

Junto com a época do Calibre, também criei coragem e cataloguei, um a um, utilizando aplicativo do telefone que lê QRCode de livros e faz uma catalogação prévia chamada [NeverTooManyBooks](https://github.com/tfonteyn/NeverTooManyBooks) disponível no <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">F Droid Store</span> por meio do repositório <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">IzzyOnDroid</span>.

### <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Skoob</span> e a *Gamification*

Quando cansei do Calibre e das planilhas, descobri o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Skoob</span> na qual permitia registrar, diariamente, com um desafio com outras pessoas, quantas páginas você lê e a regularidade anual, mostrando quantos dias consecutivos você lê.

Devo admitir que isso ajudou muito meu desenvolvimento já que é uma *gamification* da leitura. Preciso conferir mas acho que meu recorde consecutivo era de +120 dias.
E para isso funcionar, eu coloquei uma meta simples de pelo menos ==🟢uma página por dia==. Tinha que ser 1 página inteira, não valia 1 parágrafo pois a plataforma trabalha por páginas e porcentagem.

![[pasted-image-20261217165112.jpg]]


> [!info] Se eu tava na roça e não tinha internet, não adiantava ler quantas páginas fossem no telefone. Não era possível registrar no <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Skoob</span> e com isso eu perdia toda minha ofensiva 😞.


Na leitura do <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Livro Os Miseráveis</span>, isso fez com que eu lesse muito já que eu queria sempre avançar $1\%$ e isso, para um livro de cerca de 1500 páginas é tentar ter uma meta de 15 páginas por dia.

> [!tip] **Curiosidade:** a maioria dos meus livros são em formato físico. 

### Meu Problema com Redes Sociais

Mas eu tenho um problema sério. Salvar leituras e históricos em uma plataforma social me dá aflição.
Sinto que eu estou vendendo de graça minha vida gostos pessoais para a internet.

Com isso eu descobri que dentro do [[Obsidian]] existe Plugins específicos para bibliotecas de livros, leituras e anotações 🤟.

![[pasted-image-20261217165323.jpg]]

### O Obsidian e os Plugins para Livros

Cada livro é uma nota na pasta `Books/`, com os metadados no frontmatter (autores, editora, ISBN, páginas, capa, status, avaliação, gênero e tags) e, no corpo, [[Obsidian|Obsidian Bases]] embutidas para personagens, conceitos e lugares ligados ao livro.

Para adicionar um livro novo, uso o <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Obsidian Book Search Plugin</span>. 
Executo o comando `Create new book note`, busco por título ou autor e ele consulta o Google Books, baixa a capa e preenche o template com os metadados. 
Às vezes a busca do Google devolve erro 503; nesses casos dá para usar o *Global Book Search* (no qual eu também tenho configurado), que pesquisa em vários catálogos, como Google Books, Goodreads, Open Library, StoryGraph e um Calibre local, e permite escolher de qual fonte puxar cada campo. 
Cria-se então a nota já no formato da minha estante virtual.
Quase não digito metadado à mão.

![[gaia-tomando-sol-inverno.webp]]

Só ter os livros já seria muito bom.
Mas eu descobri a outra metade da perfeição.

O <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">Obsidian Bookshelf Plugin</span> é que monta a biblioteca. 
Varre a pasta de livros, lê o frontmatter das notas e gera a estante em galeria ou tabela, com filtros por status, ordenação, detalhes do livro e estatísticas de leitura.
O registro de leitura é feito por um modal do próprio plugin: escolho o livro, a ação (iniciar, avançar, terminar ou abandonar), a data e o intervalo de páginas lido. 
Ele grava isso como uma linha com data dentro da seção `## Reading Journey` da nota do livro, no formato `2026-05-08: 121-137`. Status e as estatísticas (páginas lidas, ofensiva de leitura e gráficos) são calculados a partir desse histórico.
O plugin também reconhece lançamentos numa seção `Reading` da nota diária, mas hoje os meus lançamentos novos vão para a nota do livro.

Como tudo fica em Markdown no vault, sincronizado por [[git]], o histórico de leitura é meu e não depende de rede social.

![[pasted-image-20261217145151.jpg]]
## Minha Biblioteca

Minha primeira estante de livros foi uma ==🟣Caixa de Verduras com um tapete em cima==.

![[pasted-image-20261217145327.jpg]]

Já tive também livros no chão e em estante de aço.
Mas Hoje minha estante é de madeira de demolição na qual eu sou apaixonado e escolhida a dedo por <span class="seed" title="Esta nota não está disponível por: 1) não existir ainda; ou 2) ser de classificação interna/restrita.">minha esposa</span>.

Acredito que mais de $80\%$ dos meus livros foram comprados nas Ferias de Livros como a [Festa do Livro da USP](https://festadolivro.edusp.com.br/) na qual possuem ==excelentes descontos== mesmo pra quem compra online!

## Lista de Livros Lidos

Todos os livros abaixo eu já li. Tenho uma coleção, não listada aqui, de _para ler_.

Abaixo segue os livros em ordem alfabética.

| Título                                                                            | Autores                                                 | Editora                     | Páginas |
| --------------------------------------------------------------------------------- | ------------------------------------------------------- | --------------------------- | ------- |
| A Cabana                                                                          | William P. Young                                        | Sextante                    | 240     |
| A Casa Torta (LP&M Pocket)                                                        | Agatha Christie                                         | L&PM                        | 240     |
| A Casa                                                                            | Murillo Pocci                                           | Murillo Pocci Editora Skull | 123     |
| A Cidade do Sol                                                                   | Khaled Hosseini                                         | Nova Fronteira              | 410     |
| A Civilização dos Megálitos (Grandes Civilizações Desaparecidas)                  | Marc Orens                                              | Otto Pierre Editores        | 354     |
| A Cor que Caiu do Espaço                                                          | H. P. Lovecraft                                         | Hedra                       | 104     |
| A Dança dos Dragões (As Crônicas de Gelo e Fogo, vol. 5)                          | George R. R. Martin                                     | Suma                        | 823     |
| A Fúria Dos Reis (As Crônicas de Gelo e Fogo, vol. 2)                             | George R. R. Martin                                     | Leya                        | 648     |
| A Guerra dos Tronos (As Crônicas de Gelo e Fogo, vol. 1)                          | George R. R. Martin                                     | Suma                        | 600     |
| A Mão Misteriosa                                                                  | Agatha Christie                                         | L&PM Pocket                 | 148     |
| A Sociedade do Anel (O Senhor dos Anéis, vol. 1)                                  | J. R. R. Tolkien                                        | HarperCollins Brasil        | 576     |
| A Tormenta De Espadas (As Crônicas de Gelo e Fogo, vol. 3)                        | George R. R. Martin                                     | Leya                        | 832     |
| A Volta ao Mundo em 80 Dias                                                       | Júlio Verne                                             | L&PM                        | 250     |
| A casa dos budas ditosos                                                          | João Ubaldo Ribeiro                                     | Alfaguara                   | 140     |
| A cor púrpura                                                                     | Alice Walker                                            | José Olympio                | 321     |
| A guerra não tem rosto de mulher                                                  | Svetlana Aleksievitch                                   | Companhia das Letras        | 339     |
| A hora da estrela                                                                 | Clarice Lispector                                       | Rocco                       | 96      |
| A luta contra o terrorismo                                                        | Reginaldo Nasser                                        | Contracorrente              | 241     |
| A náusea (Clássicos de Ouro)                                                      | Jean-Paul Sartre                                        | Nova Fronteira              | 204     |
| A parte que falta encontra o grande O                                             | Shel Silverstein                                        | Companhia das Letrinhas     | 120     |
| Admirável mundo novo                                                              | Aldous Huxley                                           | Biblioteca Azul             | 308     |
| Anne de Green Gables (Anne de Green Gables, vol. 1)                               | L. M. Montgomery                                        | Nova Fronteira              | 392     |
| Aprendendo Inteligência                                                           | Pierluigi Piazzi                                        | Aleph                       | 143     |
| Armas, germes e aço                                                               | Jared Diamond                                           | Record                      | 688     |
| As Almas Rebeldes                                                                 | Khalil Gibran                                           | Record                      | 110     |
| As Crônicas de Nárnia (As Crônicas de Nárnia)                                     | C. S. Lewis                                             | WMF Martins Fontes          | 643     |
| As Duas Torres (O Senhor dos Anéis, vol. 2)                                       | J. R. R. Tolkien                                        | HarperCollins Brasil        | 464     |
| As cavernas de aço (Robôs, vol. 1)                                                | Isaac Asimov                                            | Aleph                       | 304     |
| As rãs                                                                            | Mo Yan                                                  | Companhia das Letras        | 392     |
| Assassinato na Casa do Pastor                                                     | Agatha Christie                                         | L&PM                        | 191     |
| Assassinato no Expresso Oriente (Hercule Poirot, vol. 10)                         | Agatha Christie                                         | L&PM                        | 248     |
| Assassinatos na Academia Brasileira de Letras                                     | Jô Soares                                               | Companhia das Letras        | 256     |
| Aventura em Bagdá                                                                 | Agatha Christie                                         | L&PM Pocket                 | 186     |
| Bilhões e bilhões                                                                 | Carl Sagan                                              | Companhia de Bolso          | 292     |
| Blade Runner                                                                      | Philip K. Dick                                          | Aleph                       | 316     |
| Box O Essencial da Estratégia                                                     | Sun Tzu                                                 | Hunter Books                | 528     |
| Cai o Pano                                                                        | Agatha Christie                                         | L&PM Pocket                 | 184     |
| Calamidade (Os Executores, vol. 3)                                                | Brandon Sanderson                                       | Aleph                       | 382     |
| Capitães da Areia                                                                 | Jorge Amado                                             | Companhia das Letras        | 288     |
| Carta ao pai                                                                      | Franz Kafka                                             | Companhia das Letras        | 88      |
| Casta                                                                             | Isabel Wilkerson                                        | Zahar                       | 534     |
| Cem anos de solidão                                                               | Gabriel García Márquez                                  | Record                      | 417     |
| China: O Despertar do Dragão                                                      | Luis Giffoni                                            | Leitura                     | 187     |
| Clube da Luta (Clube da Luta, vol. 1)                                             | Chuck Palahniuk                                         | Leya                        | 272     |
| Colonialismo e luta anticolonial                                                  | Domenico Losurdo                                        | Boitempo                    | 216     |
| Como funciona o Fascismo                                                          | Jason Stanley                                           | L&PM                        | 192     |
| Contos de horror do século XIX (Coleção Listrada)                                 | Edgar Allan Poe                                         | Companhia das Letras        | 552     |
| Contos reunidos (Coleção Leste)                                                   | Fiódor Dostoiévski                                      | Editora 34                  | 552     |
| Convite para um Homicídio                                                         | Agatha Christie                                         | L&PM Pocket                 | 180     |
| Coração das trevas                                                                | Joseph Conrad                                           | Companhia de Bolso          | 151     |
| Coração de Aço (Os Executores, vol. 1)                                            | Brandon Sanderson                                       | Aleph                       | 376     |
| Cortina de Ferro                                                                  | Marques Rebelo                                          | José Olympio                | 208     |
| Cosmos                                                                            | Carl Sagan                                              | Companhia das Letras        | 390     |
| Cristianismo puro e simples [Edição especial]                                     | C. S. Lewis                                             | Thomas Nelson Brasil        | 288     |
| Death Note (Death Note, vol. 1)                                                   | Tsugumi Ohba Takeshi Obata                              | JBC                         | 400     |
| Death Note - Black Edition, vol. 03                                               | Tsugumi Ohba                                            | JBC                         | 424     |
| Death Note - Black Edition, vol. 04                                               | Tsugumi Ohba                                            | JBC                         | 418     |
| Death Note - Black Edition, vol. 05                                               | Tsugumi Ohba                                            | JBC                         | 384     |
| Death Note - Black Edition, vol. 06                                               | Tsugumi Ohba                                            | JBC                         | 432     |
| Death Note - Black Edition                                                        | Tsugumi Ohba Takeshi Obata                              | JBC                         | 410     |
| Demian                                                                            | Hermann Hesse                                           | Record                      | 224     |
| Devorando o Vizinho: uma História do Canibalismo                                  | Daniel Diehl                                            | Editora Globo               | 344     |
| Digital Zettelkasten                                                              | David Kadavy                                            | Kadavy, Inc.                | 79      |
| Docker Deep Dive                                                                  | Nigel Poulton                                           | Publicação independente     | 250     |
| Dom Casmurro                                                                      | Machado de Assis                                        | Penkal                      | 371     |
| Drácula                                                                           | Bram Stoker                                             | Editora Pandorga            | 502     |
| Duna (Crônicas de Duna, vol. 1)                                                   | Frank Herbert                                           | Aleph                       | 680     |
| Emergência                                                                        | Steven Johnson                                          | Zahar                       | 231     |
| Encontro com a Morte                                                              | Agatha Christie                                         | L&PM                        | 394     |
| Ensaio sobre a cegueira                                                           | José Saramago                                           | Companhia das Letras        | 324     |
| Ensaio sobre a lucidez                                                            | José Saramago                                           | Companhia das Letras        | 328     |
| Estamos começando nossa descida                                                   | James Meek                                              | Record                      | 336     |
| Estação Carandiru                                                                 | Drauzio Varella                                         | Companhia de Bolso          | 236     |
| Estrela Vermelha Sobre o Terceiro Mundo                                           | Vijay Prashad                                           | Expressão Popular           | 152     |
| Eu, robô                                                                          | Isaac Asimov                                            | Aleph                       | 323     |
| Fahrenheit 451                                                                    | Ray Bradbury                                            | Biblioteca Azul             | 76      |
| Filhos de Duna (Crônicas de Duna, vol. 3)                                         | Frank Herbert                                           | Aleph                       | 528     |
| Filosofia para todos                                                              | Matthew Chrisman Duncan Pritchard                       | L&PM                        | 224     |
| Flores para Algernon                                                              | Daniel Keyes                                            | Aleph                       | 345     |
| Fortaleza Digital                                                                 | Dan Brown                                               | Sextante                    | 474     |
| Frankenstein                                                                      | Mary Shelley                                            | Companhia das Letras        | 248     |
| Fuga do Campo 14                                                                  | Blaine Harden                                           | Intrínseca                  | 232     |
| Fundação (Trilogia da Fundação, vol. 1)                                           | Isaac Asimov                                            | Aleph                       | 320     |
| Gataca (Franck Sharko, vol. 2)                                                    | Franck Thilliez                                         | Intrínseca                  | 432     |
| Grande sertão: veredas                                                            | João Guimarães Rosa                                     | Companhia das Letras        | 736     |
| Habibi                                                                            | Craig Thompson                                          | Quadrinhos na Cia           | 674     |
| Harry Potter e a Câmara Secreta (Harry Potter, vol. 2)                            | J. K. Rowling                                           | Rocco                       | 252     |
| Harry Potter e a Ordem da Fênix (Harry Potter, vol. 5)                            | J. K. Rowling                                           | Rocco                       | 999     |
| Harry Potter e a Pedra Filosofal (Harry Potter, vol. 1)                           | J. K. Rowling                                           | Rocco                       | 223     |
| Harry Potter e as Relíquias da Morte (Harry Potter, vol. 7)                       | J. K. Rowling                                           | Rocco                       | 638     |
| Harry Potter e o Cálice de Fogo (Harry Potter, vol. 4)                            | J. K. Rowling                                           | Rocco                       | 535     |
| Harry Potter e o Enigma do Príncipe (Harry Potter, vol. 6)                        | J. K. Rowling                                           | Rocco                       | 654     |
| Harry Potter e o Prisioneiro de Azkaban (Harry Potter, vol. 3)                    | J. K. Rowling                                           | Rocco                       | 454     |
| Herdeiras de Duna (Crônicas de Duna, vol. 6)                                      | Frank Herbert                                           | Aleph                       | 528     |
| Ideias para adiar o fim do mundo                                                  | Ailton Krenak                                           | Companhia das Letras        | 70      |
| Imperador Deus de Duna (Crônicas de Duna, vol. 4)                                 | Frank Herbert                                           | Aleph                       | 512     |
| Implementing GitOps with Kubernetes                                               | Pietro Libro Artem Lajko                                | Packt Publishing            | 444     |
| Inferno (A Divina Comédia, vol. 1)                                                | Dante Alighieri                                         | Principis                   | 240     |
| Inferno (Robert Langdon, vol. 4)                                                  | Dan Brown                                               | Arqueiro                    | 448     |
| Joyland                                                                           | Stephen King                                            | Suma                        | 301     |
| Kubernetes: An Enterprise Guide                                                   | Marc Boorshtein Scott Surovich                          | Packt Publishing            | 576     |
| Kubernetes: Up and Running                                                        | Brendan Burns Joe Beda Kelsey Lachlan Evenson-Hightower | O'Reilly Media              | 329     |
| Laranja mecânica                                                                  | Anthony Burgess                                         | Aleph                       | 198     |
| Learning the vi and Vim Editors                                                   | Arnold Robbins Elbert Hannah Linda Lamb                 | O'Reilly Media              | 496     |
| Logicomix                                                                         | Apostolos Doxiadis                                      | Martins Fontes              | 372     |
| Malcolm X fala                                                                    | Malcolm X                                               | Ubu                         | 322     |
| Maus                                                                              | Art Spiegelman                                          | Companhia das Letras        | 140     |
| Memórias Póstumas de Brás Cubas                                                   | Machado de Assis                                        | Penkal                      | 312     |
| Memórias de um caçador (Coleção Leste)                                            | Ivan Turgueniev                                         | Editora 34                  | 488     |
| Meninas (Coleção Leste)                                                           | Liudmila Ulitskaia                                      | Editora 34                  | 168     |
| Messias de Duna (Crônicas de Duna, vol. 2)                                        | Frank Herbert                                           | Aleph                       | 272     |
| Mistborn (Mistborn, vol. 1)                                                       | Brandon Sanderson                                       | Tor Fantasy                 | 916     |
| Modernidade líquida                                                               | Zygmunt Bauman                                          | Zahar                       | 307     |
| Morte na Mesopotâmia                                                              | Agatha Christie                                         | L&PM                        | 172     |
| Morte na praia                                                                    | Agatha Christie                                         | L&PM                        | 200     |
| Na Terra do Cervo Branco                                                          | Chen Zhongshi                                           | Estação Liberdade           | 857     |
| Noite Sem Fim                                                                     | Agatha Christie                                         | L&PM                        | 196     |
| Noite na Taverna (Clássicos da Literatura)                                        | Álvares de Azevedo                                      | Sol 90                      | 112     |
| Noite na Taverna / Macário (A Obra-Prima de Cada Autor, vol. 144)                 | Álvares de Azevedo                                      | Martin Claret               | 132     |
| Noites Brancas (Biblioteca de Ouro da Literatura Universal)                       | Fiódor Dostoiévski                                      | América do Sul              | 93      |
| Nós                                                                               | Ievgueni Zamiatin                                       | Aleph                       | 300     |
| O Atentado                                                                        | Yasmina Khadra                                          | Sa Editora                  | 253     |
| O Caminho dos Reis (Os Relatos da Guerra das Tempestades, vol. 1)                 | Brandon Sanderson                                       | Trama                       | 1240    |
| O Conto da Ilha Desconhecida                                                      | José Saramago                                           | Companhia das Letras        | 45      |
| O Corcunda de Notre-Dame                                                          | Victor Hugo                                             | Companhia das Letras        | 680     |
| O Cortiço                                                                         | Aluísio Azevedo                                         | DC                          | 290     |
| O Corvo e Suas Traduções                                                          | Edgar Allan Poe                                         | Leya                        | 145     |
| O Demonologista                                                                   | Andrew Pyper                                            | DarkSide Books              | 281     |
| O Diário de Anne Frank                                                            | Anne Frank                                              | Record                      | 283     |
| O Enigma do Autódromo de Interlagos                                               | Stella Carr                                             | Pioneira                    | 120     |
| O Festim dos Corvos (As Crônicas de Gelo e Fogo, vol. 4)                          | George R. R. Martin                                     | Suma                        | 916     |
| O Guarani                                                                         | José de Alencar                                         | Penkal                      | 482     |
| O Hobbit                                                                          | J. R. R. Tolkien                                        | HarperCollins Brasil        | 335     |
| O Livro de Ouro da Mitologia                                                      | Thomas Bulfinch                                         | Martin Claret               | 478     |
| O Menino do Dedo Verde                                                            | Maurice Druon                                           | José Olympio                | 120     |
| O Morro dos Ventos Uivantes                                                       | Emily Brontë                                            | Principis                   | 24      |
| O Médico e o Monstro                                                              | Robert Louis Stevenson                                  | Principis                   | 102     |
| O Nome da Rosa (Box Umberto Eco)                                                  | Umberto Eco                                             | Record                      | 616     |
| O Ovo de Cristal                                                                  | H. G. Wells                                             | Rodrigo Moncks              | 19      |
| O Pequeno Príncipe                                                                | Antoine de Saint-Exupéry                                | Agir                        | 70      |
| O Príncipe (A Obra-prima de Cada Autor, vol. 2)                                   | Nicolau Maquiavel                                       | Martin Claret               | 214     |
| O Retorno do Rei (O Senhor dos Anéis, vol. 3)                                     | J. R. R. Tolkien                                        | HarperCollins Brasil        | 528     |
| O Silmarillion                                                                    | J. R. R. Tolkien                                        | HarperCollins Brasil        | 565     |
| O Vento Solar                                                                     | Arthur C. Clarke                                        | Círculo do Livro            | 232     |
| O adolescente (Coleção Leste)                                                     | Fiódor Dostoiévski                                      | Editora 34                  | 624     |
| O auto da barca do inferno e outras histórias                                     | Gil Vicente                                             | Principis                   | 224     |
| O conto da aia (O conto da aia, vol. 1)                                           | Margaret Atwood                                         | Rocco                       | 368     |
| O eleito                                                                          | Thomas Mann                                             | Companhia das Letras        | 235     |
| O homem do Castelo Alto                                                           | Philip K. Dick                                          | Aleph                       | 354     |
| O homem do terno marrom (A Rainha do Crime)                                       | Agatha Christie                                         | Record                      | 203     |
| O iluminado (Biblioteca Stephen King)                                             | Stephen King                                            | Suma                        | 520     |
| O mundo assombrado pelos demônios                                                 | Carl Sagan                                              | Companhia de Bolso          | 442     |
| O mundo de Sofia                                                                  | Jostein Gaarder                                         | Companhia das Letras        | 409     |
| O problema dos três corpos (O Problema Dos Três Corpos, vol. 1)                   | Cixin Liu                                               | Suma                        | 320     |
| O retrato de Dorian Gray                                                          | Oscar Wilde                                             | Penguin Companhia           | 258     |
| O sol desvelado (Robôs, vol. 2)                                                   | Isaac Asimov                                            | Aleph                       | 288     |
| O tatuador de Auschwitz                                                           | Heather Morris                                          | Editora Planeta             | 262     |
| O universo numa casca de noz                                                      | Stephen Hawking                                         | Intrínseca                  | 298     |
| Operação Lava Jato e a Democracia Brasileira                                      | Fábio Kerche João Feres Junior                          | Contracorrente              | 187     |
| Origem (Robert Langdon, vol. 5)                                                   | Dan Brown                                               | Arqueiro                    | 432     |
| Os 120 dias de Sodoma                                                             | Marquês de Sade                                         | Penguin Companhia           | 653     |
| Os Buddenbrook                                                                    | Thomas Mann                                             | Companhia das Letras        | 646     |
| Os Filhos de Húrin                                                                | J. R. R. Tolkien                                        | HarperCollins Brasil        | 259     |
| Os Irmãos Karamázov (Coleção Leste, vol. 1)                                       | Fiódor Dostoiévski                                      | Editora 34                  | 448     |
| Os Irmãos Karamázov (Leste, vol. 2)                                               | Fiódor Dostoiévski                                      | Editora 34                  | 592     |
| Os Miseráveis                                                                     | Victor Hugo                                             | Martin Claret               | 1511    |
| Os Três Mosqueteiros (Clássicos Universais)                                       | Alexandre Dumas                                         | Melhoramentos               | 48      |
| Os demônios (Coleção Leste)                                                       | Fiódor Dostoiévski                                      | Editora 34                  | 704     |
| Os robôs da alvorada (Robôs, vol. 3)                                              | Isaac Asimov                                            | Aleph                       | 544     |
| Os sete maridos de Evelyn Hugo                                                    | Taylor Jenkins Reid                                     | Paralela                    | 414     |
| Pastoral americana                                                                | Philip Roth                                             | Companhia das Letras        | 396     |
| Ponto de Impacto                                                                  | Dan Brown                                               | Arqueiro                    | 627     |
| Prisioneiras                                                                      | Drauzio Varella                                         | Companhia das Letras        | 262     |
| Privacidade é poder                                                               | Carissa Veliz                                           | Contracorrente              | 297     |
| Pro Git (Second Edition)                                                          | Scott Chacon Ben Straub                                 | Apress Open                 | 456     |
| Queimando na água, Afogando-se na chama                                           | Charles Bukowski                                        | L&PM                        | 265     |
| Razão e Sensibilidade                                                             | Jane Austen                                             | Pé da Letra                 | 339     |
| Ruah                                                                              | Padre Marcelo Rossi                                     | Principium Editorial        | 75      |
| Rápido e devagar                                                                  | Daniel Kahneman                                         | Objetiva                    | 442     |
| Sapiens                                                                           | Yuval Noah Harari                                       | Companhia das Letras        | 363     |
| Senhor das moscas                                                                 | William Golding                                         | Alfaguara                   | 255     |
| Sidarta                                                                           | Hermann Hesse                                           | Record                      | 272     |
| Sob a redoma                                                                      | Stephen King                                            | Suma                        | 1025    |
| Sobrevivendo no inferno                                                           | Racionais MC's                                          | Companhia das Letras        | 125     |
| Star Wars                                                                         | George Lucas                                            | DarkSide Books              | 64      |
| The Hero of Ages (Mistborn, vol. 3)                                               | Brandon Sanderson                                       | Tor Fantasy                 | 873     |
| The Kubernetes Book                                                               | Nigel Poulton                                           | Amazon                      | 505     |
| The PARA Method                                                                   | Tiago Forte                                             | Simon & Schuster            | 208     |
| The Rollings Stones (Coleção Folha. Rock Stars, vol. 1)                           | Helton Ribeiro                                          | Imaginaribooks              | 64      |
| The Well of Ascension (Mistborn, vol. 2)                                          | Brandon Sanderson                                       | Tor Fantasy                 | 910     |
| Tocando A Distância                                                               | Deborah Curtis                                          | Edições Ideal               | 328     |
| Tormenta de Fogo (Os Executores, vol. 2)                                          | Brandon Sanderson                                       | Aleph                       | 376     |
| Torto arado (Trilogia da Terra, vol. 1)                                           | Itamar Vieira Junior                                    | Todavia                     | 264     |
| Ubik                                                                              | Philip K. Dick                                          | Aleph                       | 241     |
| Ulysses                                                                           | James Joyce                                             | Pandora's Box               | 1112    |
| Um Náufrago que Ri                                                                | Rogério Menezes                                         | Record                      | 1351    |
| Uma Breve História da Filosofia                                                   | Nigel Warburton                                         | L&PM Pocket                 | 214     |
| Veronika decide morrer (E No Sétimo Dia..., vol. 2)                               | Paulo Coelho                                            | Paralela                    | 240     |
| Viagem ao Centro da Terra (Grandes Clássicos da Literatura em Quadrinhos, vol. 7) | Júlio Verne                                             | L&PM                        | 64      |
| Vida e destino                                                                    | Vassili Grossman                                        | Alfaguara                   | 842     |
| Vozes de Tchernóbil                                                               | Svetlana Aleksievitch                                   | Companhia das Letras        | 312     |
| WE3 - Instinto De Sobrevivência (Edição Única)                                    | Grant Morrison e Frank Quitely                          | Panini Books                | 144     |
| Words of Radiance                                                                 | Brandon Sanderson                                       | Tor Books                   | 1104    |
| \"O Capital\" de Marx                                                             | Ben Fine Alfredo Saad Filho                             | Editora Contracorrente      | 249     |
| jQuery: A Biblioteca do Programador JavaScript - 1ª Edição                        | Maujor                                                  | Novatec                     | 432     |
| Édipo Rei (Biblioteca de Ouro da Literatura Universal, vol. 9)                    | Sófocles                                                | Editora América do Sul      | 95      |
| Última parada: Auschwitz                                                          | Eddy De Wind                                            | Editora Planeta             | 205     |

## Veja Também

- [[Livros Lidos em 2026]]
- [[Livros Lidos em 2025]]
- [[Gerando Senhas Fortes]]
- [[Tricotilomania]]
- [[Algumas Conquistas Feitos e Lembranças Inesquecíveis|Algumas Conquistas, Feitos e Lembranças Inesquecíveis]]
- [[Meus Projetos Open Source]]
