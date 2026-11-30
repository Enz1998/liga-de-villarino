import type { SeasonYear } from "@/components/ThemeProvider";

export type FormResult = "G" | "E" | "P";
export type TournamentPhase = "apertura" | "clausura" | "anual";

export interface Club {
  id: string;
  name: string;
  shortName: string;
  code: string;
  town: string;
  stadium: string;
  founded: number;
  primaryColor: string;
  secondaryColor: string;
  pattern: "stripes" | "sash" | "halves" | "hoops";
  crestUrl?: string;
}

export interface StandingRow {
  pos: number;
  clubId: string;
  pj: number;
  pg: number;
  pe: number;
  pp: number;
  gf: number;
  gc: number;
  dg: number;
  pts: number;
  form: FormResult[];
  nextClubId: string | null;
}

export interface MatchEvent {
  minute: number;
  type: "goal" | "yellow" | "red";
  team: "home" | "away";
  player: string;
}

export interface Match {
  id: string;
  phase: "apertura" | "clausura" | "copa";
  round: number;
  date: string;
  time: string;
  homeClubId: string;
  awayClubId: string;
  homeScore: number | null;
  awayScore: number | null;
  stadium: string;
  referee: string;
  status: "Finalizado" | "Programado";
  events: MatchEvent[];
}

export interface PlayoffTie {
  id: string;
  round: "Cuartos de Final" | "Semifinales" | "Final";
  side?: "left" | "right" | "center";
  homeClubId: string;
  awayClubId: string;
  leg1Home: number;
  leg1Away: number;
  leg2Home?: number;
  leg2Away?: number;
  penalties?: string;
  winnerId: string;
  date: string;
  stadium: string;
  referee: string;
  events: MatchEvent[];
}

export interface PlayerStat {
  pos: number;
  player: string;
  clubId: string;
  value: number;
}

export interface CategorySeasonData {
  aperturaStandings: StandingRow[];
  clausuraStandings: StandingRow[];
  anualStandings: StandingRow[];
  standings: StandingRow[]; // default alias (clausura)
  qualificationCutoff: number;
  aperturaFixtures: Match[];
  clausuraFixtures: Match[];
  fixtures: Match[]; // default alias (clausura)
  playoffs: PlayoffTie[];
  finalDelAnio: {
    aperturaWinnerId: string;
    clausuraWinnerId: string;
    date: string;
    stadium: string;
    scoreHome: number;
    scoreAway: number;
    penalties?: string;
    championId: string;
    summary: string;
  };
  stats: {
    goleadores: PlayerStat[];
    vallaMenosVencida: PlayerStat[];
    tarjetasAmarillas: PlayerStat[];
  };
}

export interface CategoryMeta {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  image: string;
  seasons: Record<SeasonYear, CategorySeasonData>;
}

export interface CupGroup {
  name: string;
  standings: StandingRow[];
}

export interface CupSeasonData {
  groups: CupGroup[];
  fixtures: Match[];
  playoffs: PlayoffTie[];
  stats: {
    goleadores: PlayerStat[];
    vallaMenosVencida: PlayerStat[];
  };
}

export interface CupMeta {
  slug: string;
  cupFamily: string;
  division: string;
  baseTitle: string;
  seasons: Record<SeasonYear, CupSeasonData>;
}

export interface SanctionRow {
  expediente: string;
  jugador: string;
  clubId: string;
  categoria: string;
  articulo: string;
  sancion: string;
  observacion: string;
}

export interface SanctionBulletin {
  id: string;
  number: string;
  title: string;
  date: string;
  pages: {
    pageNumber: number;
    subtitle: string;
    rows: SanctionRow[];
    notes: string[];
  }[];
}

export interface ScheduleSlot {
  horario: string;
  categoria: string;
  localId: string;
  visitanteId: string;
  arbitro: string;
  asistentes: string;
}

export interface ScheduleVenueBlock {
  cancha: string;
  localidad: string;
  dia: string;
  partidos: ScheduleSlot[];
}

export interface ScheduleBulletin {
  id: string;
  title: string;
  date: string;
  pages: {
    pageNumber: number;
    subtitle: string;
    venues: ScheduleVenueBlock[];
  }[];
}

