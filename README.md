# All'Italiana

Site de uma pizzaria fictícia, feito para a disciplina de Programação Web Front-end (UTFPR Cornélio Procópio). Só HTML, CSS e JavaScript, sem framework.

Site publicado: https://gabrielhfpirolo.github.io/FrontEnd_UTFPR/
Repositório: https://github.com/GabrielHFPirolo/FrontEnd_UTFPR

Integrantes

- Gabriel Henrique Ferreira Pirolo: HTML e CSS base (header, cardápio, nossa história e rodapé) e currículo
- Pedro Henrique Romano Gedminas: delivery, galeria, JavaScript, modo escuro, cadastro, login e admin

## Organização dos arquivos

    index.html     página principal
    cadastro.html  formulário de cadastro
    login.html     formulário de login
    admin.html     cadastro de usuários no Local Storage
    style.css      estilos de todas as páginas
    main.js        JavaScript do site
    admin.js       JavaScript da página admin
    images/        fotos e logos
    Curriculum/    página do currículo

## index.html

Seções na ordem em que aparecem: header com menu, cardápio, delivery, galeria, nossa história e rodapé. O menu e o rodapé se repetem nas outras páginas.

O cardápio começa vazio no HTML. Os cartões são criados pelo main.js a partir dos arrays pizzas, bebidas e combos.

## style.css

Está na mesma ordem da página: variáveis de cor, base, header e menu, botões, cardápio, delivery, galeria, nossa história, formulários, rodapé e por último as media queries (900px e 640px).

As cores ficam em variáveis no :root. O modo escuro só troca esses valores em :root[data-theme="dark"].

## main.js

Roda em todas as páginas. O que só existe na index fica dentro de if.

- dados do cardápio (arrays no topo do arquivo)
- modo escuro: o tema fica salvo no Local Storage (chave "tema")
- menu hambúrguer, botão de voltar ao topo e destaque do link da seção visível
- abas, busca e filtros do cardápio
- lightbox da galeria
- link do WhatsApp e indicador de aberto ou fechado
- confirmação de senha do cadastro

## admin.js

Cadastro de nome e e-mail, lista na tela, pesquisa, excluir um, excluir todos e limpar campos. Os dados ficam no Local Storage na chave allitaliana_usuarios, no formato { "usuarios": [ { id, nome, email, data } ] }.

## Como rodar

Abrir o index.html no navegador ou usar o Live Server do VS Code. O fundo do header e as fontes vêm da internet (Unsplash e Google Fonts).

Cardápio, endereço, telefone e WhatsApp são fictícios. As fotos são do Unsplash (Ivan Torres e Nik Owens) e as da galeria são recortes delas.
