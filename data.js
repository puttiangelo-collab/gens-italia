/**
 * DATA.JS
 * Centralized data definitions: regions, profiles, definitions, constants
 */

const REGIONS = {
  VDA: { name: "Valle d'Aosta", cap: "Aosta", pop: 125000, gdppc: 35200, unemp: 6.2, young: 20, elderly: 25, sector: { agri: 5, industria: 25, servizi: 70 }, density: 3 },
  PIE: { name: "Piemonte", cap: "Torino", pop: 4341000, gdppc: 31800, unemp: 7.1, young: 21, elderly: 26, sector: { agri: 3, industria: 32, servizi: 65 }, density: 55 },
  LIG: { name: "Liguria", cap: "Genova", pop: 1524000, gdppc: 30200, unemp: 8.2, young: 18, elderly: 30, sector: { agri: 2, industria: 22, servizi: 76 }, density: 30 },
  LOM: { name: "Lombardia", cap: "Milano", pop: 10060000, gdppc: 38500, unemp: 4.8, young: 22, elderly: 23, sector: { agri: 1, industria: 35, servizi: 64 }, density: 100 },
  TAA: { name: "Trentino-A.A.", cap: "Trento / Bolzano", pop: 1072000, gdppc: 37800, unemp: 3.8, young: 22, elderly: 22, sector: { agri: 6, industria: 28, servizi: 66 }, density: 18 },
  VEN: { name: "Veneto", cap: "Venezia", pop: 4905000, gdppc: 33200, unemp: 4.2, young: 21, elderly: 24, sector: { agri: 4, industria: 35, servizi: 61 }, density: 65 },
  FVG: { name: "Friuli-V.G.", cap: "Trieste", pop: 1206000, gdppc: 30800, unemp: 5.5, young: 19, elderly: 27, sector: { agri: 4, industria: 30, servizi: 66 }, density: 20 },
  EMR: { name: "Emilia-Romagna", cap: "Bologna", pop: 4448000, gdppc: 35500, unemp: 4.5, young: 21, elderly: 25, sector: { agri: 5, industria: 32, servizi: 63 }, density: 60 },
  TOS: { name: "Toscana", cap: "Firenze", pop: 3722000, gdppc: 31200, unemp: 6.8, young: 19, elderly: 27, sector: { agri: 4, industria: 28, servizi: 68 }, density: 50 },
  MAR: { name: "Marche", cap: "Ancona", pop: 1512000, gdppc: 27800, unemp: 7.2, young: 20, elderly: 26, sector: { agri: 4, industria: 34, servizi: 62 }, density: 25 },
  UMB: { name: "Umbria", cap: "Perugia", pop: 869000, gdppc: 26200, unemp: 8.5, young: 19, elderly: 27, sector: { agri: 5, industria: 30, servizi: 65 }, density: 14 },
  LAZ: { name: "Lazio", cap: "Roma", pop: 5879000, gdppc: 32500, unemp: 9.2, young: 20, elderly: 24, sector: { agri: 2, industria: 18, servizi: 80 }, density: 75 },
  ABR: { name: "Abruzzo", cap: "L'Aquila", pop: 1293000, gdppc: 24800, unemp: 8.8, young: 19, elderly: 26, sector: { agri: 5, industria: 30, servizi: 65 }, density: 20 },
  MOL: { name: "Molise", cap: "Campobasso", pop: 290000, gdppc: 21500, unemp: 10.2, young: 17, elderly: 28, sector: { agri: 8, industria: 28, servizi: 64 }, density: 5 },
  CAM: { name: "Campania", cap: "Napoli", pop: 5624000, gdppc: 18200, unemp: 17.8, young: 23, elderly: 20, sector: { agri: 5, industria: 22, servizi: 73 }, density: 80 },
  PUG: { name: "Puglia", cap: "Bari", pop: 3953000, gdppc: 19500, unemp: 14.2, young: 22, elderly: 22, sector: { agri: 8, industria: 24, servizi: 68 }, density: 52 },
  BAS: { name: "Basilicata", cap: "Potenza", pop: 545000, gdppc: 20800, unemp: 12.5, young: 18, elderly: 25, sector: { agri: 8, industria: 28, servizi: 64 }, density: 8 },
  CAL: { name: "Calabria", cap: "Catanzaro", pop: 1894000, gdppc: 17200, unemp: 18.5, young: 21, elderly: 22, sector: { agri: 8, industria: 18, servizi: 74 }, density: 28 },
  SIC: { name: "Sicilia", cap: "Palermo", pop: 4875000, gdppc: 17800, unemp: 17.2, young: 22, elderly: 21, sector: { agri: 7, industria: 16, servizi: 77 }, density: 68 },
  SAR: { name: "Sardegna", cap: "Cagliari", pop: 1611000, gdppc: 21200, unemp: 13.8, young: 18, elderly: 24, sector: { agri: 6, industria: 20, servizi: 74 }, density: 22 }
};