export const CLUBS: Record<string, Club> = {
  ftc: {
    id: "ftc",
    name: "Fútbol y Tenis Club",
    shortName: "Fútbol y Tenis",
    code: "FTC",
    town: "Mayor Buratovich",
    stadium: "Estadio Mayor Buratovich",
    founded: 1924,
    primaryColor: "#004C97",
    secondaryColor: "#FFFFFF",
    pattern: "stripes",
  },
  "12o": {
    id: "12o",
    name: "Club 12 de Octubre",
    shortName: "12 de Octubre",
    code: "12O",
    town: "Médanos",
    stadium: "Estadio 12 de Octubre (Médanos)",
    founded: 1921,
    primaryColor: "#B91C1C",
    secondaryColor: "#FFFFFF",
    pattern: "sash",
  },
  cph: {
    id: "cph",
    name: "Caza y Pesca Huracán",
    shortName: "Caza y Pesca",
    code: "CPH",
    town: "Médanos",
    stadium: "Estadio Huracán de Médanos",
    founded: 1948,
    primaryColor: "#DC2626",
    secondaryColor: "#F8FAFC",
    pattern: "hoops",
  },
  baf: {
    id: "baf",
    name: "Club Barrio África",
    shortName: "Barrio África",
    code: "BAF",
    town: "Médanos",
    stadium: "Cancha Barrio África (Médanos)",
    founded: 1976,
    primaryColor: "#111827",
    secondaryColor: "#FACC15",
    pattern: "stripes",
  },
  sha: {
    id: "sha",
    name: "Social y Dep. Hilario Ascasubi",
    shortName: "Dep. Ascasubi",
    code: "SHA",
    town: "Hilario Ascasubi",
    stadium: "Estadio Hilario Ascasubi",
    founded: 1933,
    primaryColor: "#0284C7",
    secondaryColor: "#FFFFFF",
    pattern: "stripes",
  },
  cob: {
    id: "cob",
    name: "Club Cobolvi",
    shortName: "Cobolvi",
    code: "COB",
    town: "Hilario Ascasubi",
    stadium: "Cancha Cobolvi (Ascasubi)",
    founded: 1982,
    primaryColor: "#15803D",
    secondaryColor: "#FFFFFF",
    pattern: "halves",
  },
  jua: {
    id: "jua",
    name: "Club Juventud Unida",
    shortName: "Juventud Unida",
    code: "JUA",
    town: "Algarrobo",
    stadium: "Estadio Algarrobo",
    founded: 1930,
    primaryColor: "#1D4ED8",
    secondaryColor: "#FDE047",
    pattern: "sash",
  },
  jad: {
    id: "jad",
    name: "Juventud Agraria Deportiva",
    shortName: "Juventud Agraria",
    code: "JAD",
    town: "Algarrobo",
    stadium: "Campo Dep. Juventud Agraria",
    founded: 1954,
    primaryColor: "#166534",
    secondaryColor: "#FACC15",
    pattern: "stripes",
  },
  fer: {
    id: "fer",
    name: "Club Ferroviario",
    shortName: "Ferroviario",
    code: "FER",
    town: "Argerich",
    stadium: "Estadio Ferroviario (Argerich)",
    founded: 1938,
    primaryColor: "#991B1B",
    secondaryColor: "#111827",
    pattern: "halves",
  },
  dsa: {
    id: "dsa",
    name: "Deportivo San Adolfo",
    shortName: "San Adolfo",
    code: "DSA",
    town: "Colonia San Adolfo",
    stadium: "Cancha Colonia San Adolfo",
    founded: 1969,
    primaryColor: "#0369A1",
    secondaryColor: "#BAE6FD",
    pattern: "hoops",
  },
};

export const CLUB_LIST = Object.values(CLUBS);

const REFEREES = [
  "M. Fernández",
  "L. Giménez",
  "R. Bustamante",
  "C. Alarcón",
  "D. Pezzella",
];

const PLAYER_POOL: Record<string, string[]> = {
  ftc: ["Lucas Pereyra", "Matías Sosa", "Nicolás Herrera", "Facundo Díaz"],
  "12o": ["Joaquín Morales", "Ignacio Vera", "Tomás Cabrera", "Sebastián Luna"],
  cph: ["Lautaro Benítez", "Ezequiel Ríos", "Gabriel Castro", "Agustín Paz"],
  baf: ["Franco Quiroga", "Braian Navarro", "Ramiro Silva", "Diego Romero"],
  sha: ["Juan Cruz Molina", "Enzo Acuña", "Federico Ortiz", "Bruno Méndez"],
  cob: ["Gonzalo Rojas", "Santiago Medina", "Luciano Flores", "Cristian Ruiz"],
  jua: ["Maximiliano Ponce", "Nahuel Torres", "Martín Ibáñez", "Pablo Suárez"],
  jad: ["Alexis Villalba", "Esteban Correa", "Julián Peralta", "Darío Ledesma"],
  fer: ["Kevin Domínguez", "Rodrigo Godoy", "Hernán Vázquez", "Omar Cáceres"],
  dsa: ["Leandro Giménez", "Alan Ferreyra", "Marcos Aguirre", "Sergio Paredes"],
};

const GOALKEEPERS: Record<string, string> = {
  ftc: "Emanuel Roldán",
  "12o": "Federico Luna",
  cph: "Nicolás Ríos",
  baf: "Diego Romero",
  sha: "Damián Acuña",
  cob: "Cristian Ruiz",
  jua: "Tomás Suárez",
  jad: "Darío Ledesma",
  fer: "Hernán Vázquez",
  dsa: "Sergio Paredes",
};

/**
 * Deterministic strength-weighted round-robin generator.
 * Produces realistic Argentine regional scores so that standings computed
 * directly from these matches are 100% mathematically consistent!
 */
