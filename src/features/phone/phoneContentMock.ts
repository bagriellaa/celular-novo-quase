import type {
  PhoneBrowserSite,
  PhoneNewsArticle,
  PhoneShopOrder,
  PhoneShopProduct,
  PhoneSocialPost,
  PhoneVideoPost,
} from "./phoneTypes";

export const PHONE_NEWS_ARTICLES: PhoneNewsArticle[] = [
  {
    id: "news-1",
    title: "Pane de energia no Centro",
    summary: "Trecho da Av. Central ficou sem semaforo por 40 minutos.",
    content:
      "Uma falha na subestacao principal interrompeu o fornecimento de energia em parte do centro da cidade. Equipes tecnicas normalizaram o servico e a prefeitura abriu investigacao para evitar novos apagoes.",
    category: "Cidade",
    source: "Aurora News",
    publishedAtISO: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    isBreaking: true,
  },
  {
    id: "news-2",
    title: "Fiscalizacao fecha galpao irregular",
    summary: "Operacao conjunta apreendeu equipamentos sem registro.",
    content:
      "A operacao foi realizada no distrito industrial e envolveu guarda municipal e agentes da secretaria de urbanismo. O local foi interditado e os responsaveis serao ouvidos.",
    category: "Seguranca",
    source: "Canal Metropole",
    publishedAtISO: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "news-3",
    title: "Linha expressa tera horario estendido",
    summary: "Transporte noturno ganha novas viagens no fim de semana.",
    content:
      "A secretaria de mobilidade confirmou novas partidas entre 23h e 2h para atender a demanda da regiao central. O reajuste entra em vigor na proxima sexta-feira.",
    category: "Transito",
    source: "Solis Diario",
    publishedAtISO: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "news-4",
    title: "Relatorio aponta alta no comercio local",
    summary: "Pequenos negocios cresceram 8% no ultimo trimestre.",
    content:
      "O levantamento da associacao comercial mostrou aumento no fluxo de clientes e na abertura de novas lojas de bairro. Especialistas destacam melhora no poder de consumo.",
    category: "Economia",
    source: "Economia Agora",
    publishedAtISO: new Date(Date.now() - 9 * 60 * 60 * 1000).toISOString(),
  },
];

export const PHONE_VIDEO_POSTS: PhoneVideoPost[] = [
  {
    id: "video-1",
    title: "5 lugares para visitar em Sao Paulo",
    channel: "Cidade Viva",
    duration: "04:51",
    views: 12450,
    publishedAtISO: new Date(Date.now() - 11 * 60 * 60 * 1000).toISOString(),
    tags: ["cidade", "turismo", "guia"],
    description: "Roteiro rapido com locais acessiveis para um passeio de um dia.",
  },
  {
    id: "video-2",
    title: "Guia rapido de seguranca urbana",
    channel: "AuroraTube Oficial",
    duration: "11:08",
    views: 8760,
    publishedAtISO: new Date(Date.now() - 18 * 60 * 60 * 1000).toISOString(),
    tags: ["seguranca", "guia"],
    description: "Dicas praticas para deslocamento noturno e protecao digital.",
  },
  {
    id: "video-3",
    title: "Bastidores do mercado municipal",
    channel: "Food Lens",
    duration: "08:22",
    views: 5321,
    publishedAtISO: new Date(Date.now() - 26 * 60 * 60 * 1000).toISOString(),
    tags: ["comida", "cidade"],
    description: "Tour pelos bastidores e fornecedores da regiao central.",
  },
  {
    id: "video-4",
    title: "Debate: tecnologia no cotidiano",
    channel: "Open Panel",
    duration: "14:19",
    views: 21114,
    publishedAtISO: new Date(Date.now() - 40 * 60 * 60 * 1000).toISOString(),
    tags: ["tecnologia", "debate"],
    description: "Especialistas discutem impactos de apps e automacao urbana.",
  },
];

