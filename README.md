# Arcadia Bay Store

Projeto acadêmico intermediário de uma loja fictícia inspirada no universo de **Life Is Strange**.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Supabase
- Netlify

## Funcionalidades

- Página inicial
- Página sobre
- Catálogo de produtos
- Pesquisa por nome ou categoria
- Formulário de contato
- Cadastro e login
- Cadastro, edição e exclusão de produtos

## Estrutura MVC

```text
js/
├── model/
│   ├── ProdutoModel.js
│   ├── MensagemModel.js
│   └── UsuarioModel.js
├── view/
│   ├── ProdutoView.js
│   ├── ContatoView.js
│   └── AdminView.js
└── controller/
    ├── ProdutoController.js
    ├── ContatoController.js
    ├── AdminController.js
    └── SiteController.js
```

### Model

Responsável pelos dados e pela comunicação com o Supabase.

### View

Responsável por ler formulários e atualizar os elementos visuais da página.

### Controller

Responsável pelos eventos e pela comunicação entre Model e View.

Fluxo básico:

```text
Usuário → Controller → Model → Supabase
Usuário ← Controller ← View
```

## Configuração do Supabase

1. Crie um projeto no Supabase.
2. Abra o SQL Editor.
3. Execute o arquivo `supabase/schema.sql`.
4. Abra `js/config.js`.
5. Informe a URL e a chave pública `anon` do projeto.
6. Abra `admin.html` e crie uma conta.

Nesta versão acadêmica, qualquer usuário autenticado pode gerenciar os produtos.

Exemplo de conta:

```text
E-mail: admin@arcadiabay.com
Senha: Arcadia123
```

A conta precisa ser criada no Supabase usado pelo projeto.

## Executar

Abra a pasta no VS Code e utilize a extensão **Live Server**.

## Publicar no Netlify

1. Envie os arquivos para um repositório do GitHub.
2. Importe o repositório no Netlify.
3. Deixe o comando de build vazio.
4. Use `.` como pasta de publicação.

## Observação

Projeto acadêmico não oficial. Life Is Strange pertence aos seus respectivos proprietários.
