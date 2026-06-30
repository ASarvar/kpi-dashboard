import { KPIData, Period, RegionRow } from "@/types/kpi";

type MetricInput = [number, number]; // [plan, actual]

function m(plan: number, actual: number) {
  return { plan, actual };
}

function makeRegion(
  id: number,
  regionName: string,
  responsiblePerson: string,
  cs: MetricInput,
  cr: MetricInput,
  rv: MetricInput,
  au: MetricInput,
  districts: RegionRow["districts"]
): RegionRow {
  return {
    id,
    regionName,
    responsiblePerson,
    metrics: {
      contractSigning: m(...cs),
      contractRegistration: m(...cr),
      revenue: m(...rv),
      auction: m(...au),
    },
    districts,
  };
}

// ─── Q1 2025 Data ────────────────────────────────────────────────────────────
const q1Regions: RegionRow[] = [
  makeRegion(
    1,
    "Qoraqalpog’iston Respublikasi",
    "Matmuratov A.B.",
    [120, 98],
    [110, 87],
    [850000, 720000],
    [45, 32],
    [
      {
        id: 101,
        regionName: "Amudaryo t.",
        responsiblePerson: "Reymov D.K.",
        metrics: {
          contractSigning: m(15, 12),
          contractRegistration: m(14, 10),
          revenue: m(105000, 88000),
          auction: m(6, 4),
        },
      },
      {
        id: 102,
        regionName: "Beruniy t.",
        responsiblePerson: "Xojiev S.T.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(90000, 78000),
          auction: m(5, 4),
        },
      },
      {
        id: 103,
        regionName: "Qanliyo’l t.",
        responsiblePerson: "Seytnazarov A.R.",
        metrics: {
          contractSigning: m(10, 7),
          contractRegistration: m(9, 6),
          revenue: m(75000, 55000),
          auction: m(4, 3),
        },
      },
      {
        id: 104,
        regionName: "Nukus t.",
        responsiblePerson: "Djumabaev F.B.",
        metrics: {
          contractSigning: m(18, 16),
          contractRegistration: m(16, 14),
          revenue: m(130000, 115000),
          auction: m(7, 6),
        },
      },
      {
        id: 105,
        regionName: "Taxtako’pir t.",
        responsiblePerson: "Urinov Z.N.",
        metrics: {
          contractSigning: m(13, 9),
          contractRegistration: m(12, 8),
          revenue: m(95000, 70000),
          auction: m(5, 3),
        },
      },
      {
        id: 106,
        regionName: "Xo’jayli t.",
        responsiblePerson: "Bekimbetov R.O.",
        metrics: {
          contractSigning: m(14, 12),
          contractRegistration: m(13, 11),
          revenue: m(100000, 90000),
          auction: m(5, 4),
        },
      },
      {
        id: 107,
        regionName: "Chimboy t.",
        responsiblePerson: "Ibragimov A.S.",
        metrics: {
          contractSigning: m(11, 9),
          contractRegistration: m(10, 8),
          revenue: m(80000, 68000),
          auction: m(4, 3),
        },
      },
      {
        id: 108,
        regionName: "Shumanay t.",
        responsiblePerson: "Qosimov T.D.",
        metrics: {
          contractSigning: m(9, 7),
          contractRegistration: m(8, 6),
          revenue: m(70000, 56000),
          auction: m(4, 3),
        },
      },
      {
        id: 109,
        regionName: "Ellikqal’a t.",
        responsiblePerson: "Mambetov P.A.",
        metrics: {
          contractSigning: m(10, 8),
          contractRegistration: m(9, 7),
          revenue: m(75000, 62000),
          auction: m(3, 2),
        },
      },
      {
        id: 110,
        regionName: "Nukus shahri",
        responsiblePerson: "Jumanov X.B.",
        metrics: {
          contractSigning: m(8, 8),
          contractRegistration: m(8, 8),
          revenue: m(30000, 33000),
          auction: m(2, 0),
        },
      },
    ]
  ),
  makeRegion(
    2,
    "Andijon viloyati",
    "Yusupov B.M.",
    [180, 162],
    [165, 148],
    [1200000, 1080000],
    [55, 52],
    [
      {
        id: 201,
        regionName: "Andijon t.",
        responsiblePerson: "Xasanov A.T.",
        metrics: {
          contractSigning: m(20, 18),
          contractRegistration: m(18, 16),
          revenue: m(135000, 122000),
          auction: m(6, 6),
        },
      },
      {
        id: 202,
        regionName: "Asaka t.",
        responsiblePerson: "Toshmatov B.K.",
        metrics: {
          contractSigning: m(18, 17),
          contractRegistration: m(16, 15),
          revenue: m(120000, 115000),
          auction: m(5, 5),
        },
      },
      {
        id: 203,
        regionName: "Baliqchi t.",
        responsiblePerson: "Normatov D.S.",
        metrics: {
          contractSigning: m(14, 12),
          contractRegistration: m(13, 11),
          revenue: m(95000, 82000),
          auction: m(5, 4),
        },
      },
      {
        id: 204,
        regionName: "Bo’z t.",
        responsiblePerson: "Rustamov Z.B.",
        metrics: {
          contractSigning: m(15, 13),
          contractRegistration: m(14, 12),
          revenue: m(100000, 88000),
          auction: m(5, 5),
        },
      },
      {
        id: 205,
        regionName: "Jalolobod t.",
        responsiblePerson: "Kodirov F.R.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(110000, 105000),
          auction: m(5, 5),
        },
      },
      {
        id: 206,
        regionName: "Izboskan t.",
        responsiblePerson: "Mirzaev O.T.",
        metrics: {
          contractSigning: m(13, 11),
          contractRegistration: m(12, 10),
          revenue: m(90000, 77000),
          auction: m(5, 4),
        },
      },
      {
        id: 207,
        regionName: "Qo’rg’ontepa t.",
        responsiblePerson: "Aliev I.N.",
        metrics: {
          contractSigning: m(17, 15),
          contractRegistration: m(16, 14),
          revenue: m(115000, 102000),
          auction: m(5, 5),
        },
      },
      {
        id: 208,
        regionName: "Marhamat t.",
        responsiblePerson: "Ubaydullaev N.A.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(100000, 95000),
          auction: m(5, 5),
        },
      },
      {
        id: 209,
        regionName: "Oltinko’l t.",
        responsiblePerson: "Sobirov X.O.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(95000, 90000),
          auction: m(5, 5),
        },
      },
      {
        id: 210,
        regionName: "Paxtaobod t.",
        responsiblePerson: "Egamov S.B.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(85000, 73000),
          auction: m(4, 4),
        },
      },
      {
        id: 211,
        regionName: "Ulug’nor t.",
        responsiblePerson: "Xolmatov V.R.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(82000, 71000),
          auction: m(4, 4),
        },
      },
      {
        id: 212,
        regionName: "Xonobod shahri",
        responsiblePerson: "Tursunov D.A.",
        metrics: {
          contractSigning: m(14, 14),
          contractRegistration: m(12, 13),
          revenue: m(73000, 59000),
          auction: m(1, 0),
        },
      },
    ]
  ),
  makeRegion(
    3,
    "Buxoro viloyati",
    "Rashidov X.K.",
    [155, 140],
    [145, 132],
    [1050000, 950000],
    [48, 44],
    [
      {
        id: 301,
        regionName: "Buxoro t.",
        responsiblePerson: "Niyozov T.A.",
        metrics: {
          contractSigning: m(18, 17),
          contractRegistration: m(17, 16),
          revenue: m(125000, 118000),
          auction: m(6, 6),
        },
      },
      {
        id: 302,
        regionName: "Vobkent t.",
        responsiblePerson: "Xamidov K.S.",
        metrics: {
          contractSigning: m(14, 12),
          contractRegistration: m(13, 11),
          revenue: m(95000, 82000),
          auction: m(5, 4),
        },
      },
      {
        id: 303,
        regionName: "G’ijduvon t.",
        responsiblePerson: "Nazarov B.D.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(112000, 106000),
          auction: m(5, 5),
        },
      },
      {
        id: 304,
        regionName: "Jondor t.",
        responsiblePerson: "Yuldashev O.R.",
        metrics: {
          contractSigning: m(13, 11),
          contractRegistration: m(12, 10),
          revenue: m(90000, 78000),
          auction: m(5, 4),
        },
      },
      {
        id: 305,
        regionName: "Qorako’l t.",
        responsiblePerson: "Toshpo’latov A.B.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(85000, 73000),
          auction: m(4, 4),
        },
      },
      {
        id: 306,
        regionName: "Qorovulbozor t.",
        responsiblePerson: "Boboev R.N.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(98000, 92000),
          auction: m(5, 4),
        },
      },
      {
        id: 307,
        regionName: "Peshku t.",
        responsiblePerson: "Alimov D.K.",
        metrics: {
          contractSigning: m(11, 9),
          contractRegistration: m(10, 8),
          revenue: m(78000, 65000),
          auction: m(4, 3),
        },
      },
      {
        id: 308,
        regionName: "Romitan t.",
        responsiblePerson: "Usmonov F.X.",
        metrics: {
          contractSigning: m(13, 12),
          contractRegistration: m(12, 11),
          revenue: m(92000, 86000),
          auction: m(5, 4),
        },
      },
      {
        id: 309,
        regionName: "Shofirkon t.",
        responsiblePerson: "Ismoilov Z.B.",
        metrics: {
          contractSigning: m(12, 11),
          contractRegistration: m(11, 10),
          revenue: m(86000, 80000),
          auction: m(4, 4),
        },
      },
      {
        id: 310,
        regionName: "Buxoro shahri",
        responsiblePerson: "Karimov B.M.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(55000, 70000),
          auction: m(0, 0),
        },
      },
    ]
  ),
  makeRegion(
    4,
    "Jizzax viloyati",
    "Sobirov K.T.",
    [130, 112],
    [120, 104],
    [890000, 760000],
    [40, 34],
    [
      {
        id: 401,
        regionName: "Arnasoy t.",
        responsiblePerson: "To’raev B.A.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(85000, 72000),
          auction: m(4, 3),
        },
      },
      {
        id: 402,
        regionName: "Baxmal t.",
        responsiblePerson: "Mirzaev K.D.",
        metrics: {
          contractSigning: m(11, 9),
          contractRegistration: m(10, 8),
          revenue: m(78000, 66000),
          auction: m(4, 3),
        },
      },
      {
        id: 403,
        regionName: "G’allaoral t.",
        responsiblePerson: "Rustamov A.O.",
        metrics: {
          contractSigning: m(14, 12),
          contractRegistration: m(13, 11),
          revenue: m(98000, 85000),
          auction: m(5, 4),
        },
      },
      {
        id: 404,
        regionName: "Do’stlik t.",
        responsiblePerson: "Ibragimov S.T.",
        metrics: {
          contractSigning: m(13, 11),
          contractRegistration: m(12, 10),
          revenue: m(92000, 80000),
          auction: m(5, 4),
        },
      },
      {
        id: 405,
        regionName: "Zarbdor t.",
        responsiblePerson: "Xoliqov N.B.",
        metrics: {
          contractSigning: m(10, 8),
          contractRegistration: m(9, 7),
          revenue: m(72000, 59000),
          auction: m(4, 3),
        },
      },
      {
        id: 406,
        regionName: "Zafarobod t.",
        responsiblePerson: "Nabiev D.S.",
        metrics: {
          contractSigning: m(11, 9),
          contractRegistration: m(10, 8),
          revenue: m(78000, 65000),
          auction: m(4, 3),
        },
      },
      {
        id: 407,
        regionName: "Jizzax t.",
        responsiblePerson: "Kenjaev A.R.",
        metrics: {
          contractSigning: m(16, 14),
          contractRegistration: m(15, 13),
          revenue: m(115000, 100000),
          auction: m(5, 5),
        },
      },
      {
        id: 408,
        regionName: "Mirzacho’l t.",
        responsiblePerson: "Otajonov B.K.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(85000, 72000),
          auction: m(4, 4),
        },
      },
      {
        id: 409,
        regionName: "Parkent t.",
        responsiblePerson: "Yusupov T.A.",
        metrics: {
          contractSigning: m(11, 9),
          contractRegistration: m(10, 8),
          revenue: m(78000, 64000),
          auction: m(4, 3),
        },
      },
      {
        id: 410,
        regionName: "Jizzax shahri",
        responsiblePerson: "Xasanov M.D.",
        metrics: {
          contractSigning: m(10, 10),
          contractRegistration: m(9, 9),
          revenue: m(9000, 57000),
          auction: m(1, 0),
        },
      },
    ]
  ),
  makeRegion(
    5,
    "Qashqadaryo viloyati",
    "Hamidov N.A.",
    [200, 188],
    [185, 175],
    [1400000, 1330000],
    [62, 60],
    [
      {
        id: 501,
        regionName: "Dehqonobod t.",
        responsiblePerson: "Qodirov S.B.",
        metrics: {
          contractSigning: m(18, 17),
          contractRegistration: m(16, 16),
          revenue: m(128000, 122000),
          auction: m(6, 6),
        },
      },
      {
        id: 502,
        regionName: "Jarqo’rg’on t.",
        responsiblePerson: "Ismoilov V.R.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(114000, 110000),
          auction: m(5, 5),
        },
      },
      {
        id: 503,
        regionName: "Qamashi t.",
        responsiblePerson: "Nishonov A.D.",
        metrics: {
          contractSigning: m(17, 16),
          contractRegistration: m(16, 15),
          revenue: m(121000, 116000),
          auction: m(5, 5),
        },
      },
      {
        id: 504,
        regionName: "Qarshi t.",
        responsiblePerson: "Ataev B.S.",
        metrics: {
          contractSigning: m(20, 19),
          contractRegistration: m(19, 18),
          revenue: m(143000, 137000),
          auction: m(7, 7),
        },
      },
      {
        id: 505,
        regionName: "Kasbi t.",
        responsiblePerson: "Yoqubov T.N.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(100000, 96000),
          auction: m(5, 5),
        },
      },
      {
        id: 506,
        regionName: "Kitob t.",
        responsiblePerson: "Sharipov R.A.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(107000, 103000),
          auction: m(5, 5),
        },
      },
      {
        id: 507,
        regionName: "Koson t.",
        responsiblePerson: "Ibrohimov D.K.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(114000, 110000),
          auction: m(5, 5),
        },
      },
      {
        id: 508,
        regionName: "Mubarek t.",
        responsiblePerson: "Toshpo’latov B.O.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(107000, 102000),
          auction: m(5, 5),
        },
      },
      {
        id: 509,
        regionName: "Nishon t.",
        responsiblePerson: "Hasanov A.B.",
        metrics: {
          contractSigning: m(14, 14),
          contractRegistration: m(13, 13),
          revenue: m(100000, 100000),
          auction: m(5, 5),
        },
      },
      {
        id: 510,
        regionName: "Shahrisabz t.",
        responsiblePerson: "Rasulov N.T.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(114000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 511,
        regionName: "Yakkabog’ t.",
        responsiblePerson: "Rajabov D.A.",
        metrics: {
          contractSigning: m(13, 12),
          contractRegistration: m(12, 11),
          revenue: m(93000, 89000),
          auction: m(4, 4),
        },
      },
      {
        id: 512,
        regionName: "Qarshi shahri",
        responsiblePerson: "Mamatov S.B.",
        metrics: {
          contractSigning: m(13, 14),
          contractRegistration: m(13, 12),
          revenue: m(59000, 37000),
          auction: m(0, 0),
        },
      },
    ]
  ),
  makeRegion(
    6,
    "Navoiy viloyati",
    "Davlatov B.R.",
    [140, 127],
    [130, 118],
    [960000, 870000],
    [44, 40],
    [
      {
        id: 601,
        regionName: "Karmana t.",
        responsiblePerson: "Tojiev S.N.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(112000, 104000),
          auction: m(6, 5),
        },
      },
      {
        id: 602,
        regionName: "Kiziltepa t.",
        responsiblePerson: "Norqo’ziev A.D.",
        metrics: {
          contractSigning: m(18, 16),
          contractRegistration: m(17, 15),
          revenue: m(126000, 114000),
          auction: m(6, 6),
        },
      },
      {
        id: 603,
        regionName: "Nurota t.",
        responsiblePerson: "Safarov B.A.",
        metrics: {
          contractSigning: m(14, 12),
          contractRegistration: m(13, 11),
          revenue: m(98000, 86000),
          auction: m(5, 4),
        },
      },
      {
        id: 604,
        regionName: "Tamdi t.",
        responsiblePerson: "Rahimov T.K.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(84000, 72000),
          auction: m(4, 4),
        },
      },
      {
        id: 605,
        regionName: "Tomdi t.",
        responsiblePerson: "Xaydarov N.B.",
        metrics: {
          contractSigning: m(13, 11),
          contractRegistration: m(12, 10),
          revenue: m(91000, 79000),
          auction: m(4, 4),
        },
      },
      {
        id: 606,
        regionName: "Uchquduq t.",
        responsiblePerson: "Ismoilov A.S.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(105000, 98000),
          auction: m(5, 5),
        },
      },
      {
        id: 607,
        regionName: "Xatirchi t.",
        responsiblePerson: "Jumaev D.R.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(98000, 92000),
          auction: m(5, 4),
        },
      },
      {
        id: 608,
        regionName: "Navoiy shahri",
        responsiblePerson: "Murodov K.A.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(54000, 75000),
          auction: m(0, 0),
        },
      },
    ]
  ),
  makeRegion(
    7,
    "Namangan viloyati",
    "Xoliqov S.N.",
    [170, 155],
    [158, 144],
    [1150000, 1050000],
    [52, 48],
    [
      {
        id: 701,
        regionName: "Kosonsoy t.",
        responsiblePerson: "Abdullaev B.T.",
        metrics: {
          contractSigning: m(16, 14),
          contractRegistration: m(15, 13),
          revenue: m(113000, 100000),
          auction: m(5, 5),
        },
      },
      {
        id: 702,
        regionName: "Ming bo’loq t.",
        responsiblePerson: "Normatov D.K.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 92000),
          auction: m(5, 4),
        },
      },
      {
        id: 703,
        regionName: "Namangan t.",
        responsiblePerson: "Xoshimov A.R.",
        metrics: {
          contractSigning: m(18, 16),
          contractRegistration: m(17, 15),
          revenue: m(127000, 115000),
          auction: m(6, 6),
        },
      },
      {
        id: 704,
        regionName: "Norin t.",
        responsiblePerson: "Sodiqov B.S.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 99000),
          auction: m(5, 5),
        },
      },
      {
        id: 705,
        regionName: "To’raqo’rg’on t.",
        responsiblePerson: "Azimov O.T.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 106000),
          auction: m(5, 5),
        },
      },
      {
        id: 706,
        regionName: "Uychi t.",
        responsiblePerson: "Rahmonov S.D.",
        metrics: {
          contractSigning: m(15, 13),
          contractRegistration: m(14, 12),
          revenue: m(106000, 93000),
          auction: m(5, 4),
        },
      },
      {
        id: 707,
        regionName: "Uchqo’rg’on t.",
        responsiblePerson: "Niyozov T.A.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 93000),
          auction: m(5, 4),
        },
      },
      {
        id: 708,
        regionName: "Chortoq t.",
        responsiblePerson: "Xamdamov B.R.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 93000),
          auction: m(5, 4),
        },
      },
      {
        id: 709,
        regionName: "Chust t.",
        responsiblePerson: "Xasanov F.K.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 100000),
          auction: m(5, 5),
        },
      },
      {
        id: 710,
        regionName: "Yangiqo’rg’on t.",
        responsiblePerson: "Sobirov D.A.",
        metrics: {
          contractSigning: m(13, 12),
          contractRegistration: m(12, 11),
          revenue: m(92000, 86000),
          auction: m(4, 4),
        },
      },
      {
        id: 711,
        regionName: "Namangan shahri",
        responsiblePerson: "Yoqubov A.B.",
        metrics: {
          contractSigning: m(13, 14),
          contractRegistration: m(13, 11),
          revenue: m(97000, 73000),
          auction: m(2, 2),
        },
      },
    ]
  ),
  makeRegion(
    8,
    "Samarqand viloyati",
    "Toshmatov A.D.",
    [195, 182],
    [182, 170],
    [1380000, 1290000],
    [60, 58],
    [
      {
        id: 801,
        regionName: "Ishtixon t.",
        responsiblePerson: "Yusupov B.K.",
        metrics: {
          contractSigning: m(18, 17),
          contractRegistration: m(17, 16),
          revenue: m(127000, 120000),
          auction: m(5, 5),
        },
      },
      {
        id: 802,
        regionName: "Jomboy t.",
        responsiblePerson: "Toshpo’latov D.A.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 107000),
          auction: m(5, 5),
        },
      },
      {
        id: 803,
        regionName: "Qoshrabod t.",
        responsiblePerson: "Aliev B.S.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 100000),
          auction: m(5, 5),
        },
      },
      {
        id: 804,
        regionName: "Narpay t.",
        responsiblePerson: "Mirzaev O.D.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 805,
        regionName: "Payariq t.",
        responsiblePerson: "Rashidov T.B.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 101000),
          auction: m(5, 5),
        },
      },
      {
        id: 806,
        regionName: "Samarqand t.",
        responsiblePerson: "Usmonov A.R.",
        metrics: {
          contractSigning: m(20, 19),
          contractRegistration: m(19, 18),
          revenue: m(142000, 136000),
          auction: m(7, 7),
        },
      },
      {
        id: 807,
        regionName: "Tayloq t.",
        responsiblePerson: "Norqo’ziev S.K.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 101000),
          auction: m(5, 5),
        },
      },
      {
        id: 808,
        regionName: "Urgut t.",
        responsiblePerson: "Xashimov B.T.",
        metrics: {
          contractSigning: m(17, 16),
          contractRegistration: m(16, 15),
          revenue: m(120000, 114000),
          auction: m(6, 6),
        },
      },
      {
        id: 809,
        regionName: "Chelak t.",
        responsiblePerson: "Nabiev A.S.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 95000),
          auction: m(5, 5),
        },
      },
      {
        id: 810,
        regionName: "Samarqand shahri",
        responsiblePerson: "Karimov D.B.",
        metrics: {
          contractSigning: m(14, 15),
          contractRegistration: m(15, 12),
          revenue: m(148000, 108000),
          auction: m(2, 0),
        },
      },
    ]
  ),
  makeRegion(
    9,
    "Surxondaryo viloyati",
    "Mirzaev R.Sh.",
    [160, 142],
    [150, 133],
    [1100000, 975000],
    [50, 45],
    [
      {
        id: 901,
        regionName: "Oltinsoy t.",
        responsiblePerson: "Ro’ziev A.B.",
        metrics: {
          contractSigning: m(14, 12),
          contractRegistration: m(13, 11),
          revenue: m(99000, 86000),
          auction: m(5, 4),
        },
      },
      {
        id: 902,
        regionName: "Angor t.",
        responsiblePerson: "Xasanov D.K.",
        metrics: {
          contractSigning: m(13, 11),
          contractRegistration: m(12, 10),
          revenue: m(92000, 80000),
          auction: m(4, 4),
        },
      },
      {
        id: 903,
        regionName: "Bandixon t.",
        responsiblePerson: "Yusupov B.R.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(85000, 73000),
          auction: m(4, 4),
        },
      },
      {
        id: 904,
        regionName: "Denov t.",
        responsiblePerson: "Nishonov S.A.",
        metrics: {
          contractSigning: m(16, 14),
          contractRegistration: m(15, 13),
          revenue: m(113000, 100000),
          auction: m(5, 5),
        },
      },
      {
        id: 905,
        regionName: "Jarqo’rg’on t.",
        responsiblePerson: "Tursunov D.B.",
        metrics: {
          contractSigning: m(15, 13),
          contractRegistration: m(14, 12),
          revenue: m(106000, 93000),
          auction: m(5, 4),
        },
      },
      {
        id: 906,
        regionName: "Qiziriq t.",
        responsiblePerson: "Sobirov A.T.",
        metrics: {
          contractSigning: m(13, 12),
          contractRegistration: m(12, 11),
          revenue: m(92000, 86000),
          auction: m(4, 4),
        },
      },
      {
        id: 907,
        regionName: "Qo’mqo’rg’on t.",
        responsiblePerson: "Ibragimov B.N.",
        metrics: {
          contractSigning: m(14, 12),
          contractRegistration: m(13, 11),
          revenue: m(99000, 86000),
          auction: m(5, 4),
        },
      },
      {
        id: 908,
        regionName: "Muzrabod t.",
        responsiblePerson: "Xaydarov O.S.",
        metrics: {
          contractSigning: m(12, 11),
          contractRegistration: m(11, 10),
          revenue: m(85000, 79000),
          auction: m(4, 4),
        },
      },
      {
        id: 909,
        regionName: "Oltinsoy t.",
        responsiblePerson: "Toshmatov D.R.",
        metrics: {
          contractSigning: m(13, 12),
          contractRegistration: m(12, 11),
          revenue: m(92000, 87000),
          auction: m(5, 4),
        },
      },
      {
        id: 910,
        regionName: "Sariosiyo t.",
        responsiblePerson: "Boboev N.A.",
        metrics: {
          contractSigning: m(12, 11),
          contractRegistration: m(11, 10),
          revenue: m(85000, 80000),
          auction: m(4, 4),
        },
      },
      {
        id: 911,
        regionName: "Termiz shahri",
        responsiblePerson: "Mirzaev B.K.",
        metrics: {
          contractSigning: m(12, 14),
          contractRegistration: m(12, 11),
          revenue: m(52000, 105000),
          auction: m(0, 0),
        },
      },
    ]
  ),
  makeRegion(
    10,
    "Sirdaryo viloyati",
    "Normatov Sh.K.",
    [110, 97],
    [100, 88],
    [760000, 670000],
    [36, 31],
    [
      {
        id: 1001,
        regionName: "Boyovut t.",
        responsiblePerson: "Aliev A.B.",
        metrics: {
          contractSigning: m(13, 11),
          contractRegistration: m(12, 10),
          revenue: m(92000, 80000),
          auction: m(4, 4),
        },
      },
      {
        id: 1002,
        regionName: "Guliston t.",
        responsiblePerson: "Toshev D.K.",
        metrics: {
          contractSigning: m(15, 13),
          contractRegistration: m(14, 12),
          revenue: m(106000, 93000),
          auction: m(5, 4),
        },
      },
      {
        id: 1003,
        regionName: "Mirzaobod t.",
        responsiblePerson: "Rahimov S.B.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(85000, 73000),
          auction: m(4, 3),
        },
      },
      {
        id: 1004,
        regionName: "Oqoltin t.",
        responsiblePerson: "Xoliqov A.T.",
        metrics: {
          contractSigning: m(11, 9),
          contractRegistration: m(10, 8),
          revenue: m(78000, 66000),
          auction: m(4, 3),
        },
      },
      {
        id: 1005,
        regionName: "Sayxunobod t.",
        responsiblePerson: "Yusupov B.D.",
        metrics: {
          contractSigning: m(12, 10),
          contractRegistration: m(11, 9),
          revenue: m(85000, 73000),
          auction: m(4, 3),
        },
      },
      {
        id: 1006,
        regionName: "Sardoba t.",
        responsiblePerson: "Norov A.S.",
        metrics: {
          contractSigning: m(11, 10),
          contractRegistration: m(10, 9),
          revenue: m(78000, 71000),
          auction: m(4, 4),
        },
      },
      {
        id: 1007,
        regionName: "Sirdaryo t.",
        responsiblePerson: "Ismoilov B.R.",
        metrics: {
          contractSigning: m(14, 12),
          contractRegistration: m(13, 11),
          revenue: m(99000, 86000),
          auction: m(5, 4),
        },
      },
      {
        id: 1008,
        regionName: "Xavos t.",
        responsiblePerson: "Muminov D.A.",
        metrics: {
          contractSigning: m(12, 11),
          contractRegistration: m(11, 10),
          revenue: m(85000, 79000),
          auction: m(4, 4),
        },
      },
      {
        id: 1009,
        regionName: "Guliston shahri",
        responsiblePerson: "Rashidov K.B.",
        metrics: {
          contractSigning: m(10, 11),
          contractRegistration: m(8, 10),
          revenue: m(52000, 49000),
          auction: m(2, 2),
        },
      },
    ]
  ),
  makeRegion(
    11,
    "Toshkent viloyati",
    "Rahimov M.B.",
    [210, 200],
    [198, 188],
    [1500000, 1430000],
    [68, 65],
    [
      {
        id: 1101,
        regionName: "Bekobod t.",
        responsiblePerson: "Niyozov B.A.",
        metrics: {
          contractSigning: m(18, 17),
          contractRegistration: m(17, 16),
          revenue: m(127000, 121000),
          auction: m(6, 6),
        },
      },
      {
        id: 1102,
        regionName: "Bo’ka t.",
        responsiblePerson: "Toshmatov S.K.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 1103,
        regionName: "Zangiota t.",
        responsiblePerson: "Aliev D.B.",
        metrics: {
          contractSigning: m(20, 19),
          contractRegistration: m(19, 18),
          revenue: m(142000, 136000),
          auction: m(7, 7),
        },
      },
      {
        id: 1104,
        regionName: "Qibray t.",
        responsiblePerson: "Xasanov A.N.",
        metrics: {
          contractSigning: m(18, 17),
          contractRegistration: m(17, 16),
          revenue: m(127000, 121000),
          auction: m(6, 6),
        },
      },
      {
        id: 1105,
        regionName: "Ohangaron t.",
        responsiblePerson: "Yusupov R.D.",
        metrics: {
          contractSigning: m(17, 16),
          contractRegistration: m(16, 15),
          revenue: m(120000, 115000),
          auction: m(6, 6),
        },
      },
      {
        id: 1106,
        regionName: "Parkent t.",
        responsiblePerson: "Mirzaev B.A.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 1107,
        regionName: "Pskent t.",
        responsiblePerson: "Sobirov T.N.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 1108,
        regionName: "Toshkent t.",
        responsiblePerson: "Ibragimov O.S.",
        metrics: {
          contractSigning: m(20, 19),
          contractRegistration: m(19, 18),
          revenue: m(142000, 136000),
          auction: m(7, 7),
        },
      },
      {
        id: 1109,
        regionName: "O’rta Chirchiq t.",
        responsiblePerson: "Rahmonov D.K.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 1110,
        regionName: "Chinoz t.",
        responsiblePerson: "Normatov A.B.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 101000),
          auction: m(5, 5),
        },
      },
      {
        id: 1111,
        regionName: "Yuqori Chirchiq t.",
        responsiblePerson: "Xamidov S.T.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 1112,
        regionName: "Yangiyo’l t.",
        responsiblePerson: "Tojiev B.A.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 1113,
        regionName: "Olmaliq shahri",
        responsiblePerson: "Boboev D.R.",
        metrics: {
          contractSigning: m(12, 9),
          contractRegistration: m(11, 10),
          revenue: m(74000, 51000),
          auction: m(1, 0),
        },
      },
    ]
  ),
  makeRegion(
    12,
    "Farg’ona viloyati",
    "Umarov A.Sh.",
    [190, 178],
    [178, 167],
    [1350000, 1270000],
    [58, 56],
    [
      {
        id: 1201,
        regionName: "Bag’dod t.",
        responsiblePerson: "Sodiqov B.K.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 100000),
          auction: m(5, 5),
        },
      },
      {
        id: 1202,
        regionName: "Buvaida t.",
        responsiblePerson: "Aliev T.N.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 94000),
          auction: m(5, 5),
        },
      },
      {
        id: 1203,
        regionName: "Dang’ara t.",
        responsiblePerson: "Rustamov S.B.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 101000),
          auction: m(5, 5),
        },
      },
      {
        id: 1204,
        regionName: "Qo’shbegi t.",
        responsiblePerson: "Toshmatov A.D.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 1205,
        regionName: "Oltiariq t.",
        responsiblePerson: "Normatov B.S.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 101000),
          auction: m(5, 5),
        },
      },
      {
        id: 1206,
        regionName: "O’zbekiston t.",
        responsiblePerson: "Xasanov A.T.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 1207,
        regionName: "Rishton t.",
        responsiblePerson: "Yusupov D.B.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 101000),
          auction: m(5, 5),
        },
      },
      {
        id: 1208,
        regionName: "So’x t.",
        responsiblePerson: "Mirzaev A.N.",
        metrics: {
          contractSigning: m(13, 12),
          contractRegistration: m(12, 11),
          revenue: m(92000, 88000),
          auction: m(4, 4),
        },
      },
      {
        id: 1209,
        regionName: "Toshloq t.",
        responsiblePerson: "Ibragimov T.B.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 95000),
          auction: m(5, 5),
        },
      },
      {
        id: 1210,
        regionName: "Uchko’prik t.",
        responsiblePerson: "Sobirov B.D.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 95000),
          auction: m(5, 5),
        },
      },
      {
        id: 1211,
        regionName: "Farg’ona t.",
        responsiblePerson: "Rashidov N.A.",
        metrics: {
          contractSigning: m(18, 17),
          contractRegistration: m(17, 16),
          revenue: m(127000, 121000),
          auction: m(6, 6),
        },
      },
      {
        id: 1212,
        regionName: "Farg’ona shahri",
        responsiblePerson: "Karimov A.S.",
        metrics: {
          contractSigning: m(13, 14),
          contractRegistration: m(14, 12),
          revenue: m(85000, 58000),
          auction: m(3, 2),
        },
      },
    ]
  ),
  makeRegion(
    13,
    "Xorazm viloyati",
    "Ismoilov D.A.",
    [165, 152],
    [155, 143],
    [1130000, 1040000],
    [50, 47],
    [
      {
        id: 1301,
        regionName: "Bog’ot t.",
        responsiblePerson: "Xaydarov A.B.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 93000),
          auction: m(5, 4),
        },
      },
      {
        id: 1302,
        regionName: "Gurlan t.",
        responsiblePerson: "Rashidov D.S.",
        metrics: {
          contractSigning: m(15, 14),
          contractRegistration: m(14, 13),
          revenue: m(106000, 100000),
          auction: m(5, 5),
        },
      },
      {
        id: 1303,
        regionName: "Xazorasp t.",
        responsiblePerson: "Toshmatov B.N.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 94000),
          auction: m(5, 4),
        },
      },
      {
        id: 1304,
        regionName: "Xiva t.",
        responsiblePerson: "Mirzaev S.A.",
        metrics: {
          contractSigning: m(16, 15),
          contractRegistration: m(15, 14),
          revenue: m(113000, 108000),
          auction: m(5, 5),
        },
      },
      {
        id: 1305,
        regionName: "Xonqa t.",
        responsiblePerson: "Sobirov T.B.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 94000),
          auction: m(5, 5),
        },
      },
      {
        id: 1306,
        regionName: "Qo’shko’pir t.",
        responsiblePerson: "Yusupov A.D.",
        metrics: {
          contractSigning: m(13, 12),
          contractRegistration: m(12, 11),
          revenue: m(92000, 87000),
          auction: m(4, 4),
        },
      },
      {
        id: 1307,
        regionName: "Mang’it t.",
        responsiblePerson: "Normatov B.K.",
        metrics: {
          contractSigning: m(13, 12),
          contractRegistration: m(12, 11),
          revenue: m(92000, 88000),
          auction: m(4, 4),
        },
      },
      {
        id: 1308,
        regionName: "Shovot t.",
        responsiblePerson: "Aliev D.R.",
        metrics: {
          contractSigning: m(14, 13),
          contractRegistration: m(13, 12),
          revenue: m(99000, 94000),
          auction: m(5, 5),
        },
      },
      {
        id: 1309,
        regionName: "Yangiariq t.",
        responsiblePerson: "Rahimov S.T.",
        metrics: {
          contractSigning: m(13, 12),
          contractRegistration: m(12, 11),
          revenue: m(92000, 88000),
          auction: m(4, 4),
        },
      },
      {
        id: 1310,
        regionName: "Yangibozor t.",
        responsiblePerson: "Tojiev B.D.",
        metrics: {
          contractSigning: m(12, 11),
          contractRegistration: m(11, 10),
          revenue: m(85000, 80000),
          auction: m(4, 4),
        },
      },
      {
        id: 1311,
        regionName: "Urgench shahri",
        responsiblePerson: "Xasanov O.A.",
        metrics: {
          contractSigning: m(13, 14),
          contractRegistration: m(13, 11),
          revenue: m(54000, 54000),
          auction: m(3, 7),
        },
      },
    ]
  ),
  makeRegion(
    14,
    "Toshkent shahri",
    "Artiqov D.N.",
    [230, 225],
    [220, 216],
    [1800000, 1770000],
    [75, 74],
    [
      {
        id: 1401,
        regionName: "Beklar t.",
        responsiblePerson: "Mirzaev A.K.",
        metrics: {
          contractSigning: m(20, 20),
          contractRegistration: m(19, 19),
          revenue: m(158000, 156000),
          auction: m(7, 7),
        },
      },
      {
        id: 1402,
        regionName: "Mirzo Ulug’bek t.",
        responsiblePerson: "Xasanov B.T.",
        metrics: {
          contractSigning: m(21, 21),
          contractRegistration: m(20, 20),
          revenue: m(165000, 164000),
          auction: m(7, 7),
        },
      },
      {
        id: 1403,
        regionName: "Olmazor t.",
        responsiblePerson: "Yusupov D.S.",
        metrics: {
          contractSigning: m(20, 20),
          contractRegistration: m(19, 19),
          revenue: m(158000, 156000),
          auction: m(7, 7),
        },
      },
      {
        id: 1404,
        regionName: "Sergeli t.",
        responsiblePerson: "Rahimov B.A.",
        metrics: {
          contractSigning: m(20, 20),
          contractRegistration: m(19, 19),
          revenue: m(158000, 157000),
          auction: m(7, 7),
        },
      },
      {
        id: 1405,
        regionName: "Uchtepa t.",
        responsiblePerson: "Normatov D.K.",
        metrics: {
          contractSigning: m(19, 19),
          contractRegistration: m(18, 18),
          revenue: m(150000, 149000),
          auction: m(7, 7),
        },
      },
      {
        id: 1406,
        regionName: "Chilonzor t.",
        responsiblePerson: "Toshmatov A.N.",
        metrics: {
          contractSigning: m(22, 22),
          contractRegistration: m(21, 21),
          revenue: m(173000, 172000),
          auction: m(7, 7),
        },
      },
      {
        id: 1407,
        regionName: "Shayxontohur t.",
        responsiblePerson: "Aliev B.D.",
        metrics: {
          contractSigning: m(21, 21),
          contractRegistration: m(20, 20),
          revenue: m(165000, 164000),
          auction: m(7, 7),
        },
      },
      {
        id: 1408,
        regionName: "Yashnobod t.",
        responsiblePerson: "Ibragimov S.K.",
        metrics: {
          contractSigning: m(20, 20),
          contractRegistration: m(19, 19),
          revenue: m(158000, 156000),
          auction: m(7, 7),
        },
      },
      {
        id: 1409,
        regionName: "Yunusobod t.",
        responsiblePerson: "Sobirov T.R.",
        metrics: {
          contractSigning: m(21, 21),
          contractRegistration: m(20, 20),
          revenue: m(165000, 164000),
          auction: m(7, 7),
        },
      },
      {
        id: 1410,
        regionName: "Yakkasaroy t.",
        responsiblePerson: "Xaydarov B.A.",
        metrics: {
          contractSigning: m(18, 18),
          contractRegistration: m(17, 17),
          revenue: m(142000, 141000),
          auction: m(7, 7),
        },
      },
      {
        id: 1411,
        regionName: "Hamza t.",
        responsiblePerson: "Rashidov N.D.",
        metrics: {
          contractSigning: m(19, 19),
          contractRegistration: m(18, 18),
          revenue: m(150000, 149000),
          auction: m(7, 7),
        },
      },
      {
        id: 1412,
        regionName: "Bo’stonliq t.",
        responsiblePerson: "Tojiev A.B.",
        metrics: {
          contractSigning: m(9, 4),
          contractRegistration: m(10, 6),
          revenue: m(58000, 42000),
          auction: m(2, 0),
        },
      },
    ]
  ),
];