const SOUTHERN_REGIONS = ['CAM', 'PUG', 'BAS', 'CAL', 'SIC', 'SAR', 'MOL', 'ABR'];

const CENTROIDS = {
  PIE: [70.7, 130.3], VDA: [41.0, 92.2], LOM: [140.2, 103.6], TAA: [207.3, 50.1], VEN: [235.2, 90.5], FVG: [288.3, 78.3], LIG: [101.0, 180.7], EMR: [194.9, 166.8], TOS: [194.6, 240.4],
  UMB: [257.0, 195.0], MAR: [275.0, 215.0], LAZ: [245.0, 280.0], ABR: [310.0, 310.0], MOL: [330.0, 340.0], CAM: [300.0, 340.0], PUG: [370.0, 330.0], BAS: [360.0, 390.0], CAL: [350.0, 440.0], SIC: [280.0, 520.0], SAR: [80.0, 410.0]
};

const COLORS = {
  employed: '#888888',
  professional: '#D4AF37',
  precarious: '#C47A2A',
  unemployed: '#C0392B',
  retired: '#555555',
  student: '#AAAAAA'
};

const MONTHS_SHORT = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago', 'Set', 'Ott', 'Nov', 'Dic'];
const MONTHS_LONG = ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'];

const BASE_BUDGET = {
  entrate: 870,
  health: 134,
  pension: 280,
  edu: 73,
  welfare: 45,
  inv: 58,
  debt: 84,
  other: 76
};

// Coefficients for happiness calculations
const HAPPINESS_COEFF = {
  healthPerPoint: 1.8,
  eduPerPoint: 1.2,
  irpefSensitivity: 1.1,
  workweekEffect: 0.6,
  retiredBonus: 3,
  retiredPenalty: 12,
  inflationThreshold: 4,
  inflationEffect: 2.5,
  rateThreshold: 5,
  rateEffect: 1.5,
  recessionEffect: 18,
  techboomBonus: 8,
  pandemicEffect: 22,
  energyEffect: 9,
  automationEffect: 10,
  natalitaSensitivity: 0.05,
  southInvestmentEffect: 3,
  incomeEffect: 120
};

