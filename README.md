# Barbeiros Club

**[Galeria tradicional](https://guiiml7.github.io/barbeiros-club/)** · **[Galeria com carrossel](https://guiiml7.github.io/barbeiros-club/carrossel/)**

[Comparar as galerias](#duas-versões-da-galeria) · [Executar localmente](#como-executar-localmente)

Projeto front-end de uma barbearia fictícia. O visitante pode conhecer os serviços, comparar planos, explorar seis estilos de corte e montar um pedido de agendamento.

> **Demonstração** — Os profissionais, preços, avaliações e horários são fictícios. A mensagem fica disponível para cópia. O site não envia pedidos pelo WhatsApp nem confirma reservas.

## Prévia

| Computador | Celular |
| :---: | :---: |
| ![Página inicial do Barbeiros Club no computador](capturas/desktop.png) | ![Página inicial do Barbeiros Club no celular](capturas/celular.png) |

## Duas versões da galeria

A seção **Nossa Arte** explora duas formas de escolher um corte. A grade permite comparar vários estilos de uma vez. O carrossel dá destaque a uma foto por vez e permite percorrer os detalhes sem fechar a visualização ampliada.

| | Galeria em grade | Carrossel |
| --- | --- | --- |
| Apresentação | Fotos lado a lado em colunas responsivas | Foto central em destaque e vizinhas menores |
| Como explorar | Percorra a página e escolha uma foto | Arraste, use as setas ou selecione uma foto lateral |
| Como ampliar | Selecione a foto desejada | Selecione a foto central |
| Como fechar | Botão de fechar, clique fora ou `Esc` | Os mesmos controles, com retorno à posição do carrossel |
| Acesso | [Galeria tradicional](https://guiiml7.github.io/barbeiros-club/) | [Galeria com carrossel](https://guiiml7.github.io/barbeiros-club/carrossel/) |

No carrossel, as prévias usam molduras **3:4**. O recorte preenche a moldura sem distorcer a foto. Ao ampliar, a imagem aparece inteira, na proporção original.

**Para comparar as versões**, experimente localizar o corte *Social e Barba* e depois comparar os detalhes do *Degradê* e do *Taper Fade*. Em qual galeria foi mais rápido encontrar o corte? Em qual foi mais fácil avaliar o acabamento?

## Como funciona o agendamento

1. Escolha corte, barba ou o combo de corte e barba.
2. Selecione um barbeiro. O calendário em português habilita os dias de atendimento desse profissional.
3. Escolha a data e um dos horários em intervalos de 30 minutos. O formulário exclui datas passadas, domingos e horários que já passaram no dia atual.
4. Preencha seu nome e confira o serviço, o profissional, a data, o horário e o valor no resumo.
5. Abra a mensagem de solicitação e use **Copiar**. Se a cópia automática falhar, o texto fica selecionado para cópia manual.

Os horários são calculados no navegador com base no relógio do dispositivo. Como não há servidor de agendamento nem banco de dados, duas pessoas podem escolher o mesmo horário.

## Navegação e acessibilidade

- O menu suspenso permite acessar as seções do site e pode ser fechado com `Esc`.
- O formulário oferece seleção por teclado e destaca a opção escolhida.
- Na galeria com carrossel, use `←` e `→` para mudar de foto. Na visualização ampliada, `Tab` percorre os controles e `Esc` fecha a foto e devolve o foco à galeria.
- O carrossel respeita a preferência do sistema por movimento reduzido.
- Em telas baixas, a janela de mensagem permite rolagem interna para manter o conteúdo acessível.

## Como executar localmente

1. Baixe e extraia o ZIP do repositório ou clone o projeto com Git.

   ```bash
   git clone https://github.com/guiiml7/barbeiros-club.git
   cd barbeiros-club
   ```

2. Abra `index.html` no navegador para ver a versão principal.
3. Para testar a versão alternativa, abra `carrossel/index.html`.

Não há etapa de compilação. Mantenha a conexão com a internet para carregar o calendário e os ícones via CDN.

## Organização das duas versões

A estrutura mantém a versão principal na raiz e reúne os arquivos da alternativa em `carrossel/`.

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Seções da página, formulário e galeria em grade |
| `style.css` | Identidade visual, layout responsivo e estados de interação |
| `script.js` | Menu, galeria, calendário, resumo e mensagens |
| `imagens/` | Banner, fotos dos planos e cortes |
| `capturas/` | Prévias exibidas neste README |
| `carrossel/` | Versão alternativa com seus próprios `index.html`, `style.css`, `script.js` e `imagens/` |

### Como personalizar a agenda

No `script.js` da versão que deseja ajustar, procure as constantes abaixo.

| Constante | O que controla |
| --- | --- |
| `SERVICOS` | Nomes, preços e ícones do formulário |
| `BARBEIROS` | Profissionais e dias de atendimento, de 0 (domingo) a 6 (sábado) |
| `HORARIOS` | Abertura e fechamento durante a semana e aos sábados |
| `INTERVALO` | Minutos entre os horários oferecidos |

Ao alterar preços, confira também os cartões de serviços no HTML. Se a mudança valer para as duas versões, atualize as duas cópias.

## Tecnologias

| Tecnologia | Uso no projeto |
| --- | --- |
| HTML5 | Estrutura da página, formulários e janela de mensagem |
| CSS3 | Grid, Flexbox, enquadramento das fotos e transições |
| JavaScript | Interações por toque, mouse e teclado, regras da agenda e cópia de texto |
| [Flatpickr 4.6.13](https://flatpickr.js.org/) | Calendário em português com restrições de datas |
| [Font Awesome 6.5.2](https://fontawesome.com/) | Ícones dos serviços e controles de navegação |

## Desenvolvimento e aprendizados

Desenvolvi o Barbeiros Club para praticar HTML, CSS e JavaScript. Usei o ChatGPT no planejamento e na revisão das soluções e o Claude como apoio na implementação, nos testes e na explicação do código.

A galeria foi um dos principais exercícios do projeto. Para manter o carrossel estável ao alternar entre fotos de proporções diferentes, padronizei as prévias e preservei o enquadramento original na ampliação. Também pratiquei o controle de foco em janelas, a distinção entre toque e arraste e a adaptação do calendário a celulares na horizontal.

## Créditos das imagens

As fotografias foram encontradas em buscas no Google e no Pinterest. Os autores originais não foram identificados. As imagens são usadas neste projeto de estudo, sem fins comerciais. Se você é titular de uma imagem e deseja solicitar crédito ou remoção, [abra uma issue](https://github.com/guiiml7/barbeiros-club/issues) indicando a foto.
