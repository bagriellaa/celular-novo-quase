export interface PhoneArcadeGame {
  id: string;
  name: string;
  mode: "arcade" | "puzzle";
  summary: string;
}

export interface PhonePuzzleDefinition {
  id: string;
  title: string;
  pattern: string;
  hint: string;
  solution: string;
}

export const PHONE_ARCADE_GAMES: PhoneArcadeGame[] = [
  {
    id: "reflex-sprint",
    name: "Reflex Sprint",
    mode: "arcade",
    summary: "Espere o sinal e toque o mais rapido possivel.",
  },
  {
    id: "dice-duel",
    name: "Dice Duel",
    mode: "arcade",
    summary: "Role 2d6 e tente bater o sistema.",
  },
  {
    id: "vault-puzzle",
    name: "Vault Puzzle",
    mode: "puzzle",
    summary: "Resolva codigos e desbloqueie arquivos protegidos.",
  },
];

export const PHONE_PUZZLES: PhonePuzzleDefinition[] = [
  {
    id: "puzzle-1",
    title: "Arquivo do Cartorio",
    pattern: "A _ _ O _ T E",
    hint: "Comeca com A e termina com TE.",
    solution: "ARCONTE",
  },
  {
    id: "puzzle-2",
    title: "Terminal de Acesso",
    pattern: "S O _ A S T _",
    hint: "Nome de local da missao atual.",
    solution: "SOLASTA",
  },
  {
    id: "puzzle-3",
    title: "Checkpoint de Rede",
    pattern: "V _ _ L O",
    hint: "Palavra associada a ocultacao.",
    solution: "VEILO",
  },
];