const PROFILES = [
  { n: 'Giulia R.', age: 28, job: 'Social mgr', type: 'precarious', bi: 1400, sv: 0, region: 'LAZ' },
  { n: 'Antonio M.', age: 54, job: 'Operaio', type: 'employed', bi: 1650, sv: 150, region: 'CAM' },
  { n: 'Fatima B.', age: 38, job: 'Cooperativa', type: 'precarious', bi: 1200, sv: 0, region: 'LOM' },
  { n: 'Roberto F.', age: 67, job: 'Pensionato', type: 'retired', bi: 2800, sv: 1200, region: 'EMR' },
  { n: 'Sara C.', age: 22, job: 'Studentessa', type: 'student', bi: 0, sv: 0, region: 'SIC' },
  { n: 'Marco B.', age: 45, job: 'Tecnico IT', type: 'employed', bi: 2100, sv: 300, region: 'LOM' },
  { n: 'Elisa G.', age: 33, job: 'Insegnante', type: 'employed', bi: 1500, sv: 80, region: 'TOS' },
  { n: 'Ahmed K.', age: 41, job: 'Magazzin.', type: 'employed', bi: 1350, sv: 50, region: 'LOM' },
  { n: 'Paola V.', age: 58, job: 'Impiegata PA', type: 'employed', bi: 1700, sv: 200, region: 'LAZ' },
  { n: 'Luca F.', age: 29, job: 'Developer', type: 'professional', bi: 2600, sv: 400, region: 'LOM' },
  { n: 'Carmen S.', age: 35, job: 'Colf', type: 'precarious', bi: 950, sv: 0, region: 'LAZ' },
  { n: 'Dario M.', age: 62, job: 'Artigiano', type: 'professional', bi: 1900, sv: 180, region: 'CAL' },
  { n: 'Sofia R.', age: 24, job: 'Cameriera', type: 'precarious', bi: 1100, sv: 0, region: 'VEN' },
  { n: 'Giuseppe A.', age: 71, job: 'Pensionato', type: 'retired', bi: 680, sv: 0, region: 'SIC' },
  { n: 'Marta L.', age: 39, job: 'Comm.lista', type: 'professional', bi: 2400, sv: 350, region: 'LOM' },
  { n: 'Karim O.', age: 27, job: 'Fonderia', type: 'precarious', bi: 1250, sv: 30, region: 'PIE' },
  { n: 'Valentina E.', age: 51, job: 'Disoccupata', type: 'unemployed', bi: 480, sv: 0, region: 'CAM' },
  { n: 'Tommaso G.', age: 19, job: 'Rider', type: 'student', bi: 420, sv: 0, region: 'EMR' },
  { n: 'Nadia P.', age: 44, job: 'Badante', type: 'precarious', bi: 1050, sv: 0, region: 'LAZ' },
  { n: 'Stefano D.', age: 37, job: 'Manager', type: 'professional', bi: 3800, sv: 800, region: 'LOM' },
  { n: 'Laura B.', age: 31, job: 'Medico', type: 'professional', bi: 2900, sv: 450, region: 'PIE' },
  { n: 'Emre Y.', age: 26, job: 'Cuoco', type: 'precarious', bi: 1150, sv: 20, region: 'VEN' },
  { n: 'Giovanna M.', age: 65, job: 'Pensionata', type: 'retired', bi: 1100, sv: 80, region: 'CAM' },
  { n: 'Francesco P.', age: 43, job: 'Avvocato', type: 'professional', bi: 3200, sv: 600, region: 'LAZ' },
  { n: 'Amira S.', age: 29, job: 'Infermiera', type: 'employed', bi: 1600, sv: 60, region: 'TOS' },
  { n: 'Carlo V.', age: 55, job: 'Camionista', type: 'employed', bi: 1800, sv: 100, region: 'PIE' },
  { n: 'Diana F.', age: 36, job: 'Architetta', type: 'professional', bi: 2200, sv: 280, region: 'TOS' },
  { n: 'Omar A.', age: 33, job: 'Elettric.', type: 'precarious', bi: 1400, sv: 40, region: 'CAM' },
  { n: 'Beatrice R.', age: 20, job: 'Studentessa', type: 'student', bi: 200, sv: 0, region: 'SIC' },
  { n: 'Renato C.', age: 68, job: 'Pensionato', type: 'retired', bi: 900, sv: 0, region: 'CAL' },
  { n: 'Elena T.', age: 47, job: 'Imprendit.', type: 'professional', bi: 4200, sv: 1000, region: 'VEN' },
  { n: 'Gianni S.', age: 60, job: 'Minatore', type: 'employed', bi: 1950, sv: 120, region: 'SAR' },
  { n: 'Hassan M.', age: 32, job: 'Magazz.', type: 'employed', bi: 1300, sv: 20, region: 'LOM' },
  { n: 'Petra K.', age: 25, job: 'Designer', type: 'precarious', bi: 1300, sv: 10, region: 'LOM' },
  { n: 'Chiara V.', age: 42, job: 'Ricercatrice', type: 'professional', bi: 2100, sv: 200, region: 'EMR' }
];
