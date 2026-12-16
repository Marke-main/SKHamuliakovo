// =====================================================================
//  ŠK HAMULIAKOVO: OBSAH WEBU
//  Tento súbor stačí otvoriť v Poznámkovom bloku. Nemusíte sa báť:
//  meníte len texty, dátumy a ceny medzi úvodzovkami.
// =====================================================================

const H = "ŠK Hamuliakovo", F = "ŠK Hammers Hamuliakovo";
const MAIL = "peto.vass@gmail.com";
const PITCH = "Futbalové ihrisko, Pri píle 531/4";
const HALL = "ŠH Hamuliakovo, Dunajská 12A";

// Zápas: ["RRRR-MM-DD", "HH:MM", "Domáci", "Hostia", "výsledok 2:1 (nechajte prázdne)", "miesto (nepovinné)"]
// Výsledky sa po zápase dopĺňajú samé z ligových stránok. Ručne zapísaný výsledok má prednosť.
const TEAMS = {
  a: { name: "A mužstvo", short: "Futbal, muži", page: "a-muzstvo.html", us: H, home: PITCH,
    src: [["Športnet", "https://sportnet.sme.sk/futbalnet/k/sk-hamuliakovo/tim/dospeli-m-a/program/"]],
    matches: [
      ["2026-08-23","",  "FK Hrubá Borša-Jánovce", H, "2:1"],
      ["2026-08-30","16:30", H, "TJ Čunovo", "1:2"],
      ["2026-09-06","16:30", "MFK Záhorská Bystrica", H, "1:1"],
      ["2026-09-13","16:00", H, "FK RECA", "8:0"],
      ["2026-09-20","16:00", "OŠK Chorvátsky Grob", H, "1:1"],
      ["2026-09-27","15:30", H, "FK Vajnory", "0:6"],
      ["2026-10-03","", "FK Slovan Most pri Bratislave", H, "0:1"],
      ["2026-10-10","15:00", "ŠK Igram", H, "3:1"],
      ["2026-10-18","15:00", H, "NŠK 1922 Bratislava B", "3:2"],
      ["2026-10-24","10:30", "MŠK Iskra Petržalka", H, "6:0"],
      ["2026-10-31","", H, "Lokomotíva DNV B", "3:4"],
      ["2026-11-08","13:30", "ŠKO Miloslavov", H, "3:4"],
      ["2026-11-15","13:30", H, "FK Dúbravka", "2:4"],
      ["2027-03-21","15:00", H, "FK Hrubá Borša-Jánovce"],
      ["2027-03-28","15:30", "TJ Čunovo", H],
      ["2027-04-04","16:30", H, "MFK Záhorská Bystrica"],
      ["2027-04-10","17:00", "FK RECA", H],
      ["2027-04-18","17:00", H, "OŠK Chorvátsky Grob"],
      ["2027-04-25","17:00", "FK Vajnory", H],
      ["2027-05-02","17:00", H, "FK Slovan Most pri Bratislave"],
      ["2027-05-09","17:00", H, "ŠK Igram"],
      ["2027-05-16","17:00", "NŠK 1922 Bratislava B", H],
      ["2027-05-22","17:00", H, "MŠK Iskra Petržalka"],
      ["2027-05-30","17:30", "Lokomotíva DNV B", H],
      ["2027-06-06","17:30", H, "ŠKO Miloslavov"],
      ["2027-06-13","18:00", "FK Dúbravka", H]
    ] },

  u15: { name: "Starší žiaci U15", short: "U15", page: "futbal-mladez.html#u15", us: H, home: PITCH,
    src: [["Športnet", "https://sportnet.sme.sk/futbalnet/k/sk-hamuliakovo/tim/u15-m-a/program/"]],
    matches: [
      ["2026-08-30","16:30", "ŠK Vrakuňa Bratislava B", H, "19:2"],
      ["2026-09-02","17:00", H, "NŠK 1922 Bratislava B", "0:11"],
      ["2026-09-05","10:30", H, "Lokomotíva DNV B", "2:6"],
      ["2026-09-09","17:00", H, "Petržalka United", "3:2"],
      ["2026-09-12","10:30", H, "SDM Domino C", "0:4"],
      ["2026-09-26","10:30", H, "OFK Dunajská Lužná", "1:12"],
      ["2026-10-03","10:30", H, "FK Inter Bratislava B", "1:9"],
      ["2026-10-10","10:30", H, "TJ Čunovo", "6:3"],
      ["2026-10-17","10:00", "ŠK Igram B", H, "6:1"],
      ["2026-10-24","11:00", "Petržalka United", H, "0:2"],
      ["2026-11-08","09:00", "Lokomotíva DNV B", H, "6:1"],
      ["2026-11-14","12:30", "SDM Domino C", H, "4:1"],
      ["2026-11-21","11:00", H, "ŠK Vrakuňa Bratislava B", "1:3"],
      ["2027-03-13","10:00", "OFK Dunajská Lužná", H],
      ["2027-03-21","10:00", "FK Inter Bratislava B", H],
      ["2027-04-04","09:00", "TJ Čunovo", H],
      ["2027-04-10","10:30", H, "ŠK Igram B"]
    ] },

  u10: { name: "Prípravka U10", short: "U10", page: "futbal-mladez.html#u10", us: H, home: PITCH,
    src: [["Športnet", "https://sportnet.sme.sk/futbalnet/k/sk-hamuliakovo/tim/u10-m-a/program/"]],
    matches: [
      ["2027-04-11","09:00", "ŠK Slovan Bratislava futbal D", H],
      ["2027-04-18","12:00", "SFC Kalinkovo", H],
      ["2027-04-24","10:00", H, "Spoje Podunajské Biskupice B"],
      ["2027-05-02","13:00", "ŠK Bernolákovo B", H],
      ["2027-05-08","10:00", H, "OFK Dunajská Lužná B"],
      ["2027-05-15","09:00", "FK Slovan Most pri Bratislave", H],
      ["2027-05-22","10:00", H, "Škola futbalu Veľký Biel"]
    ] },

  u8:  { name: "Prípravka U8", short: "U8", page: "futbal-mladez.html#u8", us: H, home: PITCH,
    src: [["Športnet", "https://sportnet.sme.sk/futbalnet/k/sk-hamuliakovo/tim/u08-m-a/program/"]], matches: [] },
  u7:  { name: "Prípravka U7", short: "U7", page: "futbal-mladez.html#u7", us: H, home: PITCH,
    src: [["Športnet", "https://sportnet.sme.sk/futbalnet/k/sk-hamuliakovo/"]], matches: [] },
  pp:  { name: "Predprípravka", short: "Predprípravka", page: "futbal-mladez.html#pp", us: H, home: PITCH,
    src: [["Športnet", "https://sportnet.sme.sk/futbalnet/k/sk-hamuliakovo/"]], matches: [] },

  vz: { name: "Volejbal ženy", short: "Volejbal, ženy", page: "volejbal-zeny.html", us: H, home: HALL, noDraw: true,
    src: [["BVL", "https://bvl.sk/rozpis/zeny"]],
    matches: [
      ["2026-09-21","18:15", "Pezinok", H, "3:1", "Komenského 30, Pezinok"],
      ["2026-09-30","19:45", "ŠŠK Bilíkova B", H, "3:0", "Gymnázium Bilíkova 24, Bratislava"],
      ["2026-10-07","19:00", "Slávia EUBA", H, "1:3", "Ostredková 10, Bratislava"],
      ["2026-10-21","19:00", "VK GAB Senec", H, "2:3", "ZŠ Školská 190, Kráľová pri Senci"],
      ["2026-11-02","20:00", "Slovan - VKP", H, "3:0", "SPŠE, Hálova 16, Bratislava"],
      ["2026-11-09","20:00", H, "Retrošport", "3:1"],
      ["2026-11-18","19:45", "ŠŠK Bilíkova A", H, "3:0", "Gymnázium Bilíkova 24, Bratislava"],
      ["2026-11-23","20:00", H, "Modra", "3:0"],
      ["2026-11-30","20:00", H, "Pezinok", "0:3"],
      ["2026-12-07","20:00", H, "ŠŠK Bilíkova B", "3:1"],
      ["2026-12-14","20:00", H, "VIVUS", "3:1"],
      ["2027-01-11","20:00", H, "Slávia EUBA"],
      ["2027-01-20","19:15", "VIVUS", H, "", "ZŠ Tupolevova 20, Bratislava"],
      ["2027-01-25","20:00", H, "VK GAB Senec"],
      ["2027-02-01","20:00", H, "Slovan - VKP"],
      ["2027-02-11","20:15", "Retrošport", H, "", "ŠH FEI STU, Ilkovičova 2, Bratislava"],
      ["2027-02-15","20:00", H, "ŠŠK Bilíkova A"],
      ["2027-02-24","19:00", "Modra", H, "", "PaKA, Sokolská 6, Modra"]
    ] },

  vm: { name: "Kadetky II. liga", short: "Volejbal, mládež", page: "volejbal-mladez.html", us: H, home: HALL, noDraw: true,
    src: [["slovakvolley", "https://slovakvolley.sk/levels/865/964"], ["VolleyNET", "https://volleynet.sk/article/-/6302697833f98b16ff7a6f23"]],
    matches: [
      ["2026-12-10","18:00", H, "ŠŠK Bilíkova B juniorky", "0:3"],
      ["2026-12-16","17:00", "VK IMA Bratislava juniorky", H, "", "ŠH SOŠ Polygrafická, Bratislava"]
    ] },

  fl: { name: "Florbal", short: "Florbal", page: "florbal.html", us: F, home: "Športová hala pri ZŠ v Záhorskej Bystrici", anyVenue: true,
    src: [["Legendárna florbalová liga", "https://legendarnaliga.sk/zapasy/"]],
    matches: [
      ["2026-10-18","08:00", F, "Tempest Bratislava", "5:4"],
      ["2026-10-24","15:30", F, "SP Stupava"],
      ["2026-11-14","10:30", "Snipers Parents Bratislava", F],
      ["2026-11-29","15:30", F, "TJ Sokol Gajary", "6:8"],
      ["2026-12-12","09:30", F, "MUFLON", "13:5"],
      ["2027-01-09","14:00", F, "FBC Bratislava Giants"],
      ["2027-02-06","09:30", "Tempest Bratislava", F],
      ["2027-02-14","09:30", F, "Snipers Parents Bratislava"],
      ["2027-02-20","09:30", "SP Stupava", F],
      ["2027-02-21","12:30", "MUFLON", F],
      ["2027-03-07","14:00", "TJ Sokol Gajary", F]
    ] }
};