export const PHONE_SOCIAL_POSTS: PhoneSocialPost[] = [
  {
    id: "social-1",
    author: "Aurora Daily",
    handle: "@auroradaily",
    text: "A noite de sexta tem shows no centro da cidade. Qual palco voce vai?",
    createdAtISO: new Date(Date.now() - 70 * 60 * 1000).toISOString(),
    likes: 87,
    comments: 13,
    hashtags: ["#cidade", "#sexta", "#musica"],
  },
  {
    id: "social-2",
    author: "Camila Rocha",
    handle: "@camilarocha",
    text: "Transito travado na ponte. Saiam mais cedo.",
    createdAtISO: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    likes: 14,
    comments: 2,
    hashtags: ["#transito", "#alerta"],
  },
  {
    id: "social-3",
    author: "Aurora Market",
    handle: "@auroramarket",
    text: "Oferta relampago: kit de ferramentas com desconto ate as 20h.",
    createdAtISO: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    likes: 209,
    comments: 48,
    hashtags: ["#oferta", "#compras"],
    isSponsored: true,
  },
  {
    id: "social-4",
    author: "Tyler",
    handle: "@tyler",
    text: "Alguem recomenda cafeteria 24h por aqui?",
    createdAtISO: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    likes: 9,
    comments: 7,
    hashtags: ["#cidade", "#dica"],
  },
];

export const PHONE_BROWSER_SITES: PhoneBrowserSite[] = [
  {
    id: "site-1",
    url: "aurora.marketplace/home",
    title: "Aurora Marketplace",
    summary: "Catalogo de produtos locais com entrega expressa.",
    category: "Compras",
    access: "public",
    content:
      "Promo da semana: kits urbanos, ferramentas e suprimentos com frete reduzido para o centro e zona norte.",
  },
  {
    id: "site-2",
    url: "cityhall.gov/internal",
    title: "City Hall Internal",
    summary: "Portal interno de servicos e documentos.",
    category: "Institucional",
    access: "password",
    passcode: "7782",
    content:
      "Acesso liberado ao painel interno. Aviso: manter credenciais sob sigilo e revisar logs de acesso diariamente.",
  },
  {
    id: "site-3",
    url: "luckyspin.vip/portal",
    title: "LuckySpin Portal",
    summary: "Area premium com eventos e premios.",
    category: "Entretenimento",
    access: "restricted",
    content:
      "Conteudo indisponivel para este aparelho. Requer convite ativo e verificacao adicional.",
  },
  {
    id: "site-4",
    url: "auroranews.live/breaking",
    title: "Aurora Breaking",
    summary: "Cobertura ao vivo dos principais eventos da cidade.",
    category: "Noticias",
    access: "public",
    content:
      "Atualizacoes em tempo real: mobilidade urbana, seguranca e alertas oficiais.",
  },
];

export const PHONE_SHOP_PRODUCTS: PhoneShopProduct[] = [
  {
    id: "shop-1",
    name: "Kit de Primeiros Socorros",
    price: 120,
    category: "consumivel",
    description: "Estojo compacto com itens de atendimento rapido.",
    stock: 13,
  },
  {
    id: "shop-2",
    name: "Corda de Nylon",
    price: 80,
    category: "ferramenta",
    description: "Resistencia media, uso geral para transporte e ancoragem.",
    stock: 22,
  },
  {
    id: "shop-3",
    name: "Chave Mestra",
    price: 450,
    category: "premium",
    description: "Ferramenta de abertura para travas mecanicas comuns.",
    stock: 5,
  },
  {
    id: "shop-4",
    name: "Lanterna Tatica",
    price: 175,
    category: "equipamento",
    description: "Alcance estendido com modo estrobo e bateria recarregavel.",
    stock: 9,
  },
  {
    id: "shop-5",
    name: "Filtro de Agua Portatil",
    price: 95,
    category: "utilidade",
    description: "Purificacao rapida para deslocamentos longos.",
    stock: 18,
  },
];

export const PHONE_SHOP_ORDERS: PhoneShopOrder[] = [
  {
    id: "order-1",
    itemCount: 2,
    total: 255,
    status: "delivered",
    placedAtISO: new Date(Date.now() - 7 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "order-2",
    itemCount: 1,
    total: 95,
    status: "processing",
    placedAtISO: new Date(Date.now() - 80 * 60 * 1000).toISOString(),
  },
];