function generatePhaseFixtures(
  categoryPrefix: string,
  phase: "apertura" | "clausura",
  season: SeasonYear,
  strengthOrder: string[],
  unplayedFinalRound: boolean,
  seedOffset: number
): Match[] {
  const clubIds = Object.keys(CLUBS);
  const rankMap = new Map(strengthOrder.map((id, idx) => [id, idx]));

  const aperturaDates = [
    `15/03/${season}`,
    `22/03/${season}`,
    `29/03/${season}`,
    `05/04/${season}`,
    `12/04/${season}`,
    `19/04/${season}`,
    `26/04/${season}`,
    `03/05/${season}`,
    `10/05/${season}`,
  ];
  const clausuraDates = [
    `23/08/${season}`,
    `30/08/${season}`,
    `06/09/${season}`,
    `13/09/${season}`,
    `20/09/${season}`,
    `27/09/${season}`,
    `04/10/${season}`,
    `11/10/${season}`,
    `29/11/${season}`,
  ];
  const dates = phase === "apertura" ? aperturaDates : clausuraDates;

  const times =
    categoryPrefix === "primera"
      ? ["15:30", "15:30", "16:00", "16:00", "16:30"]
      : categoryPrefix === "reserva"
        ? ["13:30", "13:30", "14:00", "14:00", "14:30"]
        : ["10:00", "10:30", "11:00", "11:00", "11:30"];

  const matches: Match[] = [];
  const fixed = clubIds[0];
  const rotating = clubIds.slice(1);

  for (let round = 1; round <= 9; round++) {
    const roundClubs = [fixed, ...rotating];
    for (let i = 0; i < 5; i++) {
      const a = roundClubs[i];
      const b = roundClubs[9 - i];
      const flipHome = phase === "clausura" ? 1 : 0;
      const homeClubId = (round + i + flipHome) % 2 === 0 ? a : b;
      const awayClubId = homeClubId === a ? b : a;
      const isFuture = unplayedFinalRound && round === 9;

      let hScore: number | null = null;
      let aScore: number | null = null;

      if (!isFuture) {
        const hRank = rankMap.get(homeClubId) ?? 5;
        const aRank = rankMap.get(awayClubId) ?? 5;
        const hash = (round * 13 + i * 7 + seedOffset * 5 + (phase === "clausura" ? 11 : 0)) % 12;

        // Higher-ranked teams win more frequently, with realistic upsets & draws
        const diff = aRank - hRank; // positive means home is stronger
        if (diff >= 3) {
          hScore = hash % 3 === 0 ? 3 : hash % 2 === 0 ? 2 : 1;
          aScore = hash % 4 === 0 ? 1 : 0;
        } else if (diff <= -3) {
          hScore = hash % 4 === 0 ? 1 : 0;
          aScore = hash % 3 === 0 ? 3 : hash % 2 === 0 ? 2 : 1;
        } else if (diff > 0) {
          hScore = hash % 5 === 0 ? 1 : 2;
          aScore = hash % 3 === 0 ? 1 : hash % 4 === 0 ? 2 : 0;
        } else {
          hScore = hash % 3 === 0 ? 1 : 0;
          aScore = hash % 4 === 0 ? 2 : 1;
        }
      }

      const events: MatchEvent[] = [];
      if (hScore !== null && aScore !== null) {
        const hPlayers = PLAYER_POOL[homeClubId];
        const aPlayers = PLAYER_POOL[awayClubId];
        for (let g = 0; g < hScore; g++) {
          events.push({
            minute: 12 + g * 23 + i * 2,
            type: "goal",
            team: "home",
            player: hPlayers[(g + round + i) % hPlayers.length],
          });
        }
        for (let g = 0; g < aScore; g++) {
          events.push({
            minute: 19 + g * 25 + i * 2,
            type: "goal",
            team: "away",
            player: aPlayers[(g + round + i) % aPlayers.length],
          });
        }
        events.push({
          minute: 36 + i * 4,
          type: "yellow",
          team: "home",
          player: hPlayers[(round + 2) % hPlayers.length],
        });
        events.push({
          minute: 65 + i * 3,
          type: "yellow",
          team: "away",
          player: aPlayers[(round + 1) % aPlayers.length],
        });
        if ((round + i + seedOffset) % 5 === 0) {
          events.push({
            minute: 84,
            type: "red",
            team: "away",
            player: aPlayers[3],
          });
        }
        events.sort((x, y) => x.minute - y.minute);
      }

      matches.push({
        id: `${categoryPrefix}-${phase}-${season}-r${round}-m${i + 1}`,
        phase,
        round,
        date: dates[round - 1],
        time: times[i],
        homeClubId,
        awayClubId,
        homeScore: hScore,
        awayScore: aScore,
        stadium: CLUBS[homeClubId].stadium,
        referee: REFEREES[(round + i) % REFEREES.length],
        status: isFuture ? "Programado" : "Finalizado",
        events,
      });
    }
    const last = rotating.pop()!;
    rotating.unshift(last);
  }

  return matches;
}

/**
 * Single Source of Truth: computes Standings, Form (last 5), and Next Opponent
 * directly from the array of Match objects.
 */
export function computeStandingsFromMatches(
  clubIds: string[],
  matches: Match[]
): StandingRow[] {
  const table = new Map<
    string,
    {
      clubId: string;
      pj: number;
      pg: number;
      pe: number;
      pp: number;
      gf: number;
      gc: number;
      pts: number;
      form: FormResult[];
      nextClubId: string | null;
    }
  >();

  for (const id of clubIds) {
    table.set(id, {
      clubId: id,
      pj: 0,
      pg: 0,
      pe: 0,
      pp: 0,
      gf: 0,
      gc: 0,
      pts: 0,
      form: [],
      nextClubId: null,
    });
  }

  // Sort chronologically by phase & round
  const ordered = [...matches].sort((a, b) => {
    if (a.phase !== b.phase) {
      return a.phase === "apertura" ? -1 : 1;
    }
    return a.round - b.round;
  });

  for (const m of ordered) {
    const home = table.get(m.homeClubId);
    const away = table.get(m.awayClubId);
    if (!home || !away) continue;

    if (m.status === "Programado" || m.homeScore === null || m.awayScore === null) {
      if (!home.nextClubId) home.nextClubId = m.awayClubId;
      if (!away.nextClubId) away.nextClubId = m.homeClubId;
      continue;
    }

    home.pj += 1;
    away.pj += 1;
    home.gf += m.homeScore;
    home.gc += m.awayScore;
    away.gf += m.awayScore;
    away.gc += m.homeScore;

    if (m.homeScore > m.awayScore) {
      home.pg += 1;
      home.pts += 3;
      home.form.push("G");
      away.pp += 1;
      away.form.push("P");
    } else if (m.homeScore < m.awayScore) {
      away.pg += 1;
      away.pts += 3;
      away.form.push("G");
      home.pp += 1;
      home.form.push("P");
    } else {
      home.pe += 1;
      home.pts += 1;
      home.form.push("E");
      away.pe += 1;
      away.pts += 1;
      away.form.push("E");
    }
  }

  const rows = Array.from(table.values()).map((r) => ({
    ...r,
    dg: r.gf - r.gc,
    form: r.form.slice(-5),
  }));

  rows.sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.dg !== a.dg) return b.dg - a.dg;
    if (b.gf !== a.gf) return b.gf - a.gf;
    return CLUBS[a.clubId].name.localeCompare(CLUBS[b.clubId].name);
  });

  return rows.map((r, idx) => ({
    pos: idx + 1,
    ...r,
  }));
}

/**
 * Computes Goleadores, Valla Menos Vencida, and Tarjetas Amarillas
 * directly from all played matches in the season.
 */
