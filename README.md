# LFS Advocacia — frontend headless

Frontend estático em Astro para **Lacerda, Fernandes e Sousa — Sociedade de Advogados**.
O CMS WordPress fica em `cms.mesquitaelacerda.com.br`; o site público vai para `lfsadvogados.com.br`.

## Desenvolvimento

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Deploy

O workflow `.github/workflows/deploy.yml` publica no GitHub Pages a cada push na `main`.
O repositório precisa ter Pages configurado com **Source: GitHub Actions**.

## DNS do domínio novo

No registro.br, para `lfsadvogados.com.br`:

- Apex `A`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `www` `CNAME`: `olocomichel.github.io`
- No GitHub: Settings → Pages → Custom domain `lfsadvogados.com.br` e **Enforce HTTPS**.

Enquanto o DNS não propaga, o site fica em `https://olocomichel.github.io/lfs-advocacia/`.

## CMS e formulário

- WordPress: `cms.mesquitaelacerda.com.br` (a criar no HostGator).
- REST API usada no build para páginas e publicações.
- Formulário: endpoint próprio `ml-contatos` no CMS, com CORS para `https://lfsadvogados.com.br`, gravação no banco e SMTP Titan.
- E-mail de resposta: Titan Webmail (link no admin).

## Marca

- Logo recebido em `../brand/logo-lfs.jpeg`; aguardando vetor/PNG transparente.
- Paleta inicial: navy `#011240`, branco `#FFFFFF`, prata `#CCCCCC`.
- O placeholder atual é uma prévia técnica; o design final será aprovado antes da virada.
