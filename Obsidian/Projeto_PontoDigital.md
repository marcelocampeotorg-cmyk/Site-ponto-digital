# Projeto: Ponto Digital Web Redesign (Source of Truth)

## 📌 Visão Geral do Projeto
A **Ponto Digital** passou por uma reestruturação estratégica. O objetivo central deixou de ser um simples site corporativo padrão e passou a ser o **"Cartão de Visitas Tecnológico"** da empresa em Jaraguá/GO. 

O design transmite a **segurança de uma multinacional** (estilo Apple, Vercel) sem perder a **empatia e conexão de uma empresa local**.

---

## 🛠️ Arquitetura Técnica & SEO Local
- **Tecnologias Básicas:** HTML5 Semântico, CSS3 (com CSS Variables para temas) e Vanilla JavaScript (sem bibliotecas pesadas).
- **Acessibilidade & SEO:** 
  - Uso de WCAG AA (`aria-labels`, navegação por teclado).
  - Schema Markup (JSON-LD) de `LocalBusiness` injetado na `index.html` para ranqueamento cirúrgico no Google Maps (Endereço, Telefone e Horários).
  - Open Graph Meta Tags para cartões de compartilhamento ricos no WhatsApp/LinkedIn.
- **Servidor Alvo (Deploy):** Preparado especificamente para um Servidor Linux antigo (Core i3 3ª Geração, 6GB RAM, HD Mecânico). Utiliza **Nginx** como Web Server por sua extrema leveza e eficiência com arquivos estáticos. Um script automatizado (`instalar.sh`) foi criado para provisionamento com um clique.

---

## 🎨 Design System, UI/UX e Responsividade
- **Estrutura Multi-páginas:** `index.html` (Impacto Visual), `servicos.html` (Catálogo/Bento Grid), `sobre.html` (História com moldura circular do Alexander).
- **Tipografia:** `Outfit` (títulos imponentes e geométricos) e `Inter` (leitura fluida).
- **Glassmorphism & Bento Grid:** Design moderno de caixas assimétricas. No Desktop exibe 2 a 4 colunas; no Mobile quebra nativamente para 1 coluna fluida.
- **Interações Avançadas e Micro-UX:**
  - **Fade-in Universal:** O corpo do site tem uma animação de transição limpa entre páginas simulando o "feeling" de um App nativo (SPA).
  - **Smart Navbar:** O cabeçalho se esconde ao rolar para baixo para liberar espaço de tela, e reaparece ao rolar para cima.
  - **Pulse WhatsApp:** Animação de "sonar" no botão flutuante para atração de clique instintivo.
  - **Copiar Endereço One-Click:** Ferramenta no rodapé para copiar o endereço oficial diretamente para a área de transferência do usuário com *feedback visual*.
  - **Carrossel Horizontal:** Seção de depoimentos otimizada para swipe (deslizar o dedo) nativo do mobile (snap-scroll).
- **Gaveta Off-Canvas:** O "S.O.S Remoto" agora vive em uma gaveta lateral animada, focada em download do AnyDesk + Redirecionamento ao WhatsApp.

---

## 🚀 O Efeito UAU (Desktop vs Mobile)
1. **Desktop:** Cubo mágico 3D interativo CSS/JS que rotaciona acompanhando o mouse e exibe um "Explode View" ao ser clicado.
2. **Mobile:** Menu Hamburger inteligente. Quando aberto, gera uma cortina off-canvas com fecho natural, sem atrapalhar a experiência.

---

## 💡 Backlog e Ideias Futuras (Upgrades)
Essas funcionalidades estão guardadas para as próximas fases de expansão:
- [ ] **Sistema Rastreio de O.S:** Integração em subdomínio para consulta via CPF ("Aguardando Peça" ou "Pronto").
- [ ] **Calculadora B2B ("Monte sua Infra"):** Formulário interativo (gera lead pro WhatsApp) para setup de rede corporativa.
- [ ] **Integração de Painel/CMS:** Passar os depoimentos e casos de sucesso para um backend se houver necessidade de atualização diária.

---

## 📝 Regras de Ouro para Manutenção
1. **Performance Absoluta (Lazy Loading):** As imagens continuam recebendo a flag `loading="lazy"`. O site deve se manter leve para internet 3G.
2. **Dynamic Footer:** O JS cuida do `copyright year`, nunca precisa ser alterado manualmente.
3. **Deploy Elegante:** O envio de atualizações ao servidor deve ocorrer usando o comando `.zip` e executando o `instalar.sh`.

*Relatório de Atualização v2.0 - Finalização Mobile e Auditoria de Estresse concluídas com sucesso. Projeto pronto para migração para o Servidor Linux.*
