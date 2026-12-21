# Barbeiros Club

Site conceitual de uma barbearia **fictícia**, criado para praticar desenvolvimento front-end. Avaliações, planos, preços e horários são ilustrativos.

**Site publicado:** _(colocar o link aqui)_

## Capturas

| Computador | Celular |
|---|---|
| ![Versão para computador](capturas/desktop.png) | ![Versão para celular](capturas/celular.png) |

## Funcionalidades

- Menu de navegação suspenso
- Serviços com preços e clube de assinaturas
- Escolha de barbeiro, dias e horários fixos de 30 em 30 minutos, com solicitação enviada pelo WhatsApp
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

- Não há sistema de agenda: o formulário apenas envia uma solicitação, sem reservar o horário. Todos os horários aparecem como disponíveis, sem considerar pedidos de outras pessoas.
- Os barbeiros, dias e horários são fictícios. Para mudar, edite o bloco `BARBEIROS` no início do `script.js`.
- O projeto não tem servidor nem banco de dados.
- O número de WhatsApp é fictício. Para trocar, edite a constante `WHATSAPP` no início do `script.js`.

## Créditos das imagens

_(informar a origem e a licença de cada foto)_

## Meu papel e aprendizados

_(escrever com suas palavras)_