function computeStatsFromMatches(
  matches: Match[],
  anualStandings: StandingRow[]
): CategorySeasonData["stats"] {
  const goalCounts = new Map<string, { player: string; clubId: string; count: number }>();
  const yellowCounts = new Map<string, { player: string; clubId: string; count: number }>();

  for (const m of matches) {
    if (m.status !== "Finalizado") continue;
    for (const ev of m.events) {
      const clubId = ev.team === "home" ? m.homeClubId : m.awayClubId;
      const key = `${ev.player}::${clubId}`;
      if (ev.type === "goal") {
        const cur = goalCounts.get(key) ?? { player: ev.player, clubId, count: 0 };
        cur.count += 1;
        goalCounts.set(key, cur);
      } else if (ev.type === "yellow") {
        const cur = yellowCounts.get(key) ?? { player: ev.player, clubId, count: 0 };
        cur.count += 1;
        yellowCounts.set(key, cur);
      }
    }
  }

  const goleadores = Array.from(goalCounts.values())
    .sort((a, b) => b.count - a.count || a.player.localeCompare(b.player))
    .slice(0, 10)
    .map((item, idx) => ({
      pos: idx + 1,
      player: item.player,
      clubId: item.clubId,
      value: item.count,
    }));

  const vallaMenosVencida = [...anualStandings]
    .sort((a, b) => a.gc - b.gc || b.pts - a.pts)
    .slice(0, 8)
    .map((row, idx) => ({
      pos: idx + 1,
      player: GOALKEEPERS[row.clubId] ?? "Arquero Titular",
      clubId: row.clubId,
      value: row.gc,
    }));

  const tarjetasAmarillas = Array.from(yellowCounts.values())
    .sort((a, b) => b.count - a.count || a.player.localeCompare(b.player))
    .slice(0, 8)
    .map((item, idx) => ({
      pos: idx + 1,
      player: item.player,
      clubId: item.clubId,
      value: item.count,
    }));

  return { goleadores, vallaMenosVencida, tarjetasAmarillas };
}

function buildPlayoffs(top8: string[], season: SeasonYear): PlayoffTie[] {
  const [c1, c2, c3, c4, c5, c6, c7, c8] = top8;
  return [
    {
      id: `qf-1-${season}`,
      round: "Cuartos de Final",
      side: "left",
      homeClubId: c1,
      awayClubId: c8,
      leg1Home: 2,
      leg1Away: 0,
      leg2Home: 1,
      leg2Away: 1,
      winnerId: c1,
      date: `07/06/${season}`,
      stadium: CLUBS[c1].stadium,
      referee: REFEREES[0],
      events: [
        { minute: 22, type: "goal", team: "home", player: PLAYER_POOL[c1][0] },
        { minute: 61, type: "goal", team: "home", player: PLAYER_POOL[c1][1] },
        { minute: 74, type: "yellow", team: "away", player: PLAYER_POOL[c8][2] },
      ],
    },
    {
      id: `qf-2-${season}`,
      round: "Cuartos de Final",
      side: "left",
      homeClubId: c4,
      awayClubId: c5,
      leg1Home: 1,
      leg1Away: 1,
      leg2Home: 1,
      leg2Away: 1,
      penalties: "4 - 3",
      winnerId: c4,
      date: `07/06/${season}`,
      stadium: CLUBS[c4].stadium,
      referee: REFEREES[1],
      events: [
        { minute: 31, type: "goal", team: "home", player: PLAYER_POOL[c4][0] },
        { minute: 58, type: "goal", team: "away", player: PLAYER_POOL[c5][0] },
      ],
    },
    {
      id: `qf-3-${season}`,
      round: "Cuartos de Final",
      side: "right",
      homeClubId: c2,
      awayClubId: c7,
      leg1Home: 3,
      leg1Away: 1,
      leg2Home: 2,
      leg2Away: 1,
      winnerId: c2,
      date: `07/06/${season}`,
      stadium: CLUBS[c2].stadium,
      referee: REFEREES[2],
      events: [
        { minute: 15, type: "goal", team: "home", player: PLAYER_POOL[c2][0] },
        { minute: 44, type: "goal", team: "away", player: PLAYER_POOL[c7][1] },
        { minute: 79, type: "goal", team: "home", player: PLAYER_POOL[c2][1] },
      ],
    },
    {
      id: `qf-4-${season}`,
      round: "Cuartos de Final",
      side: "right",
      homeClubId: c3,
      awayClubId: c6,
      leg1Home: 2,
      leg1Away: 1,
      leg2Home: 0,
      leg2Away: 0,
      winnerId: c3,
      date: `07/06/${season}`,
      stadium: CLUBS[c3].stadium,
      referee: REFEREES[3],
      events: [
        { minute: 28, type: "goal", team: "home", player: PLAYER_POOL[c3][0] },
        { minute: 65, type: "goal", team: "away", player: PLAYER_POOL[c6][0] },
        { minute: 86, type: "goal", team: "home", player: PLAYER_POOL[c3][2] },
      ],
    },
    {
      id: `sf-1-${season}`,
      round: "Semifinales",
      side: "left",
      homeClubId: c1,
      awayClubId: c4,
      leg1Home: 2,
      leg1Away: 1,
      leg2Home: 1,
      leg2Away: 1,
      winnerId: c1,
      date: `21/06/${season}`,
      stadium: CLUBS[c1].stadium,
      referee: REFEREES[0],
      events: [
        { minute: 19, type: "goal", team: "home", player: PLAYER_POOL[c1][0] },
        { minute: 53, type: "goal", team: "away", player: PLAYER_POOL[c4][1] },
        { minute: 81, type: "goal", team: "home", player: PLAYER_POOL[c1][2] },
      ],
    },
    {
      id: `sf-2-${season}`,
      round: "Semifinales",
      side: "right",
      homeClubId: c2,
      awayClubId: c3,
      leg1Home: 1,
      leg1Away: 0,
      leg2Home: 1,
      leg2Away: 1,
      winnerId: c2,
      date: `21/06/${season}`,
      stadium: CLUBS[c2].stadium,
      referee: REFEREES[4],
      events: [
        { minute: 41, type: "goal", team: "home", player: PLAYER_POOL[c2][0] },
        { minute: 72, type: "yellow", team: "away", player: PLAYER_POOL[c3][1] },
      ],
    },
    {
      id: `final-${season}`,
      round: "Final",
      side: "center",
      homeClubId: c1,
      awayClubId: c2,
      leg1Home: 2,
      leg1Away: 1,
      winnerId: c1,
      date: `28/06/${season}`,
      stadium: "Estadio 12 de Octubre (Médanos — Sede Neutral)",
      referee: REFEREES[0],
      events: [
        { minute: 17, type: "goal", team: "home", player: PLAYER_POOL[c1][0] },
        { minute: 49, type: "goal", team: "away", player: PLAYER_POOL[c2][0] },
        { minute: 78, type: "goal", team: "home", player: PLAYER_POOL[c1][1] },
        { minute: 85, type: "yellow", team: "away", player: PLAYER_POOL[c2][2] },
      ],
    },
  ];
}

