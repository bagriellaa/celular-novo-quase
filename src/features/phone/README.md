# CELULAR DOS PERSONAGENS (PhoneOS Eter Negro)

## Objetivo
Criar um sistema de celular completo dentro do ETER NEGRO, com arquitetura isolada e integracao incremental.

## Regras de implementacao
- Nao quebrar ficha, sessao, rolagens, mestre, auth e Supabase atual.
- Nao pedir ou salvar dados sensiveis reais (cartao, senha real, documento).
- Evoluir por lotes, com validacao de build em cada etapa.

## Escopo tecnico
- Rota isolada: `/app/celular`
- Modulo isolado: `src/features/phone`
- Apps internos com janelas proprias dentro do aparelho
- UI dark neon sci-fi ocultista

## Status atual (Lote 1, 2 e 3)
- [x] Estrutura base do modulo `phone`
- [x] `PhoneShell` com lockscreen, homescreen e status bar
- [x] Moldura do celular por modelo
- [x] Grid de apps e dock
- [x] Abertura/fechamento de apps
- [x] Central de notificacoes (mock)
- [x] Control center (mock)
- [x] App Store (mock local: instalar/remover)
- [x] App Store com busca/filtro por categoria
- [x] Settings (mock local: modelo/tema/wallpaper)
- [x] Persistencia local de modelo/tema/wallpaper/apps
- [x] Modo zerado (setup inicial + reset de aparelho)
- [x] Transicao visual entre lock, home e apps
- [x] Estrutura de integracao futura com ficha (`phoneIntegration.ts`)
- [x] Messenger local funcional (lista de conversas, thread, envio, leitura)
- [x] Estrutura de adaptador de mensagens para Realtime futuro (`phoneMessagingAdapter.ts`)
- [x] Ligacoes simuladas locais (receber, aceitar/recusar, chamada ativa e historico)
- [x] Banco local funcional (saldo, transferencia e extrato)
- [x] News app local funcional (busca, filtro e leitura)
- [x] Video app local funcional (busca, tag e player selecionavel)
- [x] Social app local funcional (feed, trends, publicar e likes)
- [x] Browser app local funcional (enderecos, favoritos, historico e pagina protegida)
- [x] Shop app local funcional (catalogo, carrinho, checkout e pedidos)
- [x] Casino app local funcional (slots, roulette e historico)
- [x] GamesHub funcional (mini-jogos locais com score e log)
- [x] Puzzle funcional (multiplos codigos, progresso e validacao)
- [x] Integracao de notificacoes entre apps e central
- [x] Rota `src/routes/app.celular.tsx`
- [x] Link no menu principal (`AppShell`)
- [x] Build validado (`npm run build`)
- [x] Persistencia scoped por personagem/conta (runtime + preferencias locais)
- [x] PhoneShell preparado para load/save remoto incremental (adapter de device)

## Arquitetura atual
```txt
src/features/phone/
|- PhoneShell.tsx
|- PhoneFrame.tsx
|- PhoneStatusBar.tsx
|- PhoneLockScreen.tsx
|- PhoneSetupScreen.tsx
|- PhoneHomeScreen.tsx
|- PhoneAppGrid.tsx
|- PhoneDock.tsx
|- PhoneNotificationCenter.tsx
|- PhoneControlCenter.tsx
|- PhoneAppWindow.tsx
|- PhoneAppStore.tsx
|- PhoneSettings.tsx
|- phoneTypes.ts
|- phoneTheme.ts
|- phoneMockData.ts
|- phoneStorage.ts
|- phoneIntegration.ts
|- phoneMessengerMock.ts
|- phoneMessagingAdapter.ts
|- phoneBankMock.ts
|- phoneBankAdapter.ts
|- phoneContentMock.ts
|- phoneContentAdapter.ts
|- phoneGamesMock.ts
`- apps/
   |- MessengerApp.tsx
   |- CallsApp.tsx
   |- ContactsApp.tsx
   |- BankApp.tsx
   |- NewsApp.tsx
   |- VideoApp.tsx
   |- SocialApp.tsx
   |- BrowserApp.tsx
   |- ShopApp.tsx
   |- CasinoApp.tsx
   |- GalleryApp.tsx
   |- NotesApp.tsx
   |- GamesHubApp.tsx
   |- PuzzleApp.tsx
   |- AppStoreApp.tsx
   `- SettingsApp.tsx
```