// ─── Helper: scale regions by factor for Q2/Q3/Q4 ───────────────────────────
function scaleRegion(r: RegionRow, planMul: number, actualMul: number): RegionRow {
  const scale = (v: number | null, mul: number) =>
    v === null ? null : Math.round(v * mul);
  const scaleMetric = (m2: { plan: number | null; actual: number | null }, pMul: number, aMul: number) => ({
    plan: scale(m2.plan, pMul),
    actual: scale(m2.actual, aMul),
  });
  const scaleMetrics = (metrics: RegionRow["metrics"]) => ({
    contractSigning: scaleMetric(metrics.contractSigning, planMul, actualMul),
    contractRegistration: scaleMetric(metrics.contractRegistration, planMul, actualMul),
    revenue: scaleMetric(metrics.revenue, planMul, actualMul),
    auction: scaleMetric(metrics.auction, planMul, actualMul),
  });
  return {
    ...r,
    metrics: scaleMetrics(r.metrics),
    districts: r.districts.map((d) => ({
      ...d,
      metrics: scaleMetrics(d.metrics),
    })),
  };
}

// Q2: plans grow, performance improves
const q2Regions = q1Regions.map((r) => scaleRegion(r, 1.15, 1.12));
// Q3: plans grow further, performance near plan
const q3Regions = q1Regions.map((r) => scaleRegion(r, 1.3, 1.28));
// Q4: plans at peak, strong performance
const q4Regions = q1Regions.map((r) => scaleRegion(r, 1.45, 1.44));