function buildCategorySeason(
  categoryPrefix: string,
  season: SeasonYear,
  aperturaStrength: string[],
  clausuraStrength: string[],
  seedOffset: number,
  finalScore: [number, number],
  penalties?: string
): CategorySeasonData {
  const clubIds = Object.keys(CLUBS);
  const aperturaFixtures = generatePhaseFixtures(
    categoryPrefix,
    "apertura",
    season,
    aperturaStrength,
    false,
    seedOffset
  );
  const clausuraFixtures = generatePhaseFixtures(
    categoryPrefix,
    "clausura",
    season,
    clausuraStrength,
    season === "2026",
    seedOffset + 2
  );

  const aperturaStandings = computeStandingsFromMatches(clubIds, aperturaFixtures);
  const clausuraStandings = computeStandingsFromMatches(clubIds, clausuraFixtures);
  const allMatches = [...aperturaFixtures, ...clausuraFixtures];
  const anualStandings = computeStandingsFromMatches(clubIds, allMatches);

  const aperturaWinnerId = aperturaStandings[0].clubId;
  const clausuraWinnerId =
    clausuraStandings[0].clubId !== aperturaWinnerId
      ? clausuraStandings[0].clubId
      : clausuraStandings[1].clubId;
  const championId =
    finalScore[0] >= finalScore[1] ? aperturaWinnerId : clausuraWinnerId;

  const stats = computeStatsFromMatches(allMatches, anualStandings);
  const playoffs = buildPlayoffs(
    anualStandings.slice(0, 8).map((r) => r.clubId),
    season
  );

  return {
    aperturaStandings,
    clausuraStandings,
    anualStandings,
    standings: clausuraStandings,
    qualificationCutoff: 4,
    aperturaFixtures,
    clausuraFixtures,
    fixtures: clausuraFixtures,
    playoffs,
    finalDelAnio: {
      aperturaWinnerId,
      clausuraWinnerId,
      date: season === "2026" ? "06/12/2026" : "30/11/2025",
      stadium: CLUBS[aperturaWinnerId].stadium,
      scoreHome: finalScore[0],
      scoreAway: finalScore[1],
      penalties,
      championId,
      summary: `${CLUBS[championId].name} se consagró Campeón Anual ${season} frente a ${CLUBS[championId === aperturaWinnerId ? clausuraWinnerId : aperturaWinnerId].name} en una definición apasionante por el título de la Asociación de Fútbol de Villarino.`,
    },
    stats,
  };
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "primera-masculina",
    name: "Primera División Masculina",
    shortName: "Primera Masculina",
    description:
      "Torneo Oficial de Primera División de la Asociación de Fútbol de Villarino.",
    image: "/images/cat-primera.jpg",
    seasons: {
      "2026": buildCategorySeason(
        "primera",
        "2026",
        ["ftc", "12o", "sha", "cph", "jua", "cob", "baf", "jad", "fer", "dsa"],
        ["12o", "ftc", "sha", "cph", "jua", "baf", "cob", "jad", "fer", "dsa"],
        1,
        [2, 1]
      ),
      "2025": buildCategorySeason(
        "primera",
        "2025",
        ["12o", "ftc", "cph", "jua", "sha", "baf", "cob", "fer", "jad", "dsa"],
        ["ftc", "12o", "cph", "sha", "jua", "cob", "baf", "fer", "jad", "dsa"],
        4,
        [1, 1],
        "5 - 4"
      ),
    },
  },
  {
    slug: "reserva",
    name: "Reserva",
    shortName: "Reserva",
    description:
      "División Reserva de los clubes afiliados a la Liga de Villarino.",
    image: "/images/cat-reserva.jpg",
    seasons: {
      "2026": buildCategorySeason(
        "reserva",
        "2026",
        ["sha", "ftc", "jua", "12o", "baf", "cph", "jad", "cob", "dsa", "fer"],
        ["ftc", "sha", "12o", "jua", "cph", "baf", "jad", "cob", "dsa", "fer"],
        2,
        [3, 2]
      ),
      "2025": buildCategorySeason(
        "reserva",
        "2025",
        ["ftc", "sha", "12o", "jua", "cph", "baf", "cob", "jad", "fer", "dsa"],
        ["sha", "ftc", "jua", "12o", "baf", "cph", "cob", "jad", "fer", "dsa"],
        5,
        [2, 0]
      ),
    },
  },
  {
    slug: "veteranos",
    name: "Veteranos",
    shortName: "Veteranos",
    description:
      "Torneo Senior / Veteranos (+35) de la Liga de Fútbol de Villarino.",
    image: "/images/cat-veteranos.jpg",
    seasons: {
      "2026": buildCategorySeason(
        "veteranos",
        "2026",
        ["cph", "12o", "ftc", "cob", "sha", "jua", "fer", "baf", "jad", "dsa"],
        ["12o", "cph", "cob", "ftc", "sha", "jua", "fer", "baf", "jad", "dsa"],
        3,
        [2, 2],
        "4 - 2"
      ),
      "2025": buildCategorySeason(
        "veteranos",
        "2025",
        ["12o", "cph", "cob", "ftc", "jua", "sha", "baf", "fer", "dsa", "jad"],
        ["cph", "12o", "ftc", "cob", "sha", "jua", "baf", "fer", "dsa", "jad"],
        6,
        [1, 0]
      ),
    },
  },
];

