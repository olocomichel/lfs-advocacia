# LFS Advocacia — site institucional

Site estático multipágina da **Lacerda, Fernandes e Sousa — Sociedade de Advogados**, publicado em `lfsadvogados.com.br` pelo GitHub Pages.

## Estrutura

- `site/` — site publicado: sete páginas HTML, `styles.css` e imagens locais.
- `.github/workflows/deploy.yml` — publica `site/` no GitHub Pages a cada push na `main`.

As páginas são: Início, Escritório, Atuação, Fundadores, Publicações, Consultoria e Contato.

## Publicação

1. Edite os arquivos em `site/`.
2. Faça commit e push na `main`.
3. O workflow **Deploy to GitHub Pages** publica a pasta `site/`.

O domínio personalizado `lfsadvogados.com.br` está configurado em Settings → Pages. O `www` usa CNAME para `olocomichel.github.io` e o apex usa os quatro IPs do GitHub Pages.

## Conteúdo e pendências

- Fundadores: Dr. Fernando Lacerda (OAB 79.124), Dr. José Lacerda (OAB 1.390), Dr. Vinicius Fernandes e Dra. Cinthya Sousa. Faltam as OABs de Vinicius e Cinthya e as biografias de José, Vinicius e Cinthya.
- Publicações: página com aviso "em breve"; o conteúdo antigo não foi republicado.
- Contato: formulário abre o aplicativo de e-mail para `contato@lfsadvogados.com.br` (sem backend). Política de Privacidade e Aviso Legal ainda precisam ser publicados.
- O scaffold Astro anterior (`src/`, `package.json`) permanece no repositório, mas não é mais usado no deploy.