function computeRepublic(regions: RegionRow[], period: Period, year: number): RegionRow {
  const sumMetric = (
    key: keyof RegionRow["metrics"],
    sub: "plan" | "actual"
  ) => {
    const vals = regions
      .map((r) => r.metrics[key][sub])
      .filter((v): v is number => v !== null);
    return vals.length ? vals.reduce((a, b) => a + b, 0) : null;
  };
  return {
    id: 0,
    regionName: "Respublika bo’yicha",
    responsiblePerson: "—",
    metrics: {
      contractSigning: {
        plan: sumMetric("contractSigning", "plan"),
        actual: sumMetric("contractSigning", "actual"),
      },
      contractRegistration: {
        plan: sumMetric("contractRegistration", "plan"),
        actual: sumMetric("contractRegistration", "actual"),
      },
      revenue: {
        plan: sumMetric("revenue", "plan"),
        actual: sumMetric("revenue", "actual"),
      },
      auction: {
        plan: sumMetric("auction", "plan"),
        actual: sumMetric("auction", "actual"),
      },
    },
    districts: [],
  };
}

export const ALL_PERIODS: { period: Period; year: number }[] = [
  { period: "Q1", year: 2025 },
  { period: "Q2", year: 2025 },
  { period: "Q3", year: 2025 },
  { period: "Q4", year: 2025 },
];

export function getMockData(period: Period, year: number): KPIData {
  let regions: RegionRow[];
  switch (period) {
    case "Q1": regions = q1Regions; break;
    case "Q2": regions = q2Regions; break;
    case "Q3": regions = q3Regions; break;
    case "Q4": regions = q4Regions; break;
  }
  return {
    period,
    year,
    republic: computeRepublic(regions, period, year),
    regions,
  };
}