// Ďalšie volejbalové mládežnícke družstvá (rozpis zatiaľ nemáme zverejnený)
const VM_OTHER = [
  "Staršie žiačky I. liga",
  "Mladšie žiačky, 6-kový volejbal",
  "MIDI Volley, mladšie žiačky 4-kový",
  "MINI Volley, mladšie žiačky 3-kový",
  "BABY Volley, prehadzovaná (Hamky)"
];

// Novinky: najnovšie hore. Pridajte riadok a nahrajte ho.
const NEWS = [
  { date: "2026-12-16", tag: "Klub", title: "Nový web klubu je na svete",
    text: "Nájdete tu rozpisy zápasov všetkých oddielov, klubový e-shop a prihlášku pre deti. Výsledky sa po zápase dopĺňajú samé." },
  { date: "2026-12-10", tag: "Futbal", title: "Turnaj U10 pokračuje v novej telocvični",
    text: "Detský futbalový turnaj v telocvični v Hamuliakove má pred sebou ešte dve kolá: 19. decembra 2026 a 9. januára 2027." },
  { date: "2026-11-08", tag: "Spoločenská akcia", title: "Ples ŠK Hamuliakovo 30. januára 2027",
    text: "Klubový ples sa uskutoční v kultúrnom dome v Hamuliakove. Termín si zapíšte, podrobnosti pridáme sem." }
];

