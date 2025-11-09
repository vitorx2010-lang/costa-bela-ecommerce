# Costa Bela E-commerce - TODO

## Design System & Tema
- [ ] Implementar tokens CSS (cores, tipografia, espaçamento, animações)
- [ ] Sistema de dark mode com localStorage e preferência de usuário
- [ ] Theme toggle com animação de ícone (sun/moon morphing)
- [ ] Admin pode forçar tema padrão do site

## Layout Global
- [ ] Header com TopBar (promo strip editable)
- [ ] MainHeader com logo, search, theme toggle, wishlist, user, cart
- [ ] Mobile hamburger menu com navigation drawer
- [ ] Footer com blocos editáveis (About, Customer Service, Social)
- [ ] Responsividade completa (mobile, tablet, desktop)

## Página Inicial
- [ ] Hero carousel com autoplay (6s), pause on hover
- [ ] Skeleton loaders para product cards
- [ ] Promo banner abaixo do hero
- [ ] Seções de produtos (Destaques, Mais Vendidos, Novidades)
- [ ] Mini animação ao adicionar ao carrinho (fly to cart)
- [ ] Toast notifications com undo button

## Catálogo & Filtros
- [ ] Página de produtos com filtros
- [ ] Live filtering (client-side para pequenos datasets)
- [ ] Filter chips com x para remover
- [ ] Color swatches com keyboard navigation
- [ ] Size selector com availability counts
- [ ] Mensagem quando nenhum produto encontrado

## Página do Produto
- [ ] Image gallery com thumbnails e keyboard navigation
- [ ] Variant selection (cor atualiza tamanhos disponíveis)
- [ ] Stock display rules (Em estoque, Últimas X, Esgotado)
- [ ] Preço por par e por dúzia (volume pricing)
- [ ] Delivery estimator (input CEP, cálculo de frete)
- [ ] Botão "Avise-me" para produtos esgotados

## Carrinho & Mini-cart
- [ ] Mini-cart drawer com focus trap
- [ ] Quantity updates com debounce (400ms)
- [ ] Coupon flow com preview de desconto
- [ ] Abandoned cart email (24h, 3 dias)

## Checkout
- [ ] Progress indicator (4 steps)
- [ ] Client-side checksum para validação
- [ ] Integração Stripe com PaymentIntent
- [ ] Integração Mercado Pago
- [ ] PIX com QR code e countdown
- [ ] Boleto com instruções
- [ ] Failure handling com mensagens claras

## Promoções & Marketing
- [ ] CRUD de promoções (% off, fixed amount, free shipping, Buy X Get Y, flash sales)
- [ ] Schedule start/end com timezone
- [ ] Targeting (all users, logged-only, segments by tag)
- [ ] Priority e combinability rules
- [ ] Preview mode para admin
- [ ] Promotion analytics (impressions, clicks, conversions)
- [ ] Promo badges e strike-through prices
- [ ] Landing pages de promoções com custom banners

## Painel Admin - Content Management
- [ ] Edit homepage sections (drag-and-drop, hide/show)
- [ ] Manage hero carousel slides
- [ ] Edit footer blocks e topbar promo text
- [ ] Manage static pages (About, FAQ, Policies) com WYSIWYG editor
- [ ] Change color tokens (live preview)
- [ ] Swap fonts
- [ ] Upload logos (desktop, mobile, favicon)
- [ ] Set default theme

## Painel Admin - Product Management
- [ ] Full CRUD para produtos e variantes
- [ ] Bulk edit (CSV import/export)
- [ ] Bulk image uploader (zip)
- [ ] SKU generator
- [ ] Tagging system
- [ ] Volume pricing e bundle offers
- [ ] Visibility settings (published/unpublished, beta test)

## Painel Admin - Promotions & Coupons
- [ ] Full creation UI para promoções
- [ ] Audit log para mudanças
- [ ] A/B testing (hero slides, landing pages)
- [ ] Traffic split e conversion metrics

## Painel Admin - Orders & Fulfillment
- [ ] View e change order statuses
- [ ] Add tracking code
- [ ] Bulk print packing slips
- [ ] Shipping provider integration

## Painel Admin - Users
- [ ] Manage users
- [ ] Impersonate (admin login-as-user)
- [ ] Export user list
- [ ] Ban/reactivate accounts

## Painel Admin - Analytics & Reports
- [ ] Revenue, orders, avg ticket
- [ ] Top products
- [ ] Customer LTV
- [ ] Export CSV
- [ ] Schedule email reports

## Painel Admin - Permissions
- [ ] Role-based access (superadmin, admin, manager, support)
- [ ] Granular permissions por role
- [ ] Audit logs (who changed what, when)

## Animações & Motion Design
- [ ] Button hover animations (scale, shadow)
- [ ] Product cards enter animation (translateY, opacity stagger)
- [ ] Modal/drawer animations (fade, slideX)
- [ ] Toast animations (slide from top)
- [ ] Hero carousel crossfade
- [ ] CTAs pulse on first view
- [ ] Respeitar prefers-reduced-motion
- [ ] SVG path morphing para theme toggle

## Internacionalização
- [ ] Default pt-BR
- [ ] Date/time em DD/MM/YYYY, HH:mm (24h)
- [ ] Currency R$ formatting
- [ ] Admin pode adicionar traduções
- [ ] i18n JSON files
- [ ] Suporte futuro para EN locale

## Acessibilidade
- [ ] WCAG AA compliance
- [ ] Keyboard navigation completa
- [ ] Focus rings em elementos interativos
- [ ] Aria labels significativos
- [ ] Respeitar prefers-reduced-motion
- [ ] Axe testing

## Banco de Dados & Backend
- [ ] Schema Drizzle com todas as tabelas
- [ ] Migrations
- [ ] Query helpers em server/db.ts
- [ ] tRPC procedures para todas as features
- [ ] JWT authentication
- [ ] Session management
- [ ] Rate limiting com Redis
- [ ] Background jobs com BullMQ (emails, reports)
- [ ] Caching com Redis

## Integração de Pagamentos
- [ ] Stripe integration
- [ ] Mercado Pago integration
- [ ] PIX support
- [ ] Boleto support
- [ ] Webhook handling
- [ ] Payment status tracking

## Testes & QA
- [ ] E2E tests (3x cada)
- [ ] T01_FlashSale test
- [ ] T02_ThemePersistence test
- [ ] T03_Accessibility test
- [ ] Screenshots e logs dos testes
- [ ] Relatório de testes

## Deployment & Documentação
- [ ] README.md detalhado
- [ ] .env.example
- [ ] docker-compose.yml (Postgres, Redis, MinIO)
- [ ] seed.sql com 15 produtos
- [ ] Scripts (migrate, seed, start:dev)
- [ ] Git repository com commits atômicos
- [ ] Deploy permanente do site
- [ ] Instruções de deploy

## Extras & Polish
- [ ] Feature flags (LaunchDarkly ou DB flags)
- [ ] CDN configuration (CloudFront)
- [ ] Origin failover para assets
- [ ] Responsive images (1920x1080+ para backgrounds)
- [ ] SVG section dividers com cores corretas
- [ ] Clip-path com negative margins para diagonal cuts
- [ ] Performance optimization
- [ ] SEO optimization
