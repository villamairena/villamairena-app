/* VillaMairena – alt indhold i appen, på alle sprog.
   Ret tekster her. TODO-felter vises som gule "udfyldes"-mærker, indtil de er udfyldt.
   Sprog: da (dansk), en (engelsk), es (spansk), de (tysk). Fransk, svensk og norsk ligger i content_fr.js, content_sv.js og content_no.js. */
window.VM_CONTENT = {
  da: {
    langName: "Dansk",
    ui: {
      tabs: { hjem: "Hjem", ankomst: "Ankomst", huset: "Huset", omraadet: "Området", kontakt: "Kontakt" },
      todo: "Udfyldes", copy: "Kopiér", copied: "Kopieret", selected: "Markeret. Kopiér manuelt",
      copyAddress: "Kopiér adresse", openMaps: "Åbn i Google Maps", language: "Sprog"
    },
    weather: {
      title: "Vejret i La Mairena", loading: "Henter vejrudsigt …", feels: "føles som", wind: "vind", kmh: "km/t",
      today: "I dag", uv: "UV", sun: "Sol", sea: "Havet ved Elviria", sample: "Eksempel · live i appen", updated: "Opdateret",
      kinds: { clear: "Klart", mostly: "Overvejende klart", partly: "Let skyet", overcast: "Overskyet", fog: "Tåge", rain: "Regn", showers: "Byger", storm: "Torden", cloudy: "Skyet" }
    },
    home: {
      eyebrow: "La Mairena · Ojén · Costa del Sol",
      title: "Velkommen til VillaMairena",
      sub: "400 meter over havet, 8 minutter fra stranden i Elviria.",
      gate: "Portkode", gateNote: "Sendes til jer i beskeden før ankomst",
      wifi: "Wi‑Fi", wifiPassLabel: "Kode",
      checkin: "Check-in", checkout: "Check-ud",
      fireBanner: { title: "Høj brandfare 1. juni – 15. oktober", body: "Ingen grill, bål eller åben ild i perioden. Læs mere under Kontakt.", link: "Brand og sikkerhed" },
      food: {
        title: "Bestil mad til huset",
        body: "Uber Eats leverer til VillaMairena. Brug adressen herunder, og indsæt beskeden til buddet, så de finder porten.",
        open: "Åbn Uber Eats", note: "Besked til buddet (spansk)", copyNote: "Kopiér besked"
      },
      importantTitle: "Det vigtigste under opholdet",
      important: [
        { icon: "i-flame", t: "Rygning er forbudt i huset", s: "Ryg gerne udenfor, med respekt for naturen omkring huset." },
        { icon: "i-sun", t: "Gulvvarme og aircondition", s: "Termostaterne er indstillet på forhånd. Alle soveværelser har aircondition." },
        { icon: "i-home", t: "I skal ikke gøre rent", s: "Slutrengøring klares af professionelle rengøringsfolk, når I er rejst." }
      ],
      sosLabel: "Nødsituation", sosText: "Fælles europæisk alarmnummer. Virker overalt i Spanien, også uden SIM-kort."
    },
    arrival: {
      eyebrow: "Ankomst", title: "Sådan finder I huset", addressLabel: "Adresse",
      steps: [
        { t: "Fra Málaga lufthavn", d: "Kør mod Marbella langs kysten. Turen tager ca. 45 minutter.", route: "airport" },
        { t: "Op til La Mairena", d: "Fra kysten ved Elviria kører I op i bjergene. Det tager ca. 8 minutter.", todo: "Tilføj vejbeskrivelse og kendetegn" },
        { t: "Ved porten", d: "Grunden er lukket med en port med dørtelefon og kamera. Tast portkoden for at åbne.", todo: "Beskriv hvor tastaturet sidder" },
        { t: "Parkering", d: "Der er privat parkering til 4 biler på grunden." },
        { t: "Ind i huset", todo: "Beskriv nøgleboks eller kodelås" }
      ],
      missing: "Billeder af porten og indkørslen gør ankomsten meget lettere for gæster, der kommer efter mørkets frembrud.",
      missingLabel: "Mangler fra jer"
    },
    house: {
      eyebrow: "Huset", title: "314 kvm til 10–12 gæster",
      chips: ["5 soveværelser", "3+1 badeværelser", "Aircondition", "Gulvvarme", "Wi‑Fi og TV", "2.500 kvm grund", "Havudsigt"],
      gallery: { living: "Stue og spisebord til 12", kitchen: "Køkkenet", bath: "Masterbedroom med eget bad", closet: "Walk-in closet" },
      roomsTitle: "Soveværelser",
      roomsIntro: "Alle værelser har aircondition og udsigt til bjergene. Værelse 1, 3, 4 og 5 har fjernstyrede udvendige rullepersienner, så I kan mørklægge helt.",
      rooms: [
        { name: "Masterbedroom", meta: "Stueplan · walk-in closet · eget bad · udsigt til poolen" },
        { name: "Det ekstra værelse", meta: "Stueplan · deler bad · ingen rullepersienner" },
        { name: "Udsigt med altan", meta: "1. sal · altan · deler bad med værelse 4" },
        { name: "Udsigt fra 1. sal", meta: "1. sal · deler bad med værelse 3" },
        { name: "Mini masterbedroom", meta: "1. sal · eget bad · altan · hav- og bjergudsigt" }
      ],
      roomWord: "Værelse",
      extraBeds: "Ekstra: 2 transportable gæstesenge og 1 babyseng.",
      poolTitle: "Swimmingpool",
      poolText: "Opvarmet året rundt, ca. 40 kvm. Solsenge og lounge omkring poolen, direkte adgang fra stuen og soveværelserne.",
      poolDiagram: { size: "11 m × 3,5 m", alt: "Poolen set fra siden: 11 meter lang, 1,10 til 1,70 meter dyb" },
      howTitle: "Sådan virker huset",
      howIntro: "Korte vejledninger til husets installationer. QR-mærkaterne i huset fører direkte hertil."
    },
    how: [
      { id: "pool", icon: "i-wave", title: "Poolvarme", body: ["Poolen er opvarmet året rundt.", "Dybden er 1,10 m i den ene ende og 1,70 m i den anden."], todo: "Hvordan temperaturen styres, og poolregler" },
      { id: "aircondition", icon: "i-snow", title: "Aircondition", body: ["Alle soveværelser har aircondition.", "Hold vinduer og døre lukket, når den kører, så køler den bedst."], todo: "Hvor fjernbetjeningen ligger, og anbefalet temperatur" },
      { id: "gulvvarme", icon: "i-sun", title: "Gulvvarme", body: ["Der er gulvvarme i hele huset, styret af termostater.", "Termostaterne er indstillet på forhånd."], todo: "Hvordan man skruer op og ned" },
      { id: "persienner", icon: "i-blind", title: "Rullepersienner", body: ["Værelse 1, 3, 4 og 5 har fjernstyrede udvendige rullepersienner, som kan mørklægge helt.", "Værelse 2 har ikke rullepersienner."], todo: "Hvor kontakten eller fjernbetjeningen sidder" },
      { id: "wifi", icon: "i-wifi", title: "Wi‑Fi", body: ["Netværk: VillaMairena.", "Kode: VillaMairena2027", "Der er Wi‑Fi i hele huset og ude ved poolen."] },
      { id: "tv", icon: "i-tv", title: "TV", body: [], todo: "Hvordan man tænder, og hvilke tjenester der er" },
      { id: "kaffe", icon: "i-cup", title: "Kaffemaskine", body: [], todo: "Type maskine og hvor kapsler eller bønner står" },
      { id: "vask", icon: "i-wash", title: "Vask og tørretumbler", body: ["Vaskemaskine og tørretumbler er til fri afbenyttelse."], todo: "Hvor de står, og hvor vaskemiddel er" },
      { id: "affald", icon: "i-bin", title: "Affald og genbrug", body: ["I Spanien sorterer man affald i farvede containere ved vejen. Der er ingen afhentning ved huset, så tag skraldeposerne med til containerne.", "Smid aldrig glas, flasker eller fedt i toilettet eller køkkenvasken."], bins: [["#e9c443", "Gul", "Plastik, dåser, mælke- og juicekartoner, alufolie og bakker"], ["#3b6fb6", "Blå", "Papir, pap og papkasser (gerne foldet sammen)"], ["#3f8a4e", "Grøn (rund klokke)", "Glasflasker og glas uden låg"], ["#6b6b6b", "Grå eller mørkegrøn", "Restaffald og madrester i lukkede poser"], ["#8a5a2b", "Brun (hvis der er en)", "Madaffald og andet organisk affald"]], todo: "Hvor de nærmeste containere står" },
      { id: "sikkerhedsudstyr", icon: "i-flame", title: "Brandslukker og førstehjælp", body: ["Der er en brandslukker og en førstehjælpskasse i huset.", "Begge står under trappen i stueetagen.", "Ved alvorlig skade eller brand: ring 112."] },
      { id: "afrejse", icon: "i-key", title: "Inden I rejser", body: ["I skal ikke gøre rent. Slutrengøring er inkluderet."], todo: "Hvor nøglerne skal lægges", checkTitle: "Tjekliste ved afrejse", check: ["Tag jeres friske madvarer med, eller smid dem ud. Salt, peber, kaffe, olie og lignende basisvarer må gerne blive stående til de næste gæster", "Sæt opvasken i opvaskemaskinen og start den", "Bring skrald, flasker og pap til containerne", "Læg brugte håndklæder samlet på badeværelserne", "Sluk aircondition, lys og TV", "Luk og lås alle vinduer og terrassedøre", "Rens grillen efter brug, så den er klar til de næste gæster", "Tjek skabe, skuffer, pengeskab og stikkontakter for glemte ting og opladere", "Check-ud senest kl. 10. Luk porten efter jer"], bye: "Tak for besøget – god rejse hjem!", leaveToday: "I rejser i dag", leaveTomorrow: "I rejser i morgen", leaveSee: "Se tjeklisten inden I tager af sted" }
    ],
    area: {
      eyebrow: "Området", title: "Guide til området",
      intro: "Her er vores guide til området omkring villaen: strande, indkøb og restauranter, sport, kultur og andre oplevelser. Tryk på et punkt med en trekant for at folde listen ud.",
      beachTitle: "Strande",
      beachText: "Gyldent sand, klart vand, chiringuitos, restauranter og beach clubs. Den nærmeste strand ligger ca. 8 minutter fra huset.",
      beaches: [["Las Chapas", "ca. 750 m strand"], ["La Víbora", "ca. 850 m strand"], ["Real de Zaragoza", "ca. 1,7 km strand"]],
      dailyTitle: "Indkøb og restauranter",
      daily: [
        { url: "https://www.ubereats.com/es", n: "Takeaway", d: "Levering", s: "Uber Eats leverer til huset. Se \"Bestil mad til huset\" på forsiden." }
      ],
      dailyTodo: "Tilføj jeres foretrukne supermarked og bager",
      expTitle: "Oplevelser", suggestion: "Forslag",
      exp: [
        { key: "golf", n: "Golf", d: "5–35 min", s: "16 golfbaner i verdensklasse." },
        { key: "padel", n: "Padel", d: "Inden for 15 min", s: "Padelbaner i området." },
        { key: "kultur", n: "Seværdigheder og kultur", d: "20–25 min", s: "Museer, kirker, gamle bydele og historiske steder." }
      ],
      golfTitle: "Golfbaner tæt på", golfIntro: "De 16 nærmeste baner. Køretiderne er omtrentlige. Tryk på Rute for præcis afstand i Google Maps.", golfHoles: "huller", golfRoute: "Rute", golfWeb: "Hjemmeside", golfMin: "min",
      golfNotes: { marbellagolf: "Ombygges til Higuerón Marbella Golf Resort", lacala: "La Cala har 3 baner med 18 huller og en par 3-bane" },
      padelIntro: "De 5 nærmeste steder med padelbaner. Køretiderne er omtrentlige. Book direkte hos klubben.", padelCourts: "baner", padelBook: "Book bane", padelNotes: { light: "Lys til aftenspil" },
      beachSum: "De 19 nærmeste strande", beachSumD: "8–25 min", beachIntro: "Køretiderne er omtrentlige. Tryk på Rute for præcis vej i Google Maps.", beachM: "m", beachTags: {"golden": "Gyldent sand", "dark": "Mørkt sand", "dunes": "Klitter (naturmonument)", "nudist": "Nudistområde", "port": "Ved lystbådehavn", "food": "Restauranter og chiringuitos", "kids": "Børneområde", "long": "Lang strand", "quiet": "Mere stille"},
      shopSum: "Dagligvarer", shopSumD: "8–20 min", shopIntro: "Køretider er omtrentlige. Mange supermarkeder har lukket eller kortere åbent om søndagen, så tjek gerne før I kører.", shopHours: "Åbningstider",
      shops: [{"n": "Carrefour Market Elviria", "area": "Elviria", "min": 8, "type": "Supermarked", "s": "Almindeligt supermarked med frugt, grønt, kød, fisk og vin. Det nærmeste store indkøb.", "q": "Carrefour Market Elviria, Marbella", "hours": "Man–lør 9–22", "url": "https://www.carrefour.es/tiendas-carrefour/supermercados/carrefour-market/elviria-marbella-s.aspx"}, {"n": "Mercadillo de Las Chapas", "area": "Parking Elviria", "min": 8, "type": "Marked", "s": "Lokalt fredagsmarked med ca. 30 boder: frugt og grønt, tøj, tasker og kunsthåndværk.", "q": "Pinar de Elviria, 29604 Marbella", "hours": "Fredag 9–14", "url": "https://mercadillos.org/es/marbella/mercadillo-las-chapas"}, {"n": "Elviria Centro", "area": "Elviria", "min": 8, "type": "Butikker og service", "s": "Det lille centrum i Elviria med bagere, apotek, banker, cafeer og restauranter.", "q": "Centro Comercial Elviria, Marbella"}, {"n": "Mercadona", "area": "La Cala de Mijas", "min": 15, "type": "Supermarked", "s": "Spaniens største supermarkedskæde. Stort udvalg og gode priser.", "q": "Mercadona La Cala de Mijas", "hours": "De fleste dage til kl. 21"}, {"n": "Lidl", "area": "La Cala de Mijas", "min": 15, "type": "Discount", "s": "Billigt supermarked med ugens tilbud.", "q": "Lidl La Cala de Mijas"}, {"n": "Aldi", "area": "La Cala de Mijas", "min": 15, "type": "Discount", "s": "Billigt supermarked med basisvarer.", "q": "Aldi La Cala de Mijas"}, {"n": "Mercadillo de La Cala", "area": "La Cala de Mijas", "min": 15, "type": "Marked", "s": "Stort marked med over 100 boder: frugt, grønt, lokale specialiteter, tøj og husholdning. Kom før kl. 10 for de bedste råvarer.", "q": "Mercadillo La Cala de Mijas", "hours": "Onsdag og lørdag 9–14"}, {"n": "La Cañada", "area": "Marbella", "min": 20, "type": "Indkøbscenter", "s": "Stort indkøbscenter med hypermarked (Alcampo) og mange kendte butikker.", "q": "Centro Comercial La Cañada, Marbella"}],
      cultIntro: "Køretider er omtrentlige, og åbningstider kan ændre sig, så tjek gerne før I kører. De fleste af stederne har gratis adgang.", cults: [{"n": "Iglesia de la Encarnación", "area": "Ojén", "min": 20, "type": "Kirke", "s": "Landsbyens kirke fra 1400-tallet med et smukt træloft i maurisk (mudéjar) stil fra 1500–1600-tallet.", "q": "Iglesia Nuestra Señora de la Encarnación, Ojén"}, {"n": "Museo del Molino y del Aguardiente", "area": "Ojén", "min": 20, "type": "Museum", "s": "Gammel vandmølle fra 1700-tallet med originale maskiner til olivenolie. Ovenpå: museum for Ojéns berømte brændevin, aguardiente.", "q": "Museo del Molino, Calle Charcas 60, Ojén", "url": "https://sierradelasnieves.es/en/?p=6605"}, {"n": "Casco Antiguo", "area": "Marbella", "min": 20, "type": "Gammel bydel", "s": "Marbellas hvide gamle bydel med Plaza de los Naranjos, smalle gader og kirken Iglesia de la Encarnación.", "q": "Plaza de los Naranjos, Marbella", "hours": "Altid åben"}, {"n": "Museo del Grabado Español Contemporáneo", "area": "Marbella", "min": 20, "type": "Kunstmuseum", "s": "Spaniens første museum for grafik med ca. 2.000 værker, bl.a. af Picasso, Miró og Dalí, i et hospital fra 1600-tallet. Gratis.", "q": "Museo del Grabado Español Contemporáneo, Marbella", "hours": "Man–lør 10–20, søn 10–14"}, {"n": "Colección Arqueológica Municipal", "area": "Marbella", "min": 20, "type": "Museum", "s": "Arkæologiske fund fra området, bl.a. romerske villaer, i en bygning fra 1500-tallet. Gratis.", "q": "Plaza Altamirano, Marbella", "hours": "Man–fre 9–14"}, {"n": "Cortijo Miraflores", "area": "Marbella", "min": 20, "type": "Kulturcenter", "s": "Historisk gård med olivenoliemuseum og arkæologiske udstillinger fra stenalderen og frem. Gratis.", "q": "Cortijo Miraflores, Marbella", "hours": "Dagligt 9–20.30"}, {"n": "Museo Ralli", "area": "Golden Mile, Marbella", "min": 25, "type": "Kunstmuseum", "s": "En af Europas vigtigste samlinger af latinamerikansk kunst, 50 m fra stranden. Gratis.", "q": "Museo Ralli, Marbella", "hours": "Tir–fre 10–17, lør 10–15 (lukket 21/12–14/2)", "url": "https://museoralli.es/en/museum-ralli-and-its-surroundings/"}, {"n": "Villa Romana de Río Verde", "area": "Marbella", "min": 25, "type": "Romersk ruin", "s": "Romersk villa fra 100–200-tallet med usædvanlige sort-hvide mosaikker. Gratis.", "q": "Villa Romana de Río Verde, Marbella", "hours": "Fre–søn 10.30–13.30", "url": "https://www.historyhit.com/locations/rio-verde-roman-villa/"}, {"n": "Mijas Pueblo", "area": "Mijas", "min": 25, "type": "Hvid landsby", "s": "Bjerglandsby med kirker, kapellet Virgen de la Peña, en oval tyrefægterarena fra 1900 og et miniaturemuseum.", "q": "Mijas Pueblo"}, {"n": "Castillo Sohail", "area": "Fuengirola", "min": 25, "type": "Borg", "s": "Maurisk borg fra 1100-tallet ved kysten med flot udsigt. Gratis.", "q": "Castillo Sohail, Fuengirola", "hours": "Tir–fre 10–14, weekend 10–18"}],
      restSum: "Restauranter", restSumD: "3–30 min", restIntro: "59 restauranter fra La Mairena og ned langs kysten. Køretider er omtrentlige, og det er en god idé at reservere bord, især om sommeren.", rests: [{"n": "Kudu Bar", "area": "La Mairena", "min": 3, "type": "International", "s": "Populært sted i La Mairena med terrasse og flot udsigt. Kendt for curry, laks og ribs. Reservér gerne.", "q": "Kudu Bar, La Mairena, Ojén", "price": "€€", "url": "https://thekudubar.com"}, {"n": "El Soto de Marbella", "area": "La Mairena", "min": 5, "type": "Bar og restaurant", "s": "Bar og restaurant ved golfbanen i El Soto. Åben for alle, med livemusik i løbet af året.", "q": "El Soto de Marbella club house, Ojén"}, {"n": "El Lago", "area": "Elviria Hills", "min": 10, "type": "Gourmet", "s": "Gourmetrestaurant ved en sø i Elviria Hills med andalusiske råvarer. Har haft en Michelin-stjerne.", "q": "Restaurante El Lago, Elviria, Marbella"}, {"n": "Ombú", "area": "Don Carlos Resort, Elviria", "min": 10, "type": "Middelhavskøkken", "s": "Restaurant i tropiske haver på Don Carlos Resort.", "q": "Ombú, Don Carlos Resort, Marbella"}, {"n": "La Scala Marbella", "area": "Elviria", "min": 10, "type": "Italiensk", "s": "Højt bedømt italiensk restaurant.", "q": "La Scala Marbella, Elviria", "price": "€€€€"}, {"n": "Nikki Beach Marbella", "area": "Elviria", "min": 10, "type": "Beach club", "s": "Kendt beach club i hvidt med fest, musik og international stemning.", "q": "Nikki Beach Marbella", "price": "€€€€"}, {"n": "The Beach House", "area": "Elviria", "min": 10, "type": "Middelhavskøkken", "s": "Restaurant på stranden med middelhavsmad og havudsigt.", "q": "The Beach House Marbella, Elviria", "price": "€€–€€€"}, {"n": "La Plage Casanis", "area": "Elviria", "min": 10, "type": "Beach club", "s": "Elegant beach club med middelhavskøkken.", "q": "La Plage Casanis, Marbella"}, {"n": "Chiringuito Tony's", "area": "Elviria", "min": 10, "type": "Fisk og skaldyr", "s": "Meget populær chiringuito på stranden med fisk og skaldyr.", "q": "Chiringuito Tonys, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Restaurante Merendero Cristina", "area": "Elviria", "min": 10, "type": "Fisk og skaldyr", "s": "Klassisk strandrestaurant med fisk og skaldyr.", "q": "Merendero Cristina, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Alma de Papagayo", "area": "Elviria", "min": 10, "type": "International", "s": "Højt bedømt restaurant med internationalt køkken.", "q": "Alma de Papagayo, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Zumaque", "area": "Elviria", "min": 10, "type": "Steakhouse og fisk", "s": "Kød og fisk, højt bedømt af gæsterne.", "q": "Zumaque, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Mini India Elviria", "area": "Elviria", "min": 10, "type": "Indisk", "s": "Indisk restaurant, meget populær blandt gæster.", "q": "Mini India Elviria, Marbella", "price": "€€–€€€"}, {"n": "Nosso Summer Club", "area": "Las Chapas", "min": 12, "type": "Beach club", "s": "Stilfuld beach club på Las Chapas-stranden med asiatisk-middelhavsmad.", "q": "Nosso Summer Club, Las Chapas, Marbella"}, {"n": "Siroko Beach", "area": "Las Chapas", "min": 12, "type": "Beach club", "s": "Strandrestaurant og lounge med solsenge og musik.", "q": "Siroko Beach, Las Chapas, Marbella"}, {"n": "Simbad", "area": "Marbesa", "min": 12, "type": "Fisk og skaldyr", "s": "Afslappet strandbar med espetos (grillede sardiner) og god vinliste.", "q": "Simbad Restaurant Beach Bar, Marbesa, Marbella"}, {"n": "Andy's Beach", "area": "Cabopino", "min": 12, "type": "Fisk og skaldyr", "s": "Restaurant direkte på sandet med fisk og havudsigt.", "q": "Andy's Beach, Cabopino, Marbella"}, {"n": "Mesón Lorente", "area": "Ojén", "min": 20, "type": "Andalusisk", "s": "Andalusisk mad i Ojén med store portioner. Kendt for fiskegryde.", "q": "Mesón Lorente, Ojén"}, {"n": "El Fogón de Flore", "area": "Ojén", "min": 20, "type": "Spansk og europæisk", "s": "Restaurant på en bakke i Ojén med udsigt over dalen.", "q": "El Fogón de Flore, Ojén"}, {"n": "El Refugio de Juanar", "area": "Sierra Blanca, Ojén", "min": 30, "type": "Andalusisk", "s": "Hyggelig bjergrestaurant med andalusisk hjemmelavet mad. Flot tur op i bjergene.", "q": "El Refugio de Juanar, Ojén"}]
    },
    contact: {
      report: {"what": "Hvad er gået i stykker?", "chooseItem": "Vælg ting", "otherItem": "Andet / står ikke på listen", "loading": "Henter rum …", "title": "Meld en fejl eller giv et forslag", "intro": "Er noget gået i stykker, eller har I en idé til, hvordan huset kan blive bedre? Skriv til os her, gerne med et foto. Det går direkte til ejerne.", "issue": "Noget er gået i stykker", "idea": "Forslag til forbedring", "where": "Hvor?", "text": "Beskriv det kort", "photo": "Tag eller vælg et foto", "photoAdded": "Foto tilføjet", "name": "Navn på den, der har booket", "send": "Send", "sending": "Sender …", "thanks": "Tak! Vi har modtaget jeres besked og vender tilbage, hvis det er nødvendigt.", "error": "Beskeden blev ikke sendt. Prøv igen, eller ring til os.", "empty": "Skriv en kort beskrivelse eller tilføj et foto.", "urgent": "Haster det, så ring til os på +45 51 59 30 50.", "choose": "Vælg sted", "inside": "Inde i huset", "outside": "Udendørs", "nameReq": "Skriv navnet på den, der har booket opholdet.", "roomsIn": ["Værelse 1 (masterbedroom)", "Værelse 2", "Værelse 3", "Værelse 4", "Værelse 5", "Badeværelse", "Gæstetoilet", "Walk-in closet", "Køkken", "Stue og spisestue", "Gang og trappe", "Vaskemaskine og tørretumbler"], "roomsOut": ["Pool", "Terrasse og solsenge", "Altan", "Have", "Indkørsel og port", "Parkering"], "other": "Andet"},
      eyebrow: "Kontakt", title: "Hvem ringer I til?",
      sos: "Akut: politi, ambulance, brand",
      ownersTitle: "Ejerne",
      ownersText: "Pernille, Jens, Christina og Thomas. Vi svarer mellem kl. 08 og 23, ofte inden for få timer.",
      phone: "Telefon", email: "E-mail",
      localTitle: "På stedet",
      local: [
        { who: "Lokal vært / administrator", what: "Nøgler, port, alt praktisk", todo: "Navn og nummer" },
        { who: "Poolservice", what: "Hvis poolen ikke er i orden", todo: "Navn og nummer" },
        { who: "Elektriker / VVS", what: "Strøm, vand, aircondition", todo: "Navn og nummer" },
        { who: "Rengøring", what: "Ekstra rengøring under opholdet", todo: "Navn og nummer" }
      ],
      healthTitle: "Sundhed",
      health: [{"who": "Hospital Universitario Costa del Sol", "tag": "Skadestue døgnet rundt", "what": "Offentligt hospital mellem Elviria og Marbella. Her kan I bruge det blå EU-sygesikringskort.", "addr": "Autovía A-7, km 187, Marbella", "tel": "+34 951 976 669", "min": 15, "q": "Hospital Universitario Costa del Sol, Marbella"}, {"who": "Hospital Quirónsalud Marbella", "tag": "Privat · skadestue døgnet rundt", "what": "Privathospital i Marbella med engelsktalende personale. Kræver rejseforsikring eller betaling.", "addr": "Avenida Severo Ochoa 22, Marbella", "tel": "+34 952 774 200", "min": 20, "q": "Hospital Quirónsalud Marbella"}, {"who": "Consultorio Las Chapas", "tag": "Lægehus", "what": "Offentligt lægehus (sundhedscenter) tæt på huset til almindelig lægehjælp. Medbring det blå EU-sygesikringskort.", "addr": "Calle Pinsapo s/n, Las Chapas, Marbella", "tel": "+34 951 704 027", "min": 10, "q": "Consultorio Las Chapas, Calle Pinsapo, Marbella"}, {"who": "Salud Responde", "tag": "Sundhedstelefon", "what": "Andalusiens offentlige sundhedslinje. Ring for råd eller for at bestille tid hos lægen.", "tel": "+34 955 545 060"}, {"who": "Farmacia Elviria", "tag": "Apotek", "what": "Det nærmeste apotek, i Elviria. Apotekerne hjælper også med råd om lettere sygdom.", "addr": "Avenida de las Cumbres 4, Elviria, Marbella", "tel": "+34 952 831 457", "min": 8, "q": "Farmacia Elviria, Avenida de las Cumbres 4, Marbella"}, {"who": "Vagtapotek (farmacia de guardia)", "tag": "Aften, nat og helligdage", "what": "Apotekerne skiftes til at have vagt. Det nærmeste vagtapotek står på et skilt på alle apotekers dør, eller find det på kortet.", "search": "farmacia de guardia Marbella"}], healthIntro: "Ved livstruende situationer: ring 112. Medbring det blå EU-sygesikringskort og jeres rejseforsikring.", hCall: "Ring", hRoute: "Rute", hFind: "Find på kortet"
    },
    safety: {
      title: "Brand og sikkerhed",
      intro: "Huset ligger op ad skoven. Brand i naturen er den største risiko i området, især om sommeren.",
      seasonLabel: "1. juni – 15. oktober",
      season: "I Andalusien er det forbudt at grille, tænde bål og bruge åben ild i skovområder og inden for 400 meter fra skov. Det gælder også ved huset.",
      rules: [
        "Smid aldrig cigaretskod i naturen. Brug et askebæger.",
        "Parker ikke bilen på tørt græs. En varm udstødning kan antænde det.",
        "Ingen fyrværkeri eller himmellygter."
      ],
      houseRuleTodo: "Husets egne regler for grill (fx om gasgrill på terrassen er tilladt)",
      fireTitle: "Hvis I ser røg eller ild",
      fire: [
        "Ring 112 med det samme, og sig adressen: Calle Navarra 5, La Mairena.",
        "Følg anvisninger fra politi, brandvæsen og Guardia Civil.",
        "Myndighederne kan sende advarsler direkte til jeres telefon (ES-Alert). Følg dem."
      ],
      evacTodo: "Flugtvej og mødested ved evakuering",
      ext: "Brandslukker og førstehjælpskasse står under trappen i stueetagen."
    }
  },

  en: {
    langName: "English",
    ui: {
      tabs: { hjem: "Home", ankomst: "Arrival", huset: "House", omraadet: "Area", kontakt: "Contact" },
      todo: "To be added", copy: "Copy", copied: "Copied", selected: "Selected. Copy manually",
      copyAddress: "Copy address", openMaps: "Open in Google Maps", language: "Language"
    },
    weather: {
      title: "Weather in La Mairena", loading: "Loading forecast …", feels: "feels like", wind: "wind", kmh: "km/h",
      today: "Today", uv: "UV", sun: "Sun", sea: "Sea at Elviria", sample: "Example · live in the app", updated: "Updated",
      kinds: { clear: "Clear", mostly: "Mostly clear", partly: "Partly cloudy", overcast: "Overcast", fog: "Fog", rain: "Rain", showers: "Showers", storm: "Thunderstorm", cloudy: "Cloudy" }
    },
    home: {
      eyebrow: "La Mairena · Ojén · Costa del Sol",
      title: "Welcome to VillaMairena",
      sub: "400 metres above sea level, 8 minutes from the beach at Elviria.",
      gate: "Gate code", gateNote: "Sent to you in the message before arrival",
      wifi: "Wi‑Fi", wifiPassLabel: "Password",
      checkin: "Check-in", checkout: "Check-out",
      fireBanner: { title: "High fire risk 1 June – 15 October", body: "No barbecues, campfires or open flames during this period. More under Contact.", link: "Fire and safety" },
      food: {
        title: "Order food to the villa",
        body: "Uber Eats delivers to VillaMairena. Use the address below and paste the note for the driver so they can find the gate.",
        open: "Open Uber Eats", note: "Note for the driver (Spanish)", copyNote: "Copy note"
      },
      importantTitle: "The essentials during your stay",
      important: [
        { icon: "i-flame", t: "No smoking indoors", s: "You are welcome to smoke outside, with care for the nature around the house." },
        { icon: "i-sun", t: "Underfloor heating and air conditioning", s: "The thermostats are set in advance. All bedrooms have air conditioning." },
        { icon: "i-home", t: "No cleaning needed", s: "Professional cleaners take care of the final cleaning after you leave." }
      ],
      sosLabel: "Emergency", sosText: "The European emergency number. Works everywhere in Spain, even without a SIM card."
    },
    arrival: {
      eyebrow: "Arrival", title: "How to find the villa", addressLabel: "Address",
      steps: [
        { t: "From Málaga airport", d: "Drive towards Marbella along the coast. The trip takes about 45 minutes.", route: "airport" },
        { t: "Up to La Mairena", d: "From the coast at Elviria you drive up into the hills. It takes about 8 minutes.", todo: "Directions and landmarks" },
        { t: "At the gate", d: "The property has a gate with intercom and camera. Enter the gate code to open it.", todo: "Where the keypad is" },
        { t: "Parking", d: "Private parking for 4 cars on the property." },
        { t: "Into the house", todo: "Key box or code lock" }
      ],
      missing: "Photos of the gate and driveway make arrival much easier for guests who arrive after dark.",
      missingLabel: "Still needed"
    },
    house: {
      eyebrow: "The house", title: "314 m² for 10–12 guests",
      chips: ["5 bedrooms", "3+1 bathrooms", "Air conditioning", "Underfloor heating", "Wi‑Fi and TV", "2,500 m² plot", "Sea view"],
      gallery: { living: "Living room and dining table for 12", kitchen: "The kitchen", bath: "Master bedroom with en-suite", closet: "Walk-in closet" },
      roomsTitle: "Bedrooms",
      roomsIntro: "All rooms have air conditioning and mountain views. Rooms 1, 3, 4 and 5 have remote-controlled external roller shutters for full blackout.",
      rooms: [
        { name: "Master bedroom", meta: "Ground floor · walk-in closet · en-suite · pool view" },
        { name: "The extra room", meta: "Ground floor · shared bathroom · no shutters" },
        { name: "View with balcony", meta: "First floor · balcony · bathroom shared with room 4" },
        { name: "First-floor view", meta: "First floor · bathroom shared with room 3" },
        { name: "Mini master bedroom", meta: "First floor · en-suite · balcony · sea and mountain view" }
      ],
      roomWord: "Room",
      extraBeds: "Extra: 2 portable guest beds and 1 baby cot.",
      poolTitle: "Swimming pool",
      poolText: "Heated all year, about 40 m². Sun loungers and lounge area around the pool, with direct access from the living room and bedrooms.",
      poolDiagram: { size: "11 m × 3.5 m", alt: "The pool from the side: 11 metres long, 1.10 to 1.70 metres deep" },
      howTitle: "How the house works",
      howIntro: "Short guides to the house's equipment. The QR stickers around the house link straight here."
    },
    how: [
      { id: "pool", icon: "i-wave", title: "Pool heating", body: ["The pool is heated all year.", "Depth is 1.10 m at one end and 1.70 m at the other."], todo: "How the temperature is set, and pool rules" },
      { id: "aircondition", icon: "i-snow", title: "Air conditioning", body: ["All bedrooms have air conditioning.", "Keep windows and doors closed while it runs for the best cooling."], todo: "Where the remote is, and recommended temperature" },
      { id: "gulvvarme", icon: "i-sun", title: "Underfloor heating", body: ["Underfloor heating throughout the house, controlled by thermostats.", "The thermostats are set in advance."], todo: "How to turn it up or down" },
      { id: "persienner", icon: "i-blind", title: "Roller shutters", body: ["Rooms 1, 3, 4 and 5 have remote-controlled external roller shutters for full blackout.", "Room 2 has no shutters."], todo: "Where the switch or remote is" },
      { id: "wifi", icon: "i-wifi", title: "Wi‑Fi", body: ["Network: VillaMairena.", "Password: VillaMairena2027", "Wi‑Fi covers the whole house and the pool area."] },
      { id: "tv", icon: "i-tv", title: "TV", body: [], todo: "How to switch on, and available services" },
      { id: "kaffe", icon: "i-cup", title: "Coffee machine", body: [], todo: "Machine type and where capsules or beans are" },
      { id: "vask", icon: "i-wash", title: "Washer and dryer", body: ["The washing machine and tumble dryer are free to use."], todo: "Where they are, and detergent" },
      { id: "affald", icon: "i-bin", title: "Rubbish and recycling", body: ["In Spain rubbish is sorted into coloured containers by the road. There is no collection at the house, so please take the bags to the containers.", "Never put glass, bottles or fat down the toilet or kitchen sink."], bins: [["#e9c443", "Yellow", "Plastic, cans, milk and juice cartons, foil and trays"], ["#3b6fb6", "Blue", "Paper, cardboard and boxes (please flatten)"], ["#3f8a4e", "Green (round bell)", "Glass bottles and jars without lids"], ["#6b6b6b", "Grey or dark green", "General waste and food scraps in closed bags"], ["#8a5a2b", "Brown (if there is one)", "Food and other organic waste"]], todo: "Where the nearest containers are" },
      { id: "sikkerhedsudstyr", icon: "i-flame", title: "Fire extinguisher and first aid", body: ["There is a fire extinguisher and a first aid kit in the house.", "Both are under the stairs on the ground floor.", "In case of serious injury or fire: call 112."] },
      { id: "afrejse", icon: "i-key", title: "Before you leave", body: ["No cleaning needed. Final cleaning is included."], todo: "Where to leave the keys", checkTitle: "Departure checklist", check: ["Take your fresh food with you or throw it away. Salt, pepper, coffee, oil and similar basics can be left for the next guests", "Load the dishwasher and start it", "Take rubbish, bottles and cardboard to the bins", "Leave used towels together in the bathrooms", "Switch off air conditioning, lights and TV", "Close and lock all windows and terrace doors", "Clean the barbecue after use so it's ready for the next guests", "Check cupboards, drawers, the safe and sockets for forgotten items and chargers", "Check out by 10 am. Close the gate behind you"], bye: "Thank you for staying – safe travels home!", leaveToday: "You leave today", leaveTomorrow: "You leave tomorrow", leaveSee: "See the checklist before you go" }
    ],
    area: {
      eyebrow: "The area", title: "Guide to the area",
      intro: "Here is our guide to the area around the villa: beaches, shopping and restaurants, sport, culture and more. Tap an item with a triangle to open the list.",
      beachTitle: "The beaches",
      beachText: "Golden sand, clear water, chiringuitos, restaurants and beach clubs. The closest beach is about 8 minutes from the villa.",
      beaches: [["Las Chapas", "approx. 750 m of beach"], ["La Víbora", "approx. 850 m of beach"], ["Real de Zaragoza", "approx. 1.7 km of beach"]],
      dailyTitle: "Shopping and restaurants",
      daily: [
        { url: "https://www.ubereats.com/es", n: "Takeaway", d: "Delivery", s: "Uber Eats delivers to the villa. See \"Order food to the villa\" on the home screen." }
      ],
      dailyTodo: "Your favourite supermarket and bakery",
      expTitle: "Things to do", suggestion: "Suggestion",
      exp: [
        { key: "golf", n: "Golf", d: "5–35 min", s: "16 world-class golf courses." },
        { key: "padel", n: "Padel", d: "Within 15 min", s: "Padel courts in the area." },
        { key: "kultur", n: "Sights and culture", d: "20–25 min", s: "Museums, churches, old towns and historic sites." }
      ],
      golfTitle: "Golf courses nearby", golfIntro: "The 16 closest courses. Drive times are approximate. Tap Route for the exact distance in Google Maps.", golfHoles: "holes", golfRoute: "Route", golfWeb: "Website", golfMin: "min",
      golfNotes: { marbellagolf: "Being redeveloped as Higuerón Marbella Golf Resort", lacala: "La Cala has three 18-hole courses and a par-3 course" },
      padelIntro: "The 5 closest places with padel courts. Drive times are approximate. Book directly with the club.", padelCourts: "courts", padelBook: "Book a court", padelNotes: { light: "Floodlit for evening play" },
      beachSum: "The 19 closest beaches", beachSumD: "8–25 min", beachIntro: "Drive times are approximate. Tap Route for directions in Google Maps.", beachM: "m", beachTags: {"golden": "Golden sand", "dark": "Dark sand", "dunes": "Dunes (protected)", "nudist": "Nudist area", "port": "By the marina", "food": "Restaurants and chiringuitos", "kids": "Children's area", "long": "Long beach", "quiet": "Quieter"},
      shopSum: "Groceries", shopSumD: "8–20 min", shopIntro: "Drive times are approximate. Many supermarkets are closed or open shorter hours on Sundays, so check before you go.", shopHours: "Opening hours",
      shops: [{"n": "Carrefour Market Elviria", "area": "Elviria", "min": 8, "type": "Supermarket", "s": "Regular supermarket with fruit, vegetables, meat, fish and wine. The nearest big shop.", "q": "Carrefour Market Elviria, Marbella", "hours": "Mon–Sat 9:00–22:00", "url": "https://www.carrefour.es/tiendas-carrefour/supermercados/carrefour-market/elviria-marbella-s.aspx"}, {"n": "Mercadillo de Las Chapas", "area": "Parking Elviria", "min": 8, "type": "Market", "s": "Local Friday market with about 30 stalls: fruit and vegetables, clothes, bags and crafts.", "q": "Pinar de Elviria, 29604 Marbella", "hours": "Friday 9:00–14:00", "url": "https://mercadillos.org/es/marbella/mercadillo-las-chapas"}, {"n": "Elviria Centro", "area": "Elviria", "min": 8, "type": "Shops and services", "s": "Elviria's small centre with bakeries, pharmacy, banks, cafés and restaurants.", "q": "Centro Comercial Elviria, Marbella"}, {"n": "Mercadona", "area": "La Cala de Mijas", "min": 15, "type": "Supermarket", "s": "Spain's largest supermarket chain. Wide range and good prices.", "q": "Mercadona La Cala de Mijas", "hours": "Most days until 21:00"}, {"n": "Lidl", "area": "La Cala de Mijas", "min": 15, "type": "Discount", "s": "Low-cost supermarket with weekly offers.", "q": "Lidl La Cala de Mijas"}, {"n": "Aldi", "area": "La Cala de Mijas", "min": 15, "type": "Discount", "s": "Low-cost supermarket with the basics.", "q": "Aldi La Cala de Mijas"}, {"n": "Mercadillo de La Cala", "area": "La Cala de Mijas", "min": 15, "type": "Market", "s": "Large market with over 100 stalls: produce, local specialities, clothes and household goods. Arrive before 10:00 for the best produce.", "q": "Mercadillo La Cala de Mijas", "hours": "Wednesday and Saturday 9:00–14:00"}, {"n": "La Cañada", "area": "Marbella", "min": 20, "type": "Shopping centre", "s": "Large shopping centre with a hypermarket (Alcampo) and many well-known shops.", "q": "Centro Comercial La Cañada, Marbella"}],
      cultIntro: "Drive times are approximate and opening hours can change, so check before you go. Most places are free.", cults: [{"n": "Iglesia de la Encarnación", "area": "Ojén", "min": 20, "type": "Church", "s": "The village church from the 1400s with a fine Mudéjar wooden ceiling from the 1500–1600s.", "q": "Iglesia Nuestra Señora de la Encarnación, Ojén"}, {"n": "Museo del Molino y del Aguardiente", "area": "Ojén", "min": 20, "type": "Museum", "s": "18th-century water mill with original olive oil machinery. Upstairs: museum of Ojén's famous aguardiente brandy.", "q": "Museo del Molino, Calle Charcas 60, Ojén", "url": "https://sierradelasnieves.es/en/?p=6605"}, {"n": "Casco Antiguo", "area": "Marbella", "min": 20, "type": "Old town", "s": "Marbella's white old town with Plaza de los Naranjos, narrow streets and the Iglesia de la Encarnación.", "q": "Plaza de los Naranjos, Marbella", "hours": "Always open"}, {"n": "Museo del Grabado Español Contemporáneo", "area": "Marbella", "min": 20, "type": "Art museum", "s": "Spain's first museum of printmaking, about 2,000 works incl. Picasso, Miró and Dalí, in a 17th-century hospital. Free.", "q": "Museo del Grabado Español Contemporáneo, Marbella", "hours": "Mon–Sat 10–20, Sun 10–14"}, {"n": "Colección Arqueológica Municipal", "area": "Marbella", "min": 20, "type": "Museum", "s": "Archaeological finds from the area, incl. Roman villas, in a 16th-century building. Free.", "q": "Plaza Altamirano, Marbella", "hours": "Mon–Fri 9–14"}, {"n": "Cortijo Miraflores", "area": "Marbella", "min": 20, "type": "Cultural centre", "s": "Historic farmhouse with an olive oil museum and archaeology exhibitions. Free.", "q": "Cortijo Miraflores, Marbella", "hours": "Daily 9–20:30"}, {"n": "Museo Ralli", "area": "Golden Mile, Marbella", "min": 25, "type": "Art museum", "s": "One of Europe's key collections of Latin American art, 50 m from the beach. Free.", "q": "Museo Ralli, Marbella", "hours": "Tue–Fri 10–17, Sat 10–15 (closed 21 Dec–14 Feb)", "url": "https://museoralli.es/en/museum-ralli-and-its-surroundings/"}, {"n": "Villa Romana de Río Verde", "area": "Marbella", "min": 25, "type": "Roman site", "s": "Roman villa from the 1st–3rd century with unusual black-and-white mosaics. Free.", "q": "Villa Romana de Río Verde, Marbella", "hours": "Fri–Sun 10:30–13:30", "url": "https://www.historyhit.com/locations/rio-verde-roman-villa/"}, {"n": "Mijas Pueblo", "area": "Mijas", "min": 25, "type": "White village", "s": "Mountain village with churches, the Virgen de la Peña chapel, an oval bullring from 1900 and a miniature museum.", "q": "Mijas Pueblo"}, {"n": "Castillo Sohail", "area": "Fuengirola", "min": 25, "type": "Castle", "s": "12th-century Moorish castle on the coast with great views. Free.", "q": "Castillo Sohail, Fuengirola", "hours": "Tue–Fri 10–14, weekends 10–18"}],
      restSum: "Restaurants", restSumD: "3–30 min", restIntro: "59 restaurants from La Mairena down along the coast. Drive times are approximate. Booking ahead is a good idea, especially in summer.", rests: [{"n": "Kudu Bar", "area": "La Mairena", "min": 3, "type": "International", "s": "Popular spot in La Mairena with a terrace and great views. Known for curry, salmon and ribs. Book ahead.", "q": "Kudu Bar, La Mairena, Ojén", "price": "€€", "url": "https://thekudubar.com"}, {"n": "El Soto de Marbella", "area": "La Mairena", "min": 5, "type": "Bar and restaurant", "s": "Bar and restaurant by the El Soto golf course. Open to everyone, with live music during the year.", "q": "El Soto de Marbella club house, Ojén"}, {"n": "El Lago", "area": "Elviria Hills", "min": 10, "type": "Fine dining", "s": "Fine dining by a lake in Elviria Hills using Andalusian produce. Has held a Michelin star.", "q": "Restaurante El Lago, Elviria, Marbella"}, {"n": "Ombú", "area": "Don Carlos Resort, Elviria", "min": 10, "type": "Mediterranean", "s": "Restaurant in tropical gardens at the Don Carlos Resort.", "q": "Ombú, Don Carlos Resort, Marbella"}, {"n": "La Scala Marbella", "area": "Elviria", "min": 10, "type": "Italian", "s": "Highly rated Italian restaurant.", "q": "La Scala Marbella, Elviria", "price": "€€€€"}, {"n": "Nikki Beach Marbella", "area": "Elviria", "min": 10, "type": "Beach club", "s": "Famous all-white beach club with music and an international crowd.", "q": "Nikki Beach Marbella", "price": "€€€€"}, {"n": "The Beach House", "area": "Elviria", "min": 10, "type": "Mediterranean", "s": "Beachfront restaurant with Mediterranean food and sea views.", "q": "The Beach House Marbella, Elviria", "price": "€€–€€€"}, {"n": "La Plage Casanis", "area": "Elviria", "min": 10, "type": "Beach club", "s": "Elegant beach club with Mediterranean cuisine.", "q": "La Plage Casanis, Marbella"}, {"n": "Chiringuito Tony's", "area": "Elviria", "min": 10, "type": "Seafood", "s": "Very popular beach chiringuito serving seafood.", "q": "Chiringuito Tonys, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Restaurante Merendero Cristina", "area": "Elviria", "min": 10, "type": "Seafood", "s": "Classic beach restaurant with fish and seafood.", "q": "Merendero Cristina, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Alma de Papagayo", "area": "Elviria", "min": 10, "type": "International", "s": "Highly rated restaurant with international cuisine.", "q": "Alma de Papagayo, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Zumaque", "area": "Elviria", "min": 10, "type": "Steakhouse and seafood", "s": "Meat and fish, highly rated by guests.", "q": "Zumaque, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Mini India Elviria", "area": "Elviria", "min": 10, "type": "Indian", "s": "Indian restaurant, very popular with visitors.", "q": "Mini India Elviria, Marbella", "price": "€€–€€€"}, {"n": "Nosso Summer Club", "area": "Las Chapas", "min": 12, "type": "Beach club", "s": "Stylish beach club on Las Chapas beach with Asian-Mediterranean food.", "q": "Nosso Summer Club, Las Chapas, Marbella"}, {"n": "Siroko Beach", "area": "Las Chapas", "min": 12, "type": "Beach club", "s": "Beach restaurant and lounge with sunbeds and music.", "q": "Siroko Beach, Las Chapas, Marbella"}, {"n": "Simbad", "area": "Marbesa", "min": 12, "type": "Seafood", "s": "Relaxed beach bar with espetos (grilled sardines) and a good wine list.", "q": "Simbad Restaurant Beach Bar, Marbesa, Marbella"}, {"n": "Andy's Beach", "area": "Cabopino", "min": 12, "type": "Seafood", "s": "Restaurant right on the sand with seafood and sea views.", "q": "Andy's Beach, Cabopino, Marbella"}, {"n": "Mesón Lorente", "area": "Ojén", "min": 20, "type": "Andalusian", "s": "Andalusian food in Ojén with generous portions. Known for its fish stew.", "q": "Mesón Lorente, Ojén"}, {"n": "El Fogón de Flore", "area": "Ojén", "min": 20, "type": "Spanish and European", "s": "Hilltop restaurant in Ojén with valley views.", "q": "El Fogón de Flore, Ojén"}, {"n": "El Refugio de Juanar", "area": "Sierra Blanca, Ojén", "min": 30, "type": "Andalusian", "s": "Cosy mountain restaurant with homely Andalusian food. A scenic drive up into the hills.", "q": "El Refugio de Juanar, Ojén"}]
    },
    contact: {
      report: {"what": "What is broken?", "chooseItem": "Choose item", "otherItem": "Other / not on the list", "loading": "Loading rooms …", "title": "Report a problem or suggest an improvement", "intro": "Has something broken, or do you have an idea for how the house could be better? Tell us here, ideally with a photo. It goes straight to the owners.", "issue": "Something is broken", "idea": "Suggestion", "where": "Where?", "text": "Describe it briefly", "photo": "Take or choose a photo", "photoAdded": "Photo added", "name": "Name of the person who booked", "send": "Send", "sending": "Sending …", "thanks": "Thank you! We have received your message and will get back to you if needed.", "error": "The message was not sent. Please try again or call us.", "empty": "Add a short description or a photo.", "urgent": "If it is urgent, call us on +45 51 59 30 50.", "choose": "Choose a place", "inside": "Inside the house", "outside": "Outdoors", "nameReq": "Please enter the name of the person who booked the stay.", "roomsIn": ["Room 1 (master bedroom)", "Room 2", "Room 3", "Room 4", "Room 5", "Bathroom", "Guest toilet", "Walk-in closet", "Kitchen", "Living and dining room", "Hallway and stairs", "Washer and dryer"], "roomsOut": ["Pool", "Terrace and sun loungers", "Balcony", "Garden", "Driveway and gate", "Parking"], "other": "Other"},
      eyebrow: "Contact", title: "Who to call",
      sos: "Emergency: police, ambulance, fire",
      ownersTitle: "The owners",
      ownersText: "Pernille, Jens, Christina and Thomas. We answer between 08:00 and 23:00, often within a few hours.",
      phone: "Phone", email: "Email",
      localTitle: "On site",
      local: [
        { who: "Local host / property manager", what: "Keys, gate, anything practical", todo: "Name and number" },
        { who: "Pool service", what: "If something is wrong with the pool", todo: "Name and number" },
        { who: "Electrician / plumber", what: "Power, water, air conditioning", todo: "Name and number" },
        { who: "Cleaning", what: "Extra cleaning during your stay", todo: "Name and number" }
      ],
      healthTitle: "Health",
      health: [{"who": "Hospital Universitario Costa del Sol", "tag": "24-hour A&E", "what": "Public hospital between Elviria and Marbella. You can use your EHIC here.", "addr": "Autovía A-7, km 187, Marbella", "tel": "+34 951 976 669", "min": 15, "q": "Hospital Universitario Costa del Sol, Marbella"}, {"who": "Hospital Quirónsalud Marbella", "tag": "Private · 24-hour A&E", "what": "Private hospital in Marbella with English-speaking staff. Travel insurance or payment required.", "addr": "Avenida Severo Ochoa 22, Marbella", "tel": "+34 952 774 200", "min": 20, "q": "Hospital Quirónsalud Marbella"}, {"who": "Consultorio Las Chapas", "tag": "Doctor", "what": "Public health centre near the house for general medical care. Bring your EHIC.", "addr": "Calle Pinsapo s/n, Las Chapas, Marbella", "tel": "+34 951 704 027", "min": 10, "q": "Consultorio Las Chapas, Calle Pinsapo, Marbella"}, {"who": "Salud Responde", "tag": "Health line", "what": "Andalusia's public health line. Call for advice or to book a doctor's appointment.", "tel": "+34 955 545 060"}, {"who": "Farmacia Elviria", "tag": "Pharmacy", "what": "The nearest pharmacy, in Elviria. Pharmacists also advise on minor illnesses.", "addr": "Avenida de las Cumbres 4, Elviria, Marbella", "tel": "+34 952 831 457", "min": 8, "q": "Farmacia Elviria, Avenida de las Cumbres 4, Marbella"}, {"who": "Duty pharmacy (farmacia de guardia)", "tag": "Evenings, nights and holidays", "what": "Pharmacies take turns to be on duty. The nearest duty pharmacy is posted on every pharmacy door, or find it on the map.", "search": "farmacia de guardia Marbella"}], healthIntro: "In a life-threatening emergency: call 112. Bring your European Health Insurance Card (EHIC) and travel insurance details.", hCall: "Call", hRoute: "Route", hFind: "Find on map"
    },
    safety: {
      title: "Fire and safety",
      intro: "The villa borders the forest. Wildfire is the biggest risk in the area, especially in summer.",
      seasonLabel: "1 June – 15 October",
      season: "In Andalusia, barbecues, campfires and open flames are prohibited in forest areas and within 400 metres of forest. This also applies at the villa.",
      rules: [
        "Never throw cigarette ends into nature. Use an ashtray.",
        "Do not park on dry grass. A hot exhaust can set it alight.",
        "No fireworks or sky lanterns."
      ],
      houseRuleTodo: "House rules for barbecues (e.g. whether a gas grill on the terrace is allowed)",
      fireTitle: "If you see smoke or fire",
      fire: [
        "Call 112 immediately and give the address: Calle Navarra 5, La Mairena.",
        "Follow instructions from police, fire service and Guardia Civil.",
        "The authorities can send alerts directly to your phone (ES-Alert). Follow them."
      ],
      evacTodo: "Evacuation route and meeting point",
      ext: "The fire extinguisher and first aid kit are under the stairs on the ground floor."
    }
  },

  es: {
    langName: "Español",
    ui: {
      tabs: { hjem: "Inicio", ankomst: "Llegada", huset: "La casa", omraadet: "La zona", kontakt: "Contacto" },
      todo: "Pendiente", copy: "Copiar", copied: "Copiado", selected: "Seleccionado. Cópialo manualmente",
      copyAddress: "Copiar dirección", openMaps: "Abrir en Google Maps", language: "Idioma"
    },
    weather: {
      title: "El tiempo en La Mairena", loading: "Cargando previsión …", feels: "sensación", wind: "viento", kmh: "km/h",
      today: "Hoy", uv: "UV", sun: "Sol", sea: "Mar en Elviria", sample: "Ejemplo · en directo en la app", updated: "Actualizado",
      kinds: { clear: "Despejado", mostly: "Mayormente despejado", partly: "Parcialmente nublado", overcast: "Cubierto", fog: "Niebla", rain: "Lluvia", showers: "Chubascos", storm: "Tormenta", cloudy: "Nublado" }
    },
    home: {
      eyebrow: "La Mairena · Ojén · Costa del Sol",
      title: "Bienvenidos a VillaMairena",
      sub: "A 400 metros sobre el mar, a 8 minutos de la playa de Elviria.",
      gate: "Código del portón", gateNote: "Os lo enviamos en el mensaje antes de la llegada",
      wifi: "Wi‑Fi", wifiPassLabel: "Contraseña",
      checkin: "Entrada", checkout: "Salida",
      fireBanner: { title: "Peligro alto de incendios del 1 de junio al 15 de octubre", body: "Prohibidas las barbacoas, hogueras y el fuego abierto en este periodo. Más información en Contacto.", link: "Incendios y seguridad" },
      food: {
        title: "Pedir comida a la villa",
        body: "Uber Eats entrega en VillaMairena. Usa la dirección de abajo y pega la nota para el repartidor para que encuentre la puerta.",
        open: "Abrir Uber Eats", note: "Nota para el repartidor", copyNote: "Copiar nota"
      },
      importantTitle: "Lo más importante durante la estancia",
      important: [
        { icon: "i-flame", t: "Prohibido fumar dentro de la casa", s: "Se puede fumar fuera, respetando la naturaleza que rodea la casa." },
        { icon: "i-sun", t: "Suelo radiante y aire acondicionado", s: "Los termostatos ya están ajustados. Todos los dormitorios tienen aire acondicionado." },
        { icon: "i-home", t: "No tenéis que limpiar", s: "La limpieza final la hace un equipo profesional después de vuestra salida." }
      ],
      sosLabel: "Emergencias", sosText: "Número europeo de emergencias. Funciona en toda España, incluso sin tarjeta SIM."
    },
    arrival: {
      eyebrow: "Llegada", title: "Cómo llegar a la villa", addressLabel: "Dirección",
      steps: [
        { t: "Desde el aeropuerto de Málaga", d: "Conducid hacia Marbella por la costa. El trayecto dura unos 45 minutos.", route: "airport" },
        { t: "Subida a La Mairena", d: "Desde la costa en Elviria se sube a la montaña. Son unos 8 minutos.", todo: "Indicaciones y referencias" },
        { t: "En la puerta", d: "La parcela tiene puerta con interfono y cámara. Introducid el código para abrir.", todo: "Dónde está el teclado" },
        { t: "Aparcamiento", d: "Aparcamiento privado para 4 coches en la parcela." },
        { t: "Entrar en la casa", todo: "Caja de llaves o cerradura con código" }
      ],
      missing: "Fotos de la puerta y el acceso facilitan mucho la llegada a quienes llegan de noche.",
      missingLabel: "Falta"
    },
    house: {
      eyebrow: "La casa", title: "314 m² para 10–12 huéspedes",
      chips: ["5 dormitorios", "3+1 baños", "Aire acondicionado", "Suelo radiante", "Wi‑Fi y TV", "Parcela de 2.500 m²", "Vistas al mar"],
      gallery: { living: "Salón y mesa de comedor para 12", kitchen: "La cocina", bath: "Dormitorio principal con baño", closet: "Vestidor" },
      roomsTitle: "Dormitorios",
      roomsIntro: "Todos los dormitorios tienen aire acondicionado y vistas a la montaña. Los dormitorios 1, 3, 4 y 5 tienen persianas exteriores con mando para oscurecer del todo.",
      rooms: [
        { name: "Dormitorio principal", meta: "Planta baja · vestidor · baño propio · vistas a la piscina" },
        { name: "La habitación extra", meta: "Planta baja · baño compartido · sin persianas" },
        { name: "Vistas con balcón", meta: "Primera planta · balcón · baño compartido con el dormitorio 4" },
        { name: "Vistas desde la primera planta", meta: "Primera planta · baño compartido con el dormitorio 3" },
        { name: "Mini suite", meta: "Primera planta · baño propio · balcón · vistas al mar y la montaña" }
      ],
      roomWord: "Dormitorio",
      extraBeds: "Extra: 2 camas supletorias y 1 cuna.",
      poolTitle: "Piscina",
      poolText: "Climatizada todo el año, unos 40 m². Tumbonas y zona lounge alrededor, con acceso directo desde el salón y los dormitorios.",
      poolDiagram: { size: "11 m × 3,5 m", alt: "La piscina de perfil: 11 metros de largo, de 1,10 a 1,70 metros de profundidad" },
      howTitle: "Cómo funciona la casa",
      howIntro: "Guías breves de las instalaciones de la casa. Los códigos QR de la casa llevan directamente aquí."
    },
    how: [
      { id: "pool", icon: "i-wave", title: "Climatización de la piscina", body: ["La piscina está climatizada todo el año.", "La profundidad es de 1,10 m en un extremo y 1,70 m en el otro."], todo: "Cómo se ajusta la temperatura y normas de la piscina" },
      { id: "aircondition", icon: "i-snow", title: "Aire acondicionado", body: ["Todos los dormitorios tienen aire acondicionado.", "Mantened puertas y ventanas cerradas mientras funciona para que enfríe mejor."], todo: "Dónde está el mando y temperatura recomendada" },
      { id: "gulvvarme", icon: "i-sun", title: "Suelo radiante", body: ["Suelo radiante en toda la casa, con termostatos.", "Los termostatos ya están ajustados."], todo: "Cómo subir o bajar la temperatura" },
      { id: "persienner", icon: "i-blind", title: "Persianas", body: ["Los dormitorios 1, 3, 4 y 5 tienen persianas exteriores con mando para oscurecer del todo.", "El dormitorio 2 no tiene persianas."], todo: "Dónde está el interruptor o el mando" },
      { id: "wifi", icon: "i-wifi", title: "Wi‑Fi", body: ["Red: VillaMairena.", "Contraseña: VillaMairena2027", "Hay Wi‑Fi en toda la casa y en la zona de la piscina."] },
      { id: "tv", icon: "i-tv", title: "Televisión", body: [], todo: "Cómo encenderla y qué servicios hay" },
      { id: "kaffe", icon: "i-cup", title: "Cafetera", body: [], todo: "Tipo de cafetera y dónde están las cápsulas o el café" },
      { id: "vask", icon: "i-wash", title: "Lavadora y secadora", body: ["La lavadora y la secadora son de libre uso."], todo: "Dónde están y dónde está el detergente" },
      { id: "affald", icon: "i-bin", title: "Basura y reciclaje", body: ["En España la basura se separa en contenedores de colores junto a la carretera. No hay recogida en la casa, así que llevad las bolsas a los contenedores.", "No tiréis nunca vidrio, botellas ni grasa por el inodoro o el fregadero."], bins: [["#e9c443", "Amarillo", "Plásticos, latas, briks, papel de aluminio y bandejas"], ["#3b6fb6", "Azul", "Papel, cartón y cajas (plegadas, por favor)"], ["#3f8a4e", "Verde (iglú)", "Botellas y tarros de vidrio sin tapa"], ["#6b6b6b", "Gris o verde oscuro", "Resto y restos de comida en bolsas cerradas"], ["#8a5a2b", "Marrón (si lo hay)", "Residuos orgánicos"]], todo: "Dónde están los contenedores más cercanos" },
      { id: "sikkerhedsudstyr", icon: "i-flame", title: "Extintor y botiquín", body: ["En la casa hay un extintor y un botiquín de primeros auxilios.", "Ambos están debajo de la escalera en la planta baja.", "En caso de lesión grave o incendio: llamad al 112."] },
      { id: "afrejse", icon: "i-key", title: "Antes de salir", body: ["No tenéis que limpiar. La limpieza final está incluida."], todo: "Dónde dejar las llaves", checkTitle: "Lista de salida", check: ["Llevaos la comida fresca o tiradla. La sal, pimienta, café, aceite y básicos similares se pueden dejar para los próximos huéspedes", "Cargad el lavavajillas y ponedlo en marcha", "Llevad la basura, botellas y cartón a los contenedores", "Dejad las toallas usadas juntas en los baños", "Apagad el aire acondicionado, las luces y la TV", "Cerrad con llave todas las ventanas y puertas de la terraza", "Limpiad la barbacoa después de usarla para que esté lista para los próximos huéspedes", "Revisad armarios, cajones, la caja fuerte y enchufes por si olvidáis algo o cargadores", "Salida antes de las 10:00. Cerrad la verja al salir"], bye: "¡Gracias por la visita y buen viaje!", leaveToday: "Os vais hoy", leaveTomorrow: "Os vais mañana", leaveSee: "Mirad la lista antes de salir" }
    ],
    area: {
      eyebrow: "La zona", title: "Guía de la zona",
      intro: "Esta es nuestra guía de la zona alrededor de la villa: playas, compras y restaurantes, deporte, cultura y mucho más. Pulsa un apartado con triángulo para abrir la lista.",
      beachTitle: "Las playas",
      beachText: "Arena dorada, agua clara, chiringuitos, restaurantes y beach clubs. La playa más cercana está a unos 8 minutos de la villa.",
      beaches: [["Las Chapas", "aprox. 750 m de playa"], ["La Víbora", "aprox. 850 m de playa"], ["Real de Zaragoza", "aprox. 1,7 km de playa"]],
      dailyTitle: "Compras y restaurantes",
      daily: [
        { url: "https://www.ubereats.com/es", n: "Comida a domicilio", d: "Entrega", s: "Uber Eats entrega en la villa. Ver \"Pedir comida a la villa\" en Inicio." }
      ],
      dailyTodo: "Vuestro supermercado y panadería favoritos",
      expTitle: "Qué hacer", suggestion: "Sugerencia",
      exp: [
        { key: "golf", n: "Golf", d: "5–35 min", s: "16 campos de golf de primer nivel." },
        { key: "padel", n: "Pádel", d: "A menos de 15 min", s: "Pistas de pádel en la zona." },
        { key: "kultur", n: "Monumentos y cultura", d: "20–25 min", s: "Museos, iglesias, cascos antiguos y lugares históricos." }
      ],
      golfTitle: "Campos de golf cercanos", golfIntro: "Los 16 campos más cercanos. Los tiempos son aproximados. Pulsa Ruta para ver la distancia exacta en Google Maps.", golfHoles: "hoyos", golfRoute: "Ruta", golfWeb: "Web", golfMin: "min",
      golfNotes: { marbellagolf: "En transformación como Higuerón Marbella Golf Resort", lacala: "La Cala tiene tres campos de 18 hoyos y uno de par 3" },
      padelIntro: "Los 5 lugares más cercanos con pistas de pádel. Los tiempos son aproximados. Reserva directamente con el club.", padelCourts: "pistas", padelBook: "Reservar pista", padelNotes: { light: "Con luz para jugar de noche" },
      beachSum: "Las 19 playas más cercanas", beachSumD: "8–25 min", beachIntro: "Los tiempos son aproximados. Pulsa Ruta para ver el camino en Google Maps.", beachM: "m", beachTags: {"golden": "Arena dorada", "dark": "Arena oscura", "dunes": "Dunas (monumento natural)", "nudist": "Zona nudista", "port": "Junto al puerto deportivo", "food": "Restaurantes y chiringuitos", "kids": "Zona infantil", "long": "Playa larga", "quiet": "Más tranquila"},
      shopSum: "Alimentación", shopSumD: "8–20 min", shopIntro: "Los tiempos son aproximados. Muchos supermercados cierran o abren menos horas los domingos; conviene comprobarlo antes.", shopHours: "Horario",
      shops: [{"n": "Carrefour Market Elviria", "area": "Elviria", "min": 8, "type": "Supermercado", "s": "Supermercado con fruta, verdura, carne, pescado y vino. La compra grande más cercana.", "q": "Carrefour Market Elviria, Marbella", "hours": "Lun–sáb 9:00–22:00", "url": "https://www.carrefour.es/tiendas-carrefour/supermercados/carrefour-market/elviria-marbella-s.aspx"}, {"n": "Mercadillo de Las Chapas", "area": "Parking Elviria", "min": 8, "type": "Mercadillo", "s": "Mercadillo local de los viernes con unos 30 puestos: fruta y verdura, ropa, bolsos y artesanía.", "q": "Pinar de Elviria, 29604 Marbella", "hours": "Viernes 9:00–14:00", "url": "https://mercadillos.org/es/marbella/mercadillo-las-chapas"}, {"n": "Elviria Centro", "area": "Elviria", "min": 8, "type": "Tiendas y servicios", "s": "El pequeño centro de Elviria con panaderías, farmacia, bancos, cafeterías y restaurantes.", "q": "Centro Comercial Elviria, Marbella"}, {"n": "Mercadona", "area": "La Cala de Mijas", "min": 15, "type": "Supermercado", "s": "La mayor cadena de supermercados de España. Gran surtido y buenos precios.", "q": "Mercadona La Cala de Mijas", "hours": "La mayoría de días hasta las 21:00"}, {"n": "Lidl", "area": "La Cala de Mijas", "min": 15, "type": "Descuento", "s": "Supermercado económico con ofertas semanales.", "q": "Lidl La Cala de Mijas"}, {"n": "Aldi", "area": "La Cala de Mijas", "min": 15, "type": "Descuento", "s": "Supermercado económico con lo básico.", "q": "Aldi La Cala de Mijas"}, {"n": "Mercadillo de La Cala", "area": "La Cala de Mijas", "min": 15, "type": "Mercadillo", "s": "Gran mercadillo con más de 100 puestos: productos frescos, especialidades locales, ropa y hogar. Mejor antes de las 10:00.", "q": "Mercadillo La Cala de Mijas", "hours": "Miércoles y sábado 9:00–14:00"}, {"n": "La Cañada", "area": "Marbella", "min": 20, "type": "Centro comercial", "s": "Gran centro comercial con hipermercado (Alcampo) y muchas tiendas conocidas.", "q": "Centro Comercial La Cañada, Marbella"}],
      cultIntro: "Los tiempos son aproximados y los horarios pueden cambiar; conviene comprobarlos antes. La mayoría son gratuitos.", cults: [{"n": "Iglesia de la Encarnación", "area": "Ojén", "min": 20, "type": "Iglesia", "s": "Iglesia del pueblo del siglo XV con un bello artesonado mudéjar de los siglos XVI–XVII.", "q": "Iglesia Nuestra Señora de la Encarnación, Ojén"}, {"n": "Museo del Molino y del Aguardiente", "area": "Ojén", "min": 20, "type": "Museo", "s": "Molino de agua del siglo XVIII con la maquinaria original de aceite. Arriba: museo del famoso aguardiente de Ojén.", "q": "Museo del Molino, Calle Charcas 60, Ojén", "url": "https://sierradelasnieves.es/en/?p=6605"}, {"n": "Casco Antiguo", "area": "Marbella", "min": 20, "type": "Casco antiguo", "s": "El casco antiguo blanco de Marbella con la Plaza de los Naranjos, calles estrechas y la Iglesia de la Encarnación.", "q": "Plaza de los Naranjos, Marbella", "hours": "Siempre abierto"}, {"n": "Museo del Grabado Español Contemporáneo", "area": "Marbella", "min": 20, "type": "Museo de arte", "s": "Primer museo de grabado de España, unas 2.000 obras de Picasso, Miró y Dalí, entre otros, en un hospital del siglo XVII. Gratis.", "q": "Museo del Grabado Español Contemporáneo, Marbella", "hours": "Lun–sáb 10–20, dom 10–14"}, {"n": "Colección Arqueológica Municipal", "area": "Marbella", "min": 20, "type": "Museo", "s": "Hallazgos arqueológicos de la zona, como villas romanas, en un edificio del siglo XVI. Gratis.", "q": "Plaza Altamirano, Marbella", "hours": "Lun–vie 9–14"}, {"n": "Cortijo Miraflores", "area": "Marbella", "min": 20, "type": "Centro cultural", "s": "Cortijo histórico con museo del aceite y exposiciones de arqueología. Gratis.", "q": "Cortijo Miraflores, Marbella", "hours": "Todos los días 9–20:30"}, {"n": "Museo Ralli", "area": "Golden Mile, Marbella", "min": 25, "type": "Museo de arte", "s": "Una de las colecciones de arte latinoamericano más importantes de Europa, a 50 m de la playa. Gratis.", "q": "Museo Ralli, Marbella", "hours": "Mar–vie 10–17, sáb 10–15 (cerrado 21/12–14/2)", "url": "https://museoralli.es/en/museum-ralli-and-its-surroundings/"}, {"n": "Villa Romana de Río Verde", "area": "Marbella", "min": 25, "type": "Yacimiento romano", "s": "Villa romana de los siglos I–III con curiosos mosaicos en blanco y negro. Gratis.", "q": "Villa Romana de Río Verde, Marbella", "hours": "Vie–dom 10:30–13:30", "url": "https://www.historyhit.com/locations/rio-verde-roman-villa/"}, {"n": "Mijas Pueblo", "area": "Mijas", "min": 25, "type": "Pueblo blanco", "s": "Pueblo de montaña con iglesias, la ermita de la Virgen de la Peña, una plaza de toros oval de 1900 y un museo de miniaturas.", "q": "Mijas Pueblo"}, {"n": "Castillo Sohail", "area": "Fuengirola", "min": 25, "type": "Castillo", "s": "Castillo andalusí del siglo XII junto al mar con grandes vistas. Gratis.", "q": "Castillo Sohail, Fuengirola", "hours": "Mar–vie 10–14, fin de semana 10–18"}],
      restSum: "Restaurantes", restSumD: "3–30 min", restIntro: "59 restaurantes desde La Mairena y a lo largo de la costa. Los tiempos son aproximados. Conviene reservar, sobre todo en verano.", rests: [{"n": "Kudu Bar", "area": "La Mairena", "min": 3, "type": "Internacional", "s": "Sitio muy popular en La Mairena con terraza y grandes vistas. Famoso por el curry, el salmón y las costillas. Mejor reservar.", "q": "Kudu Bar, La Mairena, Ojén", "price": "€€", "url": "https://thekudubar.com"}, {"n": "El Soto de Marbella", "area": "La Mairena", "min": 5, "type": "Bar y restaurante", "s": "Bar y restaurante junto al golf de El Soto. Abierto a todos, con música en directo durante el año.", "q": "El Soto de Marbella club house, Ojén"}, {"n": "El Lago", "area": "Elviria Hills", "min": 10, "type": "Alta cocina", "s": "Alta cocina junto a un lago en Elviria Hills con producto andaluz. Ha tenido estrella Michelin.", "q": "Restaurante El Lago, Elviria, Marbella"}, {"n": "Ombú", "area": "Don Carlos Resort, Elviria", "min": 10, "type": "Mediterránea", "s": "Restaurante en jardines tropicales del Don Carlos Resort.", "q": "Ombú, Don Carlos Resort, Marbella"}, {"n": "La Scala Marbella", "area": "Elviria", "min": 10, "type": "Italiana", "s": "Restaurante italiano muy bien valorado.", "q": "La Scala Marbella, Elviria", "price": "€€€€"}, {"n": "Nikki Beach Marbella", "area": "Elviria", "min": 10, "type": "Beach club", "s": "Conocido beach club en blanco con música y ambiente internacional.", "q": "Nikki Beach Marbella", "price": "€€€€"}, {"n": "The Beach House", "area": "Elviria", "min": 10, "type": "Mediterránea", "s": "Restaurante en la playa con cocina mediterránea y vistas al mar.", "q": "The Beach House Marbella, Elviria", "price": "€€–€€€"}, {"n": "La Plage Casanis", "area": "Elviria", "min": 10, "type": "Beach club", "s": "Elegante beach club con cocina mediterránea.", "q": "La Plage Casanis, Marbella"}, {"n": "Chiringuito Tony's", "area": "Elviria", "min": 10, "type": "Pescado y marisco", "s": "Chiringuito muy popular en la playa con pescado y marisco.", "q": "Chiringuito Tonys, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Restaurante Merendero Cristina", "area": "Elviria", "min": 10, "type": "Pescado y marisco", "s": "Clásico restaurante de playa con pescado y marisco.", "q": "Merendero Cristina, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Alma de Papagayo", "area": "Elviria", "min": 10, "type": "Internacional", "s": "Restaurante de cocina internacional muy bien valorado.", "q": "Alma de Papagayo, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Zumaque", "area": "Elviria", "min": 10, "type": "Carnes y pescado", "s": "Carne y pescado, muy bien valorado.", "q": "Zumaque, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Mini India Elviria", "area": "Elviria", "min": 10, "type": "India", "s": "Restaurante indio muy popular.", "q": "Mini India Elviria, Marbella", "price": "€€–€€€"}, {"n": "Nosso Summer Club", "area": "Las Chapas", "min": 12, "type": "Beach club", "s": "Beach club con estilo en la playa de Las Chapas, cocina asiático-mediterránea.", "q": "Nosso Summer Club, Las Chapas, Marbella"}, {"n": "Siroko Beach", "area": "Las Chapas", "min": 12, "type": "Beach club", "s": "Restaurante de playa y lounge con tumbonas y música.", "q": "Siroko Beach, Las Chapas, Marbella"}, {"n": "Simbad", "area": "Marbesa", "min": 12, "type": "Pescado y marisco", "s": "Chiringuito relajado con espetos y buena carta de vinos.", "q": "Simbad Restaurant Beach Bar, Marbesa, Marbella"}, {"n": "Andy's Beach", "area": "Cabopino", "min": 12, "type": "Pescado y marisco", "s": "Restaurante sobre la arena con pescado y vistas al mar.", "q": "Andy's Beach, Cabopino, Marbella"}, {"n": "Mesón Lorente", "area": "Ojén", "min": 20, "type": "Andaluza", "s": "Cocina andaluza en Ojén con raciones generosas. Famoso por su guiso de pescado.", "q": "Mesón Lorente, Ojén"}, {"n": "El Fogón de Flore", "area": "Ojén", "min": 20, "type": "Española y europea", "s": "Restaurante en lo alto de Ojén con vistas al valle.", "q": "El Fogón de Flore, Ojén"}, {"n": "El Refugio de Juanar", "area": "Sierra Blanca, Ojén", "min": 30, "type": "Andaluza", "s": "Acogedor restaurante de montaña con cocina andaluza casera. Bonita subida a la sierra.", "q": "El Refugio de Juanar, Ojén"}]
    },
    contact: {
      report: {"what": "¿Qué se ha roto?", "chooseItem": "Elige el objeto", "otherItem": "Otro / no está en la lista", "loading": "Cargando estancias …", "title": "Avisar de una avería o hacer una sugerencia", "intro": "¿Se ha roto algo o tenéis una idea para mejorar la casa? Escribidnos aquí, si podéis con una foto. Llega directamente a los propietarios.", "issue": "Algo se ha roto", "idea": "Sugerencia de mejora", "where": "¿Dónde?", "text": "Descríbelo brevemente", "photo": "Hacer o elegir una foto", "photoAdded": "Foto añadida", "name": "Nombre de quien hizo la reserva", "send": "Enviar", "sending": "Enviando …", "thanks": "¡Gracias! Hemos recibido vuestro mensaje y os responderemos si hace falta.", "error": "El mensaje no se ha enviado. Inténtalo de nuevo o llámanos.", "empty": "Escribe una breve descripción o añade una foto.", "urgent": "Si es urgente, llamadnos al +45 51 59 30 50.", "choose": "Elige un lugar", "inside": "Dentro de la casa", "outside": "Exterior", "nameReq": "Escribe el nombre de quien hizo la reserva.", "roomsIn": ["Dormitorio 1 (principal)", "Dormitorio 2", "Dormitorio 3", "Dormitorio 4", "Dormitorio 5", "Baño", "Aseo de invitados", "Vestidor", "Cocina", "Salón y comedor", "Pasillo y escalera", "Lavadora y secadora"], "roomsOut": ["Piscina", "Terraza y tumbonas", "Balcón", "Jardín", "Entrada y puerta", "Aparcamiento"], "other": "Otro"},
      eyebrow: "Contacto", title: "A quién llamar",
      sos: "Urgencias: policía, ambulancia, bomberos",
      ownersTitle: "Los propietarios",
      ownersText: "Pernille, Jens, Christina y Thomas. Respondemos de 08:00 a 23:00, a menudo en pocas horas.",
      phone: "Teléfono", email: "Correo",
      localTitle: "En la zona",
      local: [
        { who: "Anfitrión local / gestor", what: "Llaves, puerta, todo lo práctico", todo: "Nombre y teléfono" },
        { who: "Mantenimiento de piscina", what: "Si algo falla en la piscina", todo: "Nombre y teléfono" },
        { who: "Electricista / fontanero", what: "Luz, agua, aire acondicionado", todo: "Nombre y teléfono" },
        { who: "Limpieza", what: "Limpieza extra durante la estancia", todo: "Nombre y teléfono" }
      ],
      healthTitle: "Salud",
      health: [{"who": "Hospital Universitario Costa del Sol", "tag": "Urgencias 24 h", "what": "Hospital público entre Elviria y Marbella. Aquí se puede usar la Tarjeta Sanitaria Europea.", "addr": "Autovía A-7, km 187, Marbella", "tel": "+34 951 976 669", "min": 15, "q": "Hospital Universitario Costa del Sol, Marbella"}, {"who": "Hospital Quirónsalud Marbella", "tag": "Privado · urgencias 24 h", "what": "Hospital privado en Marbella con personal que habla inglés. Requiere seguro de viaje o pago.", "addr": "Avenida Severo Ochoa 22, Marbella", "tel": "+34 952 774 200", "min": 20, "q": "Hospital Quirónsalud Marbella"}, {"who": "Consultorio Las Chapas", "tag": "Médico", "what": "Centro de salud público cerca de la casa para atención general. Llevad la Tarjeta Sanitaria Europea.", "addr": "Calle Pinsapo s/n, Las Chapas, Marbella", "tel": "+34 951 704 027", "min": 10, "q": "Consultorio Las Chapas, Calle Pinsapo, Marbella"}, {"who": "Salud Responde", "tag": "Teléfono de salud", "what": "Línea pública de salud de Andalucía, para consejo o cita con el médico.", "tel": "+34 955 545 060"}, {"who": "Farmacia Elviria", "tag": "Farmacia", "what": "La farmacia más cercana, en Elviria. También aconsejan en caso de dolencias leves.", "addr": "Avenida de las Cumbres 4, Elviria, Marbella", "tel": "+34 952 831 457", "min": 8, "q": "Farmacia Elviria, Avenida de las Cumbres 4, Marbella"}, {"who": "Farmacia de guardia", "tag": "Noches y festivos", "what": "Las farmacias hacen guardias por turnos. La más cercana aparece en la puerta de cualquier farmacia, o buscadla en el mapa.", "search": "farmacia de guardia Marbella"}], healthIntro: "En caso de emergencia vital: llamad al 112. Llevad la Tarjeta Sanitaria Europea y los datos del seguro de viaje.", hCall: "Llamar", hRoute: "Ruta", hFind: "Ver en el mapa"
    },
    safety: {
      title: "Incendios y seguridad",
      intro: "La villa linda con el bosque. Los incendios forestales son el mayor riesgo de la zona, sobre todo en verano.",
      seasonLabel: "1 de junio – 15 de octubre",
      season: "En Andalucía están prohibidas las barbacoas, hogueras y el fuego abierto en terrenos forestales y a menos de 400 metros de ellos. También en la villa.",
      rules: [
        "No tiréis nunca colillas en la naturaleza. Usad un cenicero.",
        "No aparquéis sobre hierba seca. Un tubo de escape caliente puede prenderla.",
        "Nada de fuegos artificiales ni farolillos voladores."
      ],
      houseRuleTodo: "Normas de la casa para barbacoas (p. ej. si se permite la parrilla de gas en la terraza)",
      fireTitle: "Si veis humo o fuego",
      fire: [
        "Llamad al 112 enseguida y dad la dirección: Calle Navarra 5, La Mairena.",
        "Seguid las indicaciones de la policía, los bomberos y la Guardia Civil.",
        "Las autoridades pueden enviar avisos directamente al móvil (ES-Alert). Seguidlos."
      ],
      evacTodo: "Ruta de evacuación y punto de encuentro",
      ext: "El extintor y el botiquín están debajo de la escalera en la planta baja."
    }
  },

  de: {
    langName: "Deutsch",
    ui: {
      tabs: { hjem: "Start", ankomst: "Anreise", huset: "Haus", omraadet: "Umgebung", kontakt: "Kontakt" },
      todo: "Folgt", copy: "Kopieren", copied: "Kopiert", selected: "Markiert. Bitte manuell kopieren",
      copyAddress: "Adresse kopieren", openMaps: "In Google Maps öffnen", language: "Sprache"
    },
    weather: {
      title: "Wetter in La Mairena", loading: "Vorhersage wird geladen …", feels: "gefühlt", wind: "Wind", kmh: "km/h",
      today: "Heute", uv: "UV", sun: "Sonne", sea: "Meer bei Elviria", sample: "Beispiel · live in der App", updated: "Aktualisiert",
      kinds: { clear: "Klar", mostly: "Überwiegend klar", partly: "Leicht bewölkt", overcast: "Bedeckt", fog: "Nebel", rain: "Regen", showers: "Schauer", storm: "Gewitter", cloudy: "Bewölkt" }
    },
    home: {
      eyebrow: "La Mairena · Ojén · Costa del Sol",
      title: "Willkommen in der VillaMairena",
      sub: "400 Meter über dem Meer, 8 Minuten vom Strand in Elviria.",
      gate: "Torcode", gateNote: "Kommt mit der Nachricht vor der Anreise",
      wifi: "WLAN", wifiPassLabel: "Passwort",
      checkin: "Check-in", checkout: "Check-out",
      fireBanner: { title: "Hohe Waldbrandgefahr 1. Juni – 15. Oktober", body: "In dieser Zeit kein Grillen, kein Lagerfeuer, kein offenes Feuer. Mehr unter Kontakt.", link: "Brand und Sicherheit" },
      food: {
        title: "Essen zur Villa bestellen",
        body: "Uber Eats liefert zur VillaMairena. Nutzen Sie die Adresse unten und fügen Sie die Nachricht für den Fahrer ein, damit er das Tor findet.",
        open: "Uber Eats öffnen", note: "Nachricht für den Fahrer (Spanisch)", copyNote: "Nachricht kopieren"
      },
      importantTitle: "Das Wichtigste während Ihres Aufenthalts",
      important: [
        { icon: "i-flame", t: "Rauchen im Haus verboten", s: "Rauchen ist draußen erlaubt, mit Rücksicht auf die Natur rund ums Haus." },
        { icon: "i-sun", t: "Fußbodenheizung und Klimaanlage", s: "Die Thermostate sind voreingestellt. Alle Schlafzimmer haben eine Klimaanlage." },
        { icon: "i-home", t: "Kein Putzen nötig", s: "Die Endreinigung übernehmen professionelle Reinigungskräfte nach Ihrer Abreise." }
      ],
      sosLabel: "Notfall", sosText: "Europäischer Notruf. Funktioniert überall in Spanien, auch ohne SIM-Karte."
    },
    arrival: {
      eyebrow: "Anreise", title: "So finden Sie die Villa", addressLabel: "Adresse",
      steps: [
        { t: "Vom Flughafen Málaga", d: "Fahren Sie an der Küste entlang Richtung Marbella. Die Fahrt dauert etwa 45 Minuten.", route: "airport" },
        { t: "Hinauf nach La Mairena", d: "Von der Küste bei Elviria geht es hinauf in die Berge. Etwa 8 Minuten.", todo: "Wegbeschreibung und Orientierungspunkte" },
        { t: "Am Tor", d: "Das Grundstück hat ein Tor mit Gegensprechanlage und Kamera. Geben Sie den Torcode ein.", todo: "Wo das Tastenfeld ist" },
        { t: "Parken", d: "Private Parkplätze für 4 Autos auf dem Grundstück." },
        { t: "Ins Haus", todo: "Schlüsselbox oder Codeschloss" }
      ],
      missing: "Fotos von Tor und Einfahrt erleichtern die Anreise im Dunkeln sehr.",
      missingLabel: "Fehlt noch"
    },
    house: {
      eyebrow: "Das Haus", title: "314 m² für 10–12 Gäste",
      chips: ["5 Schlafzimmer", "3+1 Bäder", "Klimaanlage", "Fußbodenheizung", "WLAN und TV", "2.500 m² Grundstück", "Meerblick"],
      gallery: { living: "Wohnzimmer und Esstisch für 12", kitchen: "Die Küche", bath: "Hauptschlafzimmer mit eigenem Bad", closet: "Begehbarer Kleiderschrank" },
      roomsTitle: "Schlafzimmer",
      roomsIntro: "Alle Zimmer haben Klimaanlage und Bergblick. Zimmer 1, 3, 4 und 5 haben ferngesteuerte Außenrollläden zur vollständigen Verdunkelung.",
      rooms: [
        { name: "Hauptschlafzimmer", meta: "Erdgeschoss · begehbarer Kleiderschrank · eigenes Bad · Poolblick" },
        { name: "Das Extrazimmer", meta: "Erdgeschoss · gemeinsames Bad · keine Rollläden" },
        { name: "Aussicht mit Balkon", meta: "Obergeschoss · Balkon · Bad geteilt mit Zimmer 4" },
        { name: "Aussicht vom Obergeschoss", meta: "Obergeschoss · Bad geteilt mit Zimmer 3" },
        { name: "Kleine Suite", meta: "Obergeschoss · eigenes Bad · Balkon · Meer- und Bergblick" }
      ],
      roomWord: "Zimmer",
      extraBeds: "Extra: 2 mobile Gästebetten und 1 Babybett.",
      poolTitle: "Pool",
      poolText: "Ganzjährig beheizt, etwa 40 m². Sonnenliegen und Lounge rund um den Pool, direkter Zugang vom Wohnzimmer und den Schlafzimmern.",
      poolDiagram: { size: "11 m × 3,5 m", alt: "Der Pool von der Seite: 11 Meter lang, 1,10 bis 1,70 Meter tief" },
      howTitle: "So funktioniert das Haus",
      howIntro: "Kurze Anleitungen zur Ausstattung. Die QR-Aufkleber im Haus führen direkt hierher."
    },
    how: [
      { id: "pool", icon: "i-wave", title: "Poolheizung", body: ["Der Pool ist ganzjährig beheizt.", "Die Tiefe beträgt 1,10 m an einem Ende und 1,70 m am anderen."], todo: "Wie die Temperatur eingestellt wird, und Poolregeln" },
      { id: "aircondition", icon: "i-snow", title: "Klimaanlage", body: ["Alle Schlafzimmer haben eine Klimaanlage.", "Halten Sie Fenster und Türen geschlossen, solange sie läuft."], todo: "Wo die Fernbedienung ist, und empfohlene Temperatur" },
      { id: "gulvvarme", icon: "i-sun", title: "Fußbodenheizung", body: ["Fußbodenheizung im ganzen Haus, über Thermostate gesteuert.", "Die Thermostate sind voreingestellt."], todo: "Wie man sie höher oder niedriger stellt" },
      { id: "persienner", icon: "i-blind", title: "Rollläden", body: ["Zimmer 1, 3, 4 und 5 haben ferngesteuerte Außenrollläden zur vollständigen Verdunkelung.", "Zimmer 2 hat keine Rollläden."], todo: "Wo Schalter oder Fernbedienung sind" },
      { id: "wifi", icon: "i-wifi", title: "WLAN", body: ["Netzwerk: VillaMairena.", "Passwort: VillaMairena2027", "WLAN im ganzen Haus und am Pool."] },
      { id: "tv", icon: "i-tv", title: "Fernseher", body: [], todo: "Einschalten und verfügbare Dienste" },
      { id: "kaffe", icon: "i-cup", title: "Kaffeemaschine", body: [], todo: "Maschinentyp und wo Kapseln oder Bohnen sind" },
      { id: "vask", icon: "i-wash", title: "Waschmaschine und Trockner", body: ["Waschmaschine und Trockner stehen zur freien Nutzung."], todo: "Wo sie stehen, und Waschmittel" },
      { id: "affald", icon: "i-bin", title: "Müll und Recycling", body: ["In Spanien wird der Müll in farbigen Containern an der Straße getrennt. Am Haus gibt es keine Abholung, bitte bringen Sie die Beutel zu den Containern.", "Bitte niemals Glas, Flaschen oder Fett in Toilette oder Spüle werfen."], bins: [["#e9c443", "Gelb", "Plastik, Dosen, Getränkekartons, Alufolie und Schalen"], ["#3b6fb6", "Blau", "Papier, Pappe und Kartons (bitte zusammenfalten)"], ["#3f8a4e", "Grün (runde Glocke)", "Glasflaschen und Gläser ohne Deckel"], ["#6b6b6b", "Grau oder dunkelgrün", "Restmüll und Essensreste in geschlossenen Beuteln"], ["#8a5a2b", "Braun (falls vorhanden)", "Bio- und Essensabfälle"]], todo: "Wo die nächsten Container stehen" },
      { id: "sikkerhedsudstyr", icon: "i-flame", title: "Feuerlöscher und Erste Hilfe", body: ["Im Haus gibt es einen Feuerlöscher und einen Erste-Hilfe-Kasten.", "Beide befinden sich unter der Treppe im Erdgeschoss.", "Bei schweren Verletzungen oder Feuer: 112 anrufen."] },
      { id: "afrejse", icon: "i-key", title: "Vor der Abreise", body: ["Kein Putzen nötig. Die Endreinigung ist inklusive."], todo: "Wo die Schlüssel hinterlegt werden", checkTitle: "Checkliste zur Abreise", check: ["Frische Lebensmittel bitte mitnehmen oder entsorgen. Salz, Pfeffer, Kaffee, Öl und ähnliche Grundvorräte dürfen für die nächsten Gäste bleiben", "Geschirrspüler einräumen und starten", "Müll, Flaschen und Karton zu den Containern bringen", "Benutzte Handtücher gesammelt in den Bädern lassen", "Klimaanlage, Licht und TV ausschalten", "Alle Fenster und Terrassentüren schließen und verriegeln", "Grill nach Benutzung reinigen, damit er für die nächsten Gäste bereit ist", "Schränke, Schubladen, Safe und Steckdosen auf Vergessenes und Ladegeräte prüfen", "Check-out bis 10 Uhr. Tor hinter sich schließen"], bye: "Danke für Ihren Besuch – gute Heimreise!", leaveToday: "Sie reisen heute ab", leaveTomorrow: "Sie reisen morgen ab", leaveSee: "Sehen Sie vor der Abreise die Checkliste an" }
    ],
    area: {
      eyebrow: "Die Umgebung", title: "Guide für die Umgebung",
      intro: "Hier ist unser Guide für die Umgebung der Villa: Strände, Einkaufen und Restaurants, Sport, Kultur und mehr. Tippen Sie auf einen Punkt mit Dreieck, um die Liste zu öffnen.",
      beachTitle: "Die Strände",
      beachText: "Goldener Sand, klares Wasser, Chiringuitos, Restaurants und Beach Clubs. Der nächste Strand ist etwa 8 Minuten von der Villa entfernt.",
      beaches: [["Las Chapas", "ca. 750 m Strand"], ["La Víbora", "ca. 850 m Strand"], ["Real de Zaragoza", "ca. 1,7 km Strand"]],
      dailyTitle: "Einkaufen und Restaurants",
      daily: [
        { url: "https://www.ubereats.com/es", n: "Essen bestellen", d: "Lieferung", s: "Uber Eats liefert zur Villa. Siehe \"Essen zur Villa bestellen\" auf der Startseite." }
      ],
      dailyTodo: "Ihr Lieblingssupermarkt und Ihre Lieblingsbäckerei",
      expTitle: "Erlebnisse", suggestion: "Vorschlag",
      exp: [
        { key: "golf", n: "Golf", d: "5–35 Min.", s: "16 Golfplätze der Spitzenklasse." },
        { key: "padel", n: "Padel", d: "Innerhalb von 15 Min.", s: "Padelplätze in der Umgebung." },
        { key: "kultur", n: "Sehenswürdigkeiten und Kultur", d: "20–25 Min.", s: "Museen, Kirchen, Altstädte und historische Orte." }
      ],
      golfTitle: "Golfplätze in der Nähe", golfIntro: "Die 16 nächstgelegenen Plätze. Fahrzeiten sind ungefähr. Tippen Sie auf Route für die genaue Entfernung in Google Maps.", golfHoles: "Löcher", golfRoute: "Route", golfWeb: "Website", golfMin: "Min.",
      golfNotes: { marbellagolf: "Wird zum Higuerón Marbella Golf Resort umgebaut", lacala: "La Cala hat drei 18-Loch-Plätze und einen Par-3-Platz" },
      padelIntro: "Die 5 nächstgelegenen Orte mit Padelplätzen. Fahrzeiten sind ungefähr. Direkt beim Club buchen.", padelCourts: "Plätze", padelBook: "Platz buchen", padelNotes: { light: "Mit Flutlicht für abends" },
      beachSum: "Die 19 nächsten Strände", beachSumD: "8–25 Min.", beachIntro: "Fahrzeiten sind ungefähr. Tippen Sie auf Route für den Weg in Google Maps.", beachM: "m", beachTags: {"golden": "Goldener Sand", "dark": "Dunkler Sand", "dunes": "Dünen (Naturdenkmal)", "nudist": "FKK-Bereich", "port": "Am Yachthafen", "food": "Restaurants und Chiringuitos", "kids": "Kinderbereich", "long": "Langer Strand", "quiet": "Ruhiger"},
      shopSum: "Lebensmittel", shopSumD: "8–20 Min.", shopIntro: "Fahrzeiten sind ungefähr. Viele Supermärkte haben sonntags geschlossen oder kürzer geöffnet, also vorher prüfen.", shopHours: "Öffnungszeiten",
      shops: [{"n": "Carrefour Market Elviria", "area": "Elviria", "min": 8, "type": "Supermarkt", "s": "Normaler Supermarkt mit Obst, Gemüse, Fleisch, Fisch und Wein. Der nächste große Einkauf.", "q": "Carrefour Market Elviria, Marbella", "hours": "Mo–Sa 9–22 Uhr", "url": "https://www.carrefour.es/tiendas-carrefour/supermercados/carrefour-market/elviria-marbella-s.aspx"}, {"n": "Mercadillo de Las Chapas", "area": "Parking Elviria", "min": 8, "type": "Markt", "s": "Lokaler Freitagsmarkt mit etwa 30 Ständen: Obst und Gemüse, Kleidung, Taschen und Kunsthandwerk.", "q": "Pinar de Elviria, 29604 Marbella", "hours": "Freitag 9–14 Uhr", "url": "https://mercadillos.org/es/marbella/mercadillo-las-chapas"}, {"n": "Elviria Centro", "area": "Elviria", "min": 8, "type": "Geschäfte und Service", "s": "Das kleine Zentrum von Elviria mit Bäckereien, Apotheke, Banken, Cafés und Restaurants.", "q": "Centro Comercial Elviria, Marbella"}, {"n": "Mercadona", "area": "La Cala de Mijas", "min": 15, "type": "Supermarkt", "s": "Spaniens größte Supermarktkette. Große Auswahl und gute Preise.", "q": "Mercadona La Cala de Mijas", "hours": "Meist bis 21 Uhr"}, {"n": "Lidl", "area": "La Cala de Mijas", "min": 15, "type": "Discounter", "s": "Günstiger Supermarkt mit Wochenangeboten.", "q": "Lidl La Cala de Mijas"}, {"n": "Aldi", "area": "La Cala de Mijas", "min": 15, "type": "Discounter", "s": "Günstiger Supermarkt mit dem Nötigsten.", "q": "Aldi La Cala de Mijas"}, {"n": "Mercadillo de La Cala", "area": "La Cala de Mijas", "min": 15, "type": "Markt", "s": "Großer Markt mit über 100 Ständen: frische Produkte, lokale Spezialitäten, Kleidung und Haushalt. Vor 10 Uhr kommen für die beste Ware.", "q": "Mercadillo La Cala de Mijas", "hours": "Mittwoch und Samstag 9–14 Uhr"}, {"n": "La Cañada", "area": "Marbella", "min": 20, "type": "Einkaufszentrum", "s": "Großes Einkaufszentrum mit Hypermarkt (Alcampo) und vielen bekannten Geschäften.", "q": "Centro Comercial La Cañada, Marbella"}],
      cultIntro: "Fahrzeiten sind ungefähr und Öffnungszeiten können sich ändern, bitte vorher prüfen. Die meisten Orte sind kostenlos.", cults: [{"n": "Iglesia de la Encarnación", "area": "Ojén", "min": 20, "type": "Kirche", "s": "Dorfkirche aus dem 15. Jahrhundert mit schöner Mudéjar-Holzdecke aus dem 16.–17. Jahrhundert.", "q": "Iglesia Nuestra Señora de la Encarnación, Ojén"}, {"n": "Museo del Molino y del Aguardiente", "area": "Ojén", "min": 20, "type": "Museum", "s": "Wassermühle aus dem 18. Jahrhundert mit originalen Ölmühlen-Maschinen. Oben: Museum des berühmten Ojén-Aguardiente.", "q": "Museo del Molino, Calle Charcas 60, Ojén", "url": "https://sierradelasnieves.es/en/?p=6605"}, {"n": "Casco Antiguo", "area": "Marbella", "min": 20, "type": "Altstadt", "s": "Marbellas weiße Altstadt mit der Plaza de los Naranjos, engen Gassen und der Iglesia de la Encarnación.", "q": "Plaza de los Naranjos, Marbella", "hours": "Immer geöffnet"}, {"n": "Museo del Grabado Español Contemporáneo", "area": "Marbella", "min": 20, "type": "Kunstmuseum", "s": "Spaniens erstes Museum für Druckgrafik mit rund 2.000 Werken, u. a. von Picasso, Miró und Dalí, in einem Hospital aus dem 17. Jahrhundert. Kostenlos.", "q": "Museo del Grabado Español Contemporáneo, Marbella", "hours": "Mo–Sa 10–20, So 10–14 Uhr"}, {"n": "Colección Arqueológica Municipal", "area": "Marbella", "min": 20, "type": "Museum", "s": "Archäologische Funde aus der Gegend, u. a. römische Villen, in einem Gebäude aus dem 16. Jahrhundert. Kostenlos.", "q": "Plaza Altamirano, Marbella", "hours": "Mo–Fr 9–14 Uhr"}, {"n": "Cortijo Miraflores", "area": "Marbella", "min": 20, "type": "Kulturzentrum", "s": "Historisches Landgut mit Olivenölmuseum und archäologischen Ausstellungen. Kostenlos.", "q": "Cortijo Miraflores, Marbella", "hours": "Täglich 9–20.30 Uhr"}, {"n": "Museo Ralli", "area": "Golden Mile, Marbella", "min": 25, "type": "Kunstmuseum", "s": "Eine der wichtigsten Sammlungen lateinamerikanischer Kunst in Europa, 50 m vom Strand. Kostenlos.", "q": "Museo Ralli, Marbella", "hours": "Di–Fr 10–17, Sa 10–15 Uhr (geschlossen 21.12.–14.2.)", "url": "https://museoralli.es/en/museum-ralli-and-its-surroundings/"}, {"n": "Villa Romana de Río Verde", "area": "Marbella", "min": 25, "type": "Römische Stätte", "s": "Römische Villa aus dem 1.–3. Jahrhundert mit ungewöhnlichen Schwarz-Weiß-Mosaiken. Kostenlos.", "q": "Villa Romana de Río Verde, Marbella", "hours": "Fr–So 10.30–13.30 Uhr", "url": "https://www.historyhit.com/locations/rio-verde-roman-villa/"}, {"n": "Mijas Pueblo", "area": "Mijas", "min": 25, "type": "Weißes Dorf", "s": "Bergdorf mit Kirchen, der Kapelle Virgen de la Peña, einer ovalen Stierkampfarena von 1900 und einem Miniaturenmuseum.", "q": "Mijas Pueblo"}, {"n": "Castillo Sohail", "area": "Fuengirola", "min": 25, "type": "Burg", "s": "Maurische Burg aus dem 12. Jahrhundert an der Küste mit toller Aussicht. Kostenlos.", "q": "Castillo Sohail, Fuengirola", "hours": "Di–Fr 10–14, Wochenende 10–18 Uhr"}],
      restSum: "Restaurants", restSumD: "3–30 Min.", restIntro: "59 Restaurants von La Mairena bis entlang der Küste. Fahrzeiten sind ungefähr. Reservieren lohnt sich, vor allem im Sommer.", rests: [{"n": "Kudu Bar", "area": "La Mairena", "min": 3, "type": "International", "s": "Beliebtes Lokal in La Mairena mit Terrasse und toller Aussicht. Bekannt für Curry, Lachs und Ribs. Besser reservieren.", "q": "Kudu Bar, La Mairena, Ojén", "price": "€€", "url": "https://thekudubar.com"}, {"n": "El Soto de Marbella", "area": "La Mairena", "min": 5, "type": "Bar und Restaurant", "s": "Bar und Restaurant am Golfplatz El Soto. Für alle geöffnet, mit Livemusik im Laufe des Jahres.", "q": "El Soto de Marbella club house, Ojén"}, {"n": "El Lago", "area": "Elviria Hills", "min": 10, "type": "Gourmet", "s": "Gourmetrestaurant an einem See in Elviria Hills mit andalusischen Zutaten. Hatte einen Michelin-Stern.", "q": "Restaurante El Lago, Elviria, Marbella"}, {"n": "Ombú", "area": "Don Carlos Resort, Elviria", "min": 10, "type": "Mediterran", "s": "Restaurant in tropischen Gärten im Don Carlos Resort.", "q": "Ombú, Don Carlos Resort, Marbella"}, {"n": "La Scala Marbella", "area": "Elviria", "min": 10, "type": "Italienisch", "s": "Sehr gut bewertetes italienisches Restaurant.", "q": "La Scala Marbella, Elviria", "price": "€€€€"}, {"n": "Nikki Beach Marbella", "area": "Elviria", "min": 10, "type": "Beach Club", "s": "Bekannter Beach Club ganz in Weiß mit Musik und internationalem Publikum.", "q": "Nikki Beach Marbella", "price": "€€€€"}, {"n": "The Beach House", "area": "Elviria", "min": 10, "type": "Mediterran", "s": "Restaurant am Strand mit mediterraner Küche und Meerblick.", "q": "The Beach House Marbella, Elviria", "price": "€€–€€€"}, {"n": "La Plage Casanis", "area": "Elviria", "min": 10, "type": "Beach Club", "s": "Eleganter Beach Club mit mediterraner Küche.", "q": "La Plage Casanis, Marbella"}, {"n": "Chiringuito Tony's", "area": "Elviria", "min": 10, "type": "Fisch und Meeresfrüchte", "s": "Sehr beliebter Chiringuito am Strand mit Fisch und Meeresfrüchten.", "q": "Chiringuito Tonys, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Restaurante Merendero Cristina", "area": "Elviria", "min": 10, "type": "Fisch und Meeresfrüchte", "s": "Klassisches Strandrestaurant mit Fisch und Meeresfrüchten.", "q": "Merendero Cristina, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Alma de Papagayo", "area": "Elviria", "min": 10, "type": "International", "s": "Sehr gut bewertetes Restaurant mit internationaler Küche.", "q": "Alma de Papagayo, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Zumaque", "area": "Elviria", "min": 10, "type": "Steakhaus und Fisch", "s": "Fleisch und Fisch, von Gästen sehr gut bewertet.", "q": "Zumaque, Elviria, Marbella", "price": "€€–€€€"}, {"n": "Mini India Elviria", "area": "Elviria", "min": 10, "type": "Indisch", "s": "Indisches Restaurant, bei Gästen sehr beliebt.", "q": "Mini India Elviria, Marbella", "price": "€€–€€€"}, {"n": "Nosso Summer Club", "area": "Las Chapas", "min": 12, "type": "Beach Club", "s": "Stilvoller Beach Club am Strand von Las Chapas mit asiatisch-mediterraner Küche.", "q": "Nosso Summer Club, Las Chapas, Marbella"}, {"n": "Siroko Beach", "area": "Las Chapas", "min": 12, "type": "Beach Club", "s": "Strandrestaurant und Lounge mit Liegen und Musik.", "q": "Siroko Beach, Las Chapas, Marbella"}, {"n": "Simbad", "area": "Marbesa", "min": 12, "type": "Fisch und Meeresfrüchte", "s": "Entspannte Strandbar mit Espetos (gegrillte Sardinen) und guter Weinkarte.", "q": "Simbad Restaurant Beach Bar, Marbesa, Marbella"}, {"n": "Andy's Beach", "area": "Cabopino", "min": 12, "type": "Fisch und Meeresfrüchte", "s": "Restaurant direkt im Sand mit Fisch und Meerblick.", "q": "Andy's Beach, Cabopino, Marbella"}, {"n": "Mesón Lorente", "area": "Ojén", "min": 20, "type": "Andalusisch", "s": "Andalusische Küche in Ojén mit großen Portionen. Bekannt für Fischeintopf.", "q": "Mesón Lorente, Ojén"}, {"n": "El Fogón de Flore", "area": "Ojén", "min": 20, "type": "Spanisch und europäisch", "s": "Restaurant auf einem Hügel in Ojén mit Blick ins Tal.", "q": "El Fogón de Flore, Ojén"}, {"n": "El Refugio de Juanar", "area": "Sierra Blanca, Ojén", "min": 30, "type": "Andalusisch", "s": "Gemütliches Bergrestaurant mit andalusischer Hausmannskost. Schöne Fahrt in die Berge.", "q": "El Refugio de Juanar, Ojén"}]
    },
    contact: {
      report: {"what": "Was ist kaputt?", "chooseItem": "Gegenstand wählen", "otherItem": "Anderes / nicht auf der Liste", "loading": "Räume werden geladen …", "title": "Schaden melden oder Vorschlag machen", "intro": "Ist etwas kaputtgegangen oder haben Sie eine Idee, wie das Haus besser werden kann? Schreiben Sie uns hier, gern mit Foto. Die Nachricht geht direkt an die Eigentümer.", "issue": "Etwas ist kaputt", "idea": "Verbesserungsvorschlag", "where": "Wo?", "text": "Kurz beschreiben", "photo": "Foto aufnehmen oder auswählen", "photoAdded": "Foto hinzugefügt", "name": "Name der Person, die gebucht hat", "send": "Senden", "sending": "Wird gesendet …", "thanks": "Danke! Wir haben Ihre Nachricht erhalten und melden uns, falls nötig.", "error": "Die Nachricht wurde nicht gesendet. Bitte erneut versuchen oder anrufen.", "empty": "Bitte kurz beschreiben oder ein Foto hinzufügen.", "urgent": "Wenn es eilt, rufen Sie uns an: +45 51 59 30 50.", "choose": "Ort wählen", "inside": "Im Haus", "outside": "Draußen", "nameReq": "Bitte den Namen der Person eingeben, die gebucht hat.", "roomsIn": ["Zimmer 1 (Hauptschlafzimmer)", "Zimmer 2", "Zimmer 3", "Zimmer 4", "Zimmer 5", "Badezimmer", "Gäste-WC", "Begehbarer Kleiderschrank", "Küche", "Wohn- und Esszimmer", "Flur und Treppe", "Waschmaschine und Trockner"], "roomsOut": ["Pool", "Terrasse und Liegen", "Balkon", "Garten", "Einfahrt und Tor", "Parkplatz"], "other": "Sonstiges"},
      eyebrow: "Kontakt", title: "Wen Sie anrufen",
      sos: "Notfall: Polizei, Rettungsdienst, Feuerwehr",
      ownersTitle: "Die Eigentümer",
      ownersText: "Pernille, Jens, Christina und Thomas. Wir antworten zwischen 8 und 23 Uhr, oft innerhalb weniger Stunden.",
      phone: "Telefon", email: "E-Mail",
      localTitle: "Vor Ort",
      local: [
        { who: "Gastgeber vor Ort / Verwalter", what: "Schlüssel, Tor, alles Praktische", todo: "Name und Nummer" },
        { who: "Poolservice", what: "Wenn mit dem Pool etwas nicht stimmt", todo: "Name und Nummer" },
        { who: "Elektriker / Installateur", what: "Strom, Wasser, Klimaanlage", todo: "Name und Nummer" },
        { who: "Reinigung", what: "Zusätzliche Reinigung während des Aufenthalts", todo: "Name und Nummer" }
      ],
      healthTitle: "Gesundheit",
      health: [{"who": "Hospital Universitario Costa del Sol", "tag": "Notaufnahme rund um die Uhr", "what": "Öffentliches Krankenhaus zwischen Elviria und Marbella. Hier gilt die EHIC.", "addr": "Autovía A-7, km 187, Marbella", "tel": "+34 951 976 669", "min": 15, "q": "Hospital Universitario Costa del Sol, Marbella"}, {"who": "Hospital Quirónsalud Marbella", "tag": "Privat · Notaufnahme rund um die Uhr", "what": "Privatklinik in Marbella mit englischsprachigem Personal. Reiseversicherung oder Bezahlung nötig.", "addr": "Avenida Severo Ochoa 22, Marbella", "tel": "+34 952 774 200", "min": 20, "q": "Hospital Quirónsalud Marbella"}, {"who": "Consultorio Las Chapas", "tag": "Arzt", "what": "Öffentliches Gesundheitszentrum nahe dem Haus für allgemeine ärztliche Hilfe. EHIC mitnehmen.", "addr": "Calle Pinsapo s/n, Las Chapas, Marbella", "tel": "+34 951 704 027", "min": 10, "q": "Consultorio Las Chapas, Calle Pinsapo, Marbella"}, {"who": "Salud Responde", "tag": "Gesundheitstelefon", "what": "Öffentliches Gesundheitstelefon Andalusiens, für Rat oder einen Arzttermin.", "tel": "+34 955 545 060"}, {"who": "Farmacia Elviria", "tag": "Apotheke", "what": "Die nächste Apotheke, in Elviria. Apotheker beraten auch bei leichten Beschwerden.", "addr": "Avenida de las Cumbres 4, Elviria, Marbella", "tel": "+34 952 831 457", "min": 8, "q": "Farmacia Elviria, Avenida de las Cumbres 4, Marbella"}, {"who": "Notdienstapotheke (farmacia de guardia)", "tag": "Abends, nachts und feiertags", "what": "Die Apotheken wechseln sich mit dem Notdienst ab. Die nächste steht an jeder Apothekentür, oder auf der Karte suchen.", "search": "farmacia de guardia Marbella"}], healthIntro: "Bei Lebensgefahr: 112 anrufen. Europäische Krankenversicherungskarte (EHIC) und Reiseversicherung mitnehmen.", hCall: "Anrufen", hRoute: "Route", hFind: "Auf der Karte"
    },
    safety: {
      title: "Brand und Sicherheit",
      intro: "Die Villa grenzt an den Wald. Waldbrand ist das größte Risiko in der Gegend, besonders im Sommer.",
      seasonLabel: "1. Juni – 15. Oktober",
      season: "In Andalusien sind Grillen, Lagerfeuer und offenes Feuer in Waldgebieten und im Umkreis von 400 Metern verboten. Das gilt auch an der Villa.",
      rules: [
        "Werfen Sie nie Zigarettenkippen in die Natur. Benutzen Sie einen Aschenbecher.",
        "Parken Sie nicht auf trockenem Gras. Ein heißer Auspuff kann es entzünden.",
        "Kein Feuerwerk und keine Himmelslaternen."
      ],
      houseRuleTodo: "Hausregeln zum Grillen (z. B. ob ein Gasgrill auf der Terrasse erlaubt ist)",
      fireTitle: "Wenn Sie Rauch oder Feuer sehen",
      fire: [
        "Rufen Sie sofort 112 an und nennen Sie die Adresse: Calle Navarra 5, La Mairena.",
        "Folgen Sie den Anweisungen von Polizei, Feuerwehr und Guardia Civil.",
        "Die Behörden können Warnungen direkt auf Ihr Handy senden (ES-Alert). Folgen Sie ihnen."
      ],
      evacTodo: "Fluchtweg und Treffpunkt bei Evakuierung",
      ext: "Feuerlöscher und Erste-Hilfe-Kasten befinden sich unter der Treppe im Erdgeschoss."
    }
  }
};

/* Golfbaner (fælles for alle sprog). min = omtrentlig køretid fra villaen. */
window.VM_GOLF = [
  {"name": "El Soto Golf", "area": "El Soto de Marbella, Ojén", "holes": "9", "min": 5, "url": "https://www.andalucia.com/golf/el-soto/home.htm", "tags": ["h9", "par3", "rest", "range"], "par": "par 27"},
  {"name": "Greenlife Golf", "area": "Elviria", "holes": "9", "min": 10, "url": "https://greenlife-golf.com/", "tags": ["h9", "par3", "rest", "range", "school"], "par": "par 27"},
  {"name": "Santa María Golf & Country Club", "area": "Elviria", "holes": "18", "min": 10, "url": "https://santamariagolfclub.com/", "tags": ["h18", "rest"], "book": "https://open.teeone.golf/es/santamaria/disponibilidad"},
  {"name": "Río Real Golf", "area": "Río Real, Marbella", "holes": "18", "min": 15, "url": "https://www.rioreal.com", "tags": ["h18", "rest", "range", "school"], "par": "par 72"},
  {"name": "Santa Clara Golf Marbella", "area": "Los Monteros, Marbella", "holes": "18", "min": 15, "url": "https://santaclaragolfmarbella.com/", "tags": ["h18", "rest", "range", "school"], "par": "par 71", "book": "https://open.teeone.golf/es/santaclaramarbella/disponibilidad"},
  {"name": "Marbella Golf & Country Club", "area": "Los Monteros, Marbella", "holes": "18", "min": 15, "url": "https://andalucia.com/golf/clubmarbella/home.htm", "tags": ["h18", "rest", "range", "school"], "par": "par 72", "note": "marbellagolf"},
  {"name": "Cabopino Golf Marbella", "area": "Artola, Cabopino", "holes": "18", "min": 15, "url": "https://www.cabopinogolfmarbella.com", "tags": ["h18", "rest", "range", "school"], "par": "par 70", "book": "https://booking.cabopinogolfmarbella.com/golf/"},
  {"name": "Club de Golf La Siesta", "area": "Calahonda", "holes": "9", "min": 15, "url": "https://www.clubdegolflasiesta.com/", "tags": ["h9", "rest", "range"]},
  {"name": "El Chaparral Golf Club", "area": "Calahonda, Mijas Costa", "holes": "18", "min": 15, "url": "https://www.golfelchaparral.com", "tags": ["h18", "rest", "range", "school"], "par": "par 72"},
  {"name": "Miraflores Golf", "area": "Riviera del Sol, Mijas", "holes": "18", "min": 15, "url": "https://www.miraflores-golf.com", "tags": ["h18", "rest", "range", "school"], "par": "par 71"},
  {"name": "La Noria Golf", "area": "La Cala de Mijas", "holes": "9", "min": 15, "url": "https://www.lanoriagolf.net", "tags": ["h9", "rest", "range"], "par": "par 33"},
  {"name": "La Cala Resort", "area": "Mijas", "holes": "3 × 18 + 9", "min": 15, "url": "https://www.lacala.com", "tags": ["h18", "h9", "par3", "rest", "range", "school"], "note": "lacala"},
  {"name": "Calanova Golf Club", "area": "La Cala de Mijas", "holes": "18", "min": 20, "url": "https://www.andalucia.com/golf/calanova/home.htm", "tags": ["h18", "rest", "range", "school"], "par": "par 72"},
  {"name": "Santana Golf", "area": "La Cala de Mijas", "holes": "18", "min": 20, "url": "https://www.santanagolf.com", "tags": ["h18", "rest", "range"], "par": "par 72"},
  {"name": "Mijas Golf", "area": "Mijas Costa", "holes": "2 × 18", "min": 25, "url": "https://www.mijasgolf.org", "tags": ["h18", "rest", "range", "school"], "par": "par 72"},
  {"name": "Alhaurín Golf", "area": "Alhaurín el Grande", "holes": "18 + 9", "min": 35, "url": "https://www.alhauringolf.com", "tags": ["h18", "h9", "par3", "rest", "range", "school"], "par": "par 72"}
];

/* Padel (fælles for alle sprog). */
window.VM_PADEL = [
  { name: "La Cala Racquet Club", area: "La Cala Resort, Mijas", courts: 3, min: 15, url: "https://www.lacala.com/sports/racquet-club/", book: "https://book.lacala.com/racquet-club/", note: "light" },
  { name: "Padel · La Siesta Golf", area: "Calahonda", min: 15, url: "https://calahondaeuc.com/en/discover-calahonda-2/paddle-court-la-siesta-golf-course", phone: "+34 608 416 302" },
  { name: "Miraflores Tennis Club", area: "Riviera del Sol, Mijas", courts: 2, min: 15, book: "https://playtomic.com/clubs/miraflores-tennis-club" },
  { name: "Royal Tennis Club", area: "El Rosario, Marbella", min: 15, url: "https://www.royaltennisclub.com" },
  { name: "Los Monteros Racket Club", area: "Los Monteros, Marbella", courts: 6, min: 15 }
];

/* Strande (fælles for alle sprog). len = strandens længde i meter, min = omtrentlig køretid. */
window.VM_BEACH = [
  { name: "Real de Zaragoza", area: "Elviria, Marbella", len: 1700, min: 8, tags: ["golden", "long", "food", "water"] },
  { name: "La Víbora", area: "Elviria, Marbella", len: 850, min: 8, tags: ["golden", "food"] },
  { name: "Las Chapas", area: "Elviria, Marbella", len: 750, min: 8, tags: ["golden", "food"] },
  { name: "Pinomar", area: "Marbella", len: 350, min: 10, tags: ["golden", "quiet"] },
  { name: "Artola / Cabopino", area: "Cabopino, Marbella", min: 12, tags: ["dunes", "port", "nudist", "water"] },
  { name: "Costabella", area: "Marbella", len: 750, min: 12, tags: ["golden"] },
  { name: "El Alicate", area: "Marbella", len: 850, min: 12, tags: ["dark"] },
  { name: "Calahonda", area: "Mijas Costa", len: 4400, min: 12, tags: ["long", "food", "water"] },
  { name: "El Bombo", area: "La Cala de Mijas", len: 1100, min: 15, tags: ["kids", "food", "water"] },
  { name: "La Cala (La Butibamba)", area: "La Cala de Mijas", len: 1300, min: 15, tags: ["kids", "food", "water"] },
  { name: "Los Monteros", area: "Marbella", len: 1300, min: 15, tags: ["food", "water"] },
  { name: "La Bajadilla", area: "Marbella", len: 700, min: 18, tags: ["food", "port", "water"] },
  { name: "El Chaparral", area: "Mijas Costa", len: 300, min: 18, tags: ["nudist", "quiet", "water"] },
  { name: "La Venus", area: "Marbella", min: 20, tags: ["food", "port", "water"] },
  { name: "La Fontanilla", area: "Marbella", len: 1000, min: 20, tags: ["food", "water"] },
  { name: "El Faro (Calaburras)", area: "Mijas Costa", len: 1000, min: 20, tags: ["food", "quiet", "water"] },
  { name: "El Castillo", area: "Fuengirola", len: 1000, min: 25, tags: ["food", "quiet"] },
  { name: "Santa Amalia", area: "Fuengirola", len: 1500, min: 25, tags: ["food", "kids", "water"] },
  { name: "Los Boliches", area: "Fuengirola", min: 25, tags: ["food", "kids"] }
];

/* Restauranter (fælles for alle sprog) – samme liste som på villamairena.com/restauranter. */
window.VM_RESTS = [
  {"n": "Kudu Bar", "area": "La Mairena", "min": 3, "price": "€€", "tags": ["intl", "view"], "url": "https://thekudubar.com"},
  {"n": "El Soto de Marbella", "area": "La Mairena", "min": 5, "price": "€€–€€€", "tags": ["spanish", "view"]},
  {"n": "Alma de Papagayo", "area": "Elviria", "min": 10, "price": "€€–€€€", "tags": ["beach", "beachclub", "intl"]},
  {"n": "Chiringuito Tony's", "area": "Elviria", "min": 10, "price": "€€–€€€", "tags": ["beach", "fish", "spanish", "kids"]},
  {"n": "El Lago", "area": "Elviria Hills", "min": 10, "price": "€€€€", "tags": ["gourmet", "view"]},
  {"n": "Fujiumi Elviria", "area": "Elviria", "min": 10, "price": "€€", "tags": ["asian"]},
  {"n": "La Plage Casanis", "area": "Elviria", "min": 10, "price": "€€€", "tags": ["beach", "intl"]},
  {"n": "La Scala Marbella", "area": "Elviria", "min": 10, "price": "€€€€", "tags": ["italian", "kids"]},
  {"n": "Mini India Elviria", "area": "Elviria", "min": 10, "price": "€€–€€€", "tags": ["asian", "kids"]},
  {"n": "Nikki Beach Marbella", "area": "Elviria", "min": 10, "price": "€€€€", "tags": ["beach", "beachclub", "intl"]},
  {"n": "Ombú", "area": "Don Carlos Resort, Elviria", "min": 10, "price": "€€€", "tags": ["intl"]},
  {"n": "Restaurante Merendero Cristina", "area": "Elviria", "min": 10, "price": "€€–€€€", "tags": ["beach", "fish", "spanish", "kids"]},
  {"n": "Rosmarino della Piazza", "area": "Elviria", "min": 10, "price": "€€", "tags": ["italian", "kids"]},
  {"n": "The Beach House", "area": "Elviria", "min": 10, "price": "€€–€€€", "tags": ["beach", "intl", "view"]},
  {"n": "Zumaque", "area": "Elviria", "min": 10, "price": "€€–€€€", "tags": ["spanish", "tapas"]},
  {"n": "Andy's Beach", "area": "Cabopino", "min": 12, "price": "€€", "tags": ["beach", "fish", "spanish", "kids"]},
  {"n": "Bono Beach", "area": "Costabella, Marbella", "min": 12, "price": "€€€", "tags": ["beach", "intl"]},
  {"n": "Nosso Summer Club", "area": "Las Chapas", "min": 12, "price": "€€€", "tags": ["beach", "beachclub", "intl"]},
  {"n": "Simbad", "area": "Marbesa", "min": 12, "price": "€€–€€€", "tags": ["beach", "fish", "spanish"]},
  {"n": "Siroko Beach", "area": "Las Chapas", "min": 12, "price": "€€", "tags": ["beach", "fish", "spanish", "kids"]},
  {"n": "Da Bruno a Cabopino", "area": "Cabopino", "min": 13, "price": "€€", "tags": ["italian", "kids"]},
  {"n": "Chiringuito Las Dunas", "area": "Cabopino", "min": 14, "price": "€€", "tags": ["beach", "fish", "spanish", "kids"]},
  {"n": "Mesón de Calahonda", "area": "Calahonda", "min": 15, "price": "€€", "tags": ["spanish"]},
  {"n": "Trocadero Arena", "area": "Río Real, Marbella", "min": 15, "price": "€€€", "tags": ["beach", "beachclub", "fish", "intl"]},
  {"n": "Chiringuito El Juncal", "area": "Riviera del Sol", "min": 17, "price": "€€", "tags": ["beach", "fish", "spanish", "kids"]},
  {"n": "El Calabazo", "area": "Ojén", "min": 17, "price": "€", "tags": ["tapas", "spanish"]},
  {"n": "Max Beach", "area": "Riviera del Sol", "min": 17, "price": "€€€", "tags": ["beach", "beachclub", "intl", "view"]},
  {"n": "Vikingo Taberna Gourmet", "area": "Ojén", "min": 17, "price": "€€", "tags": ["tapas", "spanish"]},
  {"n": "La Familia Beach Club", "area": "Torrenueva, Mijas Costa", "min": 18, "price": "€€", "tags": ["beach", "fish", "kids"]},
  {"n": "Lakala Beach", "area": "La Cala de Mijas", "min": 19, "price": "€€", "tags": ["beach", "spanish", "fish"]},
  {"n": "Los Porches", "area": "La Cala de Mijas", "min": 19, "price": "€€", "tags": ["spanish", "intl"]},
  {"n": "Restaurante El Torreón", "area": "La Cala de Mijas", "min": 19, "price": "€€", "tags": ["beach", "fish", "spanish"]},
  {"n": "The Geranium", "area": "La Cala de Mijas", "min": 19, "price": "€€€", "tags": ["gourmet", "intl"]},
  {"n": "Venta La Butibamba", "area": "La Cala de Mijas", "min": 19, "price": "€", "tags": ["spanish", "kids"]},
  {"n": "Único Beach", "area": "La Cala de Mijas", "min": 19, "price": "€€–€€€", "tags": ["beach", "fish", "intl"]},
  {"n": "BACK", "area": "Marbella centrum", "min": 20, "price": "€€€", "tags": ["gourmet", "spanish"]},
  {"n": "Bar Altamirano", "area": "Casco Antiguo, Marbella", "min": 20, "price": "€", "tags": ["fish", "spanish", "tapas"]},
  {"n": "Bar El Estrecho", "area": "Casco Antiguo, Marbella", "min": 20, "price": "€", "tags": ["tapas", "spanish"]},
  {"n": "Casa Eladio", "area": "Casco Antiguo, Marbella", "min": 20, "price": "€€", "tags": ["spanish", "fish"]},
  {"n": "Casa Lola", "area": "Casco Antiguo, Marbella", "min": 20, "price": "€", "tags": ["tapas", "spanish"]},
  {"n": "Casanis Bistrot", "area": "Casco Antiguo, Marbella", "min": 20, "price": "€€€", "tags": ["intl"]},
  {"n": "El Cortijo", "area": "Casco Antiguo, Marbella", "min": 20, "price": "€€", "tags": ["spanish", "kids"]},
  {"n": "El Fogón de Flore", "area": "Ojén", "min": 20, "price": "€€", "tags": ["spanish", "view", "kids"]},
  {"n": "La Taberna del Pintxo", "area": "Marbella", "min": 20, "price": "€€", "tags": ["tapas", "spanish", "kids"]},
  {"n": "Mesón Lorente", "area": "Ojén", "min": 20, "price": "€€", "tags": ["spanish", "kids"]},
  {"n": "Paco Jiménez", "area": "Casco Antiguo, Marbella", "min": 20, "price": "€€€", "tags": ["spanish", "fish"]},
  {"n": "Skina", "area": "Casco Antiguo, Marbella", "min": 20, "price": "€€€€", "tags": ["gourmet", "spanish"]},
  {"n": "Sociedad de Pesca Deportiva", "area": "Puerto Deportivo, Marbella", "min": 20, "price": "€€", "tags": ["fish", "spanish", "view", "kids"]},
  {"n": "Ta-kumi", "area": "Marbella", "min": 20, "price": "€€€€", "tags": ["asian", "gourmet"]},
  {"n": "Taberna La Niña del Pisto", "area": "Casco Antiguo, Marbella", "min": 20, "price": "€", "tags": ["tapas", "spanish"]},
  {"n": "Faro Playa", "area": "El Faro, Mijas Costa", "min": 22, "price": "€€", "tags": ["beach", "fish", "view", "kids"]},
  {"n": "Bar Los Faroles", "area": "Fuengirola", "min": 25, "price": "€", "tags": ["tapas", "spanish"]},
  {"n": "Charolais", "area": "Fuengirola", "min": 25, "price": "€€€", "tags": ["spanish", "tapas"]},
  {"n": "Los Marinos José", "area": "Fuengirola", "min": 25, "price": "€€€", "tags": ["fish", "spanish", "view"]},
  {"n": "MezzaNotte", "area": "Fuengirola", "min": 25, "price": "€€", "tags": ["intl", "kids"]},
  {"n": "Palangreros", "area": "Fuengirola", "min": 25, "price": "€€", "tags": ["fish", "spanish"]},
  {"n": "Restaurante Valparaíso", "area": "Mijas", "min": 28, "price": "€€€", "tags": ["intl", "view"]},
  {"n": "El Mirlo Blanco", "area": "Mijas Pueblo", "min": 30, "price": "€€", "tags": ["spanish", "view"]},
  {"n": "El Refugio de Juanar", "area": "Sierra Blanca, Ojén", "min": 30, "price": "€€", "tags": ["spanish", "view", "kids"]}
];

/* Wi-Fi */
window.VM_WIFI = { ssid: "VillaMairena", pass: "VillaMairena2027" };

/* Ekstra indhold: husregler, praktisk Spanien, transport, dagsture, børn, natur, kom igen */
window.VM_EXTRA = {
 "da": {
  "rulesTitle": "Husregler",
  "rulesIntro": "Så alle får et godt ophold, og huset er klar til de næste gæster.",
  "rules": [
   {
    "t": "Maks. 12 personer",
    "s": "Huset er til 10–12 gæster. Der er 5 soveværelser, 2 ekstra gæstesenge og 1 babyseng."
   },
   {
    "t": "Rygning forbudt indendørs",
    "s": "Ryg gerne udenfor, og brug et askebæger."
   },
   {
    "t": "Børn ved poolen",
    "s": "Børn skal altid være under opsyn ved poolen. Ingen glas ved poolkanten."
   },
   {
    "t": "Skader",
    "s": "Er noget gået i stykker, så meld det i appen under Huset. Det er helt i orden, vi vil bare gerne vide det."
   },
   {
    "t": "Ro og naboer",
    "s": "Respektér naboerne. Der skal være ro fra kl. 23:00."
   },
   {
    "t": "Ingen fester eller arrangementer",
    "s": "Det er ikke tilladt at holde fester eller nogen former for arrangementer i huset."
   },
   {
    "t": "Ingen kæledyr",
    "s": "Det er ikke tilladt at have kæledyr i eller uden for huset."
   }
  ],
  "pracTitle": "Praktisk i Spanien",
  "prac": [
   {
    "t": "Spisetider",
    "s": "Frokost spises typisk kl. 14–16 og aftensmad fra kl. 21. Mange restauranter åbner først køkkenet til aften omkring kl. 20."
   },
   {
    "t": "Butikker og søndage",
    "s": "Mange mindre butikker holder lukket om søndagen og nogle steder midt på dagen. Større supermarkeder har længere åbent."
   },
   {
    "t": "Apotek",
    "s": "Apoteker har et grønt kors. Uden for åbningstid har et vagtapotek (farmacia de guardia) åbent. Hvilket det er, står på døren af alle apoteker."
   },
   {
    "t": "Drikkepenge",
    "s": "Ikke et krav. Det er almindeligt at runde op eller give 5–10 % for god service på restaurant."
   },
   {
    "t": "Vand fra hanen",
    "s": "Vandet kan drikkes, men mange foretrækker flaskevand på grund af smagen."
   },
   {
    "t": "Strøm",
    "s": "230 volt og de samme stikkontakter som i Danmark og det meste af Nordeuropa. Gæster fra UK og USA skal bruge en adapter."
   },
   {
    "t": "Betaling",
    "s": "Kort accepteres næsten overalt. Hav lidt kontanter til markeder og chiringuitos."
   }
  ],
  "wordsTitle": "10 nyttige spanske ord",
  "words": [
   {
    "es": "Hola",
    "x": "Hej"
   },
   {
    "es": "Buenos días",
    "x": "Godmorgen"
   },
   {
    "es": "Por favor",
    "x": "Vær så venlig"
   },
   {
    "es": "Gracias",
    "x": "Tak"
   },
   {
    "es": "Perdón",
    "x": "Undskyld"
   },
   {
    "es": "¿Cuánto cuesta?",
    "x": "Hvad koster det?"
   },
   {
    "es": "La cuenta, por favor",
    "x": "Regningen, tak"
   },
   {
    "es": "Agua",
    "x": "Vand"
   },
   {
    "es": "¡Ayuda!",
    "x": "Hjælp!"
   },
   {
    "es": "Adiós",
    "x": "Farvel"
   }
  ],
  "trTitle": "Transport",
  "trIntro": "Der kører ingen offentlig transport op til La Mairena, så bil er klart det nemmeste.",
  "tr": [
   {
    "t": "Lejebil",
    "s": "Lej bilen i Málaga lufthavn. Der er god plads til 4 biler på grunden."
   },
   {
    "t": "Taxa og Uber",
    "s": "Uber og Cabify kører i Marbella-området. Til La Mairena er det en god idé at bestille i god tid."
   },
   {
    "t": "Lufthavnstransfer",
    "todo": "Jeres foretrukne transferselskab og pris"
   },
   {
    "t": "Tog til Málaga",
    "s": "Fra Fuengirola kører nærtoget (Cercanías C1) til Málaga lufthavn og centrum, ca. 45 min."
   },
   {
    "t": "Bus",
    "s": "Busser kører langs kysten fra Elviria til Marbella og Fuengirola, men ikke op til huset."
   },
   {
    "t": "Parkering i Marbella",
    "s": "Brug en af de underjordiske parkeringskældre i centrum. Det er nemmere end at lede efter plads på gaden."
   }
  ],
  "trips": [
   {
    "n": "Málaga",
    "area": "Málaga",
    "min": 45,
    "q": "Málaga centro",
    "s": "Picasso-museet, katedralen, borgen Alcazaba og en god indkøbsgade.",
    "type": "By"
   },
   {
    "n": "Ronda",
    "area": "Ronda",
    "min": 75,
    "q": "Ronda",
    "s": "Byen på klippen med den berømte bro Puente Nuevo over kløften.",
    "type": "By"
   },
   {
    "n": "Caminito del Rey",
    "area": "Ardales",
    "min": 75,
    "q": "Caminito del Rey",
    "url": "https://www.caminitodelrey.info",
    "s": "Gangsti langs klippevæggen højt over en kløft. Billetter skal bookes i forvejen.",
    "type": "Natur"
   },
   {
    "n": "Gibraltar",
    "area": "Gibraltar",
    "min": 75,
    "q": "Gibraltar",
    "s": "Klippen med aberne, udsigt over Afrika og britisk stemning. Husk pas.",
    "type": "Udflugt"
   },
   {
    "n": "Nerja",
    "area": "Nerja",
    "min": 75,
    "q": "Cueva de Nerja",
    "s": "Hyggelig kystby med udsigtspunktet Balcón de Europa og store drypstenshuler.",
    "type": "By og huler"
   },
   {
    "n": "Setenil de las Bodegas",
    "area": "Cádiz",
    "min": 90,
    "q": "Setenil de las Bodegas",
    "s": "Landsby bygget ind under klippeudhæng.",
    "type": "Hvid landsby"
   },
   {
    "n": "Granada – Alhambra",
    "area": "Granada",
    "min": 120,
    "q": "Alhambra, Granada",
    "url": "https://tickets.alhambra-patronato.es",
    "s": "Det mauriske palads Alhambra. Billetter skal bookes i god tid.",
    "type": "Kultur"
   }
  ],
  "kidsList": [
   {
    "n": "Aquamijas",
    "area": "Mijas Costa",
    "min": 20,
    "q": "Aquamijas",
    "s": "Vandland med rutsjebaner. Kun åbent om sommeren.",
    "type": "Vandland"
   },
   {
    "n": "Bioparc Fuengirola",
    "area": "Fuengirola",
    "min": 25,
    "q": "Bioparc Fuengirola",
    "s": "Moderne zoo med dyr fra regnskoven i naturlige omgivelser.",
    "type": "Zoo"
   },
   {
    "n": "Sea Life Benalmádena",
    "area": "Benalmádena",
    "min": 35,
    "q": "Sea Life Benalmádena",
    "s": "Akvarium ved lystbådehavnen med hajer og skildpadder.",
    "type": "Akvarium"
   },
   {
    "n": "Selwo Marina",
    "area": "Benalmádena",
    "min": 35,
    "q": "Selwo Marina Benalmádena",
    "s": "Delfiner, søløver og pingviner.",
    "type": "Delfiner og dyr"
   },
   {
    "n": "Selwo Aventura",
    "area": "Estepona",
    "min": 40,
    "q": "Selwo Aventura Estepona",
    "s": "Safaripark hvor man kører rundt blandt dyrene.",
    "type": "Safaripark"
   }
  ],
  "kidsHouse": "I huset: 1 babyseng og 2 ekstra gæstesenge. Børn skal være under opsyn ved poolen.",
  "natureList": [
   {
    "n": "Hofsaess Tennis Academy",
    "area": "La Mairena",
    "min": 3,
    "q": "Hofsaess Tennis Academy, La Mairena",
    "s": "Tennisakademi i La Mairena med grus- og hardcourtbaner, åbent for alle.",
    "type": "Tennis"
   },
   {
    "n": "Refugio de Juanar",
    "area": "Sierra Blanca, Ojén",
    "min": 30,
    "q": "Refugio de Juanar, Ojén",
    "s": "Startsted for vandreture i pinjeskov, bl.a. op til udsigtspunktet Mirador del Macho Montés.",
    "type": "Vandring"
   },
   {
    "n": "Parque Nacional Sierra de las Nieves",
    "area": "Sierra de las Nieves",
    "min": 45,
    "q": "Parque Nacional Sierra de las Nieves",
    "s": "Nationalpark med bjerge, skove og hvide landsbyer. Mange afmærkede ruter.",
    "type": "Nationalpark"
   },
   {
    "n": "La Concha",
    "area": "Marbella",
    "min": 30,
    "q": "La Concha, Marbella",
    "s": "Marbellas eget bjerg. Hård tur, men en fantastisk udsigt. Start tidligt om sommeren.",
    "type": "Bjergtur"
   },
   {
    "n": "Istán og Río Verde",
    "area": "Istán",
    "min": 35,
    "q": "Istán",
    "s": "Lille bjerglandsby ved en sø med ture langs floden Río Verde.",
    "type": "Natur"
   }
  ],
  "expExtra": [
   {
    "key": "dagsture",
    "n": "Dagsture",
    "d": "45 min – 2 t",
    "s": "Málaga, Ronda, Gibraltar, Alhambra og mere."
   },
   {
    "key": "born",
    "n": "For børn",
    "d": "20–40 min",
    "s": "Vandland, zoo, akvarium og safaripark."
   },
   {
    "key": "natur",
    "n": "Natur, vandring og tennis",
    "d": "3–45 min",
    "s": "Vandreture i bjergene og tennis i La Mairena."
   }
  ],
  "listIntro": "Køretider er omtrentlige. Tjek åbningstider og book billetter, hvor det er nødvendigt.",
  "backTitle": "Kom igen",
  "backText": "Tak fordi I boede hos os. En anmeldelse betyder meget for os. Og næste gang kan I booke direkte hos os, så får I den bedste pris.",
  "backReview": "Skriv en anmeldelse",
  "backBook": "Book direkte",
  "backCode": "Rabatkode til direkte booking",
  "backTodo": "Rabatkode til direkte booking",
  "mkTitle": "Markeder og begivenheder",
  "mkText": "Ugentlige markeder og årets fester i området. Markederne holder som regel lukket på helligdage og under byens feria.",
  "mkSum": "Ugentlige markeder",
  "mkSumD": "10–30 min",
  "mkIntro": "Tidspunkter kan ændre sig, så tjek gerne før I kører. Kom tidligt, så er det nemmere at parkere.",
  "evSum": "Fester og begivenheder",
  "evSumD": "Hele året",
  "evIntro": "De præcise datoer skifter fra år til år. Listen starter med den aktuelle måned.",
  "mkHome": "Markeder i dag",
  "mkAll": "Se alle markeder",
  "mkToday": "I dag",
  "evNow": "Denne måned",
  "evNext": "Næste måned",
  "markets": [
   {
    "n": "Las Chapas-markedet",
    "area": "Elviria",
    "when": "Fredag",
    "hours": "9–14",
    "s": "Lille lokalmarked med frugt, grønt, tøj og husholdning. Det nærmeste marked.",
    "dow": [
     5
    ],
    "min": 10,
    "q": "Calle Pinsapo, Pinares de Elviria, Marbella"
   },
   {
    "n": "Økologisk marked",
    "area": "Elviria",
    "when": "1. og 3. lørdag i måneden",
    "hours": "9–14",
    "s": "Økologiske grøntsager, brød, ost, olivenolie og honning fra lokale producenter.",
    "dow": [
     6
    ],
    "min": 10,
    "q": "Pinares de Elviria, Marbella",
    "nth": [
     1,
     3
    ]
   },
   {
    "n": "Marbella-markedet",
    "area": "Marbella",
    "when": "Mandag",
    "hours": "9–14",
    "s": "Byens store ugemarked med over 300 boder: frugt, tøj, sko, tasker og meget mere.",
    "dow": [
     1
    ],
    "min": 20,
    "q": "Recinto Ferial Las Albarizas, Calle José Manuel Vallés, Marbella"
   },
   {
    "n": "Fuengirola-markedet",
    "area": "Fuengirola",
    "when": "Tirsdag",
    "hours": "9–14",
    "s": "Et af Andalusiens største markeder med over 450 boder. Godt til en hel formiddag.",
    "dow": [
     2
    ],
    "min": 25,
    "q": "Recinto Ferial, Fuengirola"
   },
   {
    "n": "San Pedro-markedet",
    "area": "San Pedro de Alcántara",
    "when": "Torsdag",
    "hours": "9–14",
    "s": "Stort lokalmarked med frugt, grønt, tøj og sko.",
    "dow": [
     4
    ],
    "min": 30,
    "q": "Calle Jorge Guillén, San Pedro de Alcántara"
   },
   {
    "n": "Loppemarkedet i Puerto Banús",
    "area": "Nueva Andalucía",
    "when": "Lørdag",
    "hours": "9–14",
    "s": "Brugte ting, antikviteter, kunsthåndværk og lidt af hvert. Hyggeligt at gå rundt i.",
    "dow": [
     6
    ],
    "min": 30,
    "q": "Avenida Pilar Calvo, Nueva Andalucía, Marbella"
   },
   {
    "n": "Loppemarkedet i Fuengirola",
    "area": "Fuengirola",
    "when": "Lørdag",
    "hours": "9–14",
    "s": "Over 300 boder med antikviteter, brugte ting og kunsthåndværk.",
    "dow": [
     6
    ],
    "min": 25,
    "q": "Recinto Ferial, Fuengirola"
   },
   {
    "n": "Søndagsmarkedet i Fuengirola",
    "area": "Fuengirola",
    "when": "Søndag",
    "hours": "9–14",
    "s": "Lædervarer, sko, tekstiler og kunsthåndværk. Et af de få markeder om søndagen.",
    "dow": [
     0
    ],
    "min": 25,
    "q": "Calle Méndez Núñez, Fuengirola"
   },
   {
    "n": "Kunsthåndværksmarkedet i Puerto Banús",
    "area": "Puerto Banús",
    "when": "Dagligt i juni–august",
    "hours": "Om aftenen",
    "s": "Sommermarked med smykker, kunst og håndlavede ting ved havnen.",
    "dow": [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "min": 30,
    "q": "Plaza Antonio Banderas, Puerto Banús",
    "season": [
     6,
     7,
     8
    ],
    "eve": 1
   }
  ],
  "events": [
   {
    "m": 1,
    "area": "Marbella",
    "when": "5. januar",
    "n": "Helligtrekongers-optog",
    "s": "Cabalgata de Reyes: optog med de tre vise mænd, der kaster slik til børnene."
   },
   {
    "m": 2,
    "area": "Marbella",
    "when": "Februar eller marts",
    "n": "Karneval",
    "s": "Udklædning, musik og optog i gaderne."
   },
   {
    "m": 3,
    "area": "Málaga og Marbella",
    "when": "Marts eller april",
    "n": "Semana Santa (påskeugen)",
    "s": "Store processioner med flotte figurer. Málaga har nogle af Spaniens mest berømte."
   },
   {
    "m": 5,
    "area": "Marbella – Juanar",
    "when": "Maj",
    "n": "Romería Cruz de Juanar",
    "s": "Pilgrimsvandring med heste og vogne op i bjergene til korset ved Juanar, tæt på huset."
   },
   {
    "m": 6,
    "area": "Marbella",
    "when": "Omkring 11. juni",
    "n": "Feria de San Bernabé",
    "s": "Marbellas store byfest i en uge med forlystelser, musik, flamenco og fest om natten."
   },
   {
    "m": 6,
    "area": "Strandene",
    "when": "23. juni",
    "n": "Noche de San Juan",
    "s": "Sankthans på stranden med bål, musik og fest til langt ud på natten."
   },
   {
    "m": 6,
    "area": "Ojén",
    "when": "Sidst i juni",
    "n": "Ojeando Festival",
    "s": "Lille, hyggelig musikfestival i Ojén med spanske bands."
   },
   {
    "m": 7,
    "area": "Marbella",
    "when": "16. juli",
    "n": "Virgen del Carmen",
    "s": "Fiskernes fest med procession ned til havet og både på vandet."
   },
   {
    "m": 7,
    "area": "Marbella",
    "when": "Juli–august",
    "n": "Starlite Festival",
    "s": "Koncerter med store internationale navne i et gammelt stenbrud. Køb billetter i god tid."
   },
   {
    "m": 8,
    "area": "Las Chapas / Elviria",
    "when": "Først i august",
    "n": "Feria de Las Chapas",
    "s": "Lokal byfest i Elviria, den nærmeste feria fra huset."
   },
   {
    "m": 8,
    "area": "Málaga",
    "when": "Midt i august",
    "n": "Feria de Málaga",
    "s": "En af Andalusiens største fester: dans, musik og fest i gaderne om dagen og på festpladsen om natten."
   },
   {
    "m": 10,
    "area": "Ojén",
    "when": "Omkring 9. oktober",
    "n": "Feria de Ojén",
    "s": "Landsbyens fest for skytshelgenen San Dionisio med musik, dans og boder i fem dage."
   },
   {
    "m": 10,
    "area": "San Pedro de Alcántara",
    "when": "Midt i oktober",
    "n": "Feria de San Pedro",
    "s": "Sæsonens sidste store feria på kysten."
   },
   {
    "m": 11,
    "area": "Ojén",
    "when": "1. november",
    "n": "Fiesta del Tostón",
    "s": "Familier mødes i naturen og rister kastanjer over bål."
   },
   {
    "m": 12,
    "area": "Marbella og Málaga",
    "when": "December",
    "n": "Jul i byerne",
    "s": "Julebelysning, julemarkeder og stemning i gamle bydel i Marbella og på Calle Larios i Málaga."
   }
  ],
  "rvTitle": "Skriv en anmeldelse",
  "rvAirbnb": "I har booket via Airbnb. Efter check-ud sender Airbnb jer en mail, hvor I kan anmelde opholdet. Det betyder rigtig meget for os.",
  "rvBooking": "I har booket via Booking.com. Efter check-ud sender Booking.com jer en mail, hvor I kan anmelde opholdet. Det betyder rigtig meget for os.",
  "rvVrbo": "I har booket via Vrbo. Efter check-ud sender Vrbo jer en mail, hvor I kan anmelde opholdet. Det betyder rigtig meget for os.",
  "rvDirect": "Tak fordi I boede hos os. Har I en idé til, hvordan huset kan blive endnu bedre, hører vi den meget gerne. Og næste gang kan I booke direkte hos os.",
  "rvAny": "Har I booket via Airbnb eller Booking.com, sender de jer en mail efter check-ud, hvor I kan anmelde opholdet. Det betyder rigtig meget for os. Har I en idé til, hvordan huset kan blive endnu bedre, hører vi den også gerne.",
  "rvIdea": "Giv et forslag",
  "rvBook": "Book direkte næste gang",
  "rvTitleDirect": "Tak for besøget"
 },
 "en": {
  "rulesTitle": "House rules",
  "rulesIntro": "So everyone has a good stay and the house is ready for the next guests.",
  "rules": [
   {
    "t": "Max. 12 people",
    "s": "The house sleeps 10–12. There are 5 bedrooms, 2 extra guest beds and 1 baby cot."
   },
   {
    "t": "No smoking indoors",
    "s": "You are welcome to smoke outside – please use an ashtray."
   },
   {
    "t": "Children at the pool",
    "s": "Children must always be supervised at the pool. No glass at the pool edge."
   },
   {
    "t": "Damage",
    "s": "If something breaks, please report it in the app under House. That is completely fine – we just want to know."
   },
   {
    "t": "Quiet and neighbours",
    "s": "Please respect the neighbours. Quiet from 11 pm."
   },
   {
    "t": "No parties or events",
    "s": "Parties and events of any kind are not allowed at the house."
   },
   {
    "t": "No pets",
    "s": "Pets are not allowed inside or outside the house."
   }
  ],
  "pracTitle": "Practical tips for Spain",
  "prac": [
   {
    "t": "Meal times",
    "s": "Lunch is usually 2–4 pm and dinner from 9 pm. Many restaurants open their kitchens for dinner around 8 pm."
   },
   {
    "t": "Shops and Sundays",
    "s": "Many smaller shops close on Sundays and some at midday. Larger supermarkets open longer."
   },
   {
    "t": "Pharmacy",
    "s": "Pharmacies have a green cross. Outside opening hours a duty pharmacy (farmacia de guardia) is open – it is posted on every pharmacy door."
   },
   {
    "t": "Tipping",
    "s": "Not required. It is common to round up or leave 5–10% for good service in restaurants."
   },
   {
    "t": "Tap water",
    "s": "Tap water is safe to drink, but many prefer bottled water for the taste."
   },
   {
    "t": "Electricity",
    "s": "230 V with European two-pin sockets. Guests from the UK and US need an adapter."
   },
   {
    "t": "Payment",
    "s": "Cards are accepted almost everywhere. Keep some cash for markets and chiringuitos."
   }
  ],
  "wordsTitle": "10 useful Spanish words",
  "words": [
   {
    "es": "Hola",
    "x": "Hello"
   },
   {
    "es": "Buenos días",
    "x": "Good morning"
   },
   {
    "es": "Por favor",
    "x": "Please"
   },
   {
    "es": "Gracias",
    "x": "Thank you"
   },
   {
    "es": "Perdón",
    "x": "Sorry"
   },
   {
    "es": "¿Cuánto cuesta?",
    "x": "How much is it?"
   },
   {
    "es": "La cuenta, por favor",
    "x": "The bill, please"
   },
   {
    "es": "Agua",
    "x": "Water"
   },
   {
    "es": "¡Ayuda!",
    "x": "Help!"
   },
   {
    "es": "Adiós",
    "x": "Goodbye"
   }
  ],
  "trTitle": "Getting around",
  "trIntro": "There is no public transport up to La Mairena, so a car is by far the easiest option.",
  "tr": [
   {
    "t": "Rental car",
    "s": "Pick up a car at Málaga airport. There is room for 4 cars on the property."
   },
   {
    "t": "Taxi and Uber",
    "s": "Uber and Cabify operate in the Marbella area. Book in good time to La Mairena."
   },
   {
    "t": "Airport transfer",
    "todo": "Your preferred transfer company and price"
   },
   {
    "t": "Train to Málaga",
    "s": "From Fuengirola the local train (Cercanías C1) runs to Málaga airport and centre, about 45 min."
   },
   {
    "t": "Bus",
    "s": "Buses run along the coast from Elviria to Marbella and Fuengirola, but not up to the house."
   },
   {
    "t": "Parking in Marbella",
    "s": "Use one of the underground car parks in the centre – easier than street parking."
   }
  ],
  "trips": [
   {
    "n": "Málaga",
    "area": "Málaga",
    "min": 45,
    "q": "Málaga centro",
    "s": "The Picasso Museum, the cathedral, the Alcazaba fortress and good shopping.",
    "type": "City"
   },
   {
    "n": "Ronda",
    "area": "Ronda",
    "min": 75,
    "q": "Ronda",
    "s": "The clifftop town with the famous Puente Nuevo bridge over the gorge.",
    "type": "Town"
   },
   {
    "n": "Caminito del Rey",
    "area": "Ardales",
    "min": 75,
    "q": "Caminito del Rey",
    "url": "https://www.caminitodelrey.info",
    "s": "Walkway along the cliff high above a gorge. Book tickets in advance.",
    "type": "Nature"
   },
   {
    "n": "Gibraltar",
    "area": "Gibraltar",
    "min": 75,
    "q": "Gibraltar",
    "s": "The Rock with its monkeys, views to Africa and a British feel. Bring your passport.",
    "type": "Day trip"
   },
   {
    "n": "Nerja",
    "area": "Nerja",
    "min": 75,
    "q": "Cueva de Nerja",
    "s": "Charming coastal town with the Balcón de Europa viewpoint and huge caves.",
    "type": "Town and caves"
   },
   {
    "n": "Setenil de las Bodegas",
    "area": "Cádiz",
    "min": 90,
    "q": "Setenil de las Bodegas",
    "s": "A village built under overhanging rocks.",
    "type": "White village"
   },
   {
    "n": "Granada – Alhambra",
    "area": "Granada",
    "min": 120,
    "q": "Alhambra, Granada",
    "url": "https://tickets.alhambra-patronato.es",
    "s": "The Moorish Alhambra palace. Book tickets well ahead.",
    "type": "Culture"
   }
  ],
  "kidsList": [
   {
    "n": "Aquamijas",
    "area": "Mijas Costa",
    "min": 20,
    "q": "Aquamijas",
    "s": "Water park with slides. Summer only.",
    "type": "Water park"
   },
   {
    "n": "Bioparc Fuengirola",
    "area": "Fuengirola",
    "min": 25,
    "q": "Bioparc Fuengirola",
    "s": "Modern zoo with rainforest animals in natural settings.",
    "type": "Zoo"
   },
   {
    "n": "Sea Life Benalmádena",
    "area": "Benalmádena",
    "min": 35,
    "q": "Sea Life Benalmádena",
    "s": "Aquarium by the marina with sharks and turtles.",
    "type": "Aquarium"
   },
   {
    "n": "Selwo Marina",
    "area": "Benalmádena",
    "min": 35,
    "q": "Selwo Marina Benalmádena",
    "s": "Dolphins, sea lions and penguins.",
    "type": "Dolphins and animals"
   },
   {
    "n": "Selwo Aventura",
    "area": "Estepona",
    "min": 40,
    "q": "Selwo Aventura Estepona",
    "s": "Safari park where you drive among the animals.",
    "type": "Safari park"
   }
  ],
  "kidsHouse": "In the house: 1 baby cot and 2 extra guest beds. Children must be supervised at the pool.",
  "natureList": [
   {
    "n": "Hofsaess Tennis Academy",
    "area": "La Mairena",
    "min": 3,
    "q": "Hofsaess Tennis Academy, La Mairena",
    "s": "Tennis academy in La Mairena with clay and hard courts, open to everyone.",
    "type": "Tennis"
   },
   {
    "n": "Refugio de Juanar",
    "area": "Sierra Blanca, Ojén",
    "min": 30,
    "q": "Refugio de Juanar, Ojén",
    "s": "Starting point for walks in the pine forest, e.g. up to the Mirador del Macho Montés viewpoint.",
    "type": "Hiking"
   },
   {
    "n": "Parque Nacional Sierra de las Nieves",
    "area": "Sierra de las Nieves",
    "min": 45,
    "q": "Parque Nacional Sierra de las Nieves",
    "s": "National park with mountains, forests and white villages. Many marked trails.",
    "type": "National park"
   },
   {
    "n": "La Concha",
    "area": "Marbella",
    "min": 30,
    "q": "La Concha, Marbella",
    "s": "Marbella's own mountain. A hard hike with fantastic views. Start early in summer.",
    "type": "Mountain hike"
   },
   {
    "n": "Istán og Río Verde",
    "area": "Istán",
    "min": 35,
    "q": "Istán",
    "s": "Small mountain village by a lake with walks along the Río Verde river.",
    "type": "Nature"
   }
  ],
  "expExtra": [
   {
    "key": "dagsture",
    "n": "Day trips",
    "d": "45 min – 2 h",
    "s": "Málaga, Ronda, Gibraltar, the Alhambra and more."
   },
   {
    "key": "born",
    "n": "For children",
    "d": "20–40 min",
    "s": "Water park, zoo, aquarium and safari park."
   },
   {
    "key": "natur",
    "n": "Nature, hiking and tennis",
    "d": "3–45 min",
    "s": "Mountain walks and tennis in La Mairena."
   }
  ],
  "listIntro": "Drive times are approximate. Check opening hours and book tickets where needed.",
  "backTitle": "Come back",
  "backText": "Thank you for staying with us. A review means a lot to us. Next time, book directly with us for the best price.",
  "backReview": "Write a review",
  "backBook": "Book direct",
  "backCode": "Discount code for direct booking",
  "backTodo": "Discount code for direct booking",
  "mkTitle": "Markets and events",
  "mkText": "Weekly markets and the year's fiestas nearby. Markets are usually closed on public holidays and during the town's feria.",
  "mkSum": "Weekly markets",
  "mkSumD": "10–30 min",
  "mkIntro": "Times can change, so check before you go. Arrive early for easier parking.",
  "evSum": "Fiestas and events",
  "evSumD": "All year",
  "evIntro": "Exact dates change from year to year. The list starts with the current month.",
  "mkHome": "Markets today",
  "mkAll": "See all markets",
  "mkToday": "Today",
  "evNow": "This month",
  "evNext": "Next month",
  "markets": [
   {
    "n": "Las Chapas market",
    "area": "Elviria",
    "when": "Friday",
    "hours": "9–14",
    "s": "Small local market with fruit, veg, clothes and household goods. The nearest market.",
    "dow": [
     5
    ],
    "min": 10,
    "q": "Calle Pinsapo, Pinares de Elviria, Marbella"
   },
   {
    "n": "Organic market",
    "area": "Elviria",
    "when": "1st and 3rd Saturday of the month",
    "hours": "9–14",
    "s": "Organic vegetables, bread, cheese, olive oil and honey from local producers.",
    "dow": [
     6
    ],
    "min": 10,
    "q": "Pinares de Elviria, Marbella",
    "nth": [
     1,
     3
    ]
   },
   {
    "n": "Marbella market",
    "area": "Marbella",
    "when": "Monday",
    "hours": "9–14",
    "s": "The town's big weekly market with over 300 stalls: fruit, clothes, shoes, bags and more.",
    "dow": [
     1
    ],
    "min": 20,
    "q": "Recinto Ferial Las Albarizas, Calle José Manuel Vallés, Marbella"
   },
   {
    "n": "Fuengirola market",
    "area": "Fuengirola",
    "when": "Tuesday",
    "hours": "9–14",
    "s": "One of Andalusia's largest markets with over 450 stalls. Worth a whole morning.",
    "dow": [
     2
    ],
    "min": 25,
    "q": "Recinto Ferial, Fuengirola"
   },
   {
    "n": "San Pedro market",
    "area": "San Pedro de Alcántara",
    "when": "Thursday",
    "hours": "9–14",
    "s": "Large local market with fruit, veg, clothes and shoes.",
    "dow": [
     4
    ],
    "min": 30,
    "q": "Calle Jorge Guillén, San Pedro de Alcántara"
   },
   {
    "n": "Puerto Banús flea market",
    "area": "Nueva Andalucía",
    "when": "Saturday",
    "hours": "9–14",
    "s": "Second-hand goods, antiques, crafts and a bit of everything. Fun to browse.",
    "dow": [
     6
    ],
    "min": 30,
    "q": "Avenida Pilar Calvo, Nueva Andalucía, Marbella"
   },
   {
    "n": "Fuengirola flea market",
    "area": "Fuengirola",
    "when": "Saturday",
    "hours": "9–14",
    "s": "Over 300 stalls with antiques, second-hand goods and crafts.",
    "dow": [
     6
    ],
    "min": 25,
    "q": "Recinto Ferial, Fuengirola"
   },
   {
    "n": "Fuengirola Sunday market",
    "area": "Fuengirola",
    "when": "Sunday",
    "hours": "9–14",
    "s": "Leather goods, shoes, textiles and crafts. One of the few Sunday markets.",
    "dow": [
     0
    ],
    "min": 25,
    "q": "Calle Méndez Núñez, Fuengirola"
   },
   {
    "n": "Puerto Banús craft fair",
    "area": "Puerto Banús",
    "when": "Daily in June–August",
    "hours": "Evenings",
    "s": "Summer market with jewellery, art and handmade goods by the marina.",
    "dow": [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "min": 30,
    "q": "Plaza Antonio Banderas, Puerto Banús",
    "season": [
     6,
     7,
     8
    ],
    "eve": 1
   }
  ],
  "events": [
   {
    "m": 1,
    "area": "Marbella",
    "when": "5 January",
    "n": "Three Kings parade",
    "s": "Cabalgata de Reyes: the Three Wise Men parade and throw sweets to the children."
   },
   {
    "m": 2,
    "area": "Marbella",
    "when": "February or March",
    "n": "Carnival",
    "s": "Costumes, music and parades in the streets."
   },
   {
    "m": 3,
    "area": "Málaga and Marbella",
    "when": "March or April",
    "n": "Semana Santa (Holy Week)",
    "s": "Grand processions with ornate floats. Málaga's are among Spain's most famous."
   },
   {
    "m": 5,
    "area": "Marbella – Juanar",
    "when": "May",
    "n": "Romería Cruz de Juanar",
    "s": "Pilgrimage with horses and carts up into the mountains to the Juanar cross, close to the house."
   },
   {
    "m": 6,
    "area": "Marbella",
    "when": "Around 11 June",
    "n": "Feria de San Bernabé",
    "s": "Marbella's big week-long fair with rides, music, flamenco and partying at night."
   },
   {
    "m": 6,
    "area": "The beaches",
    "when": "23 June",
    "n": "Noche de San Juan",
    "s": "Midsummer on the beach with bonfires, music and partying late into the night."
   },
   {
    "m": 6,
    "area": "Ojén",
    "when": "Late June",
    "n": "Ojeando Festival",
    "s": "Small, friendly music festival in Ojén with Spanish bands."
   },
   {
    "m": 7,
    "area": "Marbella",
    "when": "16 July",
    "n": "Virgen del Carmen",
    "s": "The fishermen's fiesta with a procession to the sea and boats on the water."
   },
   {
    "m": 7,
    "area": "Marbella",
    "when": "July–August",
    "n": "Starlite Festival",
    "s": "Concerts with big international names in an old quarry. Book tickets early."
   },
   {
    "m": 8,
    "area": "Las Chapas / Elviria",
    "when": "Early August",
    "n": "Feria de Las Chapas",
    "s": "Local fair in Elviria, the nearest feria to the house."
   },
   {
    "m": 8,
    "area": "Málaga",
    "when": "Mid August",
    "n": "Feria de Málaga",
    "s": "One of Andalusia's biggest fiestas: dancing and music in the streets by day and at the fairground by night."
   },
   {
    "m": 10,
    "area": "Ojén",
    "when": "Around 9 October",
    "n": "Feria de Ojén",
    "s": "The village fiesta for its patron saint San Dionisio, with music, dancing and stalls for five days."
   },
   {
    "m": 10,
    "area": "San Pedro de Alcántara",
    "when": "Mid October",
    "n": "Feria de San Pedro",
    "s": "The last big feria of the season on the coast."
   },
   {
    "m": 11,
    "area": "Ojén",
    "when": "1 November",
    "n": "Fiesta del Tostón",
    "s": "Families gather in the countryside to roast chestnuts over a fire."
   },
   {
    "m": 12,
    "area": "Marbella and Málaga",
    "when": "December",
    "n": "Christmas in town",
    "s": "Christmas lights, markets and atmosphere in Marbella's old town and on Calle Larios in Málaga."
   }
  ],
  "rvTitle": "Write a review",
  "rvAirbnb": "You booked via Airbnb. After check-out, Airbnb will email you a link to review your stay. It means a lot to us.",
  "rvBooking": "You booked via Booking.com. After check-out, Booking.com will email you a link to review your stay. It means a lot to us.",
  "rvVrbo": "You booked via Vrbo. After check-out, Vrbo will email you a link to review your stay. It means a lot to us.",
  "rvDirect": "Thank you for staying with us. If you have an idea for making the house even better, we'd love to hear it. Next time, you can book directly with us.",
  "rvAny": "If you booked via Airbnb or Booking.com, they will email you after check-out so you can review your stay. It means a lot to us. If you have an idea for making the house even better, we'd love to hear it too.",
  "rvIdea": "Share an idea",
  "rvBook": "Book direct next time",
  "rvTitleDirect": "Thank you for staying"
 },
 "es": {
  "rulesTitle": "Normas de la casa",
  "rulesIntro": "Para que todos disfruten y la casa esté lista para los próximos huéspedes.",
  "rules": [
   {
    "t": "Máx. 12 personas",
    "s": "La casa es para 10–12 huéspedes. Hay 5 dormitorios, 2 camas supletorias y 1 cuna."
   },
   {
    "t": "Prohibido fumar dentro",
    "s": "Se puede fumar fuera; usad un cenicero, por favor."
   },
   {
    "t": "Niños en la piscina",
    "s": "Los niños siempre deben estar vigilados en la piscina. Nada de vidrio junto a la piscina."
   },
   {
    "t": "Daños",
    "s": "Si algo se rompe, avisad en la app en La casa. No pasa nada, solo queremos saberlo."
   },
   {
    "t": "Descanso y vecinos",
    "s": "Respetad a los vecinos. Silencio a partir de las 23:00."
   },
   {
    "t": "No se permiten fiestas ni eventos",
    "s": "No está permitido celebrar fiestas ni ningún tipo de evento en la casa."
   },
   {
    "t": "No se admiten mascotas",
    "s": "No se permiten mascotas ni dentro ni fuera de la casa."
   }
  ],
  "pracTitle": "Consejos prácticos",
  "prac": [
   {
    "t": "Horarios de comidas",
    "s": "Se come normalmente de 14 a 16 h y se cena a partir de las 21 h."
   },
   {
    "t": "Tiendas y domingos",
    "s": "Muchas tiendas pequeñas cierran los domingos y algunas a mediodía. Los supermercados grandes abren más horas."
   },
   {
    "t": "Farmacia",
    "s": "Las farmacias tienen una cruz verde. Fuera de horario hay una farmacia de guardia, indicada en la puerta de todas las farmacias."
   },
   {
    "t": "Propinas",
    "s": "No son obligatorias. Es habitual redondear o dejar un 5–10 % si el servicio es bueno."
   },
   {
    "t": "Agua del grifo",
    "s": "Es potable, aunque mucha gente prefiere agua embotellada por el sabor."
   },
   {
    "t": "Electricidad",
    "s": "230 V y enchufes europeos. Los huéspedes de Reino Unido y EE. UU. necesitan adaptador."
   },
   {
    "t": "Pago",
    "s": "Se acepta tarjeta casi en todas partes. Llevad algo de efectivo para mercadillos y chiringuitos."
   }
  ],
  "wordsTitle": "10 palabras útiles",
  "words": [
   {
    "es": "Hola",
    "x": "Hello"
   },
   {
    "es": "Buenos días",
    "x": "Good morning"
   },
   {
    "es": "Por favor",
    "x": "Please"
   },
   {
    "es": "Gracias",
    "x": "Thank you"
   },
   {
    "es": "Perdón",
    "x": "Sorry"
   },
   {
    "es": "¿Cuánto cuesta?",
    "x": "How much is it?"
   },
   {
    "es": "La cuenta, por favor",
    "x": "The bill, please"
   },
   {
    "es": "Agua",
    "x": "Water"
   },
   {
    "es": "¡Ayuda!",
    "x": "Help!"
   },
   {
    "es": "Adiós",
    "x": "Goodbye"
   }
  ],
  "trTitle": "Transporte",
  "trIntro": "No hay transporte público hasta La Mairena, así que el coche es lo más cómodo.",
  "tr": [
   {
    "t": "Coche de alquiler",
    "s": "Recogedlo en el aeropuerto de Málaga. Hay sitio para 4 coches en la parcela."
   },
   {
    "t": "Taxi y Uber",
    "s": "Uber y Cabify funcionan en la zona de Marbella. Mejor reservar con tiempo hasta La Mairena."
   },
   {
    "t": "Traslado al aeropuerto",
    "todo": "Vuestra empresa de traslados preferida y precio"
   },
   {
    "t": "Tren a Málaga",
    "s": "Desde Fuengirola el Cercanías C1 va al aeropuerto y al centro de Málaga, unos 45 min."
   },
   {
    "t": "Autobús",
    "s": "Hay autobuses por la costa de Elviria a Marbella y Fuengirola, pero no suben a la casa."
   },
   {
    "t": "Aparcar en Marbella",
    "s": "Usad un parking subterráneo del centro; es más fácil que buscar sitio en la calle."
   }
  ],
  "trips": [
   {
    "n": "Málaga",
    "area": "Málaga",
    "min": 45,
    "q": "Málaga centro",
    "s": "Museo Picasso, catedral, Alcazaba y buenas compras.",
    "type": "Ciudad"
   },
   {
    "n": "Ronda",
    "area": "Ronda",
    "min": 75,
    "q": "Ronda",
    "s": "La ciudad sobre el tajo con el famoso Puente Nuevo.",
    "type": "Pueblo"
   },
   {
    "n": "Caminito del Rey",
    "area": "Ardales",
    "min": 75,
    "q": "Caminito del Rey",
    "url": "https://www.caminitodelrey.info",
    "s": "Pasarela colgada sobre el desfiladero. Hay que reservar entrada.",
    "type": "Naturaleza"
   },
   {
    "n": "Gibraltar",
    "area": "Gibraltar",
    "min": 75,
    "q": "Gibraltar",
    "s": "El Peñón con sus monos y vistas a África. Llevad pasaporte.",
    "type": "Excursión"
   },
   {
    "n": "Nerja",
    "area": "Nerja",
    "min": 75,
    "q": "Cueva de Nerja",
    "s": "Pueblo costero con el Balcón de Europa y la Cueva de Nerja.",
    "type": "Pueblo y cuevas"
   },
   {
    "n": "Setenil de las Bodegas",
    "area": "Cádiz",
    "min": 90,
    "q": "Setenil de las Bodegas",
    "s": "Pueblo construido bajo las rocas.",
    "type": "Pueblo blanco"
   },
   {
    "n": "Granada – Alhambra",
    "area": "Granada",
    "min": 120,
    "q": "Alhambra, Granada",
    "url": "https://tickets.alhambra-patronato.es",
    "s": "La Alhambra. Reservad la entrada con mucha antelación.",
    "type": "Cultura"
   }
  ],
  "kidsList": [
   {
    "n": "Aquamijas",
    "area": "Mijas Costa",
    "min": 20,
    "q": "Aquamijas",
    "s": "Parque acuático con toboganes. Solo en verano.",
    "type": "Parque acuático"
   },
   {
    "n": "Bioparc Fuengirola",
    "area": "Fuengirola",
    "min": 25,
    "q": "Bioparc Fuengirola",
    "s": "Zoo moderno con animales de selva.",
    "type": "Zoo"
   },
   {
    "n": "Sea Life Benalmádena",
    "area": "Benalmádena",
    "min": 35,
    "q": "Sea Life Benalmádena",
    "s": "Acuario junto al puerto con tiburones y tortugas.",
    "type": "Acuario"
   },
   {
    "n": "Selwo Marina",
    "area": "Benalmádena",
    "min": 35,
    "q": "Selwo Marina Benalmádena",
    "s": "Delfines, leones marinos y pingüinos.",
    "type": "Delfines y animales"
   },
   {
    "n": "Selwo Aventura",
    "area": "Estepona",
    "min": 40,
    "q": "Selwo Aventura Estepona",
    "s": "Parque safari entre los animales.",
    "type": "Safari"
   }
  ],
  "kidsHouse": "En la casa: 1 cuna y 2 camas supletorias. Los niños deben estar vigilados en la piscina.",
  "natureList": [
   {
    "n": "Hofsaess Tennis Academy",
    "area": "La Mairena",
    "min": 3,
    "q": "Hofsaess Tennis Academy, La Mairena",
    "s": "Academia de tenis en La Mairena con pistas de tierra y duras, abierta a todos.",
    "type": "Tenis"
   },
   {
    "n": "Refugio de Juanar",
    "area": "Sierra Blanca, Ojén",
    "min": 30,
    "q": "Refugio de Juanar, Ojén",
    "s": "Punto de partida de rutas por el pinar, como el Mirador del Macho Montés.",
    "type": "Senderismo"
   },
   {
    "n": "Parque Nacional Sierra de las Nieves",
    "area": "Sierra de las Nieves",
    "min": 45,
    "q": "Parque Nacional Sierra de las Nieves",
    "s": "Parque nacional con montañas, bosques y pueblos blancos. Muchas rutas señalizadas.",
    "type": "Parque nacional"
   },
   {
    "n": "La Concha",
    "area": "Marbella",
    "min": 30,
    "q": "La Concha, Marbella",
    "s": "La montaña de Marbella. Ruta dura con vistas espectaculares. Salid temprano en verano.",
    "type": "Ruta de montaña"
   },
   {
    "n": "Istán og Río Verde",
    "area": "Istán",
    "min": 35,
    "q": "Istán",
    "s": "Pueblo junto a un embalse con rutas por el Río Verde.",
    "type": "Naturaleza"
   }
  ],
  "expExtra": [
   {
    "key": "dagsture",
    "n": "Excursiones",
    "d": "45 min – 2 h",
    "s": "Málaga, Ronda, Gibraltar, la Alhambra y más."
   },
   {
    "key": "born",
    "n": "Para niños",
    "d": "20–40 min",
    "s": "Parque acuático, zoo, acuario y safari."
   },
   {
    "key": "natur",
    "n": "Naturaleza, senderismo y tenis",
    "d": "3–45 min",
    "s": "Rutas de montaña y tenis en La Mairena."
   }
  ],
  "listIntro": "Los tiempos son aproximados. Consultad horarios y reservad entradas cuando haga falta.",
  "backTitle": "Volved pronto",
  "backText": "Gracias por alojaros con nosotros. Una reseña significa mucho. La próxima vez, reservad directamente para el mejor precio.",
  "backReview": "Escribir una reseña",
  "backBook": "Reservar directamente",
  "backCode": "Código de descuento",
  "backTodo": "Código de descuento para reserva directa",
  "mkTitle": "Mercadillos y eventos",
  "mkText": "Mercadillos semanales y las fiestas del año en la zona. Los mercadillos suelen cerrar en festivos y durante la feria.",
  "mkSum": "Mercadillos semanales",
  "mkSumD": "10–30 min",
  "mkIntro": "Los horarios pueden cambiar; conviene comprobarlos. Llegad pronto para aparcar mejor.",
  "evSum": "Fiestas y eventos",
  "evSumD": "Todo el año",
  "evIntro": "Las fechas exactas cambian cada año. La lista empieza por el mes actual.",
  "mkHome": "Mercadillos hoy",
  "mkAll": "Ver todos",
  "mkToday": "Hoy",
  "evNow": "Este mes",
  "evNext": "Próximo mes",
  "markets": [
   {
    "n": "Mercadillo de Las Chapas",
    "area": "Elviria",
    "when": "Viernes",
    "hours": "9–14",
    "s": "Pequeño mercadillo local con fruta, verdura, ropa y menaje. El más cercano.",
    "dow": [
     5
    ],
    "min": 10,
    "q": "Calle Pinsapo, Pinares de Elviria, Marbella"
   },
   {
    "n": "Mercadillo ecológico",
    "area": "Elviria",
    "when": "1.er y 3.er sábado del mes",
    "hours": "9–14",
    "s": "Verdura ecológica, pan, queso, aceite y miel de productores locales.",
    "dow": [
     6
    ],
    "min": 10,
    "q": "Pinares de Elviria, Marbella",
    "nth": [
     1,
     3
    ]
   },
   {
    "n": "Mercadillo de Marbella",
    "area": "Marbella",
    "when": "Lunes",
    "hours": "9–14",
    "s": "El gran mercadillo semanal con más de 300 puestos: fruta, ropa, calzado, bolsos y más.",
    "dow": [
     1
    ],
    "min": 20,
    "q": "Recinto Ferial Las Albarizas, Calle José Manuel Vallés, Marbella"
   },
   {
    "n": "Mercadillo de Fuengirola",
    "area": "Fuengirola",
    "when": "Martes",
    "hours": "9–14",
    "s": "Uno de los mayores de Andalucía, con más de 450 puestos. Para toda la mañana.",
    "dow": [
     2
    ],
    "min": 25,
    "q": "Recinto Ferial, Fuengirola"
   },
   {
    "n": "Mercadillo de San Pedro",
    "area": "San Pedro de Alcántara",
    "when": "Jueves",
    "hours": "9–14",
    "s": "Gran mercadillo local con fruta, verdura, ropa y calzado.",
    "dow": [
     4
    ],
    "min": 30,
    "q": "Calle Jorge Guillén, San Pedro de Alcántara"
   },
   {
    "n": "Rastro de Puerto Banús",
    "area": "Nueva Andalucía",
    "when": "Sábado",
    "hours": "9–14",
    "s": "Segunda mano, antigüedades, artesanía y un poco de todo.",
    "dow": [
     6
    ],
    "min": 30,
    "q": "Avenida Pilar Calvo, Nueva Andalucía, Marbella"
   },
   {
    "n": "Rastro de Fuengirola",
    "area": "Fuengirola",
    "when": "Sábado",
    "hours": "9–14",
    "s": "Más de 300 puestos de antigüedades, segunda mano y artesanía.",
    "dow": [
     6
    ],
    "min": 25,
    "q": "Recinto Ferial, Fuengirola"
   },
   {
    "n": "Mercadillo dominical de Fuengirola",
    "area": "Fuengirola",
    "when": "Domingo",
    "hours": "9–14",
    "s": "Piel, calzado, textil y artesanía. Uno de los pocos en domingo.",
    "dow": [
     0
    ],
    "min": 25,
    "q": "Calle Méndez Núñez, Fuengirola"
   },
   {
    "n": "Muestra de artesanía de Puerto Banús",
    "area": "Puerto Banús",
    "when": "A diario en junio–agosto",
    "hours": "Por la tarde-noche",
    "s": "Mercado de verano con joyas, arte y artesanía junto al puerto.",
    "dow": [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "min": 30,
    "q": "Plaza Antonio Banderas, Puerto Banús",
    "season": [
     6,
     7,
     8
    ],
    "eve": 1
   }
  ],
  "events": [
   {
    "m": 1,
    "area": "Marbella",
    "when": "5 de enero",
    "n": "Cabalgata de Reyes",
    "s": "Los Reyes Magos recorren las calles y lanzan caramelos a los niños."
   },
   {
    "m": 2,
    "area": "Marbella",
    "when": "Febrero o marzo",
    "n": "Carnaval",
    "s": "Disfraces, música y desfiles por las calles."
   },
   {
    "m": 3,
    "area": "Málaga y Marbella",
    "when": "Marzo o abril",
    "n": "Semana Santa",
    "s": "Grandes procesiones; las de Málaga están entre las más famosas de España."
   },
   {
    "m": 5,
    "area": "Marbella – Juanar",
    "when": "Mayo",
    "n": "Romería Cruz de Juanar",
    "s": "Romería con caballos y carretas hasta la Cruz de Juanar, cerca de la casa."
   },
   {
    "m": 6,
    "area": "Marbella",
    "when": "Alrededor del 11 de junio",
    "n": "Feria de San Bernabé",
    "s": "La gran feria de Marbella: atracciones, música, flamenco y fiesta nocturna."
   },
   {
    "m": 6,
    "area": "Las playas",
    "when": "23 de junio",
    "n": "Noche de San Juan",
    "s": "Hogueras, música y fiesta en la playa hasta muy tarde."
   },
   {
    "m": 6,
    "area": "Ojén",
    "when": "Finales de junio",
    "n": "Ojeando Festival",
    "s": "Pequeño festival de música en Ojén con grupos españoles."
   },
   {
    "m": 7,
    "area": "Marbella",
    "when": "16 de julio",
    "n": "Virgen del Carmen",
    "s": "Fiesta marinera con procesión hasta el mar y barcas en el agua."
   },
   {
    "m": 7,
    "area": "Marbella",
    "when": "Julio–agosto",
    "n": "Starlite Festival",
    "s": "Conciertos de grandes artistas en una antigua cantera. Reservad pronto."
   },
   {
    "m": 8,
    "area": "Las Chapas / Elviria",
    "when": "Principios de agosto",
    "n": "Feria de Las Chapas",
    "s": "Feria local en Elviria, la más cercana a la casa."
   },
   {
    "m": 8,
    "area": "Málaga",
    "when": "Mediados de agosto",
    "n": "Feria de Málaga",
    "s": "Una de las grandes de Andalucía: feria de día en el centro y de noche en el real."
   },
   {
    "m": 10,
    "area": "Ojén",
    "when": "Alrededor del 9 de octubre",
    "n": "Feria de Ojén",
    "s": "Fiestas en honor a San Dionisio con música, baile y puestos durante cinco días."
   },
   {
    "m": 10,
    "area": "San Pedro de Alcántara",
    "when": "Mediados de octubre",
    "n": "Feria de San Pedro",
    "s": "La última gran feria de la temporada en la costa."
   },
   {
    "m": 11,
    "area": "Ojén",
    "when": "1 de noviembre",
    "n": "Fiesta del Tostón",
    "s": "Las familias se reúnen en el campo para asar castañas."
   },
   {
    "m": 12,
    "area": "Marbella y Málaga",
    "when": "Diciembre",
    "n": "Navidad",
    "s": "Luces, mercadillos navideños y ambiente en el casco antiguo de Marbella y la calle Larios de Málaga."
   }
  ],
  "rvTitle": "Escribid una reseña",
  "rvAirbnb": "Reservasteis por Airbnb. Tras la salida, Airbnb os enviará un correo para valorar la estancia. Significa mucho para nosotros.",
  "rvBooking": "Reservasteis por Booking.com. Tras la salida, Booking.com os enviará un correo para valorar la estancia. Significa mucho para nosotros.",
  "rvVrbo": "Reservasteis por Vrbo. Tras la salida, Vrbo os enviará un correo para valorar la estancia. Significa mucho para nosotros.",
  "rvDirect": "Gracias por alojaros con nosotros. Si tenéis alguna idea para mejorar la casa, nos encantará oírla. La próxima vez podéis reservar directamente con nosotros.",
  "rvAny": "Si reservasteis por Airbnb o Booking.com, os enviarán un correo tras la salida para valorar la estancia. Significa mucho para nosotros. Si tenéis una idea para mejorar la casa, también nos encantará oírla.",
  "rvIdea": "Dejad una sugerencia",
  "rvBook": "Reservad directamente",
  "rvTitleDirect": "Gracias por la visita"
 },
 "de": {
  "rulesTitle": "Hausregeln",
  "rulesIntro": "Damit alle einen schönen Aufenthalt haben und das Haus für die nächsten Gäste bereit ist.",
  "rules": [
   {
    "t": "Max. 12 Personen",
    "s": "Das Haus ist für 10–12 Gäste. Es gibt 5 Schlafzimmer, 2 Zustellbetten und 1 Babybett."
   },
   {
    "t": "Rauchen im Haus verboten",
    "s": "Rauchen ist draußen erlaubt – bitte einen Aschenbecher benutzen."
   },
   {
    "t": "Kinder am Pool",
    "s": "Kinder müssen am Pool immer beaufsichtigt werden. Kein Glas am Beckenrand."
   },
   {
    "t": "Schäden",
    "s": "Wenn etwas kaputtgeht, melden Sie es bitte in der App unter Haus. Das ist völlig in Ordnung – wir möchten es nur wissen."
   },
   {
    "t": "Ruhe und Nachbarn",
    "s": "Bitte nehmen Sie Rücksicht auf die Nachbarn. Ab 23:00 Uhr herrscht Ruhe."
   },
   {
    "t": "Keine Partys oder Veranstaltungen",
    "s": "Partys und Veranstaltungen jeglicher Art sind im Haus nicht erlaubt."
   },
   {
    "t": "Keine Haustiere",
    "s": "Haustiere sind weder im Haus noch auf dem Grundstück erlaubt."
   }
  ],
  "pracTitle": "Praktisches für Spanien",
  "prac": [
   {
    "t": "Essenszeiten",
    "s": "Mittagessen meist 14–16 Uhr, Abendessen ab 21 Uhr. Viele Restaurantküchen öffnen abends erst gegen 20 Uhr."
   },
   {
    "t": "Geschäfte und Sonntage",
    "s": "Viele kleinere Geschäfte sind sonntags und teils mittags geschlossen. Größere Supermärkte haben länger geöffnet."
   },
   {
    "t": "Apotheke",
    "s": "Apotheken haben ein grünes Kreuz. Außerhalb der Öffnungszeiten hat eine Notdienst-Apotheke (farmacia de guardia) geöffnet – sie steht an jeder Apothekentür."
   },
   {
    "t": "Trinkgeld",
    "s": "Nicht Pflicht. Üblich ist Aufrunden oder 5–10 % bei gutem Service."
   },
   {
    "t": "Leitungswasser",
    "s": "Trinkbar, viele bevorzugen aber wegen des Geschmacks Flaschenwasser."
   },
   {
    "t": "Strom",
    "s": "230 V mit europäischen Steckdosen. Gäste aus UK und USA brauchen einen Adapter."
   },
   {
    "t": "Bezahlen",
    "s": "Karten werden fast überall akzeptiert. Etwas Bargeld für Märkte und Chiringuitos mitnehmen."
   }
  ],
  "wordsTitle": "10 nützliche spanische Wörter",
  "words": [
   {
    "es": "Hola",
    "x": "Hallo"
   },
   {
    "es": "Buenos días",
    "x": "Guten Morgen"
   },
   {
    "es": "Por favor",
    "x": "Bitte"
   },
   {
    "es": "Gracias",
    "x": "Danke"
   },
   {
    "es": "Perdón",
    "x": "Entschuldigung"
   },
   {
    "es": "¿Cuánto cuesta?",
    "x": "Was kostet das?"
   },
   {
    "es": "La cuenta, por favor",
    "x": "Die Rechnung, bitte"
   },
   {
    "es": "Agua",
    "x": "Wasser"
   },
   {
    "es": "¡Ayuda!",
    "x": "Hilfe!"
   },
   {
    "es": "Adiós",
    "x": "Tschüss"
   }
  ],
  "trTitle": "Unterwegs",
  "trIntro": "Es gibt keine öffentlichen Verkehrsmittel nach La Mairena, ein Auto ist daher am einfachsten.",
  "tr": [
   {
    "t": "Mietwagen",
    "s": "Am Flughafen Málaga abholen. Auf dem Grundstück ist Platz für 4 Autos."
   },
   {
    "t": "Taxi und Uber",
    "s": "Uber und Cabify fahren im Raum Marbella. Nach La Mairena rechtzeitig bestellen."
   },
   {
    "t": "Flughafentransfer",
    "todo": "Ihr bevorzugtes Transferunternehmen und Preis"
   },
   {
    "t": "Zug nach Málaga",
    "s": "Ab Fuengirola fährt die S-Bahn (Cercanías C1) zum Flughafen und ins Zentrum von Málaga, ca. 45 Min."
   },
   {
    "t": "Bus",
    "s": "Busse fahren entlang der Küste von Elviria nach Marbella und Fuengirola, aber nicht zum Haus."
   },
   {
    "t": "Parken in Marbella",
    "s": "Am besten eines der Tiefgaragen im Zentrum nutzen."
   }
  ],
  "trips": [
   {
    "n": "Málaga",
    "area": "Málaga",
    "min": 45,
    "q": "Málaga centro",
    "s": "Picasso-Museum, Kathedrale, Festung Alcazaba und gute Einkaufsstraßen.",
    "type": "Stadt"
   },
   {
    "n": "Ronda",
    "area": "Ronda",
    "min": 75,
    "q": "Ronda",
    "s": "Die Stadt auf dem Felsen mit der berühmten Brücke Puente Nuevo.",
    "type": "Stadt"
   },
   {
    "n": "Caminito del Rey",
    "area": "Ardales",
    "min": 75,
    "q": "Caminito del Rey",
    "url": "https://www.caminitodelrey.info",
    "s": "Steg an der Felswand hoch über einer Schlucht. Tickets vorab buchen.",
    "type": "Natur"
   },
   {
    "n": "Gibraltar",
    "area": "Gibraltar",
    "min": 75,
    "q": "Gibraltar",
    "s": "Der Felsen mit den Affen und Blick nach Afrika. Reisepass mitnehmen.",
    "type": "Ausflug"
   },
   {
    "n": "Nerja",
    "area": "Nerja",
    "min": 75,
    "q": "Cueva de Nerja",
    "s": "Hübscher Küstenort mit dem Balcón de Europa und großen Tropfsteinhöhlen.",
    "type": "Stadt und Höhlen"
   },
   {
    "n": "Setenil de las Bodegas",
    "area": "Cádiz",
    "min": 90,
    "q": "Setenil de las Bodegas",
    "s": "Ein Dorf unter Felsüberhängen gebaut.",
    "type": "Weißes Dorf"
   },
   {
    "n": "Granada – Alhambra",
    "area": "Granada",
    "min": 120,
    "q": "Alhambra, Granada",
    "url": "https://tickets.alhambra-patronato.es",
    "s": "Der maurische Palast Alhambra. Tickets früh buchen.",
    "type": "Kultur"
   }
  ],
  "kidsList": [
   {
    "n": "Aquamijas",
    "area": "Mijas Costa",
    "min": 20,
    "q": "Aquamijas",
    "s": "Wasserpark mit Rutschen. Nur im Sommer.",
    "type": "Wasserpark"
   },
   {
    "n": "Bioparc Fuengirola",
    "area": "Fuengirola",
    "min": 25,
    "q": "Bioparc Fuengirola",
    "s": "Moderner Zoo mit Regenwaldtieren.",
    "type": "Zoo"
   },
   {
    "n": "Sea Life Benalmádena",
    "area": "Benalmádena",
    "min": 35,
    "q": "Sea Life Benalmádena",
    "s": "Aquarium am Hafen mit Haien und Schildkröten.",
    "type": "Aquarium"
   },
   {
    "n": "Selwo Marina",
    "area": "Benalmádena",
    "min": 35,
    "q": "Selwo Marina Benalmádena",
    "s": "Delfine, Seelöwen und Pinguine.",
    "type": "Delfine und Tiere"
   },
   {
    "n": "Selwo Aventura",
    "area": "Estepona",
    "min": 40,
    "q": "Selwo Aventura Estepona",
    "s": "Safaripark, in dem man zwischen den Tieren fährt.",
    "type": "Safaripark"
   }
  ],
  "kidsHouse": "Im Haus: 1 Babybett und 2 Zustellbetten. Kinder am Pool beaufsichtigen.",
  "natureList": [
   {
    "n": "Hofsaess Tennis Academy",
    "area": "La Mairena",
    "min": 3,
    "q": "Hofsaess Tennis Academy, La Mairena",
    "s": "Tennisakademie in La Mairena mit Sand- und Hartplätzen, für alle offen.",
    "type": "Tennis"
   },
   {
    "n": "Refugio de Juanar",
    "area": "Sierra Blanca, Ojén",
    "min": 30,
    "q": "Refugio de Juanar, Ojén",
    "s": "Ausgangspunkt für Wanderungen im Pinienwald, z. B. zum Mirador del Macho Montés.",
    "type": "Wandern"
   },
   {
    "n": "Parque Nacional Sierra de las Nieves",
    "area": "Sierra de las Nieves",
    "min": 45,
    "q": "Parque Nacional Sierra de las Nieves",
    "s": "Nationalpark mit Bergen, Wäldern und weißen Dörfern. Viele markierte Wege.",
    "type": "Nationalpark"
   },
   {
    "n": "La Concha",
    "area": "Marbella",
    "min": 30,
    "q": "La Concha, Marbella",
    "s": "Marbellas Hausberg. Anstrengend, aber tolle Aussicht. Im Sommer früh starten.",
    "type": "Bergtour"
   },
   {
    "n": "Istán og Río Verde",
    "area": "Istán",
    "min": 35,
    "q": "Istán",
    "s": "Kleines Bergdorf am Stausee mit Wegen am Río Verde.",
    "type": "Natur"
   }
  ],
  "expExtra": [
   {
    "key": "dagsture",
    "n": "Tagesausflüge",
    "d": "45 Min. – 2 Std.",
    "s": "Málaga, Ronda, Gibraltar, Alhambra und mehr."
   },
   {
    "key": "born",
    "n": "Für Kinder",
    "d": "20–40 Min.",
    "s": "Wasserpark, Zoo, Aquarium und Safaripark."
   },
   {
    "key": "natur",
    "n": "Natur, Wandern und Tennis",
    "d": "3–45 Min.",
    "s": "Bergwanderungen und Tennis in La Mairena."
   }
  ],
  "listIntro": "Fahrzeiten sind ungefähr. Öffnungszeiten prüfen und Tickets wo nötig buchen.",
  "backTitle": "Kommen Sie wieder",
  "backText": "Danke für Ihren Aufenthalt. Eine Bewertung bedeutet uns viel. Buchen Sie beim nächsten Mal direkt bei uns zum besten Preis.",
  "backReview": "Bewertung schreiben",
  "backBook": "Direkt buchen",
  "backCode": "Rabattcode für Direktbuchung",
  "backTodo": "Rabattcode für Direktbuchung",
  "mkTitle": "Märkte und Veranstaltungen",
  "mkText": "Wochenmärkte und die Feste des Jahres in der Umgebung. An Feiertagen und während der Feria finden die Märkte meist nicht statt.",
  "mkSum": "Wochenmärkte",
  "mkSumD": "10–30 Min.",
  "mkIntro": "Zeiten können sich ändern, bitte vorher prüfen. Früh kommen erleichtert das Parken.",
  "evSum": "Feste und Veranstaltungen",
  "evSumD": "Ganzjährig",
  "evIntro": "Die genauen Termine ändern sich jedes Jahr. Die Liste beginnt mit dem aktuellen Monat.",
  "mkHome": "Märkte heute",
  "mkAll": "Alle Märkte",
  "mkToday": "Heute",
  "evNow": "Diesen Monat",
  "evNext": "Nächsten Monat",
  "markets": [
   {
    "n": "Markt Las Chapas",
    "area": "Elviria",
    "when": "Freitag",
    "hours": "9–14",
    "s": "Kleiner lokaler Markt mit Obst, Gemüse, Kleidung und Haushaltswaren. Der nächste Markt.",
    "dow": [
     5
    ],
    "min": 10,
    "q": "Calle Pinsapo, Pinares de Elviria, Marbella"
   },
   {
    "n": "Bio-Markt",
    "area": "Elviria",
    "when": "1. und 3. Samstag im Monat",
    "hours": "9–14",
    "s": "Bio-Gemüse, Brot, Käse, Olivenöl und Honig von lokalen Erzeugern.",
    "dow": [
     6
    ],
    "min": 10,
    "q": "Pinares de Elviria, Marbella",
    "nth": [
     1,
     3
    ]
   },
   {
    "n": "Markt Marbella",
    "area": "Marbella",
    "when": "Montag",
    "hours": "9–14",
    "s": "Der große Wochenmarkt der Stadt mit über 300 Ständen: Obst, Kleidung, Schuhe, Taschen und mehr.",
    "dow": [
     1
    ],
    "min": 20,
    "q": "Recinto Ferial Las Albarizas, Calle José Manuel Vallés, Marbella"
   },
   {
    "n": "Markt Fuengirola",
    "area": "Fuengirola",
    "when": "Dienstag",
    "hours": "9–14",
    "s": "Einer der größten Märkte Andalusiens mit über 450 Ständen. Lohnt einen ganzen Vormittag.",
    "dow": [
     2
    ],
    "min": 25,
    "q": "Recinto Ferial, Fuengirola"
   },
   {
    "n": "Markt San Pedro",
    "area": "San Pedro de Alcántara",
    "when": "Donnerstag",
    "hours": "9–14",
    "s": "Großer lokaler Markt mit Obst, Gemüse, Kleidung und Schuhen.",
    "dow": [
     4
    ],
    "min": 30,
    "q": "Calle Jorge Guillén, San Pedro de Alcántara"
   },
   {
    "n": "Flohmarkt Puerto Banús",
    "area": "Nueva Andalucía",
    "when": "Samstag",
    "hours": "9–14",
    "s": "Gebrauchtes, Antiquitäten, Kunsthandwerk und von allem etwas.",
    "dow": [
     6
    ],
    "min": 30,
    "q": "Avenida Pilar Calvo, Nueva Andalucía, Marbella"
   },
   {
    "n": "Flohmarkt Fuengirola",
    "area": "Fuengirola",
    "when": "Samstag",
    "hours": "9–14",
    "s": "Über 300 Stände mit Antiquitäten, Gebrauchtem und Kunsthandwerk.",
    "dow": [
     6
    ],
    "min": 25,
    "q": "Recinto Ferial, Fuengirola"
   },
   {
    "n": "Sonntagsmarkt Fuengirola",
    "area": "Fuengirola",
    "when": "Sonntag",
    "hours": "9–14",
    "s": "Lederwaren, Schuhe, Textilien und Kunsthandwerk. Einer der wenigen Sonntagsmärkte.",
    "dow": [
     0
    ],
    "min": 25,
    "q": "Calle Méndez Núñez, Fuengirola"
   },
   {
    "n": "Kunsthandwerksmarkt Puerto Banús",
    "area": "Puerto Banús",
    "when": "Täglich Juni–August",
    "hours": "Abends",
    "s": "Sommermarkt mit Schmuck, Kunst und Handgemachtem am Hafen.",
    "dow": [
     0,
     1,
     2,
     3,
     4,
     5,
     6
    ],
    "min": 30,
    "q": "Plaza Antonio Banderas, Puerto Banús",
    "season": [
     6,
     7,
     8
    ],
    "eve": 1
   }
  ],
  "events": [
   {
    "m": 1,
    "area": "Marbella",
    "when": "5. Januar",
    "n": "Dreikönigsumzug",
    "s": "Cabalgata de Reyes: Umzug der Heiligen Drei Könige, die Süßigkeiten an Kinder werfen."
   },
   {
    "m": 2,
    "area": "Marbella",
    "when": "Februar oder März",
    "n": "Karneval",
    "s": "Kostüme, Musik und Umzüge in den Straßen."
   },
   {
    "m": 3,
    "area": "Málaga und Marbella",
    "when": "März oder April",
    "n": "Semana Santa (Karwoche)",
    "s": "Große Prozessionen mit prächtigen Figuren. Die in Málaga zählen zu den berühmtesten Spaniens."
   },
   {
    "m": 5,
    "area": "Marbella – Juanar",
    "when": "Mai",
    "n": "Romería Cruz de Juanar",
    "s": "Wallfahrt mit Pferden und Kutschen in die Berge zum Kreuz von Juanar, nahe dem Haus."
   },
   {
    "m": 6,
    "area": "Marbella",
    "when": "Um den 11. Juni",
    "n": "Feria de San Bernabé",
    "s": "Marbellas großes einwöchiges Stadtfest mit Fahrgeschäften, Musik, Flamenco und Party."
   },
   {
    "m": 6,
    "area": "Die Strände",
    "when": "23. Juni",
    "n": "Noche de San Juan",
    "s": "Johannisnacht am Strand mit Feuern, Musik und Feiern bis spät in die Nacht."
   },
   {
    "m": 6,
    "area": "Ojén",
    "when": "Ende Juni",
    "n": "Ojeando Festival",
    "s": "Kleines, gemütliches Musikfestival in Ojén mit spanischen Bands."
   },
   {
    "m": 7,
    "area": "Marbella",
    "when": "16. Juli",
    "n": "Virgen del Carmen",
    "s": "Fest der Fischer mit Prozession zum Meer und Booten auf dem Wasser."
   },
   {
    "m": 7,
    "area": "Marbella",
    "when": "Juli–August",
    "n": "Starlite Festival",
    "s": "Konzerte großer internationaler Stars in einem alten Steinbruch. Tickets früh buchen."
   },
   {
    "m": 8,
    "area": "Las Chapas / Elviria",
    "when": "Anfang August",
    "n": "Feria de Las Chapas",
    "s": "Lokales Fest in Elviria, die nächste Feria vom Haus aus."
   },
   {
    "m": 8,
    "area": "Málaga",
    "when": "Mitte August",
    "n": "Feria de Málaga",
    "s": "Eines der größten Feste Andalusiens: tagsüber in den Gassen, nachts auf dem Festplatz."
   },
   {
    "m": 10,
    "area": "Ojén",
    "when": "Um den 9. Oktober",
    "n": "Feria de Ojén",
    "s": "Dorffest zu Ehren des Schutzheiligen San Dionisio mit Musik, Tanz und Ständen an fünf Tagen."
   },
   {
    "m": 10,
    "area": "San Pedro de Alcántara",
    "when": "Mitte Oktober",
    "n": "Feria de San Pedro",
    "s": "Die letzte große Feria der Saison an der Küste."
   },
   {
    "m": 11,
    "area": "Ojén",
    "when": "1. November",
    "n": "Fiesta del Tostón",
    "s": "Familien treffen sich in der Natur und rösten Kastanien am Feuer."
   },
   {
    "m": 12,
    "area": "Marbella und Málaga",
    "when": "Dezember",
    "n": "Weihnachten",
    "s": "Weihnachtsbeleuchtung, Märkte und Stimmung in Marbellas Altstadt und auf der Calle Larios in Málaga."
   }
  ],
  "rvTitle": "Bewertung schreiben",
  "rvAirbnb": "Sie haben über Airbnb gebucht. Nach dem Check-out schickt Airbnb Ihnen eine E-Mail zur Bewertung. Das bedeutet uns sehr viel.",
  "rvBooking": "Sie haben über Booking.com gebucht. Nach dem Check-out schickt Booking.com Ihnen eine E-Mail zur Bewertung. Das bedeutet uns sehr viel.",
  "rvVrbo": "Sie haben über Vrbo gebucht. Nach dem Check-out schickt Vrbo Ihnen eine E-Mail zur Bewertung. Das bedeutet uns sehr viel.",
  "rvDirect": "Danke für Ihren Aufenthalt. Wenn Sie eine Idee haben, wie das Haus noch besser werden kann, freuen wir uns darauf. Beim nächsten Mal können Sie direkt bei uns buchen.",
  "rvAny": "Wenn Sie über Airbnb oder Booking.com gebucht haben, erhalten Sie nach dem Check-out eine E-Mail zur Bewertung. Das bedeutet uns sehr viel. Wenn Sie eine Idee haben, wie das Haus noch besser werden kann, freuen wir uns auch darüber.",
  "rvIdea": "Vorschlag senden",
  "rvBook": "Nächstes Mal direkt buchen",
  "rvTitleDirect": "Danke für Ihren Besuch"
 }
};
/* Fransk (fr) – al tekst i appen på fransk. Ret tekster her. */
window.VM_CONTENT.fr = {
 "langName": "Français",
 "ui": {
  "tabs": {
   "hjem": "Accueil",
   "ankomst": "Arrivée",
   "huset": "Maison",
   "omraadet": "Alentours",
   "kontakt": "Contact"
  },
  "todo": "À compléter",
  "copy": "Copier",
  "copied": "Copié",
  "selected": "Sélectionné. Copiez manuellement",
  "copyAddress": "Copier l'adresse",
  "openMaps": "Ouvrir dans Google Maps",
  "language": "Langue"
 },
 "weather": {
  "title": "Météo à La Mairena",
  "loading": "Chargement des prévisions …",
  "feels": "ressenti",
  "wind": "vent",
  "kmh": "km/h",
  "today": "Aujourd'hui",
  "uv": "UV",
  "sun": "Soleil",
  "sea": "Mer à Elviria",
  "sample": "Exemple · en direct dans l'appli",
  "updated": "Mis à jour",
  "kinds": {
   "clear": "Ciel dégagé",
   "mostly": "Plutôt dégagé",
   "partly": "Partiellement nuageux",
   "overcast": "Couvert",
   "fog": "Brouillard",
   "rain": "Pluie",
   "showers": "Averses",
   "storm": "Orage",
   "cloudy": "Nuageux"
  }
 },
 "home": {
  "eyebrow": "La Mairena · Ojén · Costa del Sol",
  "title": "Bienvenue à VillaMairena",
  "sub": "À 400 mètres d'altitude, à 8 minutes de la plage d'Elviria.",
  "gate": "Code du portail",
  "gateNote": "Envoyé dans le message avant votre arrivée",
  "wifi": "Wi‑Fi",
  "wifiPassLabel": "Mot de passe",
  "checkin": "Arrivée",
  "checkout": "Départ",
  "fireBanner": {
   "title": "Risque d'incendie élevé du 1er juin au 15 octobre",
   "body": "Pas de barbecue, de feu de camp ni de flamme nue pendant cette période. Plus d'infos sous Contact.",
   "link": "Incendie et sécurité"
  },
  "food": {
   "title": "Se faire livrer à la villa",
   "body": "Uber Eats livre à VillaMairena. Utilisez l'adresse ci-dessous et collez la note pour le livreur afin qu'il trouve le portail.",
   "open": "Ouvrir Uber Eats",
   "note": "Note pour le livreur (en espagnol)",
   "copyNote": "Copier la note"
  },
  "importantTitle": "L'essentiel pendant votre séjour",
  "important": [
   {
    "icon": "i-flame",
    "t": "Interdiction de fumer à l'intérieur",
    "s": "Vous pouvez fumer dehors, en respectant la nature autour de la maison."
   },
   {
    "icon": "i-sun",
    "t": "Chauffage au sol et climatisation",
    "s": "Les thermostats sont réglés à l'avance. Toutes les chambres sont climatisées."
   },
   {
    "icon": "i-home",
    "t": "Pas de ménage à faire",
    "s": "Une équipe professionnelle s'occupe du ménage final après votre départ."
   }
  ],
  "sosLabel": "Urgences",
  "sosText": "Le numéro d'urgence européen. Fonctionne partout en Espagne, même sans carte SIM."
 },
 "arrival": {
  "eyebrow": "Arrivée",
  "title": "Comment trouver la villa",
  "addressLabel": "Adresse",
  "steps": [
   {
    "t": "Depuis l'aéroport de Málaga",
    "d": "Prenez la direction de Marbella le long de la côte. Le trajet dure environ 45 minutes.",
    "route": "airport"
   },
   {
    "t": "Montée vers La Mairena",
    "d": "Depuis la côte à Elviria, vous montez dans les collines. Comptez environ 8 minutes.",
    "todo": "Itinéraire et points de repère"
   },
   {
    "t": "Au portail",
    "d": "La propriété a un portail avec interphone et caméra. Saisissez le code du portail pour l'ouvrir.",
    "todo": "Emplacement du clavier"
   },
   {
    "t": "Stationnement",
    "d": "Parking privé pour 4 voitures sur la propriété."
   },
   {
    "t": "Entrer dans la maison",
    "todo": "Boîte à clés ou serrure à code"
   }
  ],
  "missing": "Des photos du portail et de l'allée facilitent beaucoup l'arrivée des voyageurs qui arrivent de nuit.",
  "missingLabel": "Encore à ajouter"
 },
 "house": {
  "eyebrow": "La maison",
  "title": "314 m² pour 10 à 12 personnes",
  "chips": [
   "5 chambres",
   "3+1 salles de bain",
   "Climatisation",
   "Chauffage au sol",
   "Wi‑Fi et TV",
   "Terrain de 2 500 m²",
   "Vue sur la mer"
  ],
  "gallery": {
   "living": "Salon et table pour 12 personnes",
   "kitchen": "La cuisine",
   "bath": "Chambre principale avec salle de bain privative",
   "closet": "Dressing"
  },
  "roomsTitle": "Chambres",
  "roomsIntro": "Toutes les chambres sont climatisées avec vue sur les montagnes. Les chambres 1, 3, 4 et 5 ont des volets roulants extérieurs télécommandés pour une obscurité totale.",
  "rooms": [
   {
    "name": "Chambre principale",
    "meta": "Rez-de-chaussée · dressing · salle de bain privative · vue sur la piscine"
   },
   {
    "name": "La chambre supplémentaire",
    "meta": "Rez-de-chaussée · salle de bain partagée · sans volets"
   },
   {
    "name": "Vue avec balcon",
    "meta": "Premier étage · balcon · salle de bain partagée avec la chambre 4"
   },
   {
    "name": "Vue du premier étage",
    "meta": "Premier étage · salle de bain partagée avec la chambre 3"
   },
   {
    "name": "Mini suite parentale",
    "meta": "Premier étage · salle de bain privative · balcon · vue mer et montagnes"
   }
  ],
  "roomWord": "Chambre",
  "extraBeds": "En plus : 2 lits d'appoint et 1 lit bébé.",
  "poolTitle": "Piscine",
  "poolText": "Chauffée toute l'année, environ 40 m². Transats et coin salon autour de la piscine, avec accès direct depuis le salon et les chambres.",
  "poolDiagram": {
   "size": "11 m × 3,5 m",
   "alt": "La piscine vue de côté : 11 mètres de long, de 1,10 à 1,70 mètre de profondeur"
  },
  "howTitle": "Mode d'emploi de la maison",
  "howIntro": "De courts guides sur les équipements de la maison. Les autocollants QR dans la maison renvoient directement ici."
 },
 "how": [
  {
   "id": "pool",
   "icon": "i-wave",
   "title": "Chauffage de la piscine",
   "body": [
    "La piscine est chauffée toute l'année.",
    "La profondeur est de 1,10 m d'un côté et 1,70 m de l'autre."
   ],
   "todo": "Réglage de la température et règles de la piscine"
  },
  {
   "id": "aircondition",
   "icon": "i-snow",
   "title": "Climatisation",
   "body": [
    "Toutes les chambres sont climatisées.",
    "Gardez portes et fenêtres fermées pendant son fonctionnement pour un meilleur refroidissement."
   ],
   "todo": "Emplacement de la télécommande et température conseillée"
  },
  {
   "id": "gulvvarme",
   "icon": "i-sun",
   "title": "Chauffage au sol",
   "body": [
    "Chauffage au sol dans toute la maison, réglé par des thermostats.",
    "Les thermostats sont réglés à l'avance."
   ],
   "todo": "Comment augmenter ou baisser"
  },
  {
   "id": "persienner",
   "icon": "i-blind",
   "title": "Volets roulants",
   "body": [
    "Les chambres 1, 3, 4 et 5 ont des volets roulants extérieurs télécommandés pour une obscurité totale.",
    "La chambre 2 n'a pas de volets."
   ],
   "todo": "Emplacement de l'interrupteur ou de la télécommande"
  },
  {
   "id": "wifi",
   "icon": "i-wifi",
   "title": "Wi‑Fi",
   "body": [
    "Réseau : VillaMairena.",
    "Mot de passe : VillaMairena2027",
    "Le Wi‑Fi couvre toute la maison et la piscine."
   ]
  },
  {
   "id": "tv",
   "icon": "i-tv",
   "title": "TV",
   "body": [],
   "todo": "Comment l'allumer et services disponibles"
  },
  {
   "id": "kaffe",
   "icon": "i-cup",
   "title": "Machine à café",
   "body": [],
   "todo": "Type de machine et où se trouvent les capsules ou le café"
  },
  {
   "id": "vask",
   "icon": "i-wash",
   "title": "Lave-linge et sèche-linge",
   "body": [
    "Le lave-linge et le sèche-linge sont à votre disposition."
   ],
   "todo": "Où ils se trouvent, et la lessive"
  },
  {
   "id": "affald",
   "icon": "i-bin",
   "title": "Déchets et recyclage",
   "body": [
    "En Espagne, les déchets sont triés dans des conteneurs de couleur au bord de la route. Il n'y a pas de collecte à la maison, merci d'apporter les sacs aux conteneurs.",
    "Ne jetez jamais de verre, de bouteilles ou de graisse dans les toilettes ou l'évier."
   ],
   "bins": [
    [
     "#e9c443",
     "Jaune",
     "Plastique, canettes, briques de lait et de jus, aluminium et barquettes"
    ],
    [
     "#3b6fb6",
     "Bleu",
     "Papier, carton et boîtes (pliés, s'il vous plaît)"
    ],
    [
     "#3f8a4e",
     "Vert (cloche ronde)",
     "Bouteilles et bocaux en verre sans couvercle"
    ],
    [
     "#6b6b6b",
     "Gris ou vert foncé",
     "Déchets ménagers et restes de repas en sacs fermés"
    ],
    [
     "#8a5a2b",
     "Marron (s'il y en a un)",
     "Déchets alimentaires et organiques"
    ]
   ],
   "todo": "Où se trouvent les conteneurs les plus proches"
  },
  {
   "id": "sikkerhedsudstyr",
   "icon": "i-flame",
   "title": "Extincteur et premiers secours",
   "body": [
    "La maison dispose d'un extincteur et d'une trousse de premiers secours.",
    "Les deux se trouvent sous l'escalier au rez-de-chaussée.",
    "En cas de blessure grave ou d'incendie : appelez le 112."
   ]
  },
  {
   "id": "afrejse",
   "icon": "i-key",
   "title": "Avant de partir",
   "body": [
    "Pas de ménage à faire. Le ménage final est inclus."
   ],
   "todo": "Où laisser les clés",
   "checkTitle": "Liste de départ",
   "check": [
    "Emportez vos produits frais ou jetez-les. Le sel, le poivre, le café, l'huile et les produits de base similaires peuvent rester pour les prochains voyageurs",
    "Remplissez le lave-vaisselle et lancez-le",
    "Apportez les déchets, bouteilles et cartons aux conteneurs",
    "Laissez les serviettes utilisées ensemble dans les salles de bain",
    "Éteignez la climatisation, les lumières et la TV",
    "Fermez à clé toutes les fenêtres et portes de terrasse",
    "Nettoyez le barbecue après usage pour les prochains voyageurs",
    "Vérifiez placards, tiroirs, coffre-fort et prises : objets oubliés et chargeurs",
    "Départ au plus tard à 10 h. Refermez le portail derrière vous"
   ],
   "bye": "Merci de votre séjour, et bon retour !",
   "leaveToday": "Vous partez aujourd'hui",
   "leaveTomorrow": "Vous partez demain",
   "leaveSee": "Consultez la liste avant de partir"
  }
 ],
 "area": {
  "eyebrow": "Les alentours",
  "title": "Guide des alentours",
  "intro": "Voici notre guide des environs de la villa : plages, courses et restaurants, sport, culture et plus encore. Touchez un élément avec un triangle pour ouvrir la liste.",
  "beachTitle": "Les plages",
  "beachText": "Sable doré, eau claire, chiringuitos, restaurants et beach clubs. La plage la plus proche est à environ 8 minutes de la villa.",
  "beaches": [
   [
    "Las Chapas",
    "environ 750 m de plage"
   ],
   [
    "La Víbora",
    "environ 850 m de plage"
   ],
   [
    "Real de Zaragoza",
    "environ 1,7 km de plage"
   ]
  ],
  "dailyTitle": "Courses et restaurants",
  "daily": [
   {
    "url": "https://www.ubereats.com/es",
    "n": "Plats à emporter",
    "d": "Livraison",
    "s": "Uber Eats livre à la villa. Voir « Se faire livrer à la villa » sur l'écran d'accueil."
   }
  ],
  "dailyTodo": "Votre supermarché et votre boulangerie préférés",
  "expTitle": "À faire",
  "suggestion": "Suggestion",
  "exp": [
   {
    "key": "golf",
    "n": "Golf",
    "d": "5–35 min",
    "s": "16 parcours de golf de classe mondiale."
   },
   {
    "key": "padel",
    "n": "Padel",
    "d": "À moins de 15 min",
    "s": "Terrains de padel dans les environs."
   },
   {
    "key": "kultur",
    "n": "Sites et culture",
    "d": "20–25 min",
    "s": "Musées, églises, vieilles villes et sites historiques."
   }
  ],
  "golfTitle": "Golfs à proximité",
  "golfIntro": "Les 16 parcours les plus proches. Les temps de trajet sont approximatifs. Touchez Itinéraire pour la distance exacte dans Google Maps.",
  "golfHoles": "trous",
  "golfRoute": "Itinéraire",
  "golfWeb": "Site web",
  "golfMin": "min",
  "golfNotes": {
   "marbellagolf": "En cours de transformation en Higuerón Marbella Golf Resort",
   "lacala": "La Cala compte trois parcours de 18 trous et un parcours par 3"
  },
  "padelIntro": "Les 5 lieux les plus proches avec des terrains de padel. Les temps de trajet sont approximatifs. Réservez directement auprès du club.",
  "padelCourts": "terrains",
  "padelBook": "Réserver un terrain",
  "padelNotes": {
   "light": "Éclairé pour jouer le soir"
  },
  "beachSum": "Les 19 plages les plus proches",
  "beachSumD": "8–25 min",
  "beachIntro": "Les temps de trajet sont approximatifs. Touchez Itinéraire pour l'itinéraire dans Google Maps.",
  "beachM": "m",
  "beachTags": {
   "golden": "Sable doré",
   "dark": "Sable sombre",
   "dunes": "Dunes (protégées)",
   "nudist": "Zone naturiste",
   "port": "Près du port",
   "food": "Restaurants et chiringuitos",
   "kids": "Espace enfants",
   "long": "Longue plage",
   "quiet": "Plus calme"
  },
  "shopSum": "Courses",
  "shopSumD": "8–20 min",
  "shopIntro": "Les temps de trajet sont approximatifs. Beaucoup de supermarchés sont fermés ou ont des horaires réduits le dimanche, vérifiez avant de partir.",
  "shopHours": "Horaires",
  "shops": [
   {
    "n": "Carrefour Market Elviria",
    "area": "Elviria",
    "min": 8,
    "type": "Supermarché",
    "s": "Supermarché classique avec fruits, légumes, viande, poisson et vin. Le grand magasin le plus proche.",
    "q": "Carrefour Market Elviria, Marbella",
    "hours": "Lun–sam 9 h–22 h",
    "url": "https://www.carrefour.es/tiendas-carrefour/supermercados/carrefour-market/elviria-marbella-s.aspx"
   },
   {
    "n": "Mercadillo de Las Chapas",
    "area": "Parking Elviria",
    "min": 8,
    "type": "Marché",
    "s": "Marché local du vendredi avec une trentaine d'étals : fruits et légumes, vêtements, sacs et artisanat.",
    "q": "Pinar de Elviria, 29604 Marbella",
    "hours": "Vendredi 9 h–14 h",
    "url": "https://mercadillos.org/es/marbella/mercadillo-las-chapas"
   },
   {
    "n": "Elviria Centro",
    "area": "Elviria",
    "min": 8,
    "type": "Commerces et services",
    "s": "Le petit centre d'Elviria avec boulangeries, pharmacie, banques, cafés et restaurants.",
    "q": "Centro Comercial Elviria, Marbella"
   },
   {
    "n": "Mercadona",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Supermarché",
    "s": "La plus grande chaîne de supermarchés d'Espagne. Large choix et bons prix.",
    "q": "Mercadona La Cala de Mijas",
    "hours": "La plupart des jours jusqu'à 21 h"
   },
   {
    "n": "Lidl",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Discount",
    "s": "Supermarché à petits prix avec des offres chaque semaine.",
    "q": "Lidl La Cala de Mijas"
   },
   {
    "n": "Aldi",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Discount",
    "s": "Supermarché à petits prix pour l'essentiel.",
    "q": "Aldi La Cala de Mijas"
   },
   {
    "n": "Mercadillo de La Cala",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Marché",
    "s": "Grand marché avec plus de 100 étals : produits frais, spécialités locales, vêtements et articles ménagers. Venez avant 10 h pour les meilleurs produits.",
    "q": "Mercadillo La Cala de Mijas",
    "hours": "Mercredi et samedi 9 h–14 h"
   },
   {
    "n": "La Cañada",
    "area": "Marbella",
    "min": 20,
    "type": "Centre commercial",
    "s": "Grand centre commercial avec un hypermarché (Alcampo) et de nombreuses enseignes connues.",
    "q": "Centro Comercial La Cañada, Marbella"
   }
  ],
  "cultIntro": "Les temps de trajet sont approximatifs et les horaires peuvent changer, vérifiez avant de partir. La plupart des lieux sont gratuits.",
  "cults": [
   {
    "n": "Iglesia de la Encarnación",
    "area": "Ojén",
    "min": 20,
    "type": "Église",
    "s": "L'église du village du XVe siècle avec un beau plafond en bois mudéjar des XVIe–XVIIe siècles.",
    "q": "Iglesia Nuestra Señora de la Encarnación, Ojén"
   },
   {
    "n": "Museo del Molino y del Aguardiente",
    "area": "Ojén",
    "min": 20,
    "type": "Musée",
    "s": "Moulin à eau du XVIIIe siècle avec ses machines à huile d'olive d'origine. À l'étage : le musée de la célèbre eau-de-vie d'Ojén, l'aguardiente.",
    "q": "Museo del Molino, Calle Charcas 60, Ojén",
    "url": "https://sierradelasnieves.es/en/?p=6605"
   },
   {
    "n": "Casco Antiguo",
    "area": "Marbella",
    "min": 20,
    "type": "Vieille ville",
    "s": "La vieille ville blanche de Marbella avec la Plaza de los Naranjos, ses ruelles et l'Iglesia de la Encarnación.",
    "q": "Plaza de los Naranjos, Marbella",
    "hours": "Toujours ouvert"
   },
   {
    "n": "Museo del Grabado Español Contemporáneo",
    "area": "Marbella",
    "min": 20,
    "type": "Musée d'art",
    "s": "Le premier musée de l'estampe d'Espagne, environ 2 000 œuvres dont Picasso, Miró et Dalí, dans un hôpital du XVIIe siècle. Gratuit.",
    "q": "Museo del Grabado Español Contemporáneo, Marbella",
    "hours": "Lun–sam 10–20, dim 10–14"
   },
   {
    "n": "Colección Arqueológica Municipal",
    "area": "Marbella",
    "min": 20,
    "type": "Musée",
    "s": "Découvertes archéologiques de la région, dont des villas romaines, dans un bâtiment du XVIe siècle. Gratuit.",
    "q": "Plaza Altamirano, Marbella",
    "hours": "Lun–ven 9–14"
   },
   {
    "n": "Cortijo Miraflores",
    "area": "Marbella",
    "min": 20,
    "type": "Centre culturel",
    "s": "Ferme historique avec un musée de l'huile d'olive et des expositions archéologiques. Gratuit.",
    "q": "Cortijo Miraflores, Marbella",
    "hours": "Tous les jours 9–20 h 30"
   },
   {
    "n": "Museo Ralli",
    "area": "Golden Mile, Marbella",
    "min": 25,
    "type": "Musée d'art",
    "s": "L'une des principales collections d'art latino-américain d'Europe, à 50 m de la plage. Gratuit.",
    "q": "Museo Ralli, Marbella",
    "hours": "Mar–ven 10–17, sam 10–15 (fermé du 21 déc. au 14 fév.)",
    "url": "https://museoralli.es/en/museum-ralli-and-its-surroundings/"
   },
   {
    "n": "Villa Romana de Río Verde",
    "area": "Marbella",
    "min": 25,
    "type": "Site romain",
    "s": "Villa romaine des Ier–IIIe siècles avec d'étonnantes mosaïques noir et blanc. Gratuit.",
    "q": "Villa Romana de Río Verde, Marbella",
    "hours": "Ven–dim 10 h 30–13 h 30",
    "url": "https://www.historyhit.com/locations/rio-verde-roman-villa/"
   },
   {
    "n": "Mijas Pueblo",
    "area": "Mijas",
    "min": 25,
    "type": "Village blanc",
    "s": "Village de montagne avec ses églises, l'ermitage de la Virgen de la Peña, des arènes ovales de 1900 et un musée des miniatures.",
    "q": "Mijas Pueblo"
   },
   {
    "n": "Castillo Sohail",
    "area": "Fuengirola",
    "min": 25,
    "type": "Château",
    "s": "Château maure du XIIe siècle au bord de la mer avec une belle vue. Gratuit.",
    "q": "Castillo Sohail, Fuengirola",
    "hours": "Mar–ven 10–14, week-end 10–18"
   }
  ],
  "restSum": "Restaurants",
  "restSumD": "3–30 min",
  "restIntro": "59 restaurants de La Mairena jusqu'à la côte. Les temps de trajet sont approximatifs. Il est conseillé de réserver, surtout en été.",
  "rests": [
   {
    "n": "Kudu Bar",
    "area": "La Mairena",
    "min": 3,
    "type": "International",
    "s": "Adresse populaire de La Mairena avec terrasse et belle vue. Connu pour son curry, son saumon et ses travers de porc. Réservez.",
    "q": "Kudu Bar, La Mairena, Ojén",
    "price": "€€",
    "url": "https://thekudubar.com"
   },
   {
    "n": "El Soto de Marbella",
    "area": "La Mairena",
    "min": 5,
    "type": "Bar et restaurant",
    "s": "Bar et restaurant près du golf d'El Soto. Ouvert à tous, avec de la musique live une partie de l'année.",
    "q": "El Soto de Marbella club house, Ojén"
   },
   {
    "n": "El Lago",
    "area": "Elviria Hills",
    "min": 10,
    "type": "Gastronomique",
    "s": "Cuisine gastronomique au bord d'un lac à Elviria Hills, avec des produits andalous. A déjà obtenu une étoile Michelin.",
    "q": "Restaurante El Lago, Elviria, Marbella"
   },
   {
    "n": "Ombú",
    "area": "Don Carlos Resort, Elviria",
    "min": 10,
    "type": "Méditerranéen",
    "s": "Restaurant dans les jardins tropicaux du Don Carlos Resort.",
    "q": "Ombú, Don Carlos Resort, Marbella"
   },
   {
    "n": "La Scala Marbella",
    "area": "Elviria",
    "min": 10,
    "type": "Italien",
    "s": "Restaurant italien très bien noté.",
    "q": "La Scala Marbella, Elviria",
    "price": "€€€€"
   },
   {
    "n": "Nikki Beach Marbella",
    "area": "Elviria",
    "min": 10,
    "type": "Beach club",
    "s": "Célèbre beach club tout en blanc, avec musique et clientèle internationale.",
    "q": "Nikki Beach Marbella",
    "price": "€€€€"
   },
   {
    "n": "The Beach House",
    "area": "Elviria",
    "min": 10,
    "type": "Méditerranéen",
    "s": "Restaurant en bord de plage avec cuisine méditerranéenne et vue sur la mer.",
    "q": "The Beach House Marbella, Elviria",
    "price": "€€–€€€"
   },
   {
    "n": "La Plage Casanis",
    "area": "Elviria",
    "min": 10,
    "type": "Beach club",
    "s": "Beach club élégant avec cuisine méditerranéenne.",
    "q": "La Plage Casanis, Marbella"
   },
   {
    "n": "Chiringuito Tony's",
    "area": "Elviria",
    "min": 10,
    "type": "Fruits de mer",
    "s": "Chiringuito de plage très populaire, spécialisé en fruits de mer.",
    "q": "Chiringuito Tonys, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Restaurante Merendero Cristina",
    "area": "Elviria",
    "min": 10,
    "type": "Fruits de mer",
    "s": "Restaurant de plage classique, poissons et fruits de mer.",
    "q": "Merendero Cristina, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Alma de Papagayo",
    "area": "Elviria",
    "min": 10,
    "type": "International",
    "s": "Restaurant très bien noté, cuisine internationale.",
    "q": "Alma de Papagayo, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Zumaque",
    "area": "Elviria",
    "min": 10,
    "type": "Grillades et fruits de mer",
    "s": "Viandes et poissons, très apprécié des clients.",
    "q": "Zumaque, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Mini India Elviria",
    "area": "Elviria",
    "min": 10,
    "type": "Indien",
    "s": "Restaurant indien très apprécié des visiteurs.",
    "q": "Mini India Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Nosso Summer Club",
    "area": "Las Chapas",
    "min": 12,
    "type": "Beach club",
    "s": "Beach club élégant sur la plage de Las Chapas, cuisine asiatique et méditerranéenne.",
    "q": "Nosso Summer Club, Las Chapas, Marbella"
   },
   {
    "n": "Siroko Beach",
    "area": "Las Chapas",
    "min": 12,
    "type": "Beach club",
    "s": "Restaurant de plage et lounge avec transats et musique.",
    "q": "Siroko Beach, Las Chapas, Marbella"
   },
   {
    "n": "Simbad",
    "area": "Marbesa",
    "min": 12,
    "type": "Fruits de mer",
    "s": "Bar de plage décontracté avec espetos (sardines grillées) et une bonne carte des vins.",
    "q": "Simbad Restaurant Beach Bar, Marbesa, Marbella"
   },
   {
    "n": "Andy's Beach",
    "area": "Cabopino",
    "min": 12,
    "type": "Fruits de mer",
    "s": "Restaurant les pieds dans le sable, fruits de mer et vue sur la mer.",
    "q": "Andy's Beach, Cabopino, Marbella"
   },
   {
    "n": "Mesón Lorente",
    "area": "Ojén",
    "min": 20,
    "type": "Andalou",
    "s": "Cuisine andalouse à Ojén, portions généreuses. Connu pour son ragoût de poisson.",
    "q": "Mesón Lorente, Ojén"
   },
   {
    "n": "El Fogón de Flore",
    "area": "Ojén",
    "min": 20,
    "type": "Espagnol et européen",
    "s": "Restaurant perché à Ojén avec vue sur la vallée.",
    "q": "El Fogón de Flore, Ojén"
   },
   {
    "n": "El Refugio de Juanar",
    "area": "Sierra Blanca, Ojén",
    "min": 30,
    "type": "Andalou",
    "s": "Restaurant de montagne chaleureux, cuisine andalouse familiale. Une belle route panoramique dans les collines.",
    "q": "El Refugio de Juanar, Ojén"
   }
  ]
 },
 "contact": {
  "report": {"what": "Qu'est-ce qui est cassé ?", "chooseItem": "Choisir l'objet", "otherItem": "Autre / pas dans la liste", "loading": "Chargement des pièces …", 
   "title": "Signaler un problème ou proposer une amélioration",
   "intro": "Quelque chose est cassé, ou vous avez une idée pour améliorer la maison ? Dites-le-nous ici, idéalement avec une photo. Le message va directement aux propriétaires.",
   "issue": "Quelque chose est cassé",
   "idea": "Suggestion",
   "where": "Où ?",
   "text": "Décrivez brièvement",
   "photo": "Prendre ou choisir une photo",
   "photoAdded": "Photo ajoutée",
   "name": "Nom de la personne qui a réservé",
   "send": "Envoyer",
   "sending": "Envoi …",
   "thanks": "Merci ! Nous avons bien reçu votre message et reviendrons vers vous si nécessaire.",
   "error": "Le message n'a pas été envoyé. Réessayez ou appelez-nous.",
   "empty": "Ajoutez une courte description ou une photo.",
   "urgent": "En cas d'urgence, appelez-nous au +45 51 59 30 50.",
   "choose": "Choisir un lieu",
   "inside": "Dans la maison",
   "outside": "À l'extérieur",
   "nameReq": "Indiquez le nom de la personne qui a réservé le séjour.",
   "roomsIn": [
    "Chambre 1 (chambre principale)",
    "Chambre 2",
    "Chambre 3",
    "Chambre 4",
    "Chambre 5",
    "Salle de bain",
    "WC invités",
    "Dressing",
    "Cuisine",
    "Salon et salle à manger",
    "Entrée et escalier",
    "Lave-linge et sèche-linge"
   ],
   "roomsOut": [
    "Piscine",
    "Terrasse et transats",
    "Balcon",
    "Jardin",
    "Allée et portail",
    "Parking"
   ],
   "other": "Autre"
  },
  "eyebrow": "Contact",
  "title": "Qui appeler",
  "sos": "Urgences : police, ambulance, pompiers",
  "ownersTitle": "Les propriétaires",
  "ownersText": "Pernille, Jens, Christina et Thomas. Nous répondons entre 8 h et 23 h, souvent en quelques heures.",
  "phone": "Téléphone",
  "email": "E-mail",
  "localTitle": "Sur place",
  "local": [
   {
    "who": "Hôte local / gestionnaire",
    "what": "Clés, portail, tout ce qui est pratique",
    "todo": "Nom et numéro"
   },
   {
    "who": "Entretien de la piscine",
    "what": "En cas de problème avec la piscine",
    "todo": "Nom et numéro"
   },
   {
    "who": "Électricien / plombier",
    "what": "Électricité, eau, climatisation",
    "todo": "Nom et numéro"
   },
   {
    "who": "Ménage",
    "what": "Ménage supplémentaire pendant le séjour",
    "todo": "Nom et numéro"
   }
  ],
  "healthTitle": "Santé",
  "health": [
   {
    "who": "Hospital Universitario Costa del Sol",
    "tag": "Urgences 24 h/24",
    "what": "Hôpital public entre Elviria et Marbella. Vous pouvez y utiliser votre carte européenne d'assurance maladie (CEAM).",
    "addr": "Autovía A-7, km 187, Marbella",
    "tel": "+34 951 976 669",
    "min": 15,
    "q": "Hospital Universitario Costa del Sol, Marbella"
   },
   {
    "who": "Hospital Quirónsalud Marbella",
    "tag": "Privé · urgences 24 h/24",
    "what": "Hôpital privé à Marbella, personnel anglophone. Assurance voyage ou paiement requis.",
    "addr": "Avenida Severo Ochoa 22, Marbella",
    "tel": "+34 952 774 200",
    "min": 20,
    "q": "Hospital Quirónsalud Marbella"
   },
   {
    "who": "Consultorio Las Chapas",
    "tag": "Médecin",
    "what": "Centre de santé public près de la maison pour les soins courants. Apportez votre CEAM.",
    "addr": "Calle Pinsapo s/n, Las Chapas, Marbella",
    "tel": "+34 951 704 027",
    "min": 10,
    "q": "Consultorio Las Chapas, Calle Pinsapo, Marbella"
   },
   {
    "who": "Salud Responde",
    "tag": "Ligne santé",
    "what": "La ligne de santé publique d'Andalousie. Appelez pour un conseil ou un rendez-vous chez le médecin.",
    "tel": "+34 955 545 060"
   },
   {
    "who": "Farmacia Elviria",
    "tag": "Pharmacie",
    "what": "La pharmacie la plus proche, à Elviria. Les pharmaciens conseillent aussi pour les petits maux.",
    "addr": "Avenida de las Cumbres 4, Elviria, Marbella",
    "tel": "+34 952 831 457",
    "min": 8,
    "q": "Farmacia Elviria, Avenida de las Cumbres 4, Marbella"
   },
   {
    "who": "Pharmacie de garde (farmacia de guardia)",
    "tag": "Soir, nuit et jours fériés",
    "what": "Les pharmacies assurent des gardes à tour de rôle. La pharmacie de garde la plus proche est affichée sur la porte de chaque pharmacie, ou trouvez-la sur la carte.",
    "search": "farmacia de guardia Marbella"
   }
  ],
  "healthIntro": "En cas d'urgence vitale : appelez le 112. Emportez votre carte européenne d'assurance maladie (CEAM) et les coordonnées de votre assurance voyage.",
  "hCall": "Appeler",
  "hRoute": "Itinéraire",
  "hFind": "Voir sur la carte"
 },
 "safety": {
  "title": "Incendie et sécurité",
  "intro": "La villa est en bordure de forêt. Les feux de forêt sont le principal risque de la région, surtout en été.",
  "seasonLabel": "1er juin – 15 octobre",
  "season": "En Andalousie, les barbecues, feux de camp et flammes nues sont interdits dans les zones forestières et à moins de 400 mètres d'une forêt. Cela s'applique aussi à la villa.",
  "rules": [
   "Ne jetez jamais de mégots dans la nature. Utilisez un cendrier.",
   "Ne vous garez pas sur l'herbe sèche. Un pot d'échappement chaud peut l'enflammer.",
   "Pas de feux d'artifice ni de lanternes célestes."
  ],
  "houseRuleTodo": "Règles de la maison pour le barbecue (par ex. si un barbecue à gaz est autorisé sur la terrasse)",
  "fireTitle": "Si vous voyez de la fumée ou du feu",
  "fire": [
   "Appelez immédiatement le 112 et donnez l'adresse : Calle Navarra 5, La Mairena.",
   "Suivez les instructions de la police, des pompiers et de la Guardia Civil.",
   "Les autorités peuvent envoyer des alertes directement sur votre téléphone (ES-Alert). Suivez-les."
  ],
  "evacTodo": "Itinéraire d'évacuation et point de rassemblement",
  "ext": "L'extincteur et la trousse de premiers secours se trouvent sous l'escalier au rez-de-chaussée."
 }
};
window.VM_EXTRA.fr = {
 "rulesTitle": "Règlement de la maison",
 "rulesIntro": "Pour que chacun passe un bon séjour et que la maison soit prête pour les prochains voyageurs.",
 "rules": [
  {
   "t": "12 personnes maximum",
   "s": "La maison accueille 10 à 12 personnes. Elle compte 5 chambres, 2 lits d'appoint et 1 lit bébé."
  },
  {
   "t": "Interdiction de fumer à l'intérieur",
   "s": "Vous pouvez fumer dehors, avec un cendrier s'il vous plaît."
  },
  {
   "t": "Enfants à la piscine",
   "s": "Les enfants doivent toujours être surveillés à la piscine. Pas de verre au bord du bassin."
  },
  {
   "t": "Dégâts",
   "s": "Si quelque chose se casse, signalez-le dans l'appli sous Maison. Ce n'est pas grave, nous voulons simplement être informés."
  },
  {
   "t": "Calme et voisins",
   "s": "Merci de respecter les voisins. Silence à partir de 23 h."
  },
  {
   "t": "Ni fêtes ni événements",
   "s": "Les fêtes et les événements de toute sorte ne sont pas autorisés dans la maison."
  },
  {
   "t": "Animaux interdits",
   "s": "Les animaux ne sont pas autorisés, ni dans la maison ni à l'extérieur."
  }
 ],
 "pracTitle": "Conseils pratiques pour l'Espagne",
 "prac": [
  {
   "t": "Heures des repas",
   "s": "Le déjeuner se prend en général entre 14 h et 16 h et le dîner à partir de 21 h. Beaucoup de restaurants ouvrent leur cuisine vers 20 h le soir."
  },
  {
   "t": "Commerces et dimanche",
   "s": "Beaucoup de petits commerces ferment le dimanche, et certains à midi. Les grands supermarchés ouvrent plus longtemps."
  },
  {
   "t": "Pharmacie",
   "s": "Les pharmacies ont une croix verte. En dehors des horaires, une pharmacie de garde (farmacia de guardia) est ouverte : elle est affichée sur la porte de chaque pharmacie."
  },
  {
   "t": "Pourboire",
   "s": "Pas obligatoire. On arrondit souvent ou on laisse 5 à 10 % au restaurant si le service était bon."
  },
  {
   "t": "Eau du robinet",
   "s": "L'eau du robinet est potable, mais beaucoup préfèrent l'eau en bouteille pour le goût."
  },
  {
   "t": "Électricité",
   "s": "230 V avec des prises européennes. Les voyageurs du Royaume-Uni et des États-Unis ont besoin d'un adaptateur."
  },
  {
   "t": "Paiement",
   "s": "La carte est acceptée presque partout. Gardez un peu d'espèces pour les marchés et les chiringuitos."
  }
 ],
 "wordsTitle": "10 mots d'espagnol utiles",
 "words": [
  {
   "es": "Hola",
   "x": "Bonjour (salut)"
  },
  {
   "es": "Buenos días",
   "x": "Bonjour (le matin)"
  },
  {
   "es": "Por favor",
   "x": "S'il vous plaît"
  },
  {
   "es": "Gracias",
   "x": "Merci"
  },
  {
   "es": "Perdón",
   "x": "Pardon"
  },
  {
   "es": "¿Cuánto cuesta?",
   "x": "Combien ça coûte ?"
  },
  {
   "es": "La cuenta, por favor",
   "x": "L'addition, s'il vous plaît"
  },
  {
   "es": "Agua",
   "x": "Eau"
  },
  {
   "es": "¡Ayuda!",
   "x": "Au secours !"
  },
  {
   "es": "Adiós",
   "x": "Au revoir"
  }
 ],
 "trTitle": "Se déplacer",
 "trIntro": "Aucun transport en commun ne monte jusqu'à La Mairena, la voiture est donc de loin la solution la plus simple.",
 "tr": [
  {
   "t": "Voiture de location",
   "s": "Récupérez une voiture à l'aéroport de Málaga. Il y a de la place pour 4 voitures sur la propriété."
  },
  {
   "t": "Taxi et Uber",
   "s": "Uber et Cabify circulent dans la région de Marbella. Réservez assez tôt pour La Mairena."
  },
  {
   "t": "Transfert aéroport",
   "todo": "Votre société de transfert préférée et son tarif"
  },
  {
   "t": "Train pour Málaga",
   "s": "Depuis Fuengirola, le train de banlieue (Cercanías C1) va à l'aéroport et au centre de Málaga, en 45 min environ."
  },
  {
   "t": "Bus",
   "s": "Des bus longent la côte d'Elviria à Marbella et Fuengirola, mais ne montent pas jusqu'à la maison."
  },
  {
   "t": "Se garer à Marbella",
   "s": "Utilisez l'un des parkings souterrains du centre, plus simple que de se garer dans la rue."
  }
 ],
 "trips": [
  {
   "n": "Málaga",
   "area": "Málaga",
   "min": 45,
   "q": "Málaga centro",
   "s": "Le musée Picasso, la cathédrale, la forteresse de l'Alcazaba et de belles boutiques.",
   "type": "Ville"
  },
  {
   "n": "Ronda",
   "area": "Ronda",
   "min": 75,
   "q": "Ronda",
   "s": "La ville perchée sur la falaise avec son célèbre pont, le Puente Nuevo, au-dessus des gorges.",
   "type": "Ville"
  },
  {
   "n": "Caminito del Rey",
   "area": "Ardales",
   "min": 75,
   "q": "Caminito del Rey",
   "url": "https://www.caminitodelrey.info",
   "s": "Passerelle accrochée à la falaise au-dessus d'une gorge. Réservez vos billets à l'avance.",
   "type": "Nature"
  },
  {
   "n": "Gibraltar",
   "area": "Gibraltar",
   "min": 75,
   "q": "Gibraltar",
   "s": "Le Rocher et ses singes, la vue sur l'Afrique et une ambiance britannique. Prenez votre passeport.",
   "type": "Excursion"
  },
  {
   "n": "Nerja",
   "area": "Nerja",
   "min": 75,
   "q": "Cueva de Nerja",
   "s": "Charmante ville côtière avec le belvédère du Balcón de Europa et d'immenses grottes.",
   "type": "Ville et grottes"
  },
  {
   "n": "Setenil de las Bodegas",
   "area": "Cádiz",
   "min": 90,
   "q": "Setenil de las Bodegas",
   "s": "Un village construit sous des rochers en surplomb.",
   "type": "Village blanc"
  },
  {
   "n": "Granada – Alhambra",
   "area": "Granada",
   "min": 120,
   "q": "Alhambra, Granada",
   "url": "https://tickets.alhambra-patronato.es",
   "s": "Le palais maure de l'Alhambra. Réservez vos billets longtemps à l'avance.",
   "type": "Culture"
  }
 ],
 "kidsList": [
  {
   "n": "Aquamijas",
   "area": "Mijas Costa",
   "min": 20,
   "q": "Aquamijas",
   "s": "Parc aquatique avec toboggans. En été uniquement.",
   "type": "Parc aquatique"
  },
  {
   "n": "Bioparc Fuengirola",
   "area": "Fuengirola",
   "min": 25,
   "q": "Bioparc Fuengirola",
   "s": "Zoo moderne avec des animaux de la forêt tropicale dans un cadre naturel.",
   "type": "Zoo"
  },
  {
   "n": "Sea Life Benalmádena",
   "area": "Benalmádena",
   "min": 35,
   "q": "Sea Life Benalmádena",
   "s": "Aquarium près du port avec requins et tortues.",
   "type": "Aquarium"
  },
  {
   "n": "Selwo Marina",
   "area": "Benalmádena",
   "min": 35,
   "q": "Selwo Marina Benalmádena",
   "s": "Dauphins, otaries et manchots.",
   "type": "Dauphins et animaux"
  },
  {
   "n": "Selwo Aventura",
   "area": "Estepona",
   "min": 40,
   "q": "Selwo Aventura Estepona",
   "s": "Parc safari où l'on circule au milieu des animaux.",
   "type": "Parc safari"
  }
 ],
 "kidsHouse": "Dans la maison : 1 lit bébé et 2 lits d'appoint. Les enfants doivent être surveillés à la piscine.",
 "natureList": [
  {
   "n": "Hofsaess Tennis Academy",
   "area": "La Mairena",
   "min": 3,
   "q": "Hofsaess Tennis Academy, La Mairena",
   "s": "Académie de tennis à La Mairena avec courts en terre battue et en dur, ouverte à tous.",
   "type": "Tennis"
  },
  {
   "n": "Refugio de Juanar",
   "area": "Sierra Blanca, Ojén",
   "min": 30,
   "q": "Refugio de Juanar, Ojén",
   "s": "Point de départ de promenades dans la pinède, par ex. jusqu'au belvédère du Mirador del Macho Montés.",
   "type": "Randonnée"
  },
  {
   "n": "Parque Nacional Sierra de las Nieves",
   "area": "Sierra de las Nieves",
   "min": 45,
   "q": "Parque Nacional Sierra de las Nieves",
   "s": "Parc national avec montagnes, forêts et villages blancs. Nombreux sentiers balisés.",
   "type": "Parc national"
  },
  {
   "n": "La Concha",
   "area": "Marbella",
   "min": 30,
   "q": "La Concha, Marbella",
   "s": "La montagne de Marbella. Une randonnée exigeante avec une vue fantastique. Partez tôt en été.",
   "type": "Randonnée en montagne"
  },
  {
   "n": "Istán et Río Verde",
   "area": "Istán",
   "min": 35,
   "q": "Istán",
   "s": "Petit village de montagne près d'un lac, avec des promenades le long du Río Verde.",
   "type": "Nature"
  }
 ],
 "expExtra": [
  {
   "key": "dagsture",
   "n": "Excursions",
   "d": "45 min – 2 h",
   "s": "Málaga, Ronda, Gibraltar, l'Alhambra et plus encore."
  },
  {
   "key": "born",
   "n": "Pour les enfants",
   "d": "20–40 min",
   "s": "Parc aquatique, zoo, aquarium et parc safari."
  },
  {
   "key": "natur",
   "n": "Nature, randonnée et tennis",
   "d": "3–45 min",
   "s": "Balades en montagne et tennis à La Mairena."
  }
 ],
 "listIntro": "Les temps de trajet sont approximatifs. Vérifiez les horaires et réservez vos billets si nécessaire.",
 "backTitle": "Revenez nous voir",
 "backText": "Merci d'avoir séjourné chez nous. Un avis compte beaucoup pour nous. La prochaine fois, réservez directement chez nous pour le meilleur prix.",
 "backReview": "Laisser un avis",
 "backBook": "Réserver en direct",
 "backCode": "Code de réduction pour réservation directe",
 "backTodo": "Code de réduction pour réservation directe",
 "mkTitle": "Marchés et événements",
 "mkText": "Les marchés hebdomadaires et les fêtes de l'année aux alentours. Les marchés sont en général fermés les jours fériés et pendant la feria de la ville.",
 "mkSum": "Marchés hebdomadaires",
 "mkSumD": "10–30 min",
 "mkIntro": "Les horaires peuvent changer, vérifiez avant de partir. Arrivez tôt pour vous garer plus facilement.",
 "evSum": "Fêtes et événements",
 "evSumD": "Toute l'année",
 "evIntro": "Les dates exactes changent d'une année à l'autre. La liste commence par le mois en cours.",
 "mkHome": "Marchés aujourd'hui",
 "mkAll": "Voir tous les marchés",
 "mkToday": "Aujourd'hui",
 "evNow": "Ce mois-ci",
 "evNext": "Le mois prochain",
 "markets": [
  {
   "n": "Marché de Las Chapas",
   "area": "Elviria",
   "when": "Vendredi",
   "hours": "9–14",
   "s": "Petit marché local avec fruits, légumes, vêtements et articles ménagers. Le marché le plus proche.",
   "dow": [
    5
   ],
   "min": 10,
   "q": "Calle Pinsapo, Pinares de Elviria, Marbella"
  },
  {
   "n": "Marché bio",
   "area": "Elviria",
   "when": "1er et 3e samedi du mois",
   "hours": "9–14",
   "s": "Légumes bio, pain, fromage, huile d'olive et miel de producteurs locaux.",
   "dow": [
    6
   ],
   "min": 10,
   "q": "Pinares de Elviria, Marbella",
   "nth": [
    1,
    3
   ]
  },
  {
   "n": "Marché de Marbella",
   "area": "Marbella",
   "when": "Lundi",
   "hours": "9–14",
   "s": "Le grand marché hebdomadaire de la ville avec plus de 300 étals : fruits, vêtements, chaussures, sacs et plus.",
   "dow": [
    1
   ],
   "min": 20,
   "q": "Recinto Ferial Las Albarizas, Calle José Manuel Vallés, Marbella"
  },
  {
   "n": "Marché de Fuengirola",
   "area": "Fuengirola",
   "when": "Mardi",
   "hours": "9–14",
   "s": "L'un des plus grands marchés d'Andalousie avec plus de 450 étals. Prévoyez la matinée.",
   "dow": [
    2
   ],
   "min": 25,
   "q": "Recinto Ferial, Fuengirola"
  },
  {
   "n": "Marché de San Pedro",
   "area": "San Pedro de Alcántara",
   "when": "Jeudi",
   "hours": "9–14",
   "s": "Grand marché local avec fruits, légumes, vêtements et chaussures.",
   "dow": [
    4
   ],
   "min": 30,
   "q": "Calle Jorge Guillén, San Pedro de Alcántara"
  },
  {
   "n": "Marché aux puces de Puerto Banús",
   "area": "Nueva Andalucía",
   "when": "Samedi",
   "hours": "9–14",
   "s": "Occasions, antiquités, artisanat et un peu de tout. Agréable à parcourir.",
   "dow": [
    6
   ],
   "min": 30,
   "q": "Avenida Pilar Calvo, Nueva Andalucía, Marbella"
  },
  {
   "n": "Marché aux puces de Fuengirola",
   "area": "Fuengirola",
   "when": "Samedi",
   "hours": "9–14",
   "s": "Plus de 300 étals d'antiquités, d'occasions et d'artisanat.",
   "dow": [
    6
   ],
   "min": 25,
   "q": "Recinto Ferial, Fuengirola"
  },
  {
   "n": "Marché du dimanche de Fuengirola",
   "area": "Fuengirola",
   "when": "Dimanche",
   "hours": "9–14",
   "s": "Maroquinerie, chaussures, textiles et artisanat. L'un des rares marchés du dimanche.",
   "dow": [
    0
   ],
   "min": 25,
   "q": "Calle Méndez Núñez, Fuengirola"
  },
  {
   "n": "Marché artisanal de Puerto Banús",
   "area": "Puerto Banús",
   "when": "Tous les jours de juin à août",
   "hours": "En soirée",
   "s": "Marché d'été avec bijoux, art et objets faits main près du port.",
   "dow": [
    0,
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "min": 30,
   "q": "Plaza Antonio Banderas, Puerto Banús",
   "season": [
    6,
    7,
    8
   ],
   "eve": 1
  }
 ],
 "events": [
  {
   "m": 1,
   "area": "Marbella",
   "when": "5 janvier",
   "n": "Défilé des Rois mages",
   "s": "Cabalgata de Reyes : les Rois mages défilent et lancent des bonbons aux enfants."
  },
  {
   "m": 2,
   "area": "Marbella",
   "when": "Février ou mars",
   "n": "Carnaval",
   "s": "Déguisements, musique et défilés dans les rues."
  },
  {
   "m": 3,
   "area": "Málaga et Marbella",
   "when": "Mars ou avril",
   "n": "Semana Santa (Semaine sainte)",
   "s": "Grandes processions avec des chars richement ornés. Celles de Málaga comptent parmi les plus célèbres d'Espagne."
  },
  {
   "m": 5,
   "area": "Marbella – Juanar",
   "when": "Mai",
   "n": "Romería Cruz de Juanar",
   "s": "Pèlerinage avec chevaux et charrettes jusqu'à la croix de Juanar dans les montagnes, près de la maison."
  },
  {
   "m": 6,
   "area": "Marbella",
   "when": "Autour du 11 juin",
   "n": "Feria de San Bernabé",
   "s": "La grande fête de Marbella pendant une semaine : manèges, musique, flamenco et fête la nuit."
  },
  {
   "m": 6,
   "area": "Les plages",
   "when": "23 juin",
   "n": "Noche de San Juan",
   "s": "La Saint-Jean sur la plage avec feux de joie, musique et fête jusque tard dans la nuit."
  },
  {
   "m": 6,
   "area": "Ojén",
   "when": "Fin juin",
   "n": "Ojeando Festival",
   "s": "Petit festival de musique convivial à Ojén avec des groupes espagnols."
  },
  {
   "m": 7,
   "area": "Marbella",
   "when": "16 juillet",
   "n": "Virgen del Carmen",
   "s": "La fête des pêcheurs avec une procession jusqu'à la mer et des bateaux sur l'eau."
  },
  {
   "m": 7,
   "area": "Marbella",
   "when": "Juillet–août",
   "n": "Starlite Festival",
   "s": "Concerts de grands noms internationaux dans une ancienne carrière. Réservez tôt."
  },
  {
   "m": 8,
   "area": "Las Chapas / Elviria",
   "when": "Début août",
   "n": "Feria de Las Chapas",
   "s": "Fête locale à Elviria, la feria la plus proche de la maison."
  },
  {
   "m": 8,
   "area": "Málaga",
   "when": "Mi-août",
   "n": "Feria de Málaga",
   "s": "L'une des plus grandes fêtes d'Andalousie : danse et musique dans les rues le jour, et sur le champ de foire la nuit."
  },
  {
   "m": 10,
   "area": "Ojén",
   "when": "Autour du 9 octobre",
   "n": "Feria de Ojén",
   "s": "La fête du village en l'honneur de son saint patron San Dionisio, avec musique, danse et stands pendant cinq jours."
  },
  {
   "m": 10,
   "area": "San Pedro de Alcántara",
   "when": "Mi-octobre",
   "n": "Feria de San Pedro",
   "s": "La dernière grande feria de la saison sur la côte."
  },
  {
   "m": 11,
   "area": "Ojén",
   "when": "1er novembre",
   "n": "Fiesta del Tostón",
   "s": "Les familles se retrouvent dans la nature pour griller des châtaignes au feu de bois."
  },
  {
   "m": 12,
   "area": "Marbella et Málaga",
   "when": "Décembre",
   "n": "Noël en ville",
   "s": "Illuminations, marchés de Noël et ambiance dans la vieille ville de Marbella et sur la Calle Larios à Málaga."
  }
 ],
 "rvTitle": "Laisser un avis",
 "rvAirbnb": "Vous avez réservé via Airbnb. Après votre départ, Airbnb vous enverra un e-mail pour évaluer votre séjour. Cela compte beaucoup pour nous.",
 "rvBooking": "Vous avez réservé via Booking.com. Après votre départ, Booking.com vous enverra un e-mail pour évaluer votre séjour. Cela compte beaucoup pour nous.",
 "rvVrbo": "Vous avez réservé via Vrbo. Après votre départ, Vrbo vous enverra un e-mail pour évaluer votre séjour. Cela compte beaucoup pour nous.",
 "rvDirect": "Merci d'avoir séjourné chez nous. Si vous avez une idée pour rendre la maison encore meilleure, nous serons ravis de la connaître. La prochaine fois, vous pouvez réserver directement chez nous.",
 "rvAny": "Si vous avez réservé via Airbnb ou Booking.com, vous recevrez un e-mail après votre départ pour évaluer votre séjour. Cela compte beaucoup pour nous. Si vous avez une idée pour rendre la maison encore meilleure, nous serons ravis de la connaître.",
 "rvIdea": "Proposer une idée",
 "rvBook": "Réservez en direct la prochaine fois",
 "rvTitleDirect": "Merci de votre visite"
};
/* Svensk (sv) – al tekst i appen. Ret tekster her. */
window.VM_CONTENT.sv = {
 "langName": "Svenska",
 "ui": {
  "tabs": {
   "hjem": "Hem",
   "ankomst": "Ankomst",
   "huset": "Huset",
   "omraadet": "Området",
   "kontakt": "Kontakt"
  },
  "todo": "Fylls i",
  "copy": "Kopiera",
  "copied": "Kopierat",
  "selected": "Markerat. Kopiera manuellt",
  "copyAddress": "Kopiera adress",
  "openMaps": "Öppna i Google Maps",
  "language": "Språk"
 },
 "weather": {
  "title": "Vädret i La Mairena",
  "loading": "Hämtar prognos …",
  "feels": "känns som",
  "wind": "vind",
  "kmh": "km/h",
  "today": "I dag",
  "uv": "UV",
  "sun": "Sol",
  "sea": "Havet vid Elviria",
  "sample": "Exempel · live i appen",
  "updated": "Uppdaterad",
  "kinds": {
   "clear": "Klart",
   "mostly": "Mestadels klart",
   "partly": "Växlande molnighet",
   "overcast": "Mulet",
   "fog": "Dimma",
   "rain": "Regn",
   "showers": "Skurar",
   "storm": "Åska",
   "cloudy": "Molnigt"
  }
 },
 "home": {
  "eyebrow": "La Mairena · Ojén · Costa del Sol",
  "title": "Välkommen till VillaMairena",
  "sub": "400 meter över havet, 8 minuter från stranden i Elviria.",
  "gate": "Grindkod",
  "gateNote": "Skickas till er i meddelandet före ankomst",
  "wifi": "Wi‑Fi",
  "wifiPassLabel": "Lösenord",
  "checkin": "Incheckning",
  "checkout": "Utcheckning",
  "fireBanner": {
   "title": "Hög brandrisk 1 juni – 15 oktober",
   "body": "Ingen grillning, lägereld eller öppen eld under perioden. Mer under Kontakt.",
   "link": "Brand och säkerhet"
  },
  "food": {
   "title": "Beställ mat till huset",
   "body": "Uber Eats levererar till VillaMairena. Använd adressen nedan och klistra in meddelandet till budet så att de hittar grinden.",
   "open": "Öppna Uber Eats",
   "note": "Meddelande till budet (på spanska)",
   "copyNote": "Kopiera meddelandet"
  },
  "importantTitle": "Det viktigaste under vistelsen",
  "important": [
   {
    "icon": "i-flame",
    "t": "Rökning förbjuden inomhus",
    "s": "Ni får gärna röka utomhus, med hänsyn till naturen runt huset."
   },
   {
    "icon": "i-sun",
    "t": "Golvvärme och luftkonditionering",
    "s": "Termostaterna är inställda i förväg. Alla sovrum har luftkonditionering."
   },
   {
    "icon": "i-home",
    "t": "Ni behöver inte städa",
    "s": "Professionella städare sköter slutstädningen när ni har rest."
   }
  ],
  "sosLabel": "Nödsituation",
  "sosText": "Det europeiska larmnumret. Fungerar överallt i Spanien, även utan SIM-kort."
 },
 "arrival": {
  "eyebrow": "Ankomst",
  "title": "Så hittar ni till huset",
  "addressLabel": "Adress",
  "steps": [
   {
    "t": "Från Málaga flygplats",
    "d": "Kör mot Marbella längs kusten. Resan tar cirka 45 minuter.",
    "route": "airport"
   },
   {
    "t": "Upp till La Mairena",
    "d": "Från kusten vid Elviria kör ni upp i bergen. Det tar cirka 8 minuter.",
    "todo": "Vägbeskrivning och kännetecken"
   },
   {
    "t": "Vid grinden",
    "d": "Fastigheten har en grind med porttelefon och kamera. Slå grindkoden för att öppna.",
    "todo": "Var knappsatsen sitter"
   },
   {
    "t": "Parkering",
    "d": "Privat parkering för 4 bilar på tomten."
   },
   {
    "t": "In i huset",
    "todo": "Nyckelbox eller kodlås"
   }
  ],
  "missing": "Bilder på grinden och uppfarten gör ankomsten mycket enklare för gäster som kommer efter mörkrets inbrott.",
  "missingLabel": "Saknas ännu"
 },
 "house": {
  "eyebrow": "Huset",
  "title": "314 m² för 10–12 gäster",
  "chips": [
   "5 sovrum",
   "3+1 badrum",
   "Luftkonditionering",
   "Golvvärme",
   "Wi‑Fi och TV",
   "Tomt på 2 500 m²",
   "Havsutsikt"
  ],
  "gallery": {
   "living": "Vardagsrum och matbord för 12",
   "kitchen": "Köket",
   "bath": "Huvudsovrum med eget badrum",
   "closet": "Walk-in-closet"
  },
  "roomsTitle": "Sovrum",
  "roomsIntro": "Alla rum har luftkonditionering och utsikt mot bergen. Rum 1, 3, 4 och 5 har fjärrstyrda utvändiga rullgardiner som mörklägger helt.",
  "rooms": [
   {
    "name": "Huvudsovrum",
    "meta": "Bottenvåning · walk-in-closet · eget badrum · utsikt mot poolen"
   },
   {
    "name": "Extrarummet",
    "meta": "Bottenvåning · delat badrum · utan rullgardiner"
   },
   {
    "name": "Utsikt med balkong",
    "meta": "Övervåning · balkong · badrum delas med rum 4"
   },
   {
    "name": "Utsikt från övervåningen",
    "meta": "Övervåning · badrum delas med rum 3"
   },
   {
    "name": "Mini-huvudsovrum",
    "meta": "Övervåning · eget badrum · balkong · havs- och bergsutsikt"
   }
  ],
  "roomWord": "Rum",
  "extraBeds": "Extra: 2 gästsängar och 1 babysäng.",
  "poolTitle": "Pool",
  "poolText": "Uppvärmd året runt, cirka 40 m². Solsängar och loungeområde runt poolen, med direkt utgång från vardagsrummet och sovrummen.",
  "poolDiagram": {
   "size": "11 m × 3,5 m",
   "alt": "Poolen från sidan: 11 meter lång, 1,10 till 1,70 meter djup"
  },
  "howTitle": "Så fungerar huset",
  "howIntro": "Korta guider till husets utrustning. QR-klistermärkena i huset leder direkt hit."
 },
 "how": [
  {
   "id": "pool",
   "icon": "i-wave",
   "title": "Poolvärme",
   "body": [
    "Poolen är uppvärmd året runt.",
    "Djupet är 1,10 m i ena änden och 1,70 m i den andra."
   ],
   "todo": "Hur temperaturen ställs in, och poolregler"
  },
  {
   "id": "aircondition",
   "icon": "i-snow",
   "title": "Luftkonditionering",
   "body": [
    "Alla sovrum har luftkonditionering.",
    "Håll fönster och dörrar stängda när den är på för bäst kyla."
   ],
   "todo": "Var fjärrkontrollen finns, och rekommenderad temperatur"
  },
  {
   "id": "gulvvarme",
   "icon": "i-sun",
   "title": "Golvvärme",
   "body": [
    "Golvvärme i hela huset, styrd av termostater.",
    "Termostaterna är inställda i förväg."
   ],
   "todo": "Hur man höjer och sänker"
  },
  {
   "id": "persienner",
   "icon": "i-blind",
   "title": "Rullgardiner",
   "body": [
    "Rum 1, 3, 4 och 5 har fjärrstyrda utvändiga rullgardiner som mörklägger helt.",
    "Rum 2 har inga rullgardiner."
   ],
   "todo": "Var strömbrytaren eller fjärrkontrollen finns"
  },
  {
   "id": "wifi",
   "icon": "i-wifi",
   "title": "Wi‑Fi",
   "body": [
    "Nätverk: VillaMairena.",
    "Lösenord: VillaMairena2027",
    "Det finns Wi‑Fi i hela huset och vid poolen."
   ]
  },
  {
   "id": "tv",
   "icon": "i-tv",
   "title": "TV",
   "body": [],
   "todo": "Hur man sätter på den, och vilka tjänster som finns"
  },
  {
   "id": "kaffe",
   "icon": "i-cup",
   "title": "Kaffemaskin",
   "body": [],
   "todo": "Typ av maskin och var kapslar eller bönor finns"
  },
  {
   "id": "vask",
   "icon": "i-wash",
   "title": "Tvättmaskin och torktumlare",
   "body": [
    "Tvättmaskin och torktumlare får användas fritt."
   ],
   "todo": "Var de står, och tvättmedel"
  },
  {
   "id": "affald",
   "icon": "i-bin",
   "title": "Sopor och återvinning",
   "body": [
    "I Spanien sorteras soporna i färgade containrar vid vägen. Det finns ingen hämtning vid huset, så ta soppåsarna till containrarna.",
    "Släng aldrig glas, flaskor eller fett i toaletten eller diskhon."
   ],
   "bins": [
    [
     "#e9c443",
     "Gul",
     "Plast, burkar, mjölk- och juicekartonger, folie och tråg"
    ],
    [
     "#3b6fb6",
     "Blå",
     "Papper, kartong och lådor (gärna hopvikta)"
    ],
    [
     "#3f8a4e",
     "Grön (rund klocka)",
     "Glasflaskor och burkar utan lock"
    ],
    [
     "#6b6b6b",
     "Grå eller mörkgrön",
     "Restavfall och matrester i stängda påsar"
    ],
    [
     "#8a5a2b",
     "Brun (om den finns)",
     "Matavfall och annat organiskt avfall"
    ]
   ],
   "todo": "Var de närmaste containrarna står"
  },
  {
   "id": "sikkerhedsudstyr",
   "icon": "i-flame",
   "title": "Brandsläckare och första hjälpen",
   "body": [
    "Det finns en brandsläckare och en förbandslåda i huset.",
    "Båda finns under trappan på bottenvåningen.",
    "Vid allvarlig skada eller brand: ring 112."
   ]
  },
  {
   "id": "afrejse",
   "icon": "i-key",
   "title": "Innan ni åker",
   "body": [
    "Ni behöver inte städa. Slutstädning ingår."
   ],
   "todo": "Var nycklarna ska lämnas",
   "checkTitle": "Checklista vid avresa",
   "check": [
    "Ta med er färska matvaror eller släng dem. Salt, peppar, kaffe, olja och liknande baslivsmedel får gärna stå kvar till nästa gäster",
    "Ställ in disken i diskmaskinen och starta den",
    "Ta sopor, flaskor och kartong till containrarna",
    "Lägg använda handdukar samlat i badrummen",
    "Stäng av luftkonditionering, lampor och TV",
    "Stäng och lås alla fönster och altandörrar",
    "Rengör grillen efter användning så att den är redo för nästa gäster",
    "Kontrollera skåp, lådor, kassaskåp och eluttag efter kvarglömda saker och laddare",
    "Utcheckning senast kl. 10. Stäng grinden efter er"
   ],
   "bye": "Tack för besöket – trevlig resa hem!",
   "leaveToday": "Ni reser i dag",
   "leaveTomorrow": "Ni reser i morgon",
   "leaveSee": "Se checklistan innan ni åker"
  }
 ],
 "area": {
  "eyebrow": "Området",
  "title": "Guide till området",
  "intro": "Här är vår guide till området runt huset: stränder, inköp och restauranger, sport, kultur och mer. Tryck på en punkt med en triangel för att öppna listan.",
  "beachTitle": "Stränderna",
  "beachText": "Gyllene sand, klart vatten, chiringuitos, restauranger och beach clubs. Närmaste strand ligger cirka 8 minuter från huset.",
  "beaches": [
   [
    "Las Chapas",
    "cirka 750 m strand"
   ],
   [
    "La Víbora",
    "cirka 850 m strand"
   ],
   [
    "Real de Zaragoza",
    "cirka 1,7 km strand"
   ]
  ],
  "dailyTitle": "Inköp och restauranger",
  "daily": [
   {
    "url": "https://www.ubereats.com/es",
    "n": "Takeaway",
    "d": "Leverans",
    "s": "Uber Eats levererar till huset. Se ”Beställ mat till huset” på startsidan."
   }
  ],
  "dailyTodo": "Er favoritmataffär och ert favoritbageri",
  "expTitle": "Upplevelser",
  "suggestion": "Förslag",
  "exp": [
   {
    "key": "golf",
    "n": "Golf",
    "d": "5–35 min",
    "s": "16 golfbanor i världsklass."
   },
   {
    "key": "padel",
    "n": "Padel",
    "d": "Inom 15 min",
    "s": "Padelbanor i området."
   },
   {
    "key": "kultur",
    "n": "Sevärdheter och kultur",
    "d": "20–25 min",
    "s": "Museer, kyrkor, gamla stadskärnor och historiska platser."
   }
  ],
  "golfTitle": "Golfbanor i närheten",
  "golfIntro": "De 16 närmaste banorna. Körtiderna är ungefärliga. Tryck på Rutt för exakt avstånd i Google Maps.",
  "golfHoles": "hål",
  "golfRoute": "Rutt",
  "golfWeb": "Webbplats",
  "golfMin": "min",
  "golfNotes": {
   "marbellagolf": "Byggs om till Higuerón Marbella Golf Resort",
   "lacala": "La Cala har tre 18-hålsbanor och en par 3-bana"
  },
  "padelIntro": "De 5 närmaste platserna med padelbanor. Körtiderna är ungefärliga. Boka direkt hos klubben.",
  "padelCourts": "banor",
  "padelBook": "Boka bana",
  "padelNotes": {
   "light": "Belysning för spel på kvällen"
  },
  "beachSum": "De 19 närmaste stränderna",
  "beachSumD": "8–25 min",
  "beachIntro": "Körtiderna är ungefärliga. Tryck på Rutt för vägbeskrivning i Google Maps.",
  "beachM": "m",
  "beachTags": {
   "golden": "Gyllene sand",
   "dark": "Mörk sand",
   "dunes": "Sanddyner (skyddade)",
   "nudist": "Naturistområde",
   "port": "Vid hamnen",
   "food": "Restauranger och chiringuitos",
   "kids": "Barnområde",
   "long": "Lång strand",
   "quiet": "Lugnare"
  },
  "shopSum": "Livsmedel",
  "shopSumD": "8–20 min",
  "shopIntro": "Körtiderna är ungefärliga. Många mataffärer har stängt eller kortare öppettider på söndagar, så kontrollera innan ni åker.",
  "shopHours": "Öppettider",
  "shops": [
   {
    "n": "Carrefour Market Elviria",
    "area": "Elviria",
    "min": 8,
    "type": "Mataffär",
    "s": "Vanlig mataffär med frukt, grönt, kött, fisk och vin. Närmaste större butik.",
    "q": "Carrefour Market Elviria, Marbella",
    "hours": "Mån–lör 9–22",
    "url": "https://www.carrefour.es/tiendas-carrefour/supermercados/carrefour-market/elviria-marbella-s.aspx"
   },
   {
    "n": "Mercadillo de Las Chapas",
    "area": "Parking Elviria",
    "min": 8,
    "type": "Marknad",
    "s": "Lokal fredagsmarknad med cirka 30 stånd: frukt och grönt, kläder, väskor och hantverk.",
    "q": "Pinar de Elviria, 29604 Marbella",
    "hours": "Fredag 9–14",
    "url": "https://mercadillos.org/es/marbella/mercadillo-las-chapas"
   },
   {
    "n": "Elviria Centro",
    "area": "Elviria",
    "min": 8,
    "type": "Butiker och service",
    "s": "Elvirias lilla centrum med bagerier, apotek, banker, kaféer och restauranger.",
    "q": "Centro Comercial Elviria, Marbella"
   },
   {
    "n": "Mercadona",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Mataffär",
    "s": "Spaniens största matkedja. Stort utbud och bra priser.",
    "q": "Mercadona La Cala de Mijas",
    "hours": "De flesta dagar till 21"
   },
   {
    "n": "Lidl",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Lågpris",
    "s": "Lågprisbutik med veckans erbjudanden.",
    "q": "Lidl La Cala de Mijas"
   },
   {
    "n": "Aldi",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Lågpris",
    "s": "Lågprisbutik med det viktigaste.",
    "q": "Aldi La Cala de Mijas"
   },
   {
    "n": "Mercadillo de La Cala",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Marknad",
    "s": "Stor marknad med över 100 stånd: råvaror, lokala specialiteter, kläder och hushållsartiklar. Kom före kl. 10 för de bästa råvarorna.",
    "q": "Mercadillo La Cala de Mijas",
    "hours": "Onsdag och lördag 9–14"
   },
   {
    "n": "La Cañada",
    "area": "Marbella",
    "min": 20,
    "type": "Köpcentrum",
    "s": "Stort köpcentrum med stormarknad (Alcampo) och många kända butiker.",
    "q": "Centro Comercial La Cañada, Marbella"
   }
  ],
  "cultIntro": "Körtiderna är ungefärliga och öppettiderna kan ändras, så kontrollera innan ni åker. De flesta platser har fri entré.",
  "cults": [
   {
    "n": "Iglesia de la Encarnación",
    "area": "Ojén",
    "min": 20,
    "type": "Kyrka",
    "s": "Byns kyrka från 1400-talet med ett vackert trätak i morisk (mudéjar) stil från 1500–1600-talet.",
    "q": "Iglesia Nuestra Señora de la Encarnación, Ojén"
   },
   {
    "n": "Museo del Molino y del Aguardiente",
    "area": "Ojén",
    "min": 20,
    "type": "Museum",
    "s": "Vattenkvarn från 1700-talet med ursprungliga maskiner för olivolja. På övervåningen: museum om Ojéns berömda brännvin, aguardiente.",
    "q": "Museo del Molino, Calle Charcas 60, Ojén",
    "url": "https://sierradelasnieves.es/en/?p=6605"
   },
   {
    "n": "Casco Antiguo",
    "area": "Marbella",
    "min": 20,
    "type": "Gamla stan",
    "s": "Marbellas vita gamla stad med Plaza de los Naranjos, smala gränder och kyrkan Iglesia de la Encarnación.",
    "q": "Plaza de los Naranjos, Marbella",
    "hours": "Alltid öppet"
   },
   {
    "n": "Museo del Grabado Español Contemporáneo",
    "area": "Marbella",
    "min": 20,
    "type": "Konstmuseum",
    "s": "Spaniens första museum för grafik med cirka 2 000 verk, bl.a. av Picasso, Miró och Dalí, i ett sjukhus från 1600-talet. Gratis.",
    "q": "Museo del Grabado Español Contemporáneo, Marbella",
    "hours": "Mån–lör 10–20, sön 10–14"
   },
   {
    "n": "Colección Arqueológica Municipal",
    "area": "Marbella",
    "min": 20,
    "type": "Museum",
    "s": "Arkeologiska fynd från området, bl.a. romerska villor, i en byggnad från 1500-talet. Gratis.",
    "q": "Plaza Altamirano, Marbella",
    "hours": "Mån–fre 9–14"
   },
   {
    "n": "Cortijo Miraflores",
    "area": "Marbella",
    "min": 20,
    "type": "Kulturhus",
    "s": "Historisk gård med olivoljemuseum och arkeologiska utställningar. Gratis.",
    "q": "Cortijo Miraflores, Marbella",
    "hours": "Dagligen 9–20.30"
   },
   {
    "n": "Museo Ralli",
    "area": "Golden Mile, Marbella",
    "min": 25,
    "type": "Konstmuseum",
    "s": "En av Europas viktigaste samlingar av latinamerikansk konst, 50 m från stranden. Gratis.",
    "q": "Museo Ralli, Marbella",
    "hours": "Tis–fre 10–17, lör 10–15 (stängt 21/12–14/2)",
    "url": "https://museoralli.es/en/museum-ralli-and-its-surroundings/"
   },
   {
    "n": "Villa Romana de Río Verde",
    "area": "Marbella",
    "min": 25,
    "type": "Romersk ruin",
    "s": "Romersk villa från 100–200-talet med ovanliga svartvita mosaiker. Gratis.",
    "q": "Villa Romana de Río Verde, Marbella",
    "hours": "Fre–sön 10.30–13.30",
    "url": "https://www.historyhit.com/locations/rio-verde-roman-villa/"
   },
   {
    "n": "Mijas Pueblo",
    "area": "Mijas",
    "min": 25,
    "type": "Vit by",
    "s": "Bergsby med kyrkor, kapellet Virgen de la Peña, en oval tjurfäktningsarena från 1900 och ett miniatyrmuseum.",
    "q": "Mijas Pueblo"
   },
   {
    "n": "Castillo Sohail",
    "area": "Fuengirola",
    "min": 25,
    "type": "Borg",
    "s": "Morisk borg från 1100-talet vid kusten med fin utsikt. Gratis.",
    "q": "Castillo Sohail, Fuengirola",
    "hours": "Tis–fre 10–14, helger 10–18"
   }
  ],
  "restSum": "Restauranger",
  "restSumD": "3–30 min",
  "restIntro": "59 restauranger från La Mairena och ner längs kusten. Körtiderna är ungefärliga. Boka gärna bord, särskilt på sommaren.",
  "rests": [
   {
    "n": "Kudu Bar",
    "area": "La Mairena",
    "min": 3,
    "type": "Internationellt",
    "s": "Populärt ställe i La Mairena med terrass och fin utsikt. Känt för curry, lax och revbensspjäll. Boka bord.",
    "q": "Kudu Bar, La Mairena, Ojén",
    "price": "€€",
    "url": "https://thekudubar.com"
   },
   {
    "n": "El Soto de Marbella",
    "area": "La Mairena",
    "min": 5,
    "type": "Bar och restaurang",
    "s": "Bar och restaurang vid golfbanan El Soto. Öppen för alla, med livemusik under året.",
    "q": "El Soto de Marbella club house, Ojén"
   },
   {
    "n": "El Lago",
    "area": "Elviria Hills",
    "min": 10,
    "type": "Fine dining",
    "s": "Fine dining vid en sjö i Elviria Hills med andalusiska råvaror. Har haft en Michelinstjärna.",
    "q": "Restaurante El Lago, Elviria, Marbella"
   },
   {
    "n": "Ombú",
    "area": "Don Carlos Resort, Elviria",
    "min": 10,
    "type": "Medelhavskök",
    "s": "Restaurang i tropiska trädgårdar på Don Carlos Resort.",
    "q": "Ombú, Don Carlos Resort, Marbella"
   },
   {
    "n": "La Scala Marbella",
    "area": "Elviria",
    "min": 10,
    "type": "Italienskt",
    "s": "Högt rankad italiensk restaurang.",
    "q": "La Scala Marbella, Elviria",
    "price": "€€€€"
   },
   {
    "n": "Nikki Beach Marbella",
    "area": "Elviria",
    "min": 10,
    "type": "Beach club",
    "s": "Känd helvit beach club med musik och internationell publik.",
    "q": "Nikki Beach Marbella",
    "price": "€€€€"
   },
   {
    "n": "The Beach House",
    "area": "Elviria",
    "min": 10,
    "type": "Medelhavskök",
    "s": "Restaurang vid stranden med medelhavsmat och havsutsikt.",
    "q": "The Beach House Marbella, Elviria",
    "price": "€€–€€€"
   },
   {
    "n": "La Plage Casanis",
    "area": "Elviria",
    "min": 10,
    "type": "Beach club",
    "s": "Elegant beach club med medelhavskök.",
    "q": "La Plage Casanis, Marbella"
   },
   {
    "n": "Chiringuito Tony's",
    "area": "Elviria",
    "min": 10,
    "type": "Skaldjur",
    "s": "Mycket populär strand-chiringuito med skaldjur.",
    "q": "Chiringuito Tonys, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Restaurante Merendero Cristina",
    "area": "Elviria",
    "min": 10,
    "type": "Skaldjur",
    "s": "Klassisk strandrestaurang med fisk och skaldjur.",
    "q": "Merendero Cristina, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Alma de Papagayo",
    "area": "Elviria",
    "min": 10,
    "type": "Internationellt",
    "s": "Högt rankad restaurang med internationellt kök.",
    "q": "Alma de Papagayo, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Zumaque",
    "area": "Elviria",
    "min": 10,
    "type": "Grill och skaldjur",
    "s": "Kött och fisk, mycket uppskattat av gästerna.",
    "q": "Zumaque, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Mini India Elviria",
    "area": "Elviria",
    "min": 10,
    "type": "Indiskt",
    "s": "Indisk restaurang, mycket populär bland besökare.",
    "q": "Mini India Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Nosso Summer Club",
    "area": "Las Chapas",
    "min": 12,
    "type": "Beach club",
    "s": "Snygg beach club på stranden Las Chapas med asiatisk-medelhavsmat.",
    "q": "Nosso Summer Club, Las Chapas, Marbella"
   },
   {
    "n": "Siroko Beach",
    "area": "Las Chapas",
    "min": 12,
    "type": "Beach club",
    "s": "Strandrestaurang och lounge med solsängar och musik.",
    "q": "Siroko Beach, Las Chapas, Marbella"
   },
   {
    "n": "Simbad",
    "area": "Marbesa",
    "min": 12,
    "type": "Skaldjur",
    "s": "Avslappnad strandbar med espetos (grillade sardiner) och bra vinlista.",
    "q": "Simbad Restaurant Beach Bar, Marbesa, Marbella"
   },
   {
    "n": "Andy's Beach",
    "area": "Cabopino",
    "min": 12,
    "type": "Skaldjur",
    "s": "Restaurang direkt på sanden med skaldjur och havsutsikt.",
    "q": "Andy's Beach, Cabopino, Marbella"
   },
   {
    "n": "Mesón Lorente",
    "area": "Ojén",
    "min": 20,
    "type": "Andalusiskt",
    "s": "Andalusisk mat i Ojén med generösa portioner. Känd för sin fiskgryta.",
    "q": "Mesón Lorente, Ojén"
   },
   {
    "n": "El Fogón de Flore",
    "area": "Ojén",
    "min": 20,
    "type": "Spanskt och europeiskt",
    "s": "Restaurang högt upp i Ojén med utsikt över dalen.",
    "q": "El Fogón de Flore, Ojén"
   },
   {
    "n": "El Refugio de Juanar",
    "area": "Sierra Blanca, Ojén",
    "min": 30,
    "type": "Andalusiskt",
    "s": "Mysig bergsrestaurang med hemlagad andalusisk mat. En vacker tur upp i bergen.",
    "q": "El Refugio de Juanar, Ojén"
   }
  ]
 },
 "contact": {
  "report": {"what": "Vad är trasigt?", "chooseItem": "Välj sak", "otherItem": "Annat / finns inte på listan", "loading": "Hämtar rum …", 
   "title": "Anmäl ett fel eller ge ett förslag",
   "intro": "Har något gått sönder, eller har ni en idé om hur huset kan bli bättre? Skriv till oss här, gärna med en bild. Det går direkt till ägarna.",
   "issue": "Något har gått sönder",
   "idea": "Förslag till förbättring",
   "where": "Var?",
   "text": "Beskriv kort",
   "photo": "Ta eller välj en bild",
   "photoAdded": "Bild tillagd",
   "name": "Namn på den som bokade",
   "send": "Skicka",
   "sending": "Skickar …",
   "thanks": "Tack! Vi har fått ert meddelande och återkommer vid behov.",
   "error": "Meddelandet skickades inte. Försök igen eller ring oss.",
   "empty": "Skriv en kort beskrivning eller lägg till en bild.",
   "urgent": "Om det är brådskande, ring oss på +45 51 59 30 50.",
   "choose": "Välj plats",
   "inside": "Inne i huset",
   "outside": "Utomhus",
   "nameReq": "Skriv namnet på den som bokade vistelsen.",
   "roomsIn": [
    "Rum 1 (huvudsovrum)",
    "Rum 2",
    "Rum 3",
    "Rum 4",
    "Rum 5",
    "Badrum",
    "Gästtoalett",
    "Walk-in-closet",
    "Kök",
    "Vardagsrum och matplats",
    "Hall och trappa",
    "Tvättmaskin och torktumlare"
   ],
   "roomsOut": [
    "Pool",
    "Terrass och solsängar",
    "Balkong",
    "Trädgård",
    "Uppfart och grind",
    "Parkering"
   ],
   "other": "Annat"
  },
  "eyebrow": "Kontakt",
  "title": "Vem ringer man",
  "sos": "Nödsituation: polis, ambulans, brandkår",
  "ownersTitle": "Ägarna",
  "ownersText": "Pernille, Jens, Christina och Thomas. Vi svarar mellan 08.00 och 23.00, ofta inom några timmar.",
  "phone": "Telefon",
  "email": "E-post",
  "localTitle": "På plats",
  "local": [
   {
    "who": "Lokal värd / förvaltare",
    "what": "Nycklar, grind och allt praktiskt",
    "todo": "Namn och nummer"
   },
   {
    "who": "Poolservice",
    "what": "Om något är fel med poolen",
    "todo": "Namn och nummer"
   },
   {
    "who": "Elektriker / rörmokare",
    "what": "El, vatten, luftkonditionering",
    "todo": "Namn och nummer"
   },
   {
    "who": "Städning",
    "what": "Extra städning under vistelsen",
    "todo": "Namn och nummer"
   }
  ],
  "healthTitle": "Hälsa",
  "health": [
   {
    "who": "Hospital Universitario Costa del Sol",
    "tag": "Akutmottagning dygnet runt",
    "what": "Offentligt sjukhus mellan Elviria och Marbella. Här kan ni använda det europeiska sjukförsäkringskortet.",
    "addr": "Autovía A-7, km 187, Marbella",
    "tel": "+34 951 976 669",
    "min": 15,
    "q": "Hospital Universitario Costa del Sol, Marbella"
   },
   {
    "who": "Hospital Quirónsalud Marbella",
    "tag": "Privat · akutmottagning dygnet runt",
    "what": "Privatsjukhus i Marbella med engelsktalande personal. Kräver reseförsäkring eller betalning.",
    "addr": "Avenida Severo Ochoa 22, Marbella",
    "tel": "+34 952 774 200",
    "min": 20,
    "q": "Hospital Quirónsalud Marbella"
   },
   {
    "who": "Consultorio Las Chapas",
    "tag": "Vårdcentral",
    "what": "Offentlig vårdcentral nära huset för vanlig läkarvård. Ta med det europeiska sjukförsäkringskortet.",
    "addr": "Calle Pinsapo s/n, Las Chapas, Marbella",
    "tel": "+34 951 704 027",
    "min": 10,
    "q": "Consultorio Las Chapas, Calle Pinsapo, Marbella"
   },
   {
    "who": "Salud Responde",
    "tag": "Sjukvårdsupplysning",
    "what": "Andalusiens offentliga sjukvårdslinje. Ring för råd eller för att boka tid hos läkare.",
    "tel": "+34 955 545 060"
   },
   {
    "who": "Farmacia Elviria",
    "tag": "Apotek",
    "what": "Närmaste apotek, i Elviria. Apoteket ger också råd vid lättare sjukdom.",
    "addr": "Avenida de las Cumbres 4, Elviria, Marbella",
    "tel": "+34 952 831 457",
    "min": 8,
    "q": "Farmacia Elviria, Avenida de las Cumbres 4, Marbella"
   },
   {
    "who": "Jourapotek (farmacia de guardia)",
    "tag": "Kväll, natt och helgdagar",
    "what": "Apoteken turas om att ha jour. Närmaste jourapotek står på en skylt på alla apotek, eller hitta det på kartan.",
    "search": "farmacia de guardia Marbella"
   }
  ],
  "healthIntro": "Vid livshotande situationer: ring 112. Ta med det blå europeiska sjukförsäkringskortet och er reseförsäkring.",
  "hCall": "Ring",
  "hRoute": "Rutt",
  "hFind": "Hitta på kartan"
 },
 "safety": {
  "title": "Brand och säkerhet",
  "intro": "Huset ligger intill skogen. Skogsbrand är den största risken i området, särskilt på sommaren.",
  "seasonLabel": "1 juni – 15 oktober",
  "season": "I Andalusien är det förbjudet att grilla, göra upp eld och använda öppen eld i skogsområden och inom 400 meter från skog. Det gäller även vid huset.",
  "rules": [
   "Släng aldrig fimpar i naturen. Använd en askkopp.",
   "Parkera inte bilen på torrt gräs. Ett varmt avgasrör kan antända det.",
   "Inga fyrverkerier eller rislyktor."
  ],
  "houseRuleTodo": "Husets egna regler för grillning (t.ex. om gasgrill på terrassen är tillåten)",
  "fireTitle": "Om ni ser rök eller eld",
  "fire": [
   "Ring 112 direkt och uppge adressen: Calle Navarra 5, La Mairena.",
   "Följ anvisningar från polis, räddningstjänst och Guardia Civil.",
   "Myndigheterna kan skicka varningar direkt till er telefon (ES-Alert). Följ dem."
  ],
  "evacTodo": "Utrymningsväg och samlingsplats",
  "ext": "Brandsläckare och förbandslåda finns under trappan på bottenvåningen."
 }
};
window.VM_EXTRA.sv = {
 "rulesTitle": "Husregler",
 "rulesIntro": "Så att alla får en bra vistelse och huset är redo för nästa gäster.",
 "rules": [
  {
   "t": "Max 12 personer",
   "s": "Huset är för 10–12 gäster. Det finns 5 sovrum, 2 extra gästsängar och 1 babysäng."
  },
  {
   "t": "Rökning förbjuden inomhus",
   "s": "Rök gärna utomhus, och använd en askkopp."
  },
  {
   "t": "Barn vid poolen",
   "s": "Barn ska alltid ha tillsyn vid poolen. Inget glas vid poolkanten."
  },
  {
   "t": "Skador",
   "s": "Har något gått sönder, anmäl det i appen under Huset. Det är helt i sin ordning, vi vill bara veta."
  },
  {
   "t": "Lugn och grannar",
   "s": "Visa hänsyn till grannarna. Det ska vara tyst från kl. 23."
  },
  {
   "t": "Inga fester eller evenemang",
   "s": "Det är inte tillåtet att ha fester eller någon form av evenemang i huset."
  },
  {
   "t": "Inga husdjur",
   "s": "Husdjur är inte tillåtna i eller utanför huset."
  }
 ],
 "pracTitle": "Praktiskt i Spanien",
 "prac": [
  {
   "t": "Mattider",
   "s": "Lunch äts oftast kl. 14–16 och middag från kl. 21. Många restauranger öppnar köket för middag runt kl. 20."
  },
  {
   "t": "Butiker och söndagar",
   "s": "Många mindre butiker har stängt på söndagar och en del mitt på dagen. Större mataffärer har längre öppettider."
  },
  {
   "t": "Apotek",
   "s": "Apotek har ett grönt kors. Utanför öppettiderna har ett jourapotek (farmacia de guardia) öppet – det står på dörren till alla apotek."
  },
  {
   "t": "Dricks",
   "s": "Inget krav. Det är vanligt att avrunda uppåt eller lämna 5–10 % för bra service på restaurang."
  },
  {
   "t": "Kranvatten",
   "s": "Kranvattnet går att dricka, men många föredrar flaskvatten för smakens skull."
  },
  {
   "t": "El",
   "s": "230 V med europeiska tvåpoliga uttag. Gäster från Storbritannien och USA behöver adapter."
  },
  {
   "t": "Betalning",
   "s": "Kort fungerar nästan överallt. Ha lite kontanter till marknader och chiringuitos."
  }
 ],
 "wordsTitle": "10 bra spanska ord",
 "words": [
  {
   "es": "Hola",
   "x": "Hej"
  },
  {
   "es": "Buenos días",
   "x": "God morgon"
  },
  {
   "es": "Por favor",
   "x": "Tack (snälla)"
  },
  {
   "es": "Gracias",
   "x": "Tack"
  },
  {
   "es": "Perdón",
   "x": "Förlåt"
  },
  {
   "es": "¿Cuánto cuesta?",
   "x": "Vad kostar det?"
  },
  {
   "es": "La cuenta, por favor",
   "x": "Notan, tack"
  },
  {
   "es": "Agua",
   "x": "Vatten"
  },
  {
   "es": "¡Ayuda!",
   "x": "Hjälp!"
  },
  {
   "es": "Adiós",
   "x": "Hej då"
  }
 ],
 "trTitle": "Transport",
 "trIntro": "Det finns ingen kollektivtrafik upp till La Mairena, så bil är absolut enklast.",
 "tr": [
  {
   "t": "Hyrbil",
   "s": "Hämta en bil på Málaga flygplats. Det finns plats för 4 bilar på tomten."
  },
  {
   "t": "Taxi och Uber",
   "s": "Uber och Cabify kör i Marbella-området. Boka i god tid till La Mairena."
  },
  {
   "t": "Flygplatstransfer",
   "todo": "Ert föredragna transferbolag och pris"
  },
  {
   "t": "Tåg till Málaga",
   "s": "Från Fuengirola går pendeltåget (Cercanías C1) till Málaga flygplats och centrum, cirka 45 min."
  },
  {
   "t": "Buss",
   "s": "Bussar går längs kusten från Elviria till Marbella och Fuengirola, men inte upp till huset."
  },
  {
   "t": "Parkering i Marbella",
   "s": "Använd ett av parkeringshusen under jord i centrum – enklare än gatuparkering."
  }
 ],
 "trips": [
  {
   "n": "Málaga",
   "area": "Málaga",
   "min": 45,
   "q": "Málaga centro",
   "s": "Picassomuseet, katedralen, fästningen Alcazaba och bra shopping.",
   "type": "Stad"
  },
  {
   "n": "Ronda",
   "area": "Ronda",
   "min": 75,
   "q": "Ronda",
   "s": "Staden på klippan med den berömda bron Puente Nuevo över ravinen.",
   "type": "Stad"
  },
  {
   "n": "Caminito del Rey",
   "area": "Ardales",
   "min": 75,
   "q": "Caminito del Rey",
   "url": "https://www.caminitodelrey.info",
   "s": "Gångväg längs klippväggen högt över en ravin. Boka biljett i förväg.",
   "type": "Natur"
  },
  {
   "n": "Gibraltar",
   "area": "Gibraltar",
   "min": 75,
   "q": "Gibraltar",
   "s": "Klippan med aporna, utsikt mot Afrika och brittisk stämning. Ta med pass.",
   "type": "Dagsutflykt"
  },
  {
   "n": "Nerja",
   "area": "Nerja",
   "min": 75,
   "q": "Cueva de Nerja",
   "s": "Charmig kuststad med utsiktsplatsen Balcón de Europa och enorma grottor.",
   "type": "Stad och grottor"
  },
  {
   "n": "Setenil de las Bodegas",
   "area": "Cádiz",
   "min": 90,
   "q": "Setenil de las Bodegas",
   "s": "En by byggd under överhängande klippor.",
   "type": "Vit by"
  },
  {
   "n": "Granada – Alhambra",
   "area": "Granada",
   "min": 120,
   "q": "Alhambra, Granada",
   "url": "https://tickets.alhambra-patronato.es",
   "s": "Det moriska palatset Alhambra. Boka biljett i god tid.",
   "type": "Kultur"
  }
 ],
 "kidsList": [
  {
   "n": "Aquamijas",
   "area": "Mijas Costa",
   "min": 20,
   "q": "Aquamijas",
   "s": "Vattenpark med rutschkanor. Endast på sommaren.",
   "type": "Vattenpark"
  },
  {
   "n": "Bioparc Fuengirola",
   "area": "Fuengirola",
   "min": 25,
   "q": "Bioparc Fuengirola",
   "s": "Modern djurpark med regnskogsdjur i naturliga miljöer.",
   "type": "Djurpark"
  },
  {
   "n": "Sea Life Benalmádena",
   "area": "Benalmádena",
   "min": 35,
   "q": "Sea Life Benalmádena",
   "s": "Akvarium vid hamnen med hajar och sköldpaddor.",
   "type": "Akvarium"
  },
  {
   "n": "Selwo Marina",
   "area": "Benalmádena",
   "min": 35,
   "q": "Selwo Marina Benalmádena",
   "s": "Delfiner, sjölejon och pingviner.",
   "type": "Delfiner och djur"
  },
  {
   "n": "Selwo Aventura",
   "area": "Estepona",
   "min": 40,
   "q": "Selwo Aventura Estepona",
   "s": "Safaripark där man åker bland djuren.",
   "type": "Safaripark"
  }
 ],
 "kidsHouse": "I huset: 1 babysäng och 2 extra gästsängar. Barn ska ha tillsyn vid poolen.",
 "natureList": [
  {
   "n": "Hofsaess Tennis Academy",
   "area": "La Mairena",
   "min": 3,
   "q": "Hofsaess Tennis Academy, La Mairena",
   "s": "Tennisakademi i La Mairena med grus- och hardcourtbanor, öppen för alla.",
   "type": "Tennis"
  },
  {
   "n": "Refugio de Juanar",
   "area": "Sierra Blanca, Ojén",
   "min": 30,
   "q": "Refugio de Juanar, Ojén",
   "s": "Startpunkt för vandringar i tallskogen, t.ex. upp till utsiktsplatsen Mirador del Macho Montés.",
   "type": "Vandring"
  },
  {
   "n": "Parque Nacional Sierra de las Nieves",
   "area": "Sierra de las Nieves",
   "min": 45,
   "q": "Parque Nacional Sierra de las Nieves",
   "s": "Nationalpark med berg, skogar och vita byar. Många markerade leder.",
   "type": "Nationalpark"
  },
  {
   "n": "La Concha",
   "area": "Marbella",
   "min": 30,
   "q": "La Concha, Marbella",
   "s": "Marbellas eget berg. En tuff vandring med fantastisk utsikt. Starta tidigt på sommaren.",
   "type": "Bergsvandring"
  },
  {
   "n": "Istán och Río Verde",
   "area": "Istán",
   "min": 35,
   "q": "Istán",
   "s": "Liten bergsby vid en sjö med promenader längs floden Río Verde.",
   "type": "Natur"
  }
 ],
 "expExtra": [
  {
   "key": "dagsture",
   "n": "Dagsutflykter",
   "d": "45 min – 2 tim",
   "s": "Málaga, Ronda, Gibraltar, Alhambra och mer."
  },
  {
   "key": "born",
   "n": "För barn",
   "d": "20–40 min",
   "s": "Vattenpark, djurpark, akvarium och safaripark."
  },
  {
   "key": "natur",
   "n": "Natur, vandring och tennis",
   "d": "3–45 min",
   "s": "Bergsvandringar och tennis i La Mairena."
  }
 ],
 "listIntro": "Körtiderna är ungefärliga. Kontrollera öppettider och boka biljetter där det behövs.",
 "backTitle": "Kom tillbaka",
 "backText": "Tack för att ni bodde hos oss. En recension betyder mycket för oss. Och nästa gång kan ni boka direkt hos oss för bästa pris.",
 "backReview": "Skriv en recension",
 "backBook": "Boka direkt",
 "backCode": "Rabattkod för direktbokning",
 "backTodo": "Rabattkod för direktbokning",
 "mkTitle": "Marknader och evenemang",
 "mkText": "Veckomarknader och årets fester i området. Marknaderna har oftast stängt på helgdagar och under stadens feria.",
 "mkSum": "Veckomarknader",
 "mkSumD": "10–30 min",
 "mkIntro": "Tiderna kan ändras, så kontrollera innan ni åker. Kom tidigt, då är det lättare att parkera.",
 "evSum": "Fester och evenemang",
 "evSumD": "Hela året",
 "evIntro": "De exakta datumen ändras från år till år. Listan börjar med innevarande månad.",
 "mkHome": "Marknader i dag",
 "mkAll": "Se alla marknader",
 "mkToday": "I dag",
 "evNow": "Denna månad",
 "evNext": "Nästa månad",
 "markets": [
  {
   "n": "Las Chapas-marknaden",
   "area": "Elviria",
   "when": "Fredag",
   "hours": "9–14",
   "s": "Liten lokal marknad med frukt, grönt, kläder och hushållsartiklar. Den närmaste marknaden.",
   "dow": [
    5
   ],
   "min": 10,
   "q": "Calle Pinsapo, Pinares de Elviria, Marbella"
  },
  {
   "n": "Ekologisk marknad",
   "area": "Elviria",
   "when": "1:a och 3:e lördagen i månaden",
   "hours": "9–14",
   "s": "Ekologiska grönsaker, bröd, ost, olivolja och honung från lokala producenter.",
   "dow": [
    6
   ],
   "min": 10,
   "q": "Pinares de Elviria, Marbella",
   "nth": [
    1,
    3
   ]
  },
  {
   "n": "Marbella-marknaden",
   "area": "Marbella",
   "when": "Måndag",
   "hours": "9–14",
   "s": "Stadens stora veckomarknad med över 300 stånd: frukt, kläder, skor, väskor och mycket mer.",
   "dow": [
    1
   ],
   "min": 20,
   "q": "Recinto Ferial Las Albarizas, Calle José Manuel Vallés, Marbella"
  },
  {
   "n": "Fuengirola-marknaden",
   "area": "Fuengirola",
   "when": "Tisdag",
   "hours": "9–14",
   "s": "En av Andalusiens största marknader med över 450 stånd. Värd en hel förmiddag.",
   "dow": [
    2
   ],
   "min": 25,
   "q": "Recinto Ferial, Fuengirola"
  },
  {
   "n": "San Pedro-marknaden",
   "area": "San Pedro de Alcántara",
   "when": "Torsdag",
   "hours": "9–14",
   "s": "Stor lokal marknad med frukt, grönt, kläder och skor.",
   "dow": [
    4
   ],
   "min": 30,
   "q": "Calle Jorge Guillén, San Pedro de Alcántara"
  },
  {
   "n": "Loppmarknaden i Puerto Banús",
   "area": "Nueva Andalucía",
   "when": "Lördag",
   "hours": "9–14",
   "s": "Begagnat, antikviteter, hantverk och lite av varje. Trevligt att strosa runt i.",
   "dow": [
    6
   ],
   "min": 30,
   "q": "Avenida Pilar Calvo, Nueva Andalucía, Marbella"
  },
  {
   "n": "Loppmarknaden i Fuengirola",
   "area": "Fuengirola",
   "when": "Lördag",
   "hours": "9–14",
   "s": "Över 300 stånd med antikviteter, begagnat och hantverk.",
   "dow": [
    6
   ],
   "min": 25,
   "q": "Recinto Ferial, Fuengirola"
  },
  {
   "n": "Söndagsmarknaden i Fuengirola",
   "area": "Fuengirola",
   "when": "Söndag",
   "hours": "9–14",
   "s": "Lädervaror, skor, textilier och hantverk. En av få marknader på söndagar.",
   "dow": [
    0
   ],
   "min": 25,
   "q": "Calle Méndez Núñez, Fuengirola"
  },
  {
   "n": "Hantverksmarknaden i Puerto Banús",
   "area": "Puerto Banús",
   "when": "Dagligen juni–augusti",
   "hours": "På kvällen",
   "s": "Sommarmarknad med smycken, konst och handgjorda saker vid hamnen.",
   "dow": [
    0,
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "min": 30,
   "q": "Plaza Antonio Banderas, Puerto Banús",
   "season": [
    6,
    7,
    8
   ],
   "eve": 1
  }
 ],
 "events": [
  {
   "m": 1,
   "area": "Marbella",
   "when": "5 januari",
   "n": "Trettondagståget",
   "s": "Cabalgata de Reyes: tåg med de tre vise männen som kastar godis till barnen."
  },
  {
   "m": 2,
   "area": "Marbella",
   "when": "Februari eller mars",
   "n": "Karneval",
   "s": "Utklädnad, musik och parader på gatorna."
  },
  {
   "m": 3,
   "area": "Málaga och Marbella",
   "when": "Mars eller april",
   "n": "Semana Santa (påskveckan)",
   "s": "Stora processioner med vackra figurer. Málagas hör till Spaniens mest kända."
  },
  {
   "m": 5,
   "area": "Marbella – Juanar",
   "when": "Maj",
   "n": "Romería Cruz de Juanar",
   "s": "Pilgrimsvandring med hästar och vagnar upp i bergen till korset vid Juanar, nära huset."
  },
  {
   "m": 6,
   "area": "Marbella",
   "when": "Runt 11 juni",
   "n": "Feria de San Bernabé",
   "s": "Marbellas stora stadsfest i en vecka med åkattraktioner, musik, flamenco och fest på natten."
  },
  {
   "m": 6,
   "area": "Stränderna",
   "when": "23 juni",
   "n": "Noche de San Juan",
   "s": "Midsommar på stranden med brasor, musik och fest till långt in på natten."
  },
  {
   "m": 6,
   "area": "Ojén",
   "when": "Slutet av juni",
   "n": "Ojeando Festival",
   "s": "Liten, trivsam musikfestival i Ojén med spanska band."
  },
  {
   "m": 7,
   "area": "Marbella",
   "when": "16 juli",
   "n": "Virgen del Carmen",
   "s": "Fiskarnas fest med procession ner till havet och båtar på vattnet."
  },
  {
   "m": 7,
   "area": "Marbella",
   "when": "Juli–augusti",
   "n": "Starlite Festival",
   "s": "Konserter med stora internationella namn i ett gammalt stenbrott. Köp biljetter i god tid."
  },
  {
   "m": 8,
   "area": "Las Chapas / Elviria",
   "when": "Början av augusti",
   "n": "Feria de Las Chapas",
   "s": "Lokal stadsfest i Elviria, den närmaste ferian från huset."
  },
  {
   "m": 8,
   "area": "Málaga",
   "when": "Mitten av augusti",
   "n": "Feria de Málaga",
   "s": "En av Andalusiens största fester: dans och musik på gatorna på dagen och på festplatsen på natten."
  },
  {
   "m": 10,
   "area": "Ojén",
   "when": "Runt 9 oktober",
   "n": "Feria de Ojén",
   "s": "Byns fest för skyddshelgonet San Dionisio med musik, dans och stånd i fem dagar."
  },
  {
   "m": 10,
   "area": "San Pedro de Alcántara",
   "when": "Mitten av oktober",
   "n": "Feria de San Pedro",
   "s": "Säsongens sista stora feria på kusten."
  },
  {
   "m": 11,
   "area": "Ojén",
   "when": "1 november",
   "n": "Fiesta del Tostón",
   "s": "Familjer samlas i naturen och rostar kastanjer över öppen eld."
  },
  {
   "m": 12,
   "area": "Marbella och Málaga",
   "when": "December",
   "n": "Jul i städerna",
   "s": "Julbelysning, julmarknader och stämning i Marbellas gamla stad och på Calle Larios i Málaga."
  }
 ],
 "rvTitle": "Skriv en recension",
 "rvAirbnb": "Ni har bokat via Airbnb. Efter utcheckning skickar Airbnb ett mejl där ni kan recensera vistelsen. Det betyder väldigt mycket för oss.",
 "rvBooking": "Ni har bokat via Booking.com. Efter utcheckning skickar Booking.com ett mejl där ni kan recensera vistelsen. Det betyder väldigt mycket för oss.",
 "rvVrbo": "Ni har bokat via Vrbo. Efter utcheckning skickar Vrbo ett mejl där ni kan recensera vistelsen. Det betyder väldigt mycket för oss.",
 "rvDirect": "Tack för att ni bodde hos oss. Har ni en idé om hur huset kan bli ännu bättre vill vi gärna höra den. Och nästa gång kan ni boka direkt hos oss.",
 "rvAny": "Har ni bokat via Airbnb eller Booking.com skickar de ett mejl efter utcheckning där ni kan recensera vistelsen. Det betyder väldigt mycket för oss. Har ni en idé om hur huset kan bli ännu bättre vill vi också gärna höra den.",
 "rvIdea": "Ge ett förslag",
 "rvBook": "Boka direkt nästa gång",
 "rvTitleDirect": "Tack för besöket"
};
/* Norsk (no) – al tekst i appen. Ret tekster her. */
window.VM_CONTENT.no = {
 "langName": "Norsk",
 "ui": {
  "tabs": {
   "hjem": "Hjem",
   "ankomst": "Ankomst",
   "huset": "Huset",
   "omraadet": "Området",
   "kontakt": "Kontakt"
  },
  "todo": "Fylles ut",
  "copy": "Kopier",
  "copied": "Kopiert",
  "selected": "Markert. Kopier manuelt",
  "copyAddress": "Kopier adresse",
  "openMaps": "Åpne i Google Maps",
  "language": "Språk"
 },
 "weather": {
  "title": "Været i La Mairena",
  "loading": "Henter værvarsel …",
  "feels": "føles som",
  "wind": "vind",
  "kmh": "km/t",
  "today": "I dag",
  "uv": "UV",
  "sun": "Sol",
  "sea": "Havet ved Elviria",
  "sample": "Eksempel · live i appen",
  "updated": "Oppdatert",
  "kinds": {
   "clear": "Klarvær",
   "mostly": "Stort sett klart",
   "partly": "Delvis skyet",
   "overcast": "Overskyet",
   "fog": "Tåke",
   "rain": "Regn",
   "showers": "Byger",
   "storm": "Torden",
   "cloudy": "Skyet"
  }
 },
 "home": {
  "eyebrow": "La Mairena · Ojén · Costa del Sol",
  "title": "Velkommen til VillaMairena",
  "sub": "400 meter over havet, 8 minutter fra stranden i Elviria.",
  "gate": "Portkode",
  "gateNote": "Sendes til dere i meldingen før ankomst",
  "wifi": "Wi‑Fi",
  "wifiPassLabel": "Passord",
  "checkin": "Innsjekk",
  "checkout": "Utsjekk",
  "fireBanner": {
   "title": "Høy brannfare 1. juni – 15. oktober",
   "body": "Ingen grilling, bål eller åpen ild i perioden. Mer under Kontakt.",
   "link": "Brann og sikkerhet"
  },
  "food": {
   "title": "Bestill mat til huset",
   "body": "Uber Eats leverer til VillaMairena. Bruk adressen nedenfor og lim inn beskjeden til sjåføren, så finner de porten.",
   "open": "Åpne Uber Eats",
   "note": "Beskjed til sjåføren (på spansk)",
   "copyNote": "Kopier beskjed"
  },
  "importantTitle": "Det viktigste under oppholdet",
  "important": [
   {
    "icon": "i-flame",
    "t": "Røyking forbudt innendørs",
    "s": "Dere kan gjerne røyke ute, med hensyn til naturen rundt huset."
   },
   {
    "icon": "i-sun",
    "t": "Gulvvarme og aircondition",
    "s": "Termostatene er stilt inn på forhånd. Alle soverom har aircondition."
   },
   {
    "icon": "i-home",
    "t": "Dere trenger ikke vaske",
    "s": "Profesjonelle rengjørere tar seg av sluttrengjøringen når dere har reist."
   }
  ],
  "sosLabel": "Nødnummer",
  "sosText": "Det europeiske nødnummeret. Virker overalt i Spania, også uten SIM-kort."
 },
 "arrival": {
  "eyebrow": "Ankomst",
  "title": "Slik finner dere huset",
  "addressLabel": "Adresse",
  "steps": [
   {
    "t": "Fra Málaga lufthavn",
    "d": "Kjør mot Marbella langs kysten. Turen tar ca. 45 minutter.",
    "route": "airport"
   },
   {
    "t": "Opp til La Mairena",
    "d": "Fra kysten ved Elviria kjører dere opp i fjellene. Det tar ca. 8 minutter.",
    "todo": "Veibeskrivelse og kjennetegn"
   },
   {
    "t": "Ved porten",
    "d": "Eiendommen har en port med porttelefon og kamera. Tast portkoden for å åpne.",
    "todo": "Hvor tastaturet sitter"
   },
   {
    "t": "Parkering",
    "d": "Privat parkering til 4 biler på tomten."
   },
   {
    "t": "Inn i huset",
    "todo": "Nøkkelboks eller kodelås"
   }
  ],
  "missing": "Bilder av porten og innkjørselen gjør ankomsten mye enklere for gjester som kommer etter mørkets frembrudd.",
  "missingLabel": "Mangler fortsatt"
 },
 "house": {
  "eyebrow": "Huset",
  "title": "314 m² for 10–12 gjester",
  "chips": [
   "5 soverom",
   "3+1 bad",
   "Aircondition",
   "Gulvvarme",
   "Wi‑Fi og TV",
   "Tomt på 2 500 m²",
   "Havutsikt"
  ],
  "gallery": {
   "living": "Stue og spisebord til 12",
   "kitchen": "Kjøkkenet",
   "bath": "Hovedsoverom med eget bad",
   "closet": "Walk-in-closet"
  },
  "roomsTitle": "Soverom",
  "roomsIntro": "Alle rom har aircondition og utsikt mot fjellene. Rom 1, 3, 4 og 5 har fjernstyrte utvendige rullegardiner som mørklegger helt.",
  "rooms": [
   {
    "name": "Hovedsoverom",
    "meta": "1. etasje · walk-in-closet · eget bad · utsikt mot bassenget"
   },
   {
    "name": "Ekstrarommet",
    "meta": "1. etasje · delt bad · uten rullegardiner"
   },
   {
    "name": "Utsikt med balkong",
    "meta": "2. etasje · balkong · bad deles med rom 4"
   },
   {
    "name": "Utsikt fra 2. etasje",
    "meta": "2. etasje · bad deles med rom 3"
   },
   {
    "name": "Mini-hovedsoverom",
    "meta": "2. etasje · eget bad · balkong · utsikt mot hav og fjell"
   }
  ],
  "roomWord": "Rom",
  "extraBeds": "Ekstra: 2 gjestesenger og 1 babyseng.",
  "poolTitle": "Svømmebasseng",
  "poolText": "Oppvarmet hele året, ca. 40 m². Solsenger og loungeområde rundt bassenget, med direkte utgang fra stuen og soverommene.",
  "poolDiagram": {
   "size": "11 m × 3,5 m",
   "alt": "Bassenget fra siden: 11 meter langt, 1,10 til 1,70 meter dypt"
  },
  "howTitle": "Slik fungerer huset",
  "howIntro": "Korte guider til husets utstyr. QR-klistremerkene i huset leder rett hit."
 },
 "how": [
  {
   "id": "pool",
   "icon": "i-wave",
   "title": "Bassengvarme",
   "body": [
    "Bassenget er oppvarmet hele året.",
    "Dybden er 1,10 m i den ene enden og 1,70 m i den andre."
   ],
   "todo": "Hvordan temperaturen stilles inn, og bassengregler"
  },
  {
   "id": "aircondition",
   "icon": "i-snow",
   "title": "Aircondition",
   "body": [
    "Alle soverom har aircondition.",
    "Hold vinduer og dører lukket mens den står på, for best kjøling."
   ],
   "todo": "Hvor fjernkontrollen er, og anbefalt temperatur"
  },
  {
   "id": "gulvvarme",
   "icon": "i-sun",
   "title": "Gulvvarme",
   "body": [
    "Det er gulvvarme i hele huset, styrt av termostater.",
    "Termostatene er stilt inn på forhånd."
   ],
   "todo": "Hvordan man skrur opp og ned"
  },
  {
   "id": "persienner",
   "icon": "i-blind",
   "title": "Rullegardiner",
   "body": [
    "Rom 1, 3, 4 og 5 har fjernstyrte utvendige rullegardiner som mørklegger helt.",
    "Rom 2 har ikke rullegardiner."
   ],
   "todo": "Hvor bryteren eller fjernkontrollen er"
  },
  {
   "id": "wifi",
   "icon": "i-wifi",
   "title": "Wi‑Fi",
   "body": [
    "Nettverk: VillaMairena.",
    "Passord: VillaMairena2027",
    "Det er Wi‑Fi i hele huset og ute ved bassenget."
   ]
  },
  {
   "id": "tv",
   "icon": "i-tv",
   "title": "TV",
   "body": [],
   "todo": "Hvordan man slår den på, og hvilke tjenester som finnes"
  },
  {
   "id": "kaffe",
   "icon": "i-cup",
   "title": "Kaffemaskin",
   "body": [],
   "todo": "Type maskin og hvor kapsler eller bønner står"
  },
  {
   "id": "vask",
   "icon": "i-wash",
   "title": "Vaskemaskin og tørketrommel",
   "body": [
    "Vaskemaskin og tørketrommel kan brukes fritt."
   ],
   "todo": "Hvor de står, og vaskemiddel"
  },
  {
   "id": "affald",
   "icon": "i-bin",
   "title": "Søppel og gjenvinning",
   "body": [
    "I Spania sorteres søppel i fargede containere ved veien. Det er ingen henting ved huset, så ta søppelposene med til containerne.",
    "Kast aldri glass, flasker eller fett i toalettet eller kjøkkenvasken."
   ],
   "bins": [
    [
     "#e9c443",
     "Gul",
     "Plast, bokser, melke- og juicekartonger, folie og brett"
    ],
    [
     "#3b6fb6",
     "Blå",
     "Papir, papp og pappesker (gjerne brettet sammen)"
    ],
    [
     "#3f8a4e",
     "Grønn (rund klokke)",
     "Glassflasker og glass uten lokk"
    ],
    [
     "#6b6b6b",
     "Grå eller mørkegrønn",
     "Restavfall og matrester i lukkede poser"
    ],
    [
     "#8a5a2b",
     "Brun (hvis det finnes en)",
     "Matavfall og annet organisk avfall"
    ]
   ],
   "todo": "Hvor de nærmeste containerne står"
  },
  {
   "id": "sikkerhedsudstyr",
   "icon": "i-flame",
   "title": "Brannslukker og førstehjelp",
   "body": [
    "Det finnes et brannslukningsapparat og et førstehjelpsskrin i huset.",
    "Begge står under trappen i 1. etasje.",
    "Ved alvorlig skade eller brann: ring 112."
   ]
  },
  {
   "id": "afrejse",
   "icon": "i-key",
   "title": "Før dere reiser",
   "body": [
    "Dere trenger ikke vaske. Sluttrengjøring er inkludert."
   ],
   "todo": "Hvor nøklene skal legges",
   "checkTitle": "Sjekkliste ved avreise",
   "check": [
    "Ta med dere ferske matvarer eller kast dem. Salt, pepper, kaffe, olje og lignende basisvarer kan gjerne bli stående til de neste gjestene",
    "Sett oppvasken i oppvaskmaskinen og start den",
    "Ta søppel, flasker og papp med til containerne",
    "Legg brukte håndklær samlet på badene",
    "Slå av aircondition, lys og TV",
    "Lukk og lås alle vinduer og terrassedører",
    "Rengjør grillen etter bruk, så den er klar til de neste gjestene",
    "Sjekk skap, skuffer, safe og stikkontakter for gjenglemte ting og ladere",
    "Utsjekk senest kl. 10. Lukk porten etter dere"
   ],
   "bye": "Takk for besøket – god tur hjem!",
   "leaveToday": "Dere reiser i dag",
   "leaveTomorrow": "Dere reiser i morgen",
   "leaveSee": "Se sjekklisten før dere drar"
  }
 ],
 "area": {
  "eyebrow": "Området",
  "title": "Guide til området",
  "intro": "Her er vår guide til området rundt huset: strender, innkjøp og restauranter, sport, kultur og mer. Trykk på et punkt med en trekant for å åpne listen.",
  "beachTitle": "Strendene",
  "beachText": "Gyllen sand, klart vann, chiringuitos, restauranter og beach clubs. Nærmeste strand ligger ca. 8 minutter fra huset.",
  "beaches": [
   [
    "Las Chapas",
    "ca. 750 m strand"
   ],
   [
    "La Víbora",
    "ca. 850 m strand"
   ],
   [
    "Real de Zaragoza",
    "ca. 1,7 km strand"
   ]
  ],
  "dailyTitle": "Innkjøp og restauranter",
  "daily": [
   {
    "url": "https://www.ubereats.com/es",
    "n": "Takeaway",
    "d": "Levering",
    "s": "Uber Eats leverer til huset. Se «Bestill mat til huset» på forsiden."
   }
  ],
  "dailyTodo": "Deres favorittbutikk og favorittbakeri",
  "expTitle": "Opplevelser",
  "suggestion": "Forslag",
  "exp": [
   {
    "key": "golf",
    "n": "Golf",
    "d": "5–35 min",
    "s": "16 golfbaner i verdensklasse."
   },
   {
    "key": "padel",
    "n": "Padel",
    "d": "Innen 15 min",
    "s": "Padelbaner i området."
   },
   {
    "key": "kultur",
    "n": "Severdigheter og kultur",
    "d": "20–25 min",
    "s": "Museer, kirker, gamlebyer og historiske steder."
   }
  ],
  "golfTitle": "Golfbaner i nærheten",
  "golfIntro": "De 16 nærmeste banene. Kjøretidene er omtrentlige. Trykk på Rute for nøyaktig avstand i Google Maps.",
  "golfHoles": "hull",
  "golfRoute": "Rute",
  "golfWeb": "Nettsted",
  "golfMin": "min",
  "golfNotes": {
   "marbellagolf": "Bygges om til Higuerón Marbella Golf Resort",
   "lacala": "La Cala har tre 18-hullsbaner og en par 3-bane"
  },
  "padelIntro": "De 5 nærmeste stedene med padelbaner. Kjøretidene er omtrentlige. Bestill direkte hos klubben.",
  "padelCourts": "baner",
  "padelBook": "Bestill bane",
  "padelNotes": {
   "light": "Lys for spill om kvelden"
  },
  "beachSum": "De 19 nærmeste strendene",
  "beachSumD": "8–25 min",
  "beachIntro": "Kjøretidene er omtrentlige. Trykk på Rute for veibeskrivelse i Google Maps.",
  "beachM": "m",
  "beachTags": {
   "golden": "Gyllen sand",
   "dark": "Mørk sand",
   "dunes": "Sanddyner (fredet)",
   "nudist": "Naturistområde",
   "port": "Ved havnen",
   "food": "Restauranter og chiringuitos",
   "kids": "Barneområde",
   "long": "Lang strand",
   "quiet": "Roligere"
  },
  "shopSum": "Dagligvarer",
  "shopSumD": "8–20 min",
  "shopIntro": "Kjøretidene er omtrentlige. Mange butikker har stengt eller kortere åpningstider på søndager, så sjekk før dere drar.",
  "shopHours": "Åpningstider",
  "shops": [
   {
    "n": "Carrefour Market Elviria",
    "area": "Elviria",
    "min": 8,
    "type": "Matbutikk",
    "s": "Vanlig matbutikk med frukt, grønt, kjøtt, fisk og vin. Nærmeste store butikk.",
    "q": "Carrefour Market Elviria, Marbella",
    "hours": "Man–lør 9–22",
    "url": "https://www.carrefour.es/tiendas-carrefour/supermercados/carrefour-market/elviria-marbella-s.aspx"
   },
   {
    "n": "Mercadillo de Las Chapas",
    "area": "Parking Elviria",
    "min": 8,
    "type": "Marked",
    "s": "Lokalt fredagsmarked med ca. 30 boder: frukt og grønt, klær, vesker og håndverk.",
    "q": "Pinar de Elviria, 29604 Marbella",
    "hours": "Fredag 9–14",
    "url": "https://mercadillos.org/es/marbella/mercadillo-las-chapas"
   },
   {
    "n": "Elviria Centro",
    "area": "Elviria",
    "min": 8,
    "type": "Butikker og service",
    "s": "Elvirias lille sentrum med bakerier, apotek, banker, kafeer og restauranter.",
    "q": "Centro Comercial Elviria, Marbella"
   },
   {
    "n": "Mercadona",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Matbutikk",
    "s": "Spanias største dagligvarekjede. Stort utvalg og gode priser.",
    "q": "Mercadona La Cala de Mijas",
    "hours": "De fleste dager til 21"
   },
   {
    "n": "Lidl",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Lavpris",
    "s": "Lavprisbutikk med ukens tilbud.",
    "q": "Lidl La Cala de Mijas"
   },
   {
    "n": "Aldi",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Lavpris",
    "s": "Lavprisbutikk med det viktigste.",
    "q": "Aldi La Cala de Mijas"
   },
   {
    "n": "Mercadillo de La Cala",
    "area": "La Cala de Mijas",
    "min": 15,
    "type": "Marked",
    "s": "Stort marked med over 100 boder: råvarer, lokale spesialiteter, klær og husholdningsartikler. Kom før kl. 10 for de beste råvarene.",
    "q": "Mercadillo La Cala de Mijas",
    "hours": "Onsdag og lørdag 9–14"
   },
   {
    "n": "La Cañada",
    "area": "Marbella",
    "min": 20,
    "type": "Kjøpesenter",
    "s": "Stort kjøpesenter med hypermarked (Alcampo) og mange kjente butikker.",
    "q": "Centro Comercial La Cañada, Marbella"
   }
  ],
  "cultIntro": "Kjøretidene er omtrentlige og åpningstidene kan endres, så sjekk før dere drar. De fleste stedene har gratis inngang.",
  "cults": [
   {
    "n": "Iglesia de la Encarnación",
    "area": "Ojén",
    "min": 20,
    "type": "Kirke",
    "s": "Landsbyens kirke fra 1400-tallet med et vakkert tretak i maurisk (mudéjar) stil fra 1500–1600-tallet.",
    "q": "Iglesia Nuestra Señora de la Encarnación, Ojén"
   },
   {
    "n": "Museo del Molino y del Aguardiente",
    "area": "Ojén",
    "min": 20,
    "type": "Museum",
    "s": "Vannmølle fra 1700-tallet med originale maskiner for olivenolje. I andre etasje: museum for Ojéns berømte brennevin, aguardiente.",
    "q": "Museo del Molino, Calle Charcas 60, Ojén",
    "url": "https://sierradelasnieves.es/en/?p=6605"
   },
   {
    "n": "Casco Antiguo",
    "area": "Marbella",
    "min": 20,
    "type": "Gamlebyen",
    "s": "Marbellas hvite gamleby med Plaza de los Naranjos, smale gater og kirken Iglesia de la Encarnación.",
    "q": "Plaza de los Naranjos, Marbella",
    "hours": "Alltid åpent"
   },
   {
    "n": "Museo del Grabado Español Contemporáneo",
    "area": "Marbella",
    "min": 20,
    "type": "Kunstmuseum",
    "s": "Spanias første museum for grafikk med ca. 2 000 verk, bl.a. av Picasso, Miró og Dalí, i et sykehus fra 1600-tallet. Gratis.",
    "q": "Museo del Grabado Español Contemporáneo, Marbella",
    "hours": "Man–lør 10–20, søn 10–14"
   },
   {
    "n": "Colección Arqueológica Municipal",
    "area": "Marbella",
    "min": 20,
    "type": "Museum",
    "s": "Arkeologiske funn fra området, bl.a. romerske villaer, i en bygning fra 1500-tallet. Gratis.",
    "q": "Plaza Altamirano, Marbella",
    "hours": "Man–fre 9–14"
   },
   {
    "n": "Cortijo Miraflores",
    "area": "Marbella",
    "min": 20,
    "type": "Kultursenter",
    "s": "Historisk gård med olivenoljemuseum og arkeologiske utstillinger. Gratis.",
    "q": "Cortijo Miraflores, Marbella",
    "hours": "Daglig 9–20.30"
   },
   {
    "n": "Museo Ralli",
    "area": "Golden Mile, Marbella",
    "min": 25,
    "type": "Kunstmuseum",
    "s": "En av Europas viktigste samlinger av latinamerikansk kunst, 50 m fra stranden. Gratis.",
    "q": "Museo Ralli, Marbella",
    "hours": "Tir–fre 10–17, lør 10–15 (stengt 21.12–14.2)",
    "url": "https://museoralli.es/en/museum-ralli-and-its-surroundings/"
   },
   {
    "n": "Villa Romana de Río Verde",
    "area": "Marbella",
    "min": 25,
    "type": "Romersk ruin",
    "s": "Romersk villa fra 100–200-tallet med uvanlige svart-hvite mosaikker. Gratis.",
    "q": "Villa Romana de Río Verde, Marbella",
    "hours": "Fre–søn 10.30–13.30",
    "url": "https://www.historyhit.com/locations/rio-verde-roman-villa/"
   },
   {
    "n": "Mijas Pueblo",
    "area": "Mijas",
    "min": 25,
    "type": "Hvit landsby",
    "s": "Fjellandsby med kirker, kapellet Virgen de la Peña, en oval tyrefekterarena fra 1900 og et miniatyrmuseum.",
    "q": "Mijas Pueblo"
   },
   {
    "n": "Castillo Sohail",
    "area": "Fuengirola",
    "min": 25,
    "type": "Borg",
    "s": "Maurisk borg fra 1100-tallet ved kysten med flott utsikt. Gratis.",
    "q": "Castillo Sohail, Fuengirola",
    "hours": "Tir–fre 10–14, helger 10–18"
   }
  ],
  "restSum": "Restauranter",
  "restSumD": "3–30 min",
  "restIntro": "59 restauranter fra La Mairena og ned langs kysten. Kjøretidene er omtrentlige. Bestill gjerne bord, særlig om sommeren.",
  "rests": [
   {
    "n": "Kudu Bar",
    "area": "La Mairena",
    "min": 3,
    "type": "Internasjonalt",
    "s": "Populært sted i La Mairena med terrasse og flott utsikt. Kjent for curry, laks og ribbe. Bestill bord.",
    "q": "Kudu Bar, La Mairena, Ojén",
    "price": "€€",
    "url": "https://thekudubar.com"
   },
   {
    "n": "El Soto de Marbella",
    "area": "La Mairena",
    "min": 5,
    "type": "Bar og restaurant",
    "s": "Bar og restaurant ved golfbanen El Soto. Åpen for alle, med livemusikk i løpet av året.",
    "q": "El Soto de Marbella club house, Ojén"
   },
   {
    "n": "El Lago",
    "area": "Elviria Hills",
    "min": 10,
    "type": "Fine dining",
    "s": "Fine dining ved en innsjø i Elviria Hills med andalusiske råvarer. Har hatt en Michelin-stjerne.",
    "q": "Restaurante El Lago, Elviria, Marbella"
   },
   {
    "n": "Ombú",
    "area": "Don Carlos Resort, Elviria",
    "min": 10,
    "type": "Middelhavsmat",
    "s": "Restaurant i tropiske hager på Don Carlos Resort.",
    "q": "Ombú, Don Carlos Resort, Marbella"
   },
   {
    "n": "La Scala Marbella",
    "area": "Elviria",
    "min": 10,
    "type": "Italiensk",
    "s": "Høyt rangert italiensk restaurant.",
    "q": "La Scala Marbella, Elviria",
    "price": "€€€€"
   },
   {
    "n": "Nikki Beach Marbella",
    "area": "Elviria",
    "min": 10,
    "type": "Beach club",
    "s": "Kjent helhvit beach club med musikk og internasjonalt publikum.",
    "q": "Nikki Beach Marbella",
    "price": "€€€€"
   },
   {
    "n": "The Beach House",
    "area": "Elviria",
    "min": 10,
    "type": "Middelhavsmat",
    "s": "Restaurant ved stranden med middelhavsmat og havutsikt.",
    "q": "The Beach House Marbella, Elviria",
    "price": "€€–€€€"
   },
   {
    "n": "La Plage Casanis",
    "area": "Elviria",
    "min": 10,
    "type": "Beach club",
    "s": "Elegant beach club med middelhavskjøkken.",
    "q": "La Plage Casanis, Marbella"
   },
   {
    "n": "Chiringuito Tony's",
    "area": "Elviria",
    "min": 10,
    "type": "Sjømat",
    "s": "Svært populær strand-chiringuito med sjømat.",
    "q": "Chiringuito Tonys, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Restaurante Merendero Cristina",
    "area": "Elviria",
    "min": 10,
    "type": "Sjømat",
    "s": "Klassisk strandrestaurant med fisk og skalldyr.",
    "q": "Merendero Cristina, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Alma de Papagayo",
    "area": "Elviria",
    "min": 10,
    "type": "Internasjonalt",
    "s": "Høyt rangert restaurant med internasjonalt kjøkken.",
    "q": "Alma de Papagayo, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Zumaque",
    "area": "Elviria",
    "min": 10,
    "type": "Grill og sjømat",
    "s": "Kjøtt og fisk, svært godt likt av gjestene.",
    "q": "Zumaque, Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Mini India Elviria",
    "area": "Elviria",
    "min": 10,
    "type": "Indisk",
    "s": "Indisk restaurant, svært populær blant besøkende.",
    "q": "Mini India Elviria, Marbella",
    "price": "€€–€€€"
   },
   {
    "n": "Nosso Summer Club",
    "area": "Las Chapas",
    "min": 12,
    "type": "Beach club",
    "s": "Stilig beach club på stranden Las Chapas med asiatisk-middelhavsmat.",
    "q": "Nosso Summer Club, Las Chapas, Marbella"
   },
   {
    "n": "Siroko Beach",
    "area": "Las Chapas",
    "min": 12,
    "type": "Beach club",
    "s": "Strandrestaurant og lounge med solsenger og musikk.",
    "q": "Siroko Beach, Las Chapas, Marbella"
   },
   {
    "n": "Simbad",
    "area": "Marbesa",
    "min": 12,
    "type": "Sjømat",
    "s": "Avslappet strandbar med espetos (grillede sardiner) og god vinliste.",
    "q": "Simbad Restaurant Beach Bar, Marbesa, Marbella"
   },
   {
    "n": "Andy's Beach",
    "area": "Cabopino",
    "min": 12,
    "type": "Sjømat",
    "s": "Restaurant rett på sanden med sjømat og havutsikt.",
    "q": "Andy's Beach, Cabopino, Marbella"
   },
   {
    "n": "Mesón Lorente",
    "area": "Ojén",
    "min": 20,
    "type": "Andalusisk",
    "s": "Andalusisk mat i Ojén med store porsjoner. Kjent for fiskegryten.",
    "q": "Mesón Lorente, Ojén"
   },
   {
    "n": "El Fogón de Flore",
    "area": "Ojén",
    "min": 20,
    "type": "Spansk og europeisk",
    "s": "Restaurant høyt oppe i Ojén med utsikt over dalen.",
    "q": "El Fogón de Flore, Ojén"
   },
   {
    "n": "El Refugio de Juanar",
    "area": "Sierra Blanca, Ojén",
    "min": 30,
    "type": "Andalusisk",
    "s": "Koselig fjellrestaurant med hjemmelaget andalusisk mat. En flott tur opp i fjellene.",
    "q": "El Refugio de Juanar, Ojén"
   }
  ]
 },
 "contact": {
  "report": {"what": "Hva er ødelagt?", "chooseItem": "Velg ting", "otherItem": "Annet / står ikke på listen", "loading": "Henter rom …", 
   "title": "Meld en feil eller gi et forslag",
   "intro": "Har noe gått i stykker, eller har dere en idé til hvordan huset kan bli bedre? Skriv til oss her, gjerne med et bilde. Det går rett til eierne.",
   "issue": "Noe har gått i stykker",
   "idea": "Forslag til forbedring",
   "where": "Hvor?",
   "text": "Beskriv det kort",
   "photo": "Ta eller velg et bilde",
   "photoAdded": "Bilde lagt til",
   "name": "Navn på den som har booket",
   "send": "Send",
   "sending": "Sender …",
   "thanks": "Takk! Vi har mottatt meldingen og tar kontakt ved behov.",
   "error": "Meldingen ble ikke sendt. Prøv igjen eller ring oss.",
   "empty": "Skriv en kort beskrivelse eller legg til et bilde.",
   "urgent": "Hvis det haster, ring oss på +45 51 59 30 50.",
   "choose": "Velg sted",
   "inside": "Inne i huset",
   "outside": "Utendørs",
   "nameReq": "Skriv navnet på den som har booket oppholdet.",
   "roomsIn": [
    "Rom 1 (hovedsoverom)",
    "Rom 2",
    "Rom 3",
    "Rom 4",
    "Rom 5",
    "Bad",
    "Gjestetoalett",
    "Walk-in-closet",
    "Kjøkken",
    "Stue og spisestue",
    "Gang og trapp",
    "Vaskemaskin og tørketrommel"
   ],
   "roomsOut": [
    "Basseng",
    "Terrasse og solsenger",
    "Balkong",
    "Hage",
    "Innkjørsel og port",
    "Parkering"
   ],
   "other": "Annet"
  },
  "eyebrow": "Kontakt",
  "title": "Hvem ringer man",
  "sos": "Nødnummer: politi, ambulanse, brannvesen",
  "ownersTitle": "Eierne",
  "ownersText": "Pernille, Jens, Christina og Thomas. Vi svarer mellom 08.00 og 23.00, ofte innen noen timer.",
  "phone": "Telefon",
  "email": "E-post",
  "localTitle": "På stedet",
  "local": [
   {
    "who": "Lokal vert / forvalter",
    "what": "Nøkler, port og alt praktisk",
    "todo": "Navn og nummer"
   },
   {
    "who": "Bassengservice",
    "what": "Hvis noe er galt med bassenget",
    "todo": "Navn og nummer"
   },
   {
    "who": "Elektriker / rørlegger",
    "what": "Strøm, vann, aircondition",
    "todo": "Navn og nummer"
   },
   {
    "who": "Rengjøring",
    "what": "Ekstra rengjøring under oppholdet",
    "todo": "Navn og nummer"
   }
  ],
  "healthTitle": "Helse",
  "health": [
   {
    "who": "Hospital Universitario Costa del Sol",
    "tag": "Legevakt døgnet rundt",
    "what": "Offentlig sykehus mellom Elviria og Marbella. Her kan dere bruke Europeisk helsetrygdkort.",
    "addr": "Autovía A-7, km 187, Marbella",
    "tel": "+34 951 976 669",
    "min": 15,
    "q": "Hospital Universitario Costa del Sol, Marbella"
   },
   {
    "who": "Hospital Quirónsalud Marbella",
    "tag": "Privat · legevakt døgnet rundt",
    "what": "Privatsykehus i Marbella med engelsktalende personale. Krever reiseforsikring eller betaling.",
    "addr": "Avenida Severo Ochoa 22, Marbella",
    "tel": "+34 952 774 200",
    "min": 20,
    "q": "Hospital Quirónsalud Marbella"
   },
   {
    "who": "Consultorio Las Chapas",
    "tag": "Legekontor",
    "what": "Offentlig helsesenter nær huset for vanlig legehjelp. Ta med Europeisk helsetrygdkort.",
    "addr": "Calle Pinsapo s/n, Las Chapas, Marbella",
    "tel": "+34 951 704 027",
    "min": 10,
    "q": "Consultorio Las Chapas, Calle Pinsapo, Marbella"
   },
   {
    "who": "Salud Responde",
    "tag": "Helsetelefon",
    "what": "Andalusias offentlige helsetelefon. Ring for råd eller for å bestille legetime.",
    "tel": "+34 955 545 060"
   },
   {
    "who": "Farmacia Elviria",
    "tag": "Apotek",
    "what": "Nærmeste apotek, i Elviria. Apoteket gir også råd ved lettere sykdom.",
    "addr": "Avenida de las Cumbres 4, Elviria, Marbella",
    "tel": "+34 952 831 457",
    "min": 8,
    "q": "Farmacia Elviria, Avenida de las Cumbres 4, Marbella"
   },
   {
    "who": "Vaktapotek (farmacia de guardia)",
    "tag": "Kveld, natt og helligdager",
    "what": "Apotekene bytter på å ha vakt. Nærmeste vaktapotek står på et skilt på døren til alle apotek, eller finn det på kartet.",
    "search": "farmacia de guardia Marbella"
   }
  ],
  "healthIntro": "Ved livstruende situasjoner: ring 112. Ta med Europeisk helsetrygdkort og reiseforsikringen.",
  "hCall": "Ring",
  "hRoute": "Rute",
  "hFind": "Finn på kartet"
 },
 "safety": {
  "title": "Brann og sikkerhet",
  "intro": "Huset ligger inntil skogen. Skogbrann er den største risikoen i området, særlig om sommeren.",
  "seasonLabel": "1. juni – 15. oktober",
  "season": "I Andalusia er det forbudt å grille, tenne bål og bruke åpen ild i skogsområder og innen 400 meter fra skog. Det gjelder også ved huset.",
  "rules": [
   "Kast aldri sigarettstumper i naturen. Bruk et askebeger.",
   "Ikke parker bilen på tørt gress. Et varmt eksosrør kan antenne det.",
   "Ingen fyrverkeri eller himmellykter."
  ],
  "houseRuleTodo": "Husets egne regler for grilling (f.eks. om gassgrill på terrassen er tillatt)",
  "fireTitle": "Hvis dere ser røyk eller ild",
  "fire": [
   "Ring 112 med en gang og oppgi adressen: Calle Navarra 5, La Mairena.",
   "Følg instruksjoner fra politi, brannvesen og Guardia Civil.",
   "Myndighetene kan sende varsler direkte til telefonen deres (ES-Alert). Følg dem."
  ],
  "evacTodo": "Rømningsvei og møteplass ved evakuering",
  "ext": "Brannslukningsapparat og førstehjelpsskrin står under trappen i 1. etasje."
 }
};
window.VM_EXTRA.no = {
 "rulesTitle": "Husregler",
 "rulesIntro": "Slik at alle får et godt opphold og huset er klart til de neste gjestene.",
 "rules": [
  {
   "t": "Maks 12 personer",
   "s": "Huset er for 10–12 gjester. Det er 5 soverom, 2 ekstra gjestesenger og 1 babyseng."
  },
  {
   "t": "Røyking forbudt innendørs",
   "s": "Røyk gjerne ute, og bruk et askebeger."
  },
  {
   "t": "Barn ved bassenget",
   "s": "Barn skal alltid være under tilsyn ved bassenget. Ikke glass ved bassengkanten."
  },
  {
   "t": "Skader",
   "s": "Har noe gått i stykker, meld det i appen under Huset. Det er helt i orden, vi vil bare gjerne vite det."
  },
  {
   "t": "Ro og naboer",
   "s": "Respekter naboene. Det skal være ro fra kl. 23."
  },
  {
   "t": "Ingen fester eller arrangementer",
   "s": "Det er ikke tillatt å holde fester eller noen form for arrangementer i huset."
  },
  {
   "t": "Ingen kjæledyr",
   "s": "Kjæledyr er ikke tillatt i eller utenfor huset."
  }
 ],
 "pracTitle": "Praktisk i Spania",
 "prac": [
  {
   "t": "Måltider",
   "s": "Lunsj spises gjerne kl. 14–16 og middag fra kl. 21. Mange restauranter åpner kjøkkenet til middag rundt kl. 20."
  },
  {
   "t": "Butikker og søndager",
   "s": "Mange mindre butikker er stengt på søndager, og noen midt på dagen. Større matbutikker har lengre åpent."
  },
  {
   "t": "Apotek",
   "s": "Apotek har et grønt kors. Utenfor åpningstid har et vaktapotek (farmacia de guardia) åpent – det står på døren til alle apotek."
  },
  {
   "t": "Tips",
   "s": "Ikke påkrevd. Det er vanlig å runde opp eller gi 5–10 % for god service på restaurant."
  },
  {
   "t": "Vann fra springen",
   "s": "Vannet fra springen kan drikkes, men mange foretrekker flaskevann på grunn av smaken."
  },
  {
   "t": "Strøm",
   "s": "230 V med europeiske stikkontakter. Gjester fra Storbritannia og USA trenger adapter."
  },
  {
   "t": "Betaling",
   "s": "Kort tas nesten overalt. Ha litt kontanter til markeder og chiringuitos."
  }
 ],
 "wordsTitle": "10 nyttige spanske ord",
 "words": [
  {
   "es": "Hola",
   "x": "Hei"
  },
  {
   "es": "Buenos días",
   "x": "God morgen"
  },
  {
   "es": "Por favor",
   "x": "Vær så snill"
  },
  {
   "es": "Gracias",
   "x": "Takk"
  },
  {
   "es": "Perdón",
   "x": "Unnskyld"
  },
  {
   "es": "¿Cuánto cuesta?",
   "x": "Hva koster det?"
  },
  {
   "es": "La cuenta, por favor",
   "x": "Regningen, takk"
  },
  {
   "es": "Agua",
   "x": "Vann"
  },
  {
   "es": "¡Ayuda!",
   "x": "Hjelp!"
  },
  {
   "es": "Adiós",
   "x": "Ha det"
  }
 ],
 "trTitle": "Transport",
 "trIntro": "Det går ingen offentlig transport opp til La Mairena, så bil er klart enklest.",
 "tr": [
  {
   "t": "Leiebil",
   "s": "Hent bil på Málaga lufthavn. Det er plass til 4 biler på tomten."
  },
  {
   "t": "Taxi og Uber",
   "s": "Uber og Cabify kjører i Marbella-området. Bestill i god tid til La Mairena."
  },
  {
   "t": "Flyplasstransfer",
   "todo": "Deres foretrukne transferselskap og pris"
  },
  {
   "t": "Tog til Málaga",
   "s": "Fra Fuengirola går lokaltoget (Cercanías C1) til Málaga lufthavn og sentrum, ca. 45 min."
  },
  {
   "t": "Buss",
   "s": "Busser kjører langs kysten fra Elviria til Marbella og Fuengirola, men ikke opp til huset."
  },
  {
   "t": "Parkering i Marbella",
   "s": "Bruk et av parkeringshusene under bakken i sentrum – enklere enn gateparkering."
  }
 ],
 "trips": [
  {
   "n": "Málaga",
   "area": "Málaga",
   "min": 45,
   "q": "Málaga centro",
   "s": "Picassomuseet, katedralen, festningen Alcazaba og god shopping.",
   "type": "By"
  },
  {
   "n": "Ronda",
   "area": "Ronda",
   "min": 75,
   "q": "Ronda",
   "s": "Byen på klippen med den berømte broen Puente Nuevo over juvet.",
   "type": "By"
  },
  {
   "n": "Caminito del Rey",
   "area": "Ardales",
   "min": 75,
   "q": "Caminito del Rey",
   "url": "https://www.caminitodelrey.info",
   "s": "Gangsti langs fjellveggen høyt over et juv. Bestill billett på forhånd.",
   "type": "Natur"
  },
  {
   "n": "Gibraltar",
   "area": "Gibraltar",
   "min": 75,
   "q": "Gibraltar",
   "s": "Klippen med apene, utsikt mot Afrika og britisk stemning. Ta med pass.",
   "type": "Dagstur"
  },
  {
   "n": "Nerja",
   "area": "Nerja",
   "min": 75,
   "q": "Cueva de Nerja",
   "s": "Sjarmerende kystby med utsiktspunktet Balcón de Europa og enorme grotter.",
   "type": "By og grotter"
  },
  {
   "n": "Setenil de las Bodegas",
   "area": "Cádiz",
   "min": 90,
   "q": "Setenil de las Bodegas",
   "s": "En landsby bygget under overhengende klipper.",
   "type": "Hvit landsby"
  },
  {
   "n": "Granada – Alhambra",
   "area": "Granada",
   "min": 120,
   "q": "Alhambra, Granada",
   "url": "https://tickets.alhambra-patronato.es",
   "s": "Det mauriske palasset Alhambra. Bestill billetter i god tid.",
   "type": "Kultur"
  }
 ],
 "kidsList": [
  {
   "n": "Aquamijas",
   "area": "Mijas Costa",
   "min": 20,
   "q": "Aquamijas",
   "s": "Vannpark med sklier. Kun om sommeren.",
   "type": "Vannpark"
  },
  {
   "n": "Bioparc Fuengirola",
   "area": "Fuengirola",
   "min": 25,
   "q": "Bioparc Fuengirola",
   "s": "Moderne dyrepark med regnskogsdyr i naturlige omgivelser.",
   "type": "Dyrepark"
  },
  {
   "n": "Sea Life Benalmádena",
   "area": "Benalmádena",
   "min": 35,
   "q": "Sea Life Benalmádena",
   "s": "Akvarium ved havnen med haier og skilpadder.",
   "type": "Akvarium"
  },
  {
   "n": "Selwo Marina",
   "area": "Benalmádena",
   "min": 35,
   "q": "Selwo Marina Benalmádena",
   "s": "Delfiner, sjøløver og pingviner.",
   "type": "Delfiner og dyr"
  },
  {
   "n": "Selwo Aventura",
   "area": "Estepona",
   "min": 40,
   "q": "Selwo Aventura Estepona",
   "s": "Safaripark der man kjører blant dyrene.",
   "type": "Safaripark"
  }
 ],
 "kidsHouse": "I huset: 1 babyseng og 2 ekstra gjestesenger. Barn skal være under tilsyn ved bassenget.",
 "natureList": [
  {
   "n": "Hofsaess Tennis Academy",
   "area": "La Mairena",
   "min": 3,
   "q": "Hofsaess Tennis Academy, La Mairena",
   "s": "Tennisakademi i La Mairena med grus- og hardcourtbaner, åpent for alle.",
   "type": "Tennis"
  },
  {
   "n": "Refugio de Juanar",
   "area": "Sierra Blanca, Ojén",
   "min": 30,
   "q": "Refugio de Juanar, Ojén",
   "s": "Startsted for turer i furuskogen, f.eks. opp til utsiktspunktet Mirador del Macho Montés.",
   "type": "Fottur"
  },
  {
   "n": "Parque Nacional Sierra de las Nieves",
   "area": "Sierra de las Nieves",
   "min": 45,
   "q": "Parque Nacional Sierra de las Nieves",
   "s": "Nasjonalpark med fjell, skog og hvite landsbyer. Mange merkede stier.",
   "type": "Nasjonalpark"
  },
  {
   "n": "La Concha",
   "area": "Marbella",
   "min": 30,
   "q": "La Concha, Marbella",
   "s": "Marbellas eget fjell. En krevende tur med fantastisk utsikt. Start tidlig om sommeren.",
   "type": "Fjelltur"
  },
  {
   "n": "Istán og Río Verde",
   "area": "Istán",
   "min": 35,
   "q": "Istán",
   "s": "Liten fjellandsby ved en innsjø med turer langs elven Río Verde.",
   "type": "Natur"
  }
 ],
 "expExtra": [
  {
   "key": "dagsture",
   "n": "Dagsturer",
   "d": "45 min – 2 t",
   "s": "Málaga, Ronda, Gibraltar, Alhambra og mer."
  },
  {
   "key": "born",
   "n": "For barn",
   "d": "20–40 min",
   "s": "Vannpark, dyrepark, akvarium og safaripark."
  },
  {
   "key": "natur",
   "n": "Natur, fottur og tennis",
   "d": "3–45 min",
   "s": "Fjellturer og tennis i La Mairena."
  }
 ],
 "listIntro": "Kjøretidene er omtrentlige. Sjekk åpningstider og bestill billetter der det trengs.",
 "backTitle": "Kom igjen",
 "backText": "Takk for at dere bodde hos oss. En anmeldelse betyr mye for oss. Og neste gang kan dere booke direkte hos oss for beste pris.",
 "backReview": "Skriv en anmeldelse",
 "backBook": "Book direkte",
 "backCode": "Rabattkode for direkte booking",
 "backTodo": "Rabattkode for direkte booking",
 "mkTitle": "Markeder og arrangementer",
 "mkText": "Ukentlige markeder og årets fester i området. Markedene er som regel stengt på helligdager og under byens feria.",
 "mkSum": "Ukentlige markeder",
 "mkSumD": "10–30 min",
 "mkIntro": "Tidene kan endres, så sjekk før dere drar. Kom tidlig, da er det lettere å parkere.",
 "evSum": "Fester og arrangementer",
 "evSumD": "Hele året",
 "evIntro": "De nøyaktige datoene endres fra år til år. Listen starter med inneværende måned.",
 "mkHome": "Markeder i dag",
 "mkAll": "Se alle markeder",
 "mkToday": "I dag",
 "evNow": "Denne måneden",
 "evNext": "Neste måned",
 "markets": [
  {
   "n": "Las Chapas-markedet",
   "area": "Elviria",
   "when": "Fredag",
   "hours": "9–14",
   "s": "Lite lokalt marked med frukt, grønt, klær og husholdningsartikler. Det nærmeste markedet.",
   "dow": [
    5
   ],
   "min": 10,
   "q": "Calle Pinsapo, Pinares de Elviria, Marbella"
  },
  {
   "n": "Økologisk marked",
   "area": "Elviria",
   "when": "1. og 3. lørdag i måneden",
   "hours": "9–14",
   "s": "Økologiske grønnsaker, brød, ost, olivenolje og honning fra lokale produsenter.",
   "dow": [
    6
   ],
   "min": 10,
   "q": "Pinares de Elviria, Marbella",
   "nth": [
    1,
    3
   ]
  },
  {
   "n": "Marbella-markedet",
   "area": "Marbella",
   "when": "Mandag",
   "hours": "9–14",
   "s": "Byens store ukemarked med over 300 boder: frukt, klær, sko, vesker og mye mer.",
   "dow": [
    1
   ],
   "min": 20,
   "q": "Recinto Ferial Las Albarizas, Calle José Manuel Vallés, Marbella"
  },
  {
   "n": "Fuengirola-markedet",
   "area": "Fuengirola",
   "when": "Tirsdag",
   "hours": "9–14",
   "s": "Et av Andalusias største markeder med over 450 boder. Verdt en hel formiddag.",
   "dow": [
    2
   ],
   "min": 25,
   "q": "Recinto Ferial, Fuengirola"
  },
  {
   "n": "San Pedro-markedet",
   "area": "San Pedro de Alcántara",
   "when": "Torsdag",
   "hours": "9–14",
   "s": "Stort lokalt marked med frukt, grønt, klær og sko.",
   "dow": [
    4
   ],
   "min": 30,
   "q": "Calle Jorge Guillén, San Pedro de Alcántara"
  },
  {
   "n": "Loppemarkedet i Puerto Banús",
   "area": "Nueva Andalucía",
   "when": "Lørdag",
   "hours": "9–14",
   "s": "Brukte ting, antikviteter, håndverk og litt av hvert. Hyggelig å rusle rundt i.",
   "dow": [
    6
   ],
   "min": 30,
   "q": "Avenida Pilar Calvo, Nueva Andalucía, Marbella"
  },
  {
   "n": "Loppemarkedet i Fuengirola",
   "area": "Fuengirola",
   "when": "Lørdag",
   "hours": "9–14",
   "s": "Over 300 boder med antikviteter, brukte ting og håndverk.",
   "dow": [
    6
   ],
   "min": 25,
   "q": "Recinto Ferial, Fuengirola"
  },
  {
   "n": "Søndagsmarkedet i Fuengirola",
   "area": "Fuengirola",
   "when": "Søndag",
   "hours": "9–14",
   "s": "Lærvarer, sko, tekstiler og håndverk. Et av få markeder på søndager.",
   "dow": [
    0
   ],
   "min": 25,
   "q": "Calle Méndez Núñez, Fuengirola"
  },
  {
   "n": "Håndverksmarkedet i Puerto Banús",
   "area": "Puerto Banús",
   "when": "Daglig i juni–august",
   "hours": "Om kvelden",
   "s": "Sommermarked med smykker, kunst og håndlagde ting ved havnen.",
   "dow": [
    0,
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "min": 30,
   "q": "Plaza Antonio Banderas, Puerto Banús",
   "season": [
    6,
    7,
    8
   ],
   "eve": 1
  }
 ],
 "events": [
  {
   "m": 1,
   "area": "Marbella",
   "when": "5. januar",
   "n": "Helligtrekongers-tog",
   "s": "Cabalgata de Reyes: tog med de tre vise menn som kaster godteri til barna."
  },
  {
   "m": 2,
   "area": "Marbella",
   "when": "Februar eller mars",
   "n": "Karneval",
   "s": "Utkledning, musikk og opptog i gatene."
  },
  {
   "m": 3,
   "area": "Málaga og Marbella",
   "when": "Mars eller april",
   "n": "Semana Santa (påskeuken)",
   "s": "Store prosesjoner med flotte figurer. Málagas er blant Spanias mest kjente."
  },
  {
   "m": 5,
   "area": "Marbella – Juanar",
   "when": "Mai",
   "n": "Romería Cruz de Juanar",
   "s": "Pilegrimsvandring med hester og vogner opp i fjellene til korset ved Juanar, nær huset."
  },
  {
   "m": 6,
   "area": "Marbella",
   "when": "Rundt 11. juni",
   "n": "Feria de San Bernabé",
   "s": "Marbellas store byfest i en uke med tivoli, musikk, flamenco og fest om natten."
  },
  {
   "m": 6,
   "area": "Strendene",
   "when": "23. juni",
   "n": "Noche de San Juan",
   "s": "Sankthans på stranden med bål, musikk og fest til langt på natt."
  },
  {
   "m": 6,
   "area": "Ojén",
   "when": "Slutten av juni",
   "n": "Ojeando Festival",
   "s": "Liten, koselig musikkfestival i Ojén med spanske band."
  },
  {
   "m": 7,
   "area": "Marbella",
   "when": "16. juli",
   "n": "Virgen del Carmen",
   "s": "Fiskernes fest med prosesjon ned til havet og båter på vannet."
  },
  {
   "m": 7,
   "area": "Marbella",
   "when": "Juli–august",
   "n": "Starlite Festival",
   "s": "Konserter med store internasjonale navn i et gammelt steinbrudd. Kjøp billetter i god tid."
  },
  {
   "m": 8,
   "area": "Las Chapas / Elviria",
   "when": "Begynnelsen av august",
   "n": "Feria de Las Chapas",
   "s": "Lokal byfest i Elviria, den nærmeste ferian fra huset."
  },
  {
   "m": 8,
   "area": "Málaga",
   "when": "Midten av august",
   "n": "Feria de Málaga",
   "s": "En av Andalusias største fester: dans og musikk i gatene om dagen og på festplassen om natten."
  },
  {
   "m": 10,
   "area": "Ojén",
   "when": "Rundt 9. oktober",
   "n": "Feria de Ojén",
   "s": "Landsbyens fest for skytshelgenen San Dionisio med musikk, dans og boder i fem dager."
  },
  {
   "m": 10,
   "area": "San Pedro de Alcántara",
   "when": "Midten av oktober",
   "n": "Feria de San Pedro",
   "s": "Sesongens siste store feria på kysten."
  },
  {
   "m": 11,
   "area": "Ojén",
   "when": "1. november",
   "n": "Fiesta del Tostón",
   "s": "Familier samles i naturen og rister kastanjer over bål."
  },
  {
   "m": 12,
   "area": "Marbella og Málaga",
   "when": "Desember",
   "n": "Jul i byene",
   "s": "Julelys, julemarkeder og stemning i gamlebyen i Marbella og i Calle Larios i Málaga."
  }
 ],
 "rvTitle": "Skriv en anmeldelse",
 "rvAirbnb": "Dere har booket via Airbnb. Etter utsjekk sender Airbnb dere en e-post der dere kan anmelde oppholdet. Det betyr veldig mye for oss.",
 "rvBooking": "Dere har booket via Booking.com. Etter utsjekk sender Booking.com dere en e-post der dere kan anmelde oppholdet. Det betyr veldig mye for oss.",
 "rvVrbo": "Dere har booket via Vrbo. Etter utsjekk sender Vrbo dere en e-post der dere kan anmelde oppholdet. Det betyr veldig mye for oss.",
 "rvDirect": "Takk for at dere bodde hos oss. Har dere en idé til hvordan huset kan bli enda bedre, vil vi gjerne høre den. Og neste gang kan dere booke direkte hos oss.",
 "rvAny": "Har dere booket via Airbnb eller Booking.com, sender de en e-post etter utsjekk der dere kan anmelde oppholdet. Det betyr veldig mye for oss. Har dere en idé til hvordan huset kan bli enda bedre, vil vi også gjerne høre den.",
 "rvIdea": "Gi et forslag",
 "rvBook": "Book direkte neste gang",
 "rvTitleDirect": "Takk for besøket"
};

window.VM_WIFIQR="data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2037%2037%22%20shape-rendering%3D%22crispEdges%22%3E%3Crect%20width%3D%2237%22%20height%3D%2237%22%20fill%3D%22%23fff%22/%3E%3Cpath%20d%3D%22M2%202h1v1h-1zM3%202h1v1h-1zM4%202h1v1h-1zM5%202h1v1h-1zM6%202h1v1h-1zM7%202h1v1h-1zM8%202h1v1h-1zM11%202h1v1h-1zM14%202h1v1h-1zM15%202h1v1h-1zM18%202h1v1h-1zM19%202h1v1h-1zM21%202h1v1h-1zM22%202h1v1h-1zM24%202h1v1h-1zM28%202h1v1h-1zM29%202h1v1h-1zM30%202h1v1h-1zM31%202h1v1h-1zM32%202h1v1h-1zM33%202h1v1h-1zM34%202h1v1h-1zM2%203h1v1h-1zM8%203h1v1h-1zM11%203h1v1h-1zM15%203h1v1h-1zM16%203h1v1h-1zM17%203h1v1h-1zM19%203h1v1h-1zM22%203h1v1h-1zM26%203h1v1h-1zM28%203h1v1h-1zM34%203h1v1h-1zM2%204h1v1h-1zM4%204h1v1h-1zM5%204h1v1h-1zM6%204h1v1h-1zM8%204h1v1h-1zM10%204h1v1h-1zM11%204h1v1h-1zM14%204h1v1h-1zM15%204h1v1h-1zM18%204h1v1h-1zM19%204h1v1h-1zM20%204h1v1h-1zM23%204h1v1h-1zM24%204h1v1h-1zM25%204h1v1h-1zM26%204h1v1h-1zM28%204h1v1h-1zM30%204h1v1h-1zM31%204h1v1h-1zM32%204h1v1h-1zM34%204h1v1h-1zM2%205h1v1h-1zM4%205h1v1h-1zM5%205h1v1h-1zM6%205h1v1h-1zM8%205h1v1h-1zM10%205h1v1h-1zM12%205h1v1h-1zM13%205h1v1h-1zM16%205h1v1h-1zM17%205h1v1h-1zM18%205h1v1h-1zM21%205h1v1h-1zM22%205h1v1h-1zM25%205h1v1h-1zM28%205h1v1h-1zM30%205h1v1h-1zM31%205h1v1h-1zM32%205h1v1h-1zM34%205h1v1h-1zM2%206h1v1h-1zM4%206h1v1h-1zM5%206h1v1h-1zM6%206h1v1h-1zM8%206h1v1h-1zM10%206h1v1h-1zM13%206h1v1h-1zM15%206h1v1h-1zM17%206h1v1h-1zM20%206h1v1h-1zM23%206h1v1h-1zM24%206h1v1h-1zM25%206h1v1h-1zM26%206h1v1h-1zM28%206h1v1h-1zM30%206h1v1h-1zM31%206h1v1h-1zM32%206h1v1h-1zM34%206h1v1h-1zM2%207h1v1h-1zM8%207h1v1h-1zM10%207h1v1h-1zM11%207h1v1h-1zM12%207h1v1h-1zM13%207h1v1h-1zM17%207h1v1h-1zM18%207h1v1h-1zM19%207h1v1h-1zM20%207h1v1h-1zM22%207h1v1h-1zM24%207h1v1h-1zM28%207h1v1h-1zM34%207h1v1h-1zM2%208h1v1h-1zM3%208h1v1h-1zM4%208h1v1h-1zM5%208h1v1h-1zM6%208h1v1h-1zM7%208h1v1h-1zM8%208h1v1h-1zM10%208h1v1h-1zM12%208h1v1h-1zM14%208h1v1h-1zM16%208h1v1h-1zM18%208h1v1h-1zM20%208h1v1h-1zM22%208h1v1h-1zM24%208h1v1h-1zM26%208h1v1h-1zM28%208h1v1h-1zM29%208h1v1h-1zM30%208h1v1h-1zM31%208h1v1h-1zM32%208h1v1h-1zM33%208h1v1h-1zM34%208h1v1h-1zM10%209h1v1h-1zM12%209h1v1h-1zM14%209h1v1h-1zM16%209h1v1h-1zM17%209h1v1h-1zM20%209h1v1h-1zM23%209h1v1h-1zM25%209h1v1h-1zM2%2010h1v1h-1zM4%2010h1v1h-1zM5%2010h1v1h-1zM6%2010h1v1h-1zM7%2010h1v1h-1zM8%2010h1v1h-1zM11%2010h1v1h-1zM12%2010h1v1h-1zM13%2010h1v1h-1zM14%2010h1v1h-1zM15%2010h1v1h-1zM16%2010h1v1h-1zM17%2010h1v1h-1zM18%2010h1v1h-1zM19%2010h1v1h-1zM24%2010h1v1h-1zM28%2010h1v1h-1zM29%2010h1v1h-1zM30%2010h1v1h-1zM31%2010h1v1h-1zM32%2010h1v1h-1zM2%2011h1v1h-1zM3%2011h1v1h-1zM6%2011h1v1h-1zM9%2011h1v1h-1zM10%2011h1v1h-1zM11%2011h1v1h-1zM13%2011h1v1h-1zM17%2011h1v1h-1zM18%2011h1v1h-1zM20%2011h1v1h-1zM21%2011h1v1h-1zM22%2011h1v1h-1zM25%2011h1v1h-1zM26%2011h1v1h-1zM27%2011h1v1h-1zM2%2012h1v1h-1zM4%2012h1v1h-1zM5%2012h1v1h-1zM6%2012h1v1h-1zM8%2012h1v1h-1zM11%2012h1v1h-1zM13%2012h1v1h-1zM14%2012h1v1h-1zM17%2012h1v1h-1zM20%2012h1v1h-1zM22%2012h1v1h-1zM27%2012h1v1h-1zM28%2012h1v1h-1zM29%2012h1v1h-1zM30%2012h1v1h-1zM31%2012h1v1h-1zM32%2012h1v1h-1zM33%2012h1v1h-1zM4%2013h1v1h-1zM9%2013h1v1h-1zM10%2013h1v1h-1zM11%2013h1v1h-1zM12%2013h1v1h-1zM13%2013h1v1h-1zM14%2013h1v1h-1zM16%2013h1v1h-1zM23%2013h1v1h-1zM24%2013h1v1h-1zM25%2013h1v1h-1zM26%2013h1v1h-1zM28%2013h1v1h-1zM29%2013h1v1h-1zM30%2013h1v1h-1zM31%2013h1v1h-1zM32%2013h1v1h-1zM33%2013h1v1h-1zM2%2014h1v1h-1zM3%2014h1v1h-1zM5%2014h1v1h-1zM7%2014h1v1h-1zM8%2014h1v1h-1zM10%2014h1v1h-1zM14%2014h1v1h-1zM20%2014h1v1h-1zM23%2014h1v1h-1zM27%2014h1v1h-1zM29%2014h1v1h-1zM30%2014h1v1h-1zM32%2014h1v1h-1zM3%2015h1v1h-1zM5%2015h1v1h-1zM14%2015h1v1h-1zM16%2015h1v1h-1zM17%2015h1v1h-1zM18%2015h1v1h-1zM22%2015h1v1h-1zM25%2015h1v1h-1zM26%2015h1v1h-1zM28%2015h1v1h-1zM31%2015h1v1h-1zM5%2016h1v1h-1zM7%2016h1v1h-1zM8%2016h1v1h-1zM10%2016h1v1h-1zM14%2016h1v1h-1zM21%2016h1v1h-1zM23%2016h1v1h-1zM26%2016h1v1h-1zM27%2016h1v1h-1zM31%2016h1v1h-1zM32%2016h1v1h-1zM33%2016h1v1h-1zM3%2017h1v1h-1zM9%2017h1v1h-1zM10%2017h1v1h-1zM11%2017h1v1h-1zM13%2017h1v1h-1zM14%2017h1v1h-1zM15%2017h1v1h-1zM16%2017h1v1h-1zM18%2017h1v1h-1zM21%2017h1v1h-1zM22%2017h1v1h-1zM23%2017h1v1h-1zM24%2017h1v1h-1zM25%2017h1v1h-1zM26%2017h1v1h-1zM27%2017h1v1h-1zM28%2017h1v1h-1zM31%2017h1v1h-1zM32%2017h1v1h-1zM33%2017h1v1h-1zM34%2017h1v1h-1zM2%2018h1v1h-1zM3%2018h1v1h-1zM8%2018h1v1h-1zM11%2018h1v1h-1zM12%2018h1v1h-1zM14%2018h1v1h-1zM15%2018h1v1h-1zM16%2018h1v1h-1zM18%2018h1v1h-1zM19%2018h1v1h-1zM21%2018h1v1h-1zM24%2018h1v1h-1zM27%2018h1v1h-1zM30%2018h1v1h-1zM33%2018h1v1h-1zM2%2019h1v1h-1zM3%2019h1v1h-1zM6%2019h1v1h-1zM11%2019h1v1h-1zM12%2019h1v1h-1zM13%2019h1v1h-1zM16%2019h1v1h-1zM19%2019h1v1h-1zM20%2019h1v1h-1zM21%2019h1v1h-1zM22%2019h1v1h-1zM27%2019h1v1h-1zM29%2019h1v1h-1zM31%2019h1v1h-1zM32%2019h1v1h-1zM34%2019h1v1h-1zM2%2020h1v1h-1zM3%2020h1v1h-1zM4%2020h1v1h-1zM6%2020h1v1h-1zM8%2020h1v1h-1zM9%2020h1v1h-1zM11%2020h1v1h-1zM13%2020h1v1h-1zM14%2020h1v1h-1zM15%2020h1v1h-1zM16%2020h1v1h-1zM17%2020h1v1h-1zM19%2020h1v1h-1zM22%2020h1v1h-1zM24%2020h1v1h-1zM29%2020h1v1h-1zM33%2020h1v1h-1zM3%2021h1v1h-1zM5%2021h1v1h-1zM6%2021h1v1h-1zM7%2021h1v1h-1zM9%2021h1v1h-1zM11%2021h1v1h-1zM12%2021h1v1h-1zM14%2021h1v1h-1zM17%2021h1v1h-1zM19%2021h1v1h-1zM20%2021h1v1h-1zM22%2021h1v1h-1zM25%2021h1v1h-1zM26%2021h1v1h-1zM27%2021h1v1h-1zM31%2021h1v1h-1zM32%2021h1v1h-1zM3%2022h1v1h-1zM4%2022h1v1h-1zM5%2022h1v1h-1zM8%2022h1v1h-1zM10%2022h1v1h-1zM12%2022h1v1h-1zM13%2022h1v1h-1zM14%2022h1v1h-1zM15%2022h1v1h-1zM16%2022h1v1h-1zM17%2022h1v1h-1zM18%2022h1v1h-1zM21%2022h1v1h-1zM22%2022h1v1h-1zM23%2022h1v1h-1zM24%2022h1v1h-1zM25%2022h1v1h-1zM29%2022h1v1h-1zM30%2022h1v1h-1zM32%2022h1v1h-1zM33%2022h1v1h-1zM34%2022h1v1h-1zM2%2023h1v1h-1zM3%2023h1v1h-1zM7%2023h1v1h-1zM9%2023h1v1h-1zM12%2023h1v1h-1zM13%2023h1v1h-1zM17%2023h1v1h-1zM19%2023h1v1h-1zM20%2023h1v1h-1zM25%2023h1v1h-1zM26%2023h1v1h-1zM27%2023h1v1h-1zM28%2023h1v1h-1zM32%2023h1v1h-1zM33%2023h1v1h-1zM2%2024h1v1h-1zM5%2024h1v1h-1zM6%2024h1v1h-1zM7%2024h1v1h-1zM8%2024h1v1h-1zM14%2024h1v1h-1zM16%2024h1v1h-1zM17%2024h1v1h-1zM18%2024h1v1h-1zM19%2024h1v1h-1zM22%2024h1v1h-1zM23%2024h1v1h-1zM24%2024h1v1h-1zM26%2024h1v1h-1zM29%2024h1v1h-1zM30%2024h1v1h-1zM31%2024h1v1h-1zM32%2024h1v1h-1zM33%2024h1v1h-1zM2%2025h1v1h-1zM7%2025h1v1h-1zM9%2025h1v1h-1zM13%2025h1v1h-1zM14%2025h1v1h-1zM17%2025h1v1h-1zM20%2025h1v1h-1zM23%2025h1v1h-1zM26%2025h1v1h-1zM29%2025h1v1h-1zM31%2025h1v1h-1zM32%2025h1v1h-1zM34%2025h1v1h-1zM2%2026h1v1h-1zM4%2026h1v1h-1zM5%2026h1v1h-1zM8%2026h1v1h-1zM9%2026h1v1h-1zM12%2026h1v1h-1zM13%2026h1v1h-1zM14%2026h1v1h-1zM15%2026h1v1h-1zM17%2026h1v1h-1zM18%2026h1v1h-1zM19%2026h1v1h-1zM24%2026h1v1h-1zM26%2026h1v1h-1zM27%2026h1v1h-1zM28%2026h1v1h-1zM29%2026h1v1h-1zM30%2026h1v1h-1zM33%2026h1v1h-1zM34%2026h1v1h-1zM10%2027h1v1h-1zM11%2027h1v1h-1zM12%2027h1v1h-1zM16%2027h1v1h-1zM17%2027h1v1h-1zM18%2027h1v1h-1zM20%2027h1v1h-1zM22%2027h1v1h-1zM23%2027h1v1h-1zM25%2027h1v1h-1zM26%2027h1v1h-1zM30%2027h1v1h-1zM34%2027h1v1h-1zM2%2028h1v1h-1zM3%2028h1v1h-1zM4%2028h1v1h-1zM5%2028h1v1h-1zM6%2028h1v1h-1zM7%2028h1v1h-1zM8%2028h1v1h-1zM12%2028h1v1h-1zM14%2028h1v1h-1zM15%2028h1v1h-1zM16%2028h1v1h-1zM17%2028h1v1h-1zM18%2028h1v1h-1zM20%2028h1v1h-1zM22%2028h1v1h-1zM23%2028h1v1h-1zM25%2028h1v1h-1zM26%2028h1v1h-1zM28%2028h1v1h-1zM30%2028h1v1h-1zM31%2028h1v1h-1zM32%2028h1v1h-1zM33%2028h1v1h-1zM2%2029h1v1h-1zM8%2029h1v1h-1zM10%2029h1v1h-1zM12%2029h1v1h-1zM14%2029h1v1h-1zM16%2029h1v1h-1zM23%2029h1v1h-1zM24%2029h1v1h-1zM26%2029h1v1h-1zM30%2029h1v1h-1zM32%2029h1v1h-1zM2%2030h1v1h-1zM4%2030h1v1h-1zM5%2030h1v1h-1zM6%2030h1v1h-1zM8%2030h1v1h-1zM10%2030h1v1h-1zM11%2030h1v1h-1zM12%2030h1v1h-1zM14%2030h1v1h-1zM15%2030h1v1h-1zM20%2030h1v1h-1zM23%2030h1v1h-1zM26%2030h1v1h-1zM27%2030h1v1h-1zM28%2030h1v1h-1zM29%2030h1v1h-1zM30%2030h1v1h-1zM31%2030h1v1h-1zM33%2030h1v1h-1zM34%2030h1v1h-1zM2%2031h1v1h-1zM4%2031h1v1h-1zM5%2031h1v1h-1zM6%2031h1v1h-1zM8%2031h1v1h-1zM10%2031h1v1h-1zM12%2031h1v1h-1zM13%2031h1v1h-1zM16%2031h1v1h-1zM17%2031h1v1h-1zM18%2031h1v1h-1zM22%2031h1v1h-1zM24%2031h1v1h-1zM25%2031h1v1h-1zM26%2031h1v1h-1zM27%2031h1v1h-1zM34%2031h1v1h-1zM2%2032h1v1h-1zM4%2032h1v1h-1zM5%2032h1v1h-1zM6%2032h1v1h-1zM8%2032h1v1h-1zM10%2032h1v1h-1zM11%2032h1v1h-1zM13%2032h1v1h-1zM15%2032h1v1h-1zM16%2032h1v1h-1zM20%2032h1v1h-1zM21%2032h1v1h-1zM23%2032h1v1h-1zM24%2032h1v1h-1zM26%2032h1v1h-1zM31%2032h1v1h-1zM32%2032h1v1h-1zM2%2033h1v1h-1zM8%2033h1v1h-1zM18%2033h1v1h-1zM21%2033h1v1h-1zM22%2033h1v1h-1zM23%2033h1v1h-1zM25%2033h1v1h-1zM29%2033h1v1h-1zM30%2033h1v1h-1zM31%2033h1v1h-1zM32%2033h1v1h-1zM2%2034h1v1h-1zM3%2034h1v1h-1zM4%2034h1v1h-1zM5%2034h1v1h-1zM6%2034h1v1h-1zM7%2034h1v1h-1zM8%2034h1v1h-1zM10%2034h1v1h-1zM11%2034h1v1h-1zM13%2034h1v1h-1zM14%2034h1v1h-1zM15%2034h1v1h-1zM18%2034h1v1h-1zM19%2034h1v1h-1zM20%2034h1v1h-1zM21%2034h1v1h-1zM24%2034h1v1h-1zM26%2034h1v1h-1zM28%2034h1v1h-1zM29%2034h1v1h-1zM30%2034h1v1h-1zM31%2034h1v1h-1zM33%2034h1v1h-1z%22%20fill%3D%22%23000%22/%3E%3C/svg%3E";