## Backlog por fases

### Fase 1.5 (proximo lote)
- [x] Melhorar UX de lockscreen/home
  - [x] gesto/botao de desbloqueio
  - [x] animacao de transicao lock -> home
  - [x] microanimacoes de abertura de app
- [x] Melhorar App Store mock
  - [x] filtro por categoria
  - [x] busca
  - [x] estado de app de sistema bloqueado para remocao

### Fase 2 (Supabase por personagem)
- [ ] Definir schema incremental para dispositivos e apps instalados
- [x] Persistencia local por escopo de personagem (base pronta)
- [x] Hook de sincronizacao de device no shell (adapter pronto)
- [ ] Persistir device por `character_id` em Supabase
- [ ] Ler/escrever configuracoes do aparelho em backend
- [ ] RLS: jogador ve apenas o proprio personagem; mestra ve tudo
- [ ] Migracao sem tocar em tabelas criticas existentes

### Fase 3 (Messenger realtime)
- [x] Conversas 1:1 locais (base)
- [x] Thread de mensagens local (base)
- [x] Envio e marcacao de leitura local (base)
- [ ] Grupos
- [ ] Mensagens de jogador e NPC (persistido)
- [ ] Realtime (novas mensagens)
- [ ] Presence (online/digitando)
- [ ] Anexos (Storage)
- [ ] Notificacoes reais do app

### Fase 4 (Ligacoes simuladas)
- [x] Tela de chamada recebida/ativa (local)
- [x] Aceitar/recusar (local)
- [x] Timer de chamada ativa (local)
- [x] Historico de chamadas (local)
- [ ] Preparar camada para WebRTC futuro

### Fase 5 (Banco)
- [x] Conta local de base (mock)
- [ ] Conta por personagem (persistida)
- [ ] Sincronizacao com saldo da ficha
- [ ] Transferencia entre jogadores (persistida)
- [x] Conta NPC por ID (mock local)
- [x] Extrato local
- [ ] Comprovante persistido

### Fase 6 (Conteudo imersivo)
- [x] Noticias (base local)
- [x] Videos (base local)
- [x] Rede social (base local)
- [x] Navegador interno (base local)
- [x] Loja (base local)
- [x] Casino (base local)
- [x] Minigames e puzzles (base local)

### Fase 7 (Central da Mestra)
- [ ] CRUD de conteudos do celular
- [ ] Contatos NPC
- [ ] Mensagens e eventos narrativos
- [ ] Sites e produtos
- [ ] Notificacoes forcadas
- [ ] Contas NPC e eventos bancarios

### Fase 8 (Preparacao IA)
- [ ] Hooks para automacao futura
- [ ] Gatilhos por evento da campanha
- [ ] Pipeline para postagens automaticas de NPCs

## Criterio de aceite por lote
Cada lote so fecha quando:
1. `npm run build` passa sem erro.
2. Nao altera logica critica do sistema principal.
3. Mudancas ficam isoladas no modulo `phone` (ou integracao minima de rota/nav).
4. UI continua funcional em zoom 100%.

## Comandos uteis
```bash
npm run dev
npm run build
```

## Riscos tecnicos observados
- Bundle principal ja esta grande; apps do celular devem seguir code-splitting progressivo.
- Evitar adicionar bibliotecas pesadas sem necessidade.
- Evitar acoplamento com `app.sessao.tsx` nesta etapa.
