# Portal Coopersilício

Novo portal institucional da **Coopersilício** (Cooperativa de Trabalho de Profissionais em Reciclagem de Resíduos Eletroeletrônicos), desenvolvido com foco em posicionamento institucional, economia circular, gestão ESG, materiais gratuitos e captação de leads com conformidade LGPD.

---

## 1. Estrutura de Diretórios

```text
/
├── index.html                  # HTML5 principal com metadados SEO, OpenGraph e JSON-LD
├── metadata.json               # Nome e descrição do aplicativo
├── package.json                # Dependências e scripts de build
├── vite.config.ts              # Configuração Vite e cópia de imagens de build
├── firebase-applet-config.json # Credenciais públicas do projeto Firebase provisionado
├── firebase-blueprint.json     # Schema declarativo das coleções Firestore
├── firestore.rules             # Regras de segurança Firestore (escrita validada / leitura admin)
├── public/
│   ├── robots.txt              # Diretivas de indexação SEO
│   └── sitemap.xml             # Mapa de rotas do portal
└── src/
    ├── main.tsx                # Ponto de entrada React
    ├── App.tsx                 # Roteamento SPA e atualização dinâmica de SEO
    ├── index.css               # Estilos globais Tailwind CSS v4 e tipografia
    ├── firebase.ts             # Inicialização Firebase SDK + Auth + Error handler
    ├── types.ts                # Interfaces TypeScript do domínio
    ├── assets/images/          # Imagens institucionais de alta resolução
    ├── data/
    │   └── portalContent.ts    # Conteúdos institucionais e estrutura das 4 iscas digitais
    ├── services/
    │   └── leadService.ts      # Gravação de leads, opt-out LGPD, eventos, CSV e CRM
    ├── components/
    │   ├── Header.tsx          # Barra superior responsiva
    │   ├── Footer.tsx          # Rodapé institucional completo e links LGPD
    │   ├── LeadCaptureForm.tsx # Formulário reutilizável (rápido, B2B, material, newsletter, contato)
    │   ├── SafeImage.tsx       # Componente de imagem com fallback resiliente
    │   ├── ErrorBoundary.tsx   # Tratamento de erros de execução
    │   └── WhatsAppFloatingButton.tsx # Botão WhatsApp com rastreamento de conversão
    └── pages/
        ├── HomePage.tsx
        ├── InstitutionalPages.tsx
        ├── MaterialsAndBlogPages.tsx
        ├── ContactAndLgpdPages.tsx
        └── AdminDashboardPage.tsx
```

---

## 2. Rotas Disponíveis no Portal

- `/` — Página Inicial
- `/quem-somos` — Quem Somos
- `/solucoes-ambientais` — Soluções Ambientais (com cadastro empresarial B2B)
- `/reciclagem-eletroeletronicos` — Reciclagem de Eletroeletrônicos
- `/gestao-esg` — Gestão ESG
- `/educacao-ambiental` — Educação Ambiental
- `/econsciencia-repara-cafe` — Econsciência e Repara Café
- `/projetos-sociais` — Projetos Sociais
- `/blog` — Blog e Notícias (alimentado dinamicamente pelo painel)
- `/materiais` — Hub de Materiais Gratuitos
- `/materiais/guia-gestao-residuos-eletroeletronicos` — Landing page do Guia de Gestão
- `/materiais/checklist-esg` — Landing page do Checklist ESG
- `/materiais/cartilha-economia-circular` — Landing page da Cartilha de Economia Circular
- `/materiais/guia-descarte-correto-eletronicos` — Landing page do Guia de Descarte Correto
- `/contato` — Contato e WhatsApp `(19) 99140-0855`
- `/lgpd` — Política de Privacidade e LGPD
- `/descadastro` — Descadastramento de Comunicações (Opt-out LGPD)
- `/painel` — Painel Administrativo de Conversões, Leads, Materiais Oficiais e CRM

---

## 3. Configuração dos Formulários, Segurança e LGPD

Os formulários não são demonstrativos: todas as submissões gravam diretamente no **Cloud Firestore** (banco provisionado em `firebase-applet-config.json`), respeitando as regras definidas em `firestore.rules`:

1. **Leads (`/leads`)**: Criação pública permitida somente quando `lgpdConsent == true`, `status == "new"`, e validação de tipo/tamanho dos campos. Leitura, alteração de status e exclusão são exclusivas do administrador autenticado (`contatocoopersilicio@gmail.com`).
2. **Descadastramento LGPD (`/optOuts`)**: Qualquer titular pode registrar revogação de consentimento em `/descadastro`. A fila aparece na aba **LGPD / Descadastramentos** do `/painel` para baixa imediata.
3. **Eventos de Conversão (`/conversionEvents`)**: Registra cliques no WhatsApp, downloads de materiais, envios de leads e newsletters sem expor dados pessoais.
4. **Materiais Oficiais (`/materials`) e Blog (`/blogPosts`)**: Os espaços para materiais técnicos e notícias não contêm dados inventados. Ao acessar `/painel` com o e-mail `contatocoopersilicio@gmail.com`, a equipe pode colar os links oficiais (PDF/Drive) das 4 iscas digitais e publicar comunicados oficiais no Blog.

---

## 4. Integração Futura com CRM

O portal já prepara duas vias de integração com CRM (RD Station, HubSpot, Pipedrive, Make/n8n ou API própria):

- **Exportação imediata em CSV**: Disponível no botão **Exportar CSV** dentro do `/painel` (compatível com separador `;` e UTF-8 BOM para Excel e importação direta em CRMs).
- **Webhook HTTPS**: Na aba **Integração CRM** do `/painel`, é possível salvar o provedor e a URL HTTPS do webhook na coleção `/crmSettings/default` para acionamento por Cloud Function (`onDocumentCreated` em `/leads/{leadId}`) sem expor segredos no navegador.

---

## 5. Instruções de Hospedagem

### Build de Produção

```bash
npm install
npm run build
```

Os arquivos estáticos finais são gerados na pasta `dist/`.

### Configuração de Roteamento SPA (obrigatório para URLs limpas)

Como o portal utiliza roteamento SPA (`History API`), configure o servidor de hospedagem para redirecionar todas as rotas desconhecidas para `/index.html`:

- **Firebase Hosting (`firebase.json`)**:
  ```json
  {
    "hosting": {
      "public": "dist",
      "rewrites": [{ "source": "**", "destination": "/index.html" }]
    }
  }
  ```
- **Vercel (`vercel.json`)**:
  ```json
  {
    "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
  }
  ```
- **Netlify (`public/_redirects`)**:
  ```text
  /* /index.html 200
  ```

### Domínio Autorizado no Firebase Authentication

Ao publicar em um domínio próprio (ex.: `https://coopersilicio.org.br`), adicione o novo domínio em **Firebase Console -> Authentication -> Settings -> Authorized domains** para manter o login Google do `/painel` ativo.
