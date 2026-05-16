# Phone OS Handoff (Isolado para Remaster Visual)

## 1) Objetivo deste pacote
Este diretório é uma **cópia isolada** do módulo de celular, separada do fluxo principal do app, para outra IA trabalhar o visual/UX com liberdade e depois reintegrar com baixo risco.

Diretório:
- `handoff/phone_os_module/`

Conteúdo:
- `src/features/phone/` (base funcional completa do celular)
- `app.celular.route.tsx` (rota de referência)

## 2) O que já está funcional nesta base
- Tela de bloqueio e homescreen.
- Barra de status (hora, bateria, sinal, notificações).
- Dock e grade de apps.
- Abertura/fechamento de apps com navegação interna.
- App Store (instalar/remover apps).
- Configurações de aparelho (modelo/tema/wallpaper).
- Modo zerado + reset.
- Persistência local por escopo de personagem/conta.
- Apps com fluxo funcional local:
  - Mensagens, Ligações, Contatos
  - Banco
  - Notícias
  - Vídeos
  - Rede social
  - Navegador
  - Loja
  - Casino
  - Galeria
  - Notas
  - Jogos e Puzzle

## 3) Estrutura técnica (o que é lógica vs UI)
```txt
src/features/phone/
|- PhoneShell.tsx                    # orquestra tudo (estado/runtime/integrações)
|- PhoneAppWindow.tsx                # dispatcher de apps abertos
|- PhoneFrame.tsx                    # moldura/aparelho
|- PhoneStatusBar.tsx                # topo do celular
|- PhoneHomeScreen.tsx               # home + app grid
|- PhoneLockScreen.tsx               # lockscreen
|- PhoneSetupScreen.tsx              # setup inicial
|- PhoneNotificationCenter.tsx       # central notificações
|- PhoneControlCenter.tsx            # atalhos rápidos
|- phoneTypes.ts                     # contratos globais de tipos
|- phoneMockData.ts                  # catálogo de modelos/apps/wallpapers
|- phoneTheme.ts                     # temas visuais
|- phoneStorage.ts                   # prefs do aparelho (scoped)
|- phoneScopedStorage.ts             # runtime por personagem/escopo
|- phoneIntegration.ts               # adapter de integração com personagem/ficha
|- phoneMessagingAdapter.ts          # adapter mensagens realtime (stub)
|- phoneBankAdapter.ts               # adapter banco/ficha (stub)
|- phoneContentAdapter.ts            # adapter conteúdo dinâmico (stub)
|- phoneMessengerMock.ts             # dados de chat base
|- phoneBankMock.ts                  # dados banco base
|- phoneContentMock.ts               # dados news/video/social/browser/shop
|- phoneGamesMock.ts                 # dados jogos/puzzles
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

## 4) Regra para a próxima IA (muito importante)
Pode refatorar **visual e UX** livremente, mas preservar:
- IDs de apps (`PhoneAppId` em `phoneTypes.ts`).
- Contrato de estado salvo por escopo (`phoneScopedStorage.ts` e `phoneStorage.ts`).
- Pontos de integração (adapters `phoneIntegration`, `phoneMessagingAdapter`, `phoneBankAdapter`, `phoneContentAdapter`).
- Assinaturas de callback usadas pelo `PhoneShell` e `PhoneAppWindow`.

Não quebrar:
- Fluxo de instalação/remoção de apps.
- Fluxo de envio de mensagem.
- Fluxo de transferência no banco.
- Fluxo de rotação/estado de chamadas.

## 5) Como reintegrar fácil depois do remaster
Quando a IA terminar o visual neste pacote:
1. Comparar `handoff/phone_os_module/src/features/phone/*` com `src/features/phone/*`.
2. Copiar apenas os arquivos alterados (preferência por blocos pequenos).
3. Garantir que `src/routes/app.celular.tsx` continue apontando para `PhoneShell`.
4. Rodar:
   - `npm run build`
5. Testar manualmente:
   - abrir celular
   - trocar personagem (escopo)
   - instalar app
   - enviar mensagem
   - transferência banco
   - reset aparelho

## 6) Contrato de integração que precisa ficar pronto

### 6.1 Device (aparelho por personagem)
Arquivo base:
- `phoneIntegration.ts`

Contrato:
- `loadDevice(characterId)`
- `saveDevice(characterId, snapshot)`
- `loadCharacter(characterId)`

Snapshot esperado:
- `modelId`
- `theme`
- `wallpaperId`
- `installedApps`
- `provisioned`

### 6.2 Mensagens (chat)
Arquivo base:
- `phoneMessagingAdapter.ts`

Contrato:
- `listConversations(characterId)`
- `listMessages(characterId, conversationId)`
- `sendMessage(characterId, conversationId, payload)`
- `markAsRead(characterId, conversationId)`

### 6.3 Banco (saldo e extrato)
Arquivo base:
- `phoneBankAdapter.ts`

Contrato:
- `loadPrimaryAccount(characterId)`
- `listNpcAccounts(characterId)`
- `listTransactions(characterId)`
- `transfer(characterId, payload)`

### 6.4 Conteúdo dinâmico (news/video/social/browser/shop)
Arquivo base:
- `phoneContentAdapter.ts`

Contrato:
- listar feeds
- criar post social
- criar ordem de compra

## 7) Diferença entre Celular Jogador vs Celular Mestra

## Celular Jogador
Deve mostrar:
- Apps instalados do personagem.
- Conversas e contatos permitidos para aquele personagem.
- Notícias e vídeos com visibilidade liberada para aquele personagem.
- Banco com conta/saldo desse personagem.
- Rede social com feed visível para o personagem.
- Navegador com sites liberados para o personagem.

Não deve mostrar:
- Ferramentas administrativas da mestra.
- Rascunhos globais de conteúdo.
- Contatos secretos não liberados.
- Notificações forçadas de bastidor.

## Celular Mestra
Além do modo normal, precisa ter **modo de comando**:
- Criar/editar/excluir contatos (NPC, organização, número privado).
- Enviar mensagem “falando como” qualquer contato/NPC.
- Criar e publicar notícia.
- Criar e publicar vídeo no app de vídeo.
- Criar post de rede social (NPC, jornal, empresa, perfil comum).
- Criar páginas do navegador interno.
- Criar produtos da loja e gatilhos de entrega.
- Criar eventos de notificação por personagem.
- Gerir contas bancárias NPC e transferências narrativas.

Sugestão de UX:
- Toggle visível no Settings: `Modo Mestra`.
- Em modo mestra, apps ganham botão `Gerenciar`.
- Conteúdos com `status`: rascunho, agendado, publicado, oculto.

## 8) O que cada app precisa fazer (definição de pronto)

## Messenger
- Lista de conversas com busca/filtro.
- Thread com envio de mensagem e anexos.
- Remetente selecionável no modo mestra.
- Estado `sent/delivered/read`.
- Eventos: nova mensagem, digitando, lido.

## Calls
- Histórico de chamadas.
- Simulação recebida/ativa/encerrada.
- Preparado para WebRTC futuro.
- Modo mestra: iniciar chamada narrativa por personagem alvo.

## Contacts
- CRUD de contatos.
- Tags: jogador, NPC, empresa, desconhecido.
- Modo mestra: contato global, contato por personagem, contato oculto.

## Bank
- Saldo em USD por personagem.
- Extrato com filtros.
- Transferência para conta de jogador/NPC.
- Modo mestra: painel de contas NPC e crédito operacional.

## News
- Feed por categoria.
- Conteúdo rico (imagem, corpo, fonte, data).
- Modo mestra: criar, editar, agendar, definir visibilidade por personagem/grupo.

## Video
- Feed com canais e playlists.
- Player interno.
- Modo mestra: upload/publicação de vídeos e controle de visibilidade.

## Social
- Feed, likes, comentários, trends.
- Perfil por personagem.
- Modo mestra: criar perfis NPC/institucionais e publicar por eles.

## Browser
- Sites internos com níveis de acesso.
- Histórico e favoritos.
- Modo mestra: CRUD de sites, senha, segredos e eventos vinculados.

## Shop
- Catálogo, carrinho, pedido.
- Compra integrada ao banco.
- Modo mestra: CRUD de produtos, estoque e gatilho de item na ficha.

## Casino
- Jogos com saldo.
- Histórico de apostas.
- Modo mestra: odds por mesa/perfil e eventos especiais.

## Gallery
- Mídia recebida e enviada.
- Álbuns.
- Preview de anexos.

## Notes
- Notas rápidas e fixadas.
- Busca por texto e tag.
- Modo mestra: bloco global e bloco por personagem.

## GamesHub + Puzzle
- Minijogos e enigma com progresso salvo.
- Modo mestra: liberar/desbloquear puzzle por evento.

## AppStore
- Instalar/remover/atualizar.
- Exibir permissões do app.
- Modo mestra: bloquear/liberar app por personagem.

## Settings
- Modelo, tema, wallpaper, layout de apps, reset.
- Modo mestra: chave de administração + permissões de conteúdo.

## 9) Plano para próxima IA (ordem recomendada)

1. Separar camada visual em componentes:
   - `ui/phone/*`
   - `ui/apps/*`
2. Manter lógica atual em hooks/services.
3. Refazer design por app sem mudar contratos.
4. Implementar modo mestra com feature flags:
   - `isMasterView`
5. Conectar adapters reais (Supabase) sem alterar interface pública dos adapters.
6. Testes de regressão:
   - troca de personagem
   - persistência por escopo
   - create/update/delete de conteúdo da mestra

## 10) Checklist de aceitação para reimportar no sistema
- [ ] Build passa (`npm run build`)
- [ ] Módulo celular abre sem erro
- [ ] Estado não vaza entre personagens
- [ ] Modo mestra funcional nos apps (news, video, contacts, social, browser, shop, bank)
- [ ] Reset aparelho limpa apenas escopo atual
- [ ] AppStore mantém regras de apps de sistema
- [ ] Sem quebra em ficha/sessão/rolagens/mestre

## 11) Observações finais
- Este pacote foi separado para edição segura de visual.
- O caminho oficial atual em produção continua em `src/features/phone`.
- Depois do remaster, aplicar merge incremental e validar por lote.