function buildCupSeason(
  prefix: string,
  season: SeasonYear,
  zoneA: string[],
  zoneB: string[],
  zoneAName: string,
  zoneBName: string,
  seedOffset: number
): CupSeasonData {
  // Build 4-round group matches for each 5-team zone (so standings match fixtures!)
  const makeZoneMatches = (zoneClubs: string[], zoneTag: string): Match[] => {
    const out: Match[] = [];
    let round = 1;
    for (let i = 0; i < zoneClubs.length; i++) {
      for (let j = i + 1; j < zoneClubs.length; j++) {
        const homeClubId = (i + j) % 2 === 0 ? zoneClubs[i] : zoneClubs[j];
        const awayClubId = homeClubId === zoneClubs[i] ? zoneClubs[j] : zoneClubs[i];
        const hScore = (i * 2 + j + seedOffset) % 4;
        const aScore = (i + j * 2 + seedOffset + 1) % 3;
        const hPlayers = PLAYER_POOL[homeClubId];
        const aPlayers = PLAYER_POOL[awayClubId];
        const events: MatchEvent[] = [];
        for (let g = 0; g < hScore; g++) {
          events.push({
            minute: 18 + g * 24,
            type: "goal",
            team: "home",
            player: hPlayers[(g + round) % hPlayers.length],
          });
        }
        for (let g = 0; g < aScore; g++) {
          events.push({
            minute: 27 + g * 26,
            type: "goal",
            team: "away",
            player: aPlayers[(g + round) % aPlayers.length],
          });
        }
        events.sort((x, y) => x.minute - y.minute);

        out.push({
          id: `${prefix}-${zoneTag}-${season}-m${round}`,
          phase: "copa",
          round: ((round - 1) % 5) + 1,
          date: `${10 + ((round - 1) % 5) * 7}/07/${season}`,
          time: "15:30",
          homeClubId,
          awayClubId,
          homeScore: hScore,
          awayScore: aScore,
          stadium: CLUBS[homeClubId].stadium,
          referee: REFEREES[round % REFEREES.length],
          status: "Finalizado",
          events,
        });
        round++;
      }
    }
    return out;
  };

  const matchesA = makeZoneMatches(zoneA, "a");
  const matchesB = makeZoneMatches(zoneB, "b");
  const standingsA = computeStandingsFromMatches(zoneA, matchesA);
  const standingsB = computeStandingsFromMatches(zoneB, matchesB);
  const fixtures = [...matchesA, ...matchesB].sort((a, b) => a.round - b.round);
  const combinedStandings = [...standingsA, ...standingsB].sort(
    (a, b) => b.pts - a.pts || b.dg - a.dg
  );
  const stats = computeStatsFromMatches(fixtures, combinedStandings);

  const top8 = [
    standingsA[0].clubId,
    standingsB[0].clubId,
    standingsA[1].clubId,
    standingsB[1].clubId,
    standingsA[2].clubId,
    standingsB[2].clubId,
    standingsA[3].clubId,
    standingsB[3].clubId,
  ];

  return {
    groups: [
      { name: zoneAName, standings: standingsA },
      { name: zoneBName, standings: standingsB },
    ],
    fixtures,
    playoffs: buildPlayoffs(top8, season),
    stats: {
      goleadores: stats.goleadores.slice(0, 6),
      vallaMenosVencida: stats.vallaMenosVencida.slice(0, 6),
    },
  };
}

export const CUPS: CupMeta[] = [
  {
    slug: "copa-villarino-primera",
    cupFamily: "Copa Villarino",
    division: "Primera División",
    baseTitle: "Copa Villarino - Primera División",
    seasons: {
      "2026": buildCupSeason(
        "cvp",
        "2026",
        ["ftc", "sha", "jua", "baf", "fer"],
        ["12o", "cph", "cob", "jad", "dsa"],
        "Zona A",
        "Zona B",
        1
      ),
      "2025": buildCupSeason(
        "cvp",
        "2025",
        ["12o", "ftc", "jua", "fer", "dsa"],
        ["cph", "sha", "cob", "baf", "jad"],
        "Zona A",
        "Zona B",
        3
      ),
    },
  },
  {
    slug: "copa-villarino-reserva",
    cupFamily: "Copa Villarino",
    division: "Reserva",
    baseTitle: "Copa Villarino - Reserva",
    seasons: {
      "2026": buildCupSeason(
        "cvr",
        "2026",
        ["sha", "ftc", "baf", "jua", "dsa"],
        ["12o", "cph", "jad", "cob", "fer"],
        "Zona A",
        "Zona B",
        2
      ),
      "2025": buildCupSeason(
        "cvr",
        "2025",
        ["ftc", "12o", "baf", "cob", "fer"],
        ["sha", "jua", "cph", "jad", "dsa"],
        "Zona A",
        "Zona B",
        4
      ),
    },
  },
  {
    slug: "copa-preparacion-primera",
    cupFamily: "Copa Preparación",
    division: "Primera División",
    baseTitle: "Copa Preparación - Primera División",
    seasons: {
      "2026": buildCupSeason(
        "cpp",
        "2026",
        ["12o", "cph", "jua", "baf", "jad"],
        ["ftc", "sha", "cob", "fer", "dsa"],
        "Zona Norte (Médanos / Algarrobo)",
        "Zona Sur (Buratovich / Ascasubi / Argerich)",
        2
      ),
      "2025": buildCupSeason(
        "cpp",
        "2025",
        ["12o", "cph", "jua", "baf", "jad"],
        ["ftc", "sha", "cob", "fer", "dsa"],
        "Zona Norte (Médanos / Algarrobo)",
        "Zona Sur (Buratovich / Ascasubi / Argerich)",
        5
      ),
    },
  },
  {
    slug: "copa-preparacion-veteranos",
    cupFamily: "Copa Preparación",
    division: "Veteranos",
    baseTitle: "Copa Preparación - Veteranos",
    seasons: {
      "2026": buildCupSeason(
        "cpv",
        "2026",
        ["cph", "ftc", "sha", "fer", "dsa"],
        ["12o", "cob", "jua", "baf", "jad"],
        "Zona A",
        "Zona B",
        3
      ),
      "2025": buildCupSeason(
        "cpv",
        "2025",
        ["12o", "ftc", "cob", "fer", "dsa"],
        ["cph", "sha", "jua", "baf", "jad"],
        "Zona A",
        "Zona B",
        6
      ),
    },
  },
];

