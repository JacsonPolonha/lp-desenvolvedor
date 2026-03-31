# Alex Ferreira — Portfólio

Landing page de portfólio pessoal desenvolvida com HTML, CSS e JavaScript puros, sem dependências externas. Design dark com tipografia editorial, animações de scroll e layout responsivo mobile-first.

---

## Estrutura de arquivos

```
portfolio/
├── index.html
├── css/
│   ├── base.css         # Design tokens, reset, utilitários e animações de scroll
│   ├── header.css       # Navegação, menu hambúrguer e menu mobile
│   ├── sections.css     # Estilos de todas as seções (mobile-first, sem media queries)
│   └── responsive.css   # Todas as media queries (sm / md / lg / xl)
└── script/
    └── main.js          # Toda a interatividade da página
```

---

## Seções da página

| Seção | Descrição |
|---|---|
| **Hero** | Título principal, chamada para ação e indicador de scroll |
| **Sobre** | Texto de apresentação e cards com estatísticas |
| **Skills** | Grid de habilidades técnicas com barras de progresso animadas |
| **Projetos** | Grid assimétrico com 4 projetos em destaque |
| **Experiência** | Timeline profissional e cards de formação acadêmica |
| **Depoimentos** | Cards com citações de clientes |
| **Contato** | Links de contato e formulário com feedback visual |

---

## Tecnologias

- **HTML5** semântico (`<article>`, `<nav>`, `<section>`, `<ol>`, `<ul>`)
- **CSS3** puro — variáveis CSS, Grid, Flexbox, `clamp()`, `mask-image`
- **JavaScript** vanilla — `IntersectionObserver`, módulos de função isolados
- **Google Fonts** — Playfair Display + DM Sans + DM Mono

---

## Funcionalidades

- Menu hambúrguer com overlay full-screen animado
- Header com efeito glassmorphism ao rolar a página
- Animações de scroll via `IntersectionObserver` (fade, slide, scale)
- Barras de progresso das skills ativadas ao entrar na viewport
- Destaque automático do link de navegação pela seção ativa
- Cursor personalizado em dispositivos desktop
- Botão "voltar ao topo"
- Formulário com validação e toast de feedback
- Suporte a `prefers-reduced-motion` para acessibilidade

---

## Como usar

Basta abrir o `index.html` diretamente no navegador — não há build, servidor ou dependências necessárias.

```bash
# Opção 1 — abrir direto
open index.html

# Opção 2 — servidor local com Python
python3 -m http.server 3000

# Opção 3 — servidor local com Node.js (npx)
npx serve .
```

---

## Estratégia CSS

Os estilos seguem a abordagem **mobile-first**: `base.css`, `header.css` e `sections.css` definem a aparência para telas pequenas sem nenhuma media query. Toda a responsividade está centralizada em `responsive.css`, organizada por breakpoints crescentes:

| Breakpoint | Largura | Principais mudanças |
|---|---|---|
| `sm` | 480px | Formulário em 2 colunas, card wide lado a lado |
| `md` | 768px | Nav desktop visível, hambúrguer oculto, grids de 2 colunas |
| `lg` | 1024px | Skills em 4 colunas, projects assimétrico, experience lado a lado |
| `xl` | 1200px | Container com padding maior |

---

## Estratégia JavaScript

O arquivo `main.js` é dividido em módulos de função com responsabilidade única, todos inicializados via `DOMContentLoaded`:

```
initCursor()        → cursor personalizado
initHeader()        → efeito scroll no header + botão back-to-top
initMobileMenu()    → hambúrguer, overlay, fechar com Escape
initScrollReveal()  → IntersectionObserver para animações de entrada
initSkillBars()     → anima as barras de progresso ao entrar na viewport
initActiveNav()     → destaca o link de nav da seção visível
initContactForm()   → validação e toast de feedback
initBackToTop()     → scroll suave ao topo
```

---

## Personalização

### Trocar informações pessoais

Edite diretamente o `index.html`:

- **Nome e logo** → elemento `.logo` no `<header>`
- **Título do hero** → `<h1 class="hero-title">`
- **Bio** → parágrafos dentro de `#about`
- **Skills** → atributo `data-width` nos `.skill-bar-fill` (valor de `0` a `1`)
- **Projetos** → `<article class="project-card">` dentro de `#projects`
- **Experiência** → itens dentro de `.timeline` e `.edu-list`
- **Links de contato** → lista `.contact-links` dentro de `#contact`

### Trocar foto

Substitua o elemento `.avatar-placeholder` por uma tag `<img>`:

```html
<img
  src="assets/foto.jpg"
  alt="Foto de Alex Ferreira"
  class="avatar-img"
/>
```

### Trocar paleta de cores

Todas as cores estão centralizadas como variáveis CSS no início de `css/base.css`:

```css
:root {
  --bg:       #0a0a0a;   /* fundo principal */
  --accent:   #d4a843;   /* cor de destaque (âmbar) */
  --text:     #e8e2d9;   /* texto principal */
  --muted:    #7a7468;   /* texto secundário */
}
```

---



## Licença

Uso livre para fins pessoais e educacionais.