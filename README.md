# Guia do Calouro 2027 · TSI IFSP Itapetininga

Site que reúne, em uma única página, o que um estudante precisa saber para começar bem o curso de Tecnologia em Sistemas para Internet (TSI) do IFSP, Campus Itapetininga. Também serve de consulta para quem já é veterano.

## Por que existe

As informações de quem está chegando ficam espalhadas entre editais, regulamentos, o projeto pedagógico e listas de contato. O guia junta tudo em linguagem simples e com recursos interativos, para que o calouro encontre rápido o que procura.

## O que o guia oferece

| Seção | O que você encontra |
| --- | --- |
| Primeiros passos | Datas do Sisu 2027 e guia de matrícula passo a passo, com a lista de documentos |
| Horários | Grade do 1º, 3º e 5º semestres, com professor, e-mail e plantão de cada disciplina |
| Contatos | Busca de professores e setores, com cópia de e-mails |
| O curso | Matriz curricular que mostra os pré-requisitos e o que cada disciplina libera |
| Regras | Aprovação, faltas, abono e aproveitamento de estudos, com um simulador de situação |
| TCC e estágio | TCC, estágio, extensão e iniciação científica |
| Apoio | Atendimento sociopedagógico, NAPNE, biblioteca e laboratórios |
| Campus | Link para o [AccessMap](https://m4halic3.github.io/accessmap-ifsp/), mapa acessível criado por estudantes do curso em projeto de extensão |
| Dicas | Conselhos práticos e dúvidas comuns |

## Acessibilidade

O guia foi pensado para ser lido por todos:

- tema claro e escuro, que acompanha o sistema até a pessoa escolher um;
- texto ampliado em até 150%, alto contraste, mais espaçamento e links sublinhados;
- opção de reduzir as animações;
- tradução em Libras com o VLibras;
- navegação por teclado e descrições para leitores de tela.

As preferências ficam salvas somente no navegador de quem usa.

## Identidade visual

O visual segue a linguagem de colagem das publicações do curso: papel rasgado, letras recortadas, fita adesiva e fotos em meio-tom com borda de adesivo, em verde, vermelho e preto. As colagens foram montadas a partir de fotos em domínio público (CC0):

- [Head of Alexander the Great](https://www.flickr.com/photos/40632439@N00/44011989612), de Thad Zajdowicz
- [Mão com celular](https://www.flickr.com/photos/135396164@N05/23745887894), de freestocks.org
- [Notebook](https://www.rawpixel.com/image/5907652/photo-image-background-public-domain-technology), [disquetes](https://www.rawpixel.com/image/6040633/old-computer-disk-free-public-domain-cc0-photo) e [livros antigos](https://www.rawpixel.com/image/6027566/photo-image-book-public-domain-children), do rawpixel

A planta do campus vem do AccessMap (licença MIT).

## Como foi feito

O site usa HTML, SCSS e JavaScript, sem framework e sem banco de dados. O conteúdo que muda a cada semestre, como horários e contatos, fica separado do restante do código.

| Tecnologia | Papel no projeto |
| --- | --- |
| [Sass](https://sass-lang.com/) | Organiza os estilos e gera o CSS |
| [GSAP e ScrollTrigger](https://gsap.com/) | Animações de mouse e de rolagem |
| [Lenis](https://lenis.dev/) | Rolagem suave |
| [Atkinson Hyperlegible Next](https://www.brailleinstitute.org/freefont/) | Fonte dos textos, criada para leitores com baixa visão |
| [Anton](https://fonts.google.com/specimen/Anton), [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) e [Space Mono](https://fonts.google.com/specimen/Space+Mono) | Títulos, destaques e etiquetas |
| [Phosphor Icons](https://phosphoricons.com/) | Ícones |
| [VLibras](https://www.gov.br/governodigital/pt-br/acessibilidade-e-usuario/vlibras) | Tradução em Libras, carregada só quando ativada |

### Organização

    index.html      conteúdo da página
    js/             dados do semestre, interações, preferências e animações
    scss/           estilos, com as cores de cada tema
    css/            CSS gerado a partir do SCSS
    vendor/         bibliotecas externas
    assets/         logo, fotos e colagens

## Fontes das informações

Projeto Pedagógico do Curso, estrutura curricular, horário 1/2027, plantão docente 1/2026, regulamentos de abono de faltas e de aproveitamento de estudos, página do curso no site do campus, Edital SESu nº 98/2026 (Sisu 2027), Edital IFSP-SISU nº 10/2026 e manuais de matrícula do IFSP.

Este guia é informativo. Em caso de divergência, valem os documentos oficiais do IFSP.