export const SANCTION_BULLETINS: SanctionBulletin[] = [
  {
    id: "boletin-2026-34",
    number: "Boletín Oficial N° 34/2026",
    title: "SANCIONES 27/11/2026",
    date: "27/11/2026",
    pages: [
      {
        pageNumber: 1,
        subtitle:
          "Resoluciones del Honorable Tribunal de Penas — Primera División y Reserva",
        rows: [
          {
            expediente: "EXP-412/26",
            jugador: "Kevin Domínguez",
            clubId: "fer",
            categoria: "Primera Masculina",
            articulo: "Art. 204 RTP",
            sancion: "2 Fechas",
            observacion: "Juego brusco grave (expulsión directa)",
          },
          {
            expediente: "EXP-413/26",
            jugador: "Braian Navarro",
            clubId: "baf",
            categoria: "Primera Masculina",
            articulo: "Art. 207 RTP",
            sancion: "1 Fecha",
            observacion: "Doble amonestación",
          },
          {
            expediente: "EXP-414/26",
            jugador: "Ignacio Vera",
            clubId: "12o",
            categoria: "Primera Masculina",
            articulo: "Art. 208 RTP",
            sancion: "1 Fecha",
            observacion: "Límite de 5 tarjetas amarillas acumuladas",
          },
          {
            expediente: "EXP-415/26",
            jugador: "Marcos Aguirre",
            clubId: "dsa",
            categoria: "Reserva",
            articulo: "Art. 186 RTP",
            sancion: "3 Fechas",
            observacion: "Términos descomedidos hacia la terna arbitral",
          },
          {
            expediente: "EXP-416/26",
            jugador: "Julián Peralta",
            clubId: "jad",
            categoria: "Reserva",
            articulo: "Art. 207 RTP",
            sancion: "1 Fecha",
            observacion: "Doble amonestación",
          },
        ],
        notes: [
          "Las sanciones rigen a partir de la próxima fecha oficial programada por la Asociación de Fútbol de Villarino.",
          "Los descargos deberán presentarse por mesa de entradas (Sede Médanos) hasta el día martes a las 19:00 hs.",
        ],
      },
      {
        pageNumber: 2,
        subtitle:
          "Resoluciones del Honorable Tribunal de Penas — Categoría Veteranos y Cuerpos Técnicos",
        rows: [
          {
            expediente: "EXP-417/26",
            jugador: "Omar Cáceres",
            clubId: "fer",
            categoria: "Veteranos",
            articulo: "Art. 207 RTP",
            sancion: "1 Fecha",
            observacion: "Doble amonestación",
          },
          {
            expediente: "EXP-418/26",
            jugador: "Diego Romero",
            clubId: "baf",
            categoria: "Veteranos",
            articulo: "Art. 208 RTP",
            sancion: "1 Fecha",
            observacion: "Acumulación de 5 amarillas",
          },
          {
            expediente: "EXP-419/26",
            jugador: "C. Torres (DT)",
            clubId: "cob",
            categoria: "Primera Masculina",
            articulo: "Art. 260 RTP",
            sancion: "1 Fecha / Multa",
            observacion: "Protestar fallos reiteradamente fuera del área técnica",
          },
        ],
        notes: [
          "Habilitados tras cumplir sanción: R. Godoy (Ferroviario), A. Villalba (Juventud Agraria), S. Medina (Cobolvi).",
          "Comuníquese a los delegados de los clubes afiliados y publíquese en el portal oficial.",
        ],
      },
    ],
  },
  {
    id: "boletin-2026-33",
    number: "Boletín Oficial N° 33/2026",
    title: "SANCIONES 20/11/2026",
    date: "20/11/2026",
    pages: [
      {
        pageNumber: 1,
        subtitle: "Resoluciones del Honorable Tribunal de Penas — Fecha 8",
        rows: [
          {
            expediente: "EXP-401/26",
            jugador: "Rodrigo Godoy",
            clubId: "fer",
            categoria: "Primera Masculina",
            articulo: "Art. 207 RTP",
            sancion: "1 Fecha",
            observacion: "Doble amonestación (cumplida)",
          },
          {
            expediente: "EXP-402/26",
            jugador: "Alexis Villalba",
            clubId: "jad",
            categoria: "Primera Masculina",
            articulo: "Art. 208 RTP",
            sancion: "1 Fecha",
            observacion: "Acumulación de amarillas (cumplida)",
          },
          {
            expediente: "EXP-403/26",
            jugador: "Santiago Medina",
            clubId: "cob",
            categoria: "Reserva",
            articulo: "Art. 204 RTP",
            sancion: "2 Fechas",
            observacion: "Infracción violenta",
          },
        ],
        notes: [
          "Documento de archivo correspondiente a la reunión ordinaria del 20/11/2026.",
        ],
      },
    ],
  },
];