// Kto sme. Čísla dopíšte, keď ich budete mať (nechajte prázdne a zmiznú).
const KTO_SME = {
  text: "Sme rodinný klub z Hamuliakova. Hráme futbal, volejbal a florbal, od najmenších detí až po dospelých. Na ihrisku a v hale sa u nás stretávajú celé rodiny.",
  founded: 1929,
  sections: 5,
  members: ""   // napr. "250"
};

// Galéria: nahrajte fotky do priečinka img/galeria/ a pridajte riadok:
// { src: "img/galeria/zapas1.jpg", cat: "A mužstvo", text: "Derby s Čunovom" },
const PHOTOS = [];

// E-shop
const SIZES = ["4XS","3XS","2XS","XS","S","M","L","XL","2XL"];
const PRODUCTS = [
  { id: "mikina-treningova", name: "Tréningová mikina", price: 22, desc: "Krátky zips, zelená." },
  { id: "polokosela", name: "Polokošeľa", price: 20, desc: "Zelená." },
  { id: "mikina-fanusikovska", name: "Fanúšikovská mikina", price: 30, desc: "Dlhý zips, zelená." },
  { id: "tricko-treningove", name: "Tréningové tričko", price: 15, desc: "Zelené." },
  { id: "krafasy", name: "Kraťasy", price: 15, desc: "Čierne." },
  { id: "teplaky", name: "Tepláky", price: 20, desc: "Čierne." },
  { id: "bunda-odnimatelne-rukavy", name: "Bunda s odnímateľnými rukávmi", price: 40, desc: "Čierna, s kapucňou." },
  { id: "bunda-zimna", name: "Zimná bunda", price: 60, desc: "Dlhá, tmavomodrá, s kapucňou." },
  { id: "bunda-sustakova", name: "Šušťaková bunda", price: 20, desc: "Zelená." }
];

globalThis.TEAMS = TEAMS;
