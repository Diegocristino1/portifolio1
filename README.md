# Portfólio — Diego Cristino

Portfólio responsivo em React e Vite, com tema claro/escuro, projetos definidos em JSON e formulário de contato que prepara uma mensagem no aplicativo de e-mail do visitante.

## Executar localmente

```bash
npm install
npm run dev
```

Para validar a versão de produção localmente:

```bash
npm run build
npm run preview
```

## Publicar na Vercel

1. Envie este projeto para um repositório Git no GitHub, GitLab ou Bitbucket.
2. Entre em [vercel.com](https://vercel.com), escolha **Add New → Project** e importe o repositório.
3. Mantenha o preset **Vite**. A Vercel detecta automaticamente os comandos `npm run build` e a pasta de saída `dist`.
4. Clique em **Deploy**. Os próximos pushes para a branch principal serão publicados automaticamente.

O formulário abre o cliente de e-mail do visitante e não envia mensagens a um servidor. Para receber envios diretamente pelo site, conecte o formulário a uma API ou serviço de formulários e configure as variáveis de ambiente na Vercel.

## Personalização

Os projetos e links em `src/data/projects.json`, o endereço de contato e os perfis sociais são conteúdo de demonstração. Troque-os pelos seus projetos e dados antes de publicar.

- Edite `src/data/projects.json` para adicionar projetos, tecnologias e links.
- Atualize o e-mail e os links sociais em `src/App.jsx`.
- A preferência de tema é salva no armazenamento local do navegador.