export const SCHEDULE_BULLETINS: ScheduleBulletin[] = [
  {
    id: "cronograma-2026-f9",
    title: "PROGRAMACIÓN FECHA 9 / CIERRE CLAUSURA",
    date: "29/11/2026",
    pages: [
      {
        pageNumber: 1,
        subtitle:
          "Programación Oficial de Partidos — Sábado 28 y Domingo 29 de Noviembre 2026",
        venues: [
          {
            cancha: "Estadio Mayor Buratovich",
            localidad: "Mayor Buratovich",
            dia: "Domingo 29/11/2026",
            partidos: [
              {
                horario: "10:30 hs",
                categoria: "Veteranos",
                localId: "ftc",
                visitanteId: "12o",
                arbitro: "C. Alarcón",
                asistentes: "G. López / P. Sosa",
              },
              {
                horario: "13:30 hs",
                categoria: "Reserva",
                localId: "ftc",
                visitanteId: "12o",
                arbitro: "L. Giménez",
                asistentes: "G. López / P. Sosa",
              },
              {
                horario: "15:30 hs",
                categoria: "Primera Masculina",
                localId: "ftc",
                visitanteId: "12o",
                arbitro: "M. Fernández",
                asistentes: "L. Giménez / C. Alarcón",
              },
            ],
          },
          {
            cancha: "Estadio Huracán de Médanos",
            localidad: "Médanos",
            dia: "Domingo 29/11/2026",
            partidos: [
              {
                horario: "10:30 hs",
                categoria: "Veteranos",
                localId: "cph",
                visitanteId: "dsa",
                arbitro: "D. Pezzella",
                asistentes: "F. Arias / M. Castro",
              },
              {
                horario: "13:30 hs",
                categoria: "Reserva",
                localId: "cph",
                visitanteId: "dsa",
                arbitro: "R. Bustamante",
                asistentes: "F. Arias / M. Castro",
              },
              {
                horario: "15:30 hs",
                categoria: "Primera Masculina",
                localId: "cph",
                visitanteId: "dsa",
                arbitro: "R. Bustamante",
                asistentes: "D. Pezzella / F. Arias",
              },
            ],
          },
        ],
      },
      {
        pageNumber: 2,
        subtitle:
          "Programación Oficial de Partidos — Hilario Ascasubi, Algarrobo y Argerich",
        venues: [
          {
            cancha: "Estadio Hilario Ascasubi",
            localidad: "Hilario Ascasubi",
            dia: "Domingo 29/11/2026",
            partidos: [
              {
                horario: "11:00 hs",
                categoria: "Veteranos",
                localId: "sha",
                visitanteId: "jua",
                arbitro: "M. Fernández",
                asistentes: "J. Ruiz / E. Vega",
              },
              {
                horario: "13:45 hs",
                categoria: "Reserva",
                localId: "sha",
                visitanteId: "jua",
                arbitro: "C. Alarcón",
                asistentes: "J. Ruiz / E. Vega",
              },
              {
                horario: "16:00 hs",
                categoria: "Primera Masculina",
                localId: "sha",
                visitanteId: "jua",
                arbitro: "L. Giménez",
                asistentes: "C. Alarcón / J. Ruiz",
              },
            ],
          },
          {
            cancha: "Cancha Barrio África",
            localidad: "Médanos",
            dia: "Sábado 28/11/2026",
            partidos: [
              {
                horario: "13:30 hs",
                categoria: "Reserva",
                localId: "baf",
                visitanteId: "fer",
                arbitro: "D. Pezzella",
                asistentes: "S. Díaz / L. Ortiz",
              },
              {
                horario: "15:30 hs",
                categoria: "Primera Masculina",
                localId: "baf",
                visitanteId: "fer",
                arbitro: "R. Bustamante",
                asistentes: "D. Pezzella / S. Díaz",
              },
            ],
          },
          {
            cancha: "Cancha Cobolvi",
            localidad: "Hilario Ascasubi",
            dia: "Domingo 29/11/2026",
            partidos: [
              {
                horario: "13:30 hs",
                categoria: "Reserva",
                localId: "cob",
                visitanteId: "jad",
                arbitro: "C. Alarcón",
                asistentes: "A. Paz / N. Gómez",
              },
              {
                horario: "15:30 hs",
                categoria: "Primera Masculina",
                localId: "cob",
                visitanteId: "jad",
                arbitro: "D. Pezzella",
                asistentes: "A. Paz / N. Gómez",
              },
            ],
          },
        ],
      },
    ],
  },
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getCupBySlug(slug: string): CupMeta | undefined {
  return CUPS.find((c) => c.slug === slug);
}

export function getClubById(id: string): Club | undefined {
  return CLUBS[id];
}

export function getClubSeasonOverview(clubId: string, season: SeasonYear) {
  const categorySnapshots = CATEGORIES.map((cat) => {
    const data = cat.seasons[season];
    const clausuraRow = data.clausuraStandings.find((r) => r.clubId === clubId);
    const anualRow = data.anualStandings.find((r) => r.clubId === clubId);
    const scorers = data.stats.goleadores.filter((g) => g.clubId === clubId);
    return {
      slug: cat.slug,
      name: cat.name,
      clausuraRow,
      anualRow,
      scorers,
    };
  });

  const primeraData = CATEGORIES[0].seasons[season];
  const primeraMatches = primeraData.clausuraFixtures.filter(
    (m) => m.homeClubId === clubId || m.awayClubId === clubId
  );

  const recentMatches = primeraMatches
    .filter((m) => m.status === "Finalizado")
    .slice(-5)
    .reverse();

  const upcomingMatch =
    primeraMatches.find((m) => m.status === "Programado") ?? null;

  return {
    categorySnapshots,
    recentMatches,
    upcomingMatch,
  };
}
