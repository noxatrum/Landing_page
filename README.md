# NoxAtrum — Landing page

Site estático (HTML, CSS e JS puro, sem build) para GitHub Pages.

## Antes de publicar
1. Abra `js/main.js` e ajuste o objeto `CONFIG`:
   - `email`: e-mail que recebe as solicitações.
   - `formEndpoint` (opcional): endpoint de formulário, por exemplo Formspree. Sem ele, o formulário abre o e-mail do visitante já preenchido.
   - `whatsapp` (opcional): reservado para uso futuro.
2. Se tiver domínio próprio, crie um arquivo `CNAME` com o domínio.
3. Se tiver o logotipo oficial, substitua o SVG do `.brand-mark` no `index.html` e o `assets/favicon.svg`.

## Publicar no GitHub Pages
Repositório → Settings → Pages → Source: *Deploy from a branch* → Branch: `main` / `(root)`.
URL: `https://SEU-USUARIO.github.io/NOME-DO-REPO/`

## Identidade visual
- Fontes: Bricolage Grotesque (títulos), General Sans (texto), DM Mono (métricas e rótulos)
- Cores: `#E7E5DF` fundo · `#222624` texto · `#D76A35` destaque · `#345C56` secundária · `#C6CBC7` superfícies

## Conteúdo e confidencialidade
- Telas e números do site são ilustrativos e estão marcados como tal.
- Não publique prints reais de clientes sem anonimizar nomes de operadores, plantas e valores.
- Preços, contrato e dados financeiros não fazem parte desta página.
