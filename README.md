# Site Cláudia Araújo - Sessão Estratégica Gratuita

Este projeto é uma recriação fiel do site original de Cláudia Araújo para sessões estratégicas gratuitas para empresárias.

## 🚀 Tecnologias Utilizadas

- **React 18** - Framework JavaScript para interfaces de usuário
- **Vite** - Build tool e dev server
- **Tailwind CSS** - Framework CSS utilitário
- **shadcn/ui** - Componentes de UI modernos
- **Lucide React** - Ícones SVG
- **Framer Motion** - Animações (pré-instalado)

## 📁 Estrutura do Projeto

```
claudia-araujo-site/
├── public/
├── src/
│   ├── assets/
│   │   ├── claudia_araujo_main_image.png
│   │   └── claudia_araujo_profile_image.png
│   ├── components/
│   │   └── ui/ (componentes shadcn/ui)
│   ├── App.jsx (componente principal)
│   ├── App.css (estilos customizados)
│   └── main.jsx
├── dist/ (build de produção)
└── package.json
```

## 🎨 Características do Design

- **Design Responsivo** - Funciona perfeitamente em desktop e mobile
- **Tema Escuro** - Fundo preto com acentos em amarelo (#FBBF24)
- **Tipografia Moderna** - Hierarquia clara com títulos em destaque
- **Componentes Interativos** - Botões com hover effects e transições suaves
- **Formulário Completo** - Validação e campos obrigatórios
- **Seções Organizadas** - Layout estruturado seguindo o original

## 📋 Seções do Site

1. **Header Banner** - Exclusividade para empresárias
2. **Hero Section** - Apresentação principal com CTA
3. **Target Audience** - Para quem é a sessão estratégica
4. **How it Works** - Como funciona o processo
5. **Method Section** - Método Decola EMPRESÁRIA
6. **About Claudia** - Apresentação da mentora
7. **Testimonials** - Depoimentos de clientes
8. **Form Section** - Formulário de inscrição completo

## 🛠️ Como Executar

### Desenvolvimento
```bash
cd claudia-araujo-site
pnpm install
pnpm run dev --host
```

### Build para Produção
```bash
pnpm run build
```

### Preview da Build
```bash
pnpm run preview
```

## 📱 Funcionalidades

- ✅ Design responsivo para todos os dispositivos
- ✅ Formulário funcional com validação
- ✅ Navegação suave entre seções
- ✅ Componentes reutilizáveis
- ✅ Otimizado para performance
- ✅ Acessibilidade (labels, contraste, etc.)

## 🎯 Fidelidade ao Original

O site foi recriado com máxima fidelidade ao design original, incluindo:

- Cores exatas (preto, amarelo, cinza)
- Tipografia e hierarquia
- Layout e espaçamentos
- Conteúdo textual completo
- Imagens originais
- Estrutura do formulário
- Call-to-actions posicionados estrategicamente

## 📦 Deploy

O projeto está pronto para deploy em qualquer plataforma que suporte sites estáticos:

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Ou qualquer servidor web

Basta fazer upload da pasta `dist/` após executar `pnpm run build`.

## 🔧 Customização

Para personalizar o site:

1. **Cores**: Edite as variáveis CSS em `App.css`
2. **Conteúdo**: Modifique o texto diretamente em `App.jsx`
3. **Imagens**: Substitua os arquivos em `src/assets/`
4. **Componentes**: Adicione novos componentes em `src/components/`

## 📞 Contato

Site desenvolvido com base no original de Cláudia Araújo para sessões estratégicas empresariais.

