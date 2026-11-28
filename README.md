# Portfólio Neon

Portfólio pessoal com visual futurista (preto + neon), feito com **HTML, CSS e JavaScript puro**: sem frameworks e sem build. Pronto para publicar de graça no GitHub Pages ou na Netlify.

## Recursos

- Tela de boot estilo terminal (aparece uma vez por sessão; clique para pular)
- Fundo de partículas conectadas que reagem ao mouse
- Nome com efeito *glitch* e *decrypt*, cargo com efeito de digitação
- Foto com anel neon giratório, órbita e moldura HUD
- Cards de projeto com inclinação 3D, brilho que segue o mouse e filtro por categoria
- Contadores animados, linha do tempo e contato com botão de copiar e-mail
- Responsivo, acessível (respeita `prefers-reduced-motion`) e sem dependências

## Como personalizar

**Todo o conteúdo fica em [`js/data.js`](js/data.js)**: nome, cargos, textos, habilidades, projetos, trajetória e contatos. Não é preciso mexer no HTML.

| O quê | Onde |
|---|---|
| Sua foto | Salve como `assets/img/foto.jpg` (quadrada, mín. 600×600) |
| Prints dos projetos | `assets/projetos/` e informe em `image` no `data.js` (prefira `.webp` ou `.jpg` com até 300 KB) |
| Currículo | `assets/curriculo.pdf` e preencha `resume: "assets/curriculo.pdf"` |
| Cores | Variáveis no topo de [`css/style.css`](css/style.css) |

Sem foto ou sem print, o site mostra iniciais e capas neon automáticas, então nada fica quebrado.

## Rodar localmente

Abra o `index.html` no navegador, ou use o XAMPP: `http://localhost/<nome-da-pasta>/`.

## Publicar

### GitHub Pages
1. Crie um repositório chamado **`seuusuario.github.io`**.
2. Envie os arquivos:
   ```bash
   git init
   git add .
   git commit -m "Primeira versão do portfólio"
   git branch -M main
   git remote add origin https://github.com/seuusuario/seuusuario.github.io.git
   git push -u origin main
   ```
3. Em **Settings → Pages**, escolha *Deploy from a branch* → `main` / `root`.
4. Em 1 ou 2 minutos o site estará em `https://seuusuario.github.io`.

### Netlify (alternativa)
Entre em [app.netlify.com](https://app.netlify.com), clique em **Add new site → Import from Git**, escolha o repositório e publique sem comando de build. Cada `git push` atualiza o site.

## Estrutura

```
├── index.html
├── css/style.css
├── js/data.js      ← seus dados
├── js/main.js      ← renderização e efeitos
├── assets/img/     ← sua foto
├── assets/projetos/← prints dos projetos
└── favicon.svg
```
