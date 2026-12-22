# Barbeiros Club

Site conceitual de uma barbearia **fictícia**, criado para praticar desenvolvimento front-end. Avaliações, planos, preços e horários são ilustrativos.

**Site publicado:** (https://guiiml7.github.io/barbeiros-club/)

## Capturas

| Computador | Celular |
|---|---|
| ![Versão para computador](capturas/desktop.png) | ![Versão para celular](capturas/celular.png) |

## Funcionalidades

- Menu de navegação suspenso
- Serviços com preços e clube de assinaturas
- Escolha de barbeiro, dias e horários fixos de 30 em 30 minutos, com mensagem de solicitação pronta para copiar (demonstração, sem envio)
- Calendário em português, sem datas passadas nem domingos
- Galeria com imagem ampliada
- Layout responsivo e navegação por teclado

## Tecnologias

HTML5, CSS3, JavaScript, [Flatpickr](https://flatpickr.js.org/) 4.6.13 e [Font Awesome](https://fontawesome.com/) 6.5.2.

## Estrutura

    index.html
    style.css
    script.js
    imagens/
    capturas/

## Como executar

Baixe o projeto e abra o `index.html` no navegador. É preciso internet para carregar as bibliotecas.

## Limitações

- Não há sistema de agenda: o formulário apenas monta uma mensagem, sem enviar nem reservar o horário. Todos os horários aparecem como disponíveis, sem considerar pedidos de outras pessoas.
- Os barbeiros, dias e horários são fictícios. Para mudar, edite o bloco `BARBEIROS` no início do `script.js`.
- O projeto não tem servidor nem banco de dados.
- O WhatsApp é demonstrativo: o site mostra a mensagem numa janela e não envia nada.

## Créditos das imagens

As fotos foram obtidas em buscas no Google e no Pinterest. Os autores originais não foram identificados. As imagens são usadas apenas neste projeto de estudo, sem fins comerciais. Se você é autor de alguma foto e quer que ela seja removida, abra uma issue neste repositório.

## Meu papel e aprendizados

Criei a estrutura, o visual e as funções do site com HTML, CSS e JavaScript. Usei o Claude como assistente para revisar o código, corrigir problemas e explicar conceitos. Aprendi sobre acessibilidade, responsividade.