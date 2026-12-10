const INITIAL_VOCAB = [
  {
    "id": "v0",
    "sv": "en likadan, ett likadant, likadana",
    "fi": "samanlainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1",
    "sv": "en publik, -en, -er, -erna 3",
    "fi": "yleisö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2",
    "sv": "en soluppgång, -en, -ar, -arna 2",
    "fi": "auringonnousu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v3",
    "sv": "en solnedgång, -en, -ar, -arna 2",
    "fi": "auringonlasku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v4",
    "sv": "en sådan, ett sådant, sådana",
    "fi": "sellainen, sellaiset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v5",
    "sv": "salt, saltet",
    "fi": "suola",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v6",
    "sv": "efter att ha ätit gjorde han en promenad",
    "fi": "syötyään hän kävi kävelemässä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v7",
    "sv": "acceptera, accepterar, accepterade, accepterat",
    "fi": "hyväksyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v8",
    "sv": "adrenalin, adrenalinet",
    "fi": "adrenaliini",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v9",
    "sv": "agera, agerar, agerade, agerat",
    "fi": "toimia, menetellä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v10",
    "sv": "akta sig, aktar sig, aktade sig, aktat sig för (att göra ngt)",
    "fi": "varoa (tekemästä jotakin)",
    "note": "verbi",
    "kind": "word"
  },
  {
    "id": "v11",
    "sv": "aktuell, -t, -a",
    "fi": "ajankohtainen",
    "note": "poikkeaa englannista!",
    "kind": "word"
  },
  {
    "id": "v12",
    "sv": "aldrig",
    "fi": "ei koskaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v13",
    "sv": "alla får säga sin åsikt",
    "fi": "kaikki saavat sanoa mielipiteensä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v14",
    "sv": "alldeles för kort",
    "fi": "aivan liian lyhyt",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v15",
    "sv": "allergisk, -t, -a",
    "fi": "allerginen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v16",
    "sv": "allmänbildande (tpm)",
    "fi": "yleissivistävä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v17",
    "sv": "allsång, allsången",
    "fi": "yhteislaulu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v18",
    "sv": "allt arbete är viktigt",
    "fi": "kaikki työ on tärkeää",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v19",
    "sv": "allt gick åt skogen",
    "fi": "kaikki meni päin mäntyä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v20",
    "sv": "alltid",
    "fi": "aina",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v21",
    "sv": "allvarlig, -t, -a",
    "fi": "vakava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v22",
    "sv": "ana, anar, anade, anat",
    "fi": "aavistaa, kuvitella, epäillä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v23",
    "sv": "angelägen, angeläget, angelägna",
    "fi": "innokas, kiireellinen, tärkeä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v24",
    "sv": "ankomma, ankommer, ankom, ankommit",
    "fi": "saapua, tulla perille",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v25",
    "sv": "anlända, anländer, anlände, anlänt",
    "fi": "saapua, tulla perille",
    "note": "yleiskielinen",
    "kind": "word"
  },
  {
    "id": "v26",
    "sv": "anmäla, anmäler, anmälde, anmält",
    "fi": "ilmoittaa",
    "note": " ",
    "kind": "word"
  },
  {
    "id": "v27",
    "sv": "annan, annat, andra",
    "fi": "toinen, toiset, muut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v28",
    "sv": "annars",
    "fi": "muuten, muutoin, muussa tapauksessa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v29",
    "sv": "annorlunda (tpm)",
    "fi": "erilainen, toisenlainen, toisin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v30",
    "sv": "anpassa sig, anpassar sig, anpassade sig, anpassat sig",
    "fi": "sopeutua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v31",
    "sv": "ansluta, ansluter, anslöt, anslutit",
    "fi": "liittää",
    "note": " ",
    "kind": "word"
  },
  {
    "id": "v32",
    "sv": "anstränga, anstränger, ansträngde, ansträngt",
    "fi": "rasittaa",
    "note": " ",
    "kind": "word"
  },
  {
    "id": "v33",
    "sv": "anställa, anställer,  anställde, anställt",
    "fi": "palkata töihin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v34",
    "sv": "en anställd, den anställda, anställda, de anställda",
    "fi": "työntekijä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v35",
    "sv": "ansvarsfull, -t, -a",
    "fi": "vastuullinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v36",
    "sv": "använda, använder, använde, använt droger",
    "fi": "käyttää huumeita",
    "note": " ",
    "kind": "phrase"
  },
  {
    "id": "v37",
    "sv": "använda, använder, använde, använt telefonen",
    "fi": "käyttää puhelinta",
    "note": " ",
    "kind": "phrase"
  },
  {
    "id": "v38",
    "sv": "använda, använder, använde, använt",
    "fi": "käyttää",
    "note": " ",
    "kind": "word"
  },
  {
    "id": "v39",
    "sv": "använda något för mycket",
    "fi": "käyttää jotain liian paljon",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v40",
    "sv": "artig, artigt, artiga",
    "fi": "kohtelias",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v41",
    "sv": "att döma av",
    "fi": "jostakin päätellen, jonkin pohjalta tuomiten",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v42",
    "sv": "att gå i skolan",
    "fi": "käydä koulua",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v43",
    "sv": "att röka är farligt",
    "fi": "tupakoiminen on vaarallista",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v44",
    "sv": "stöta på någon",
    "fi": "törmätä jhkun, kohdata jku",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v45",
    "sv": "att",
    "fi": "että",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v46",
    "sv": "av miljöskäl",
    "fi": "ympäristösyistä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v47",
    "sv": "av någon anledning",
    "fi": "jostain syystä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v48",
    "sv": "med anledning av något",
    "fi": "jostain syystä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v49",
    "sv": "av / med omtanke om något",
    "fi": "jonkin vuoksi / tähden",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v50",
    "sv": "avgörande",
    "fi": "ratkaiseva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v51",
    "sv": "avkopplad, avkopplat, avkopplade",
    "fi": "rentoutunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v52",
    "sv": "avslappnad, avslappnat, avslappnade",
    "fi": "rentoutunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v53",
    "sv": "avlida, avlider, avled, avlidit",
    "fi": "kuolla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v54",
    "sv": "avsiktlig, -t, -a",
    "fi": "tahallinen, tarkoituksenmukainen, tietoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v55",
    "sv": "avslöja, avslöjar, avslöjade, avslöjat",
    "fi": "paljastaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v56",
    "sv": "avspänd, avspänt, avspända",
    "fi": "rentoutunut, rento",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v57",
    "sv": "avveckla, avvecklar, avvecklade, avvecklat",
    "fi": "lopettaa, purkaa, selvittää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v58",
    "sv": "bada, badar, badade, badat bastu",
    "fi": "saunoa",
    "note": " ",
    "kind": "phrase"
  },
  {
    "id": "v59",
    "sv": "badbyxor, -na",
    "fi": "uimahousut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v60",
    "sv": "be, ber, bad, bett ngn om ursäkt",
    "fi": "pyytää jltak anteeksi",
    "note": " ",
    "kind": "phrase"
  },
  {
    "id": "v61",
    "sv": "be, ber, bad, bett",
    "fi": "pyytää, rukoilla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v62",
    "sv": "beakta, beaktar, beaktade, beaktat något",
    "fi": "ottaa jotakin huomioon",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v63",
    "sv": "bearbeta, bearbetar, bearbetade, bearbetat",
    "fi": "työstää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v64",
    "sv": "bedöma, bedömer, bedömde, bedömt",
    "fi": "arvostella, arvioida",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v65",
    "sv": "begagnad, begagnat, begagnade",
    "fi": "käytetty",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v66",
    "sv": "begränsad, begränsat, begränsade",
    "fi": "rajoitettu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v67",
    "sv": "behaglig, behagligt, behagliga",
    "fi": "miellyttävä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v68",
    "sv": "behöva, behöver, behövde, behövt",
    "fi": "tarvita",
    "note": " ",
    "kind": "word"
  },
  {
    "id": "v69",
    "sv": "bekant, -, -a",
    "fi": "tuttu, tuttava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v70",
    "sv": "bekräfta, bekräftar, bekräftade, bekräftat",
    "fi": "varmentaa, vahvistaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v71",
    "sv": "bekväm, -t, -a",
    "fi": "mukava(ntuntuinen)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v72",
    "sv": "bli bekymrad, bekymrat, bekymrade över något",
    "fi": "huolestua jostain",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v73",
    "sv": "behärska, behärskar, behärskade, behärskat",
    "fi": "hallita",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v74",
    "sv": "beredd, berett, beredda på något",
    "fi": "valmis johonkin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v75",
    "sv": "berätta, berättar, berättade, berättat om ngt för ngn",
    "fi": "kertoa jstak jllek",
    "note": " ",
    "kind": "word"
  },
  {
    "id": "v76",
    "sv": "berömd, -t, -a",
    "fi": "kuuluisa, maineikas, tunnettu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v77",
    "sv": "besk, beskt, beska",
    "fi": "karvas, kitkerä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v78",
    "sv": "fatta, fattar, fattade, fattat beslut om ngt",
    "fi": "päättää jtkn, tehdä päätös jstkn",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v79",
    "sv": "bestående",
    "fi": "pysyvä, nykyinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v80",
    "sv": "besviken, besviket, besvikna",
    "fi": "pettynyt",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v81",
    "sv": "besvära, besvärar, besvärade, besvärat",
    "fi": "vaivata, rasittaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v82",
    "sv": "besvärande (tpm)",
    "fi": "kiusallinen, rasittava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v83",
    "sv": "betona, betonar, betonade, betonat",
    "fi": "korostaa, painottaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v84",
    "sv": "betrakta, betraktar, betraktade, betraktat ngt som ngt",
    "fi": "pitää jtkn jonakin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v85",
    "sv": "betyda, betyder, betydde, betytt",
    "fi": "merkitä, tarkoittaa",
    "note": " ",
    "kind": "word"
  },
  {
    "id": "v86",
    "sv": "betydligt",
    "fi": "merkittävästi, huomattavasti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v87",
    "sv": "beundra, beundrar, beundrade, beundrat",
    "fi": "ihailla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v88",
    "sv": "bildkonst",
    "fi": "kuvataide",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v89",
    "sv": "billig, -t, -a",
    "fi": "halpa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v90",
    "sv": "biografen ligger mittemot kafeet",
    "fi": "elokuvateatteri sijaitsee kahvilaa vastapäätä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v91",
    "sv": "biologi",
    "fi": "biologia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v92",
    "sv": "bland annat",
    "fi": "muun muassa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v93",
    "sv": "bli antagen till utbildningen",
    "fi": "tulla hyväksytyksi (johonkin) koulutukseen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v94",
    "sv": "bli av med sitt jobb",
    "fi": "menettää työnsä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v95",
    "sv": "bli av med ngt",
    "fi": "päästä eroon jstak",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v96",
    "sv": "bli frisk, -t, -a",
    "fi": "parantua (sairaudesta), tulla terveeksi",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v97",
    "sv": "bli förkyld",
    "fi": "vilustua",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v98",
    "sv": "bli illamående",
    "fi": "tulla pahoinvoivaksi",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v99",
    "sv": "bli mobbad, mobbat, mobbade",
    "fi": "tulla, joutua kiusatuksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v100",
    "sv": "bli sjuk, sjukt, sjuka",
    "fi": "sairastua",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v101",
    "sv": "bli, blir, blev, blivit intresserad, intresserat, intresserade av ngt",
    "fi": "kiinnostua jstak",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v102",
    "sv": "bli, blir, blev, blivit vän med ngn",
    "fi": "ystävystyä jnk kanssa",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v103",
    "sv": "bli, blir, blev, blivit",
    "fi": "tulla joksikin",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v104",
    "sv": "blivande",
    "fi": "tuleva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v105",
    "sv": "givande",
    "fi": "antoisa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v106",
    "sv": "tilltagande",
    "fi": "kasvava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v107",
    "sv": "avtagande",
    "fi": "vähenevä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v108",
    "sv": "blyg, -t, -a",
    "fi": "ujo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v109",
    "sv": "blå, -tt, -a",
    "fi": "sininen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v110",
    "sv": "en blåbärspaj, blåbärspajen",
    "fi": "mustikkapiirakka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v111",
    "sv": "bläddra, bläddar, bläddrade, bläddrat i tidningen",
    "fi": "selailla lehteä",
    "note": "i-prepositio",
    "kind": "phrase"
  },
  {
    "id": "v113",
    "sv": "blänga, blänger, blängde, blängt",
    "fi": "tuijottaa, katsoa, mulkoilla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v114",
    "sv": "bo, bor, bodde, bott",
    "fi": "asua",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v115",
    "sv": "bokstavlig, -t, -a",
    "fi": "kirjaimellinen, sananmukainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v116",
    "sv": "bota, botar, botade, botat",
    "fi": "hoitaa, parantaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v117",
    "sv": "bra hälsovård",
    "fi": "hyvä terveydenhuolto",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v118",
    "sv": "brant, -, -a",
    "fi": "jyrkkä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v119",
    "sv": "bred, brett, breda",
    "fi": "leveä, laaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v120",
    "sv": "breda ut sig, breder ut sig, bredde ut sig, brett ut sig",
    "fi": "laajeta, levitä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v121",
    "sv": "brinna, brinner, brann, brunnit för ngt",
    "fi": "tuntea paloa jhk",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v122",
    "sv": "brist på något",
    "fi": "pula jostakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v123",
    "sv": "bromsa, bromsar, bromsade, bromsat",
    "fi": "jarruttaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v124",
    "sv": "bruka, brukar, brukade, brukat göra något",
    "fi": "olla tapana tehdä jtak",
    "note": "ei att-sanaa",
    "kind": "phrase"
  },
  {
    "id": "v125",
    "sv": "brun, -t, -a",
    "fi": "ruskea",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v126",
    "sv": "bryta, bryter, bröt, brutit",
    "fi": "keskeyttää, rikkoa, katkaista",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v127",
    "sv": "bryta, bryter, bröt, brutit armen",
    "fi": "murtaa, katkaista kätensä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v128",
    "sv": "bryta, bryter, bröt, brutit benet",
    "fi": "murtaa, katkaista jalkansa",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v129",
    "sv": "brådskande",
    "fi": "kiireellinen",
    "note": "taipumaton",
    "kind": "word"
  },
  {
    "id": "v130",
    "sv": "bråka, bråkar, bråkade, bråkat",
    "fi": "riidellä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v131",
    "sv": "gräla, grälar, grälade, grälat",
    "fi": "riidellä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v132",
    "sv": "bråttom",
    "fi": "kiire",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v133",
    "sv": "bräcklig, -t, -a",
    "fi": "hauras",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v134",
    "sv": "bröd, -et",
    "fi": "leipä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v135",
    "sv": "brödost, -en",
    "fi": "leipäjuusto",
    "note": "suomenruotsi",
    "kind": "word"
  },
  {
    "id": "v136",
    "sv": "kaffeost, -en",
    "fi": "leipäjuusto",
    "note": "riikinruotsi",
    "kind": "word"
  },
  {
    "id": "v137",
    "sv": "bunden, bundet, bundna",
    "fi": "sidottu, liimattu, sitoutunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v138",
    "sv": "byta, byter, bytte, bytt kläder",
    "fi": "vaihtaa vaatteita",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v139",
    "sv": "klä om sig, klär om sig, klädde om sig, klätt om sig",
    "fi": "vaihtaa vaatteita",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v140",
    "sv": "byxor, -na",
    "fi": "housut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v141",
    "sv": "bär och svamp",
    "fi": "marjoja ja sieniä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v142",
    "sv": "bära, bär, bar, burit",
    "fi": "pitää yllään, kantaa",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v143",
    "sv": "bäst",
    "fi": "paras",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v144",
    "sv": "bättre",
    "fi": "parempi, paremmin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v145",
    "sv": "börja, börjar, började, börjat med ngt",
    "fi": "aloittaa jtak",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v146",
    "sv": "börja, börjar, började, börjat",
    "fi": "alkaa, aloittaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v147",
    "sv": "choklad, -en",
    "fi": "suklaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v148",
    "sv": "cykla, cyklar, cyklade, cyklat",
    "fi": "pyöräillä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v149",
    "sv": "dagens ungdomar",
    "fi": "nykyajan nuoret",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v150",
    "sv": "dansa, dansar, dansade, dansat till en låt",
    "fi": "tanssia kappaleen tahtiin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v151",
    "sv": "de flesta",
    "fi": "useimmat",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v152",
    "sv": "de kommer inom kort",
    "fi": "he tulevat vähän ajan kuluttua",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v153",
    "sv": "de nära och kära",
    "fi": "läheiset",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v154",
    "sv": "de",
    "fi": "he, ne",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v155",
    "sv": "dela, delar, delade, delat",
    "fi": "jakaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v156",
    "sv": "delaktig, -t, -a",
    "fi": "osallinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v157",
    "sv": "delaktighet, -en",
    "fi": "osallisuus, osallistuminen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v158",
    "sv": "dem",
    "fi": "heidät, heitä, heille",
    "note": "objektimuoto",
    "kind": "word"
  },
  {
    "id": "v159",
    "sv": "denna, detta, dessa",
    "fi": "tämä, nämä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v160",
    "sv": "deprimerad, deprimerat, deprimerade",
    "fi": "masentunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v161",
    "sv": "deppig, -t, -a",
    "fi": "masentunut",
    "note": "puhekielinen",
    "kind": "word"
  },
  {
    "id": "v162",
    "sv": "dessförinnan",
    "fi": "sitä ennen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v163",
    "sv": "dessutom",
    "fi": "sitä paitsi, sen lisäksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v164",
    "sv": "dessvärre",
    "fi": "valitettavasti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v165",
    "sv": "det bästa med något",
    "fi": "parasta jossain asiassa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v166",
    "sv": "det värsta med något",
    "fi": "pahinta jossain asiassa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v167",
    "sv": "det finns så mycket nytt där",
    "fi": "siellä on niin paljon uutta",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v168",
    "sv": "det går inte att göra någonting",
    "fi": "jotakin ei voi tehdä jotain",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v169",
    "sv": "det gäller att vara X",
    "fi": "täytyy olla X",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v170",
    "sv": "det kräver sina knep",
    "fi": "se vaatii omat temppunsa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v171",
    "sv": "det lönar sig att göra ngt",
    "fi": "kannattaa tehdä jtkn",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v172",
    "sv": "det står i tidningen",
    "fi": "lehdessä lukee",
    "note": "i-prepositio",
    "kind": "phrase"
  },
  {
    "id": "v173",
    "sv": "det stämmer bara delvis",
    "fi": "se pitää paikkansa vain osittain",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v174",
    "sv": "det var då jag blev intresserad",
    "fi": "silloin kiinnostuin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v175",
    "sv": "det viktigaste",
    "fi": "tärkein (asia)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v176",
    "sv": "det är just det som hjälper",
    "fi": "juuri se auttaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v177",
    "sv": "din, ditt, dina",
    "fi": "sinun",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v178",
    "sv": "diplomatisk, diplomatiskt, diplomatiska",
    "fi": "diplomaattinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v179",
    "sv": "distansundervisning, -en",
    "fi": "etäopetus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v180",
    "sv": "dra djupt efter andan",
    "fi": "vetää syvään henkeä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v181",
    "sv": "drabba, drabbar, drabbade, drabbat",
    "fi": "kohdata, iskeä, koetella, vahingoittaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v182",
    "sv": "dricka, dricker, drack, druckit alkohol",
    "fi": "juoda alkoholia",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v183",
    "sv": "dricka, dricker, drack, druckit",
    "fi": "juoda",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v184",
    "sv": "drygt fem gånger",
    "fi": "reilu viisi kertaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v185",
    "sv": "dröja, dröjer, dröjde, dröjt",
    "fi": "kestää, odottaa (puhelimessa), hidastella, viivytellä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v186",
    "sv": "drömma, drömmer, drömde, drömt om ngt",
    "fi": "nähdä unta, uneksia, unelmoida jstkn",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v187",
    "sv": "du får inte gå förrän jag återvänder",
    "fi": "et saa mennä ennen kuin palaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v188",
    "sv": "du måste antingen gå eller stanna",
    "fi": "sinun täytyy joko mennä tai jäädä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v189",
    "sv": "dyr, -t, -a",
    "fi": "kallis",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v190",
    "sv": "då mår man bättre",
    "fi": "silloin voi paremmin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v191",
    "sv": "då och då",
    "fi": "silloin tällöin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v192",
    "sv": "då",
    "fi": "silloin, sitten",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v193",
    "sv": "dåvarande",
    "fi": "silloinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v194",
    "sv": "där",
    "fi": "jossa, siellä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v195",
    "sv": "däremellan",
    "fi": "sillä välin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v196",
    "sv": "däremot",
    "fi": "toisaalta, sitä vastoin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v197",
    "sv": "därför",
    "fi": "siksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v198",
    "sv": "därigenom",
    "fi": "sen kautta, siten",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v199",
    "sv": "därmed",
    "fi": "sen kautta, täten",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v200",
    "sv": "därtill",
    "fi": "lisäksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v201",
    "sv": "dödstraffet avskaffades i Sverige 1921",
    "fi": "kuolemantuomio poistettiin ruotsissa 1921",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v202",
    "sv": "avskaffa, avskaffar, avskaffade, avskaffat",
    "fi": "lakkauttaa, poistaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v203",
    "sv": "efter några månader",
    "fi": "muutaman kuukauden jälkeen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v204",
    "sv": "efterlysa, efterlyser, efterlyste, efterlyst sin katt",
    "fi": "etsintäkuuluttaa kissansa",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v205",
    "sv": "eftersom",
    "fi": "koska",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v206",
    "sv": "eftertraktad, eftertraktat, eftertraktade",
    "fi": "haluttu, himoittu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v207",
    "sv": "efteråt",
    "fi": "jälkeenpäin, jälkikäteen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v208",
    "sv": "egen, eget, egna",
    "fi": "oma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v209",
    "sv": "egentligen",
    "fi": "oikeastaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v210",
    "sv": "ekonominyheter, -na",
    "fi": "talousuutiset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v211",
    "sv": "elak, elakt, elaka",
    "fi": "ilkeä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v212",
    "sv": "eller",
    "fi": "tai, vai",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v213",
    "sv": "emellertid",
    "fi": "kuitenkin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v214",
    "sv": "emot något",
    "fi": "jotakin vastaan, vastoin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v215",
    "sv": "en lyckonivå, -nivån, -nivåer, -nivåerna 3",
    "fi": "onnellisuustaso",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v216",
    "sv": "en maträtt, -en, -er, -erna 3",
    "fi": "ruokalaji",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v217",
    "sv": "en 18-årig kille",
    "fi": "18-vuotias poika",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v218",
    "sv": "en 18-åring, -en, -ar, -arna 2",
    "fi": "18-vuotias",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v219",
    "sv": "en allätare, -n, -, -na 5",
    "fi": "kaikkiruokainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v220",
    "sv": "en ande, anden, andar, andarna 2",
    "fi": "henki, haamu, sielu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v221",
    "sv": "en anhängare, -n, -, -na 5",
    "fi": "kannattaja, tukija",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v222",
    "sv": "en anklagelse, -n, -r, -rna 4",
    "fi": "syytös, syyte, väite",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v223",
    "sv": "en anledning, -en, -ar, -arna 2",
    "fi": "syy, peruste, aihe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v224",
    "sv": "en annan",
    "fi": "toinen (ihminen)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v225",
    "sv": "en annons, -en, -er, -erna 3",
    "fi": "ilmoitus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v226",
    "sv": "en anställning, -en, -ar, -arna 2",
    "fi": "työpaikka, toimi, tehtävä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v227",
    "sv": "en användare, -n, -, -na 5",
    "fi": "käyttäjä, kuluttaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v228",
    "sv": "en apelsin, -en, -er, -erna 3",
    "fi": "appelsiini",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v229",
    "sv": "en app, appen, appar, apparna 2",
    "fi": "sovellus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v230",
    "sv": "en artikel, artikeln, artiklar, artiklarna 2",
    "fi": "artikkeli, lehtijuttu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v231",
    "sv": "en av mina kompisar",
    "fi": "yksi kavereistani",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v232",
    "sv": "en avgift, -en, -er, -erna 3",
    "fi": "maksu, hinta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v233",
    "sv": "en avhandling, -en, -ar, -arna 2",
    "fi": "tutkielma, väitöskirja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v234",
    "sv": "en avsikt, -en, -er, -erna 3",
    "fi": "tarkoitus, aikomus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v235",
    "sv": "en baddräkt, -en, -er, -erna 3",
    "fi": "uimapuku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v236",
    "sv": "en bakgrund, -en, -er, -erna 3",
    "fi": "tausta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v237",
    "sv": "en banan, -en, -er, -erna 3",
    "fi": "banaani",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v238",
    "sv": "en begåvning, -en, -ar, -arna 2",
    "fi": "lahjakkuus, kyky",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v239",
    "sv": "en behandling, -en, -ar, -arna 2",
    "fi": "hoito, käsittely, kohtelu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v240",
    "sv": "en bekantskap, -en, -er, -erna 3",
    "fi": "tuttavuus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v241",
    "sv": "en betydelse, -n, -r, -rna 4",
    "fi": "merkitys, tarkoitus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v242",
    "sv": "en blus, -en, -ar, -arna 2",
    "fi": "(naisten) paita",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v243",
    "sv": "en bonusfamilj, -en, -er, -erna 3",
    "fi": "uusperhe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v244",
    "sv": "en styvfamilj, -en, -er, -erna 3",
    "fi": "uusperhe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v245",
    "sv": "en bonusmamma, -n, -or, -orna 1",
    "fi": "äitipuoli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v246",
    "sv": "en styvmor, -n, styvmödrar, styvmödrarna",
    "fi": "äitipuoli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v247",
    "sv": "en bonuspappa, -n, -or, -orna 1",
    "fi": "isäpuoli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v248",
    "sv": "en styvpappa, -n, -or, -orna 1",
    "fi": "isäpuoli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v249",
    "sv": "en brevbärare, -n, -, -na 5",
    "fi": "postinjakaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v250",
    "sv": "en bror, brodern, bröder, bröderna",
    "fi": "veli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v251",
    "sv": "en bulle, bullen, bullar, bullarna 2",
    "fi": "pulla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v252",
    "sv": "en butik, -en, -er, -erna 3",
    "fi": "kauppa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v253",
    "sv": "en byrå, byrån, byråer, byråerna 3",
    "fi": "toimisto, lipasto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v254",
    "sv": "en damm, dammen, dammar, dammarna 2",
    "fi": "lampi, vesiallas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v255",
    "sv": "en dator, datorn, datorer, datorerna 3",
    "fi": "tietokone",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v256",
    "sv": "en del, delen, delar, delarna 2 av ngt",
    "fi": "osa jstak",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v257",
    "sv": "en docka, dockan, dockor, dockorna 1",
    "fi": "nukke",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v258",
    "sv": "en dotter, dottern, döttrar, döttrarna",
    "fi": "tytär",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v259",
    "sv": "en dräkt, -en, -er, -erna 3",
    "fi": "puku, asu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v260",
    "sv": "en efterrätt, -en, -er, -erna 3",
    "fi": "jälkiruoka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v261",
    "sv": "en efterfrågan",
    "fi": "kysyntä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v262",
    "sv": "en egendom, -en, -ar, -arna 2",
    "fi": "omaisuus, kiinteistö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v263",
    "sv": "en egenskap, -en, -er, -erna 3",
    "fi": "ominaisuus, piirre",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v264",
    "sv": "en elev, eleven, elever, eleverna 3",
    "fi": "oppilas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v265",
    "sv": "en enighet, -en",
    "fi": "yksimielisyys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v266",
    "sv": "en oenighet, -en, -er, -erna 3",
    "fi": "erimielisyys, eripura",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v267",
    "sv": "en enkät, -en, -er, -erna 3",
    "fi": "kysely",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v268",
    "sv": "en ensamstående förälder",
    "fi": "yksinhuoltaja",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v269",
    "sv": "en ensamförsörjare, -n, -, -na 5",
    "fi": "yksinhuoltaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v270",
    "sv": "en erfarenhet, -en, -er, -erna 3",
    "fi": "kokemus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v271",
    "sv": "en evighet, -en, -er, -erna 3",
    "fi": "ikuisuus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v272",
    "sv": "en familj, -en, -er, -erna 3",
    "fi": "perhe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v273",
    "sv": "en familjemedlem, -men, -mar, -marna 2",
    "fi": "perheenjäsen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v274",
    "sv": "en farbror, farbrodern, farbröder, farbröderna",
    "fi": "setä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v275",
    "sv": "en faster, fastern, fastrar, fastrarna 1",
    "fi": "täti (isän sisar)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v276",
    "sv": "en fest, festen, fester, festerna 3",
    "fi": "juhla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v277",
    "sv": "en ficka, fickan, fickor, fickorna 1",
    "fi": "tasku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v278",
    "sv": "en fiende, fienden, fiender, fienderna 3",
    "fi": "vihollinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v279",
    "sv": "en finsmakare, -n, -, -na",
    "fi": "herkuttelija, valikoiva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v280",
    "sv": "en finlandssvensk, -en, -ar, -arna",
    "fi": "suomenruotsalainen (henkilö)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v281",
    "sv": "en finländare, -n, -, -na 5",
    "fi": "suomalainen (henkilö)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v282",
    "sv": "en finne, finnen, finnar, finnarna 2",
    "fi": "suomalainen (henkilö)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v283",
    "sv": "en fläkt, fläkten, fläktar, fläktarna 2",
    "fi": "tuuletin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v284",
    "sv": "en fralla, frallan, frallor, frallorna 1",
    "fi": "sämpylä",
    "note": "riikinruotsi",
    "kind": "word"
  },
  {
    "id": "v285",
    "sv": "en framtidsplan, -en, -er, -erna 3",
    "fi": "tulevaisuudensuunnitelma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v286",
    "sv": "en fråga, frågan, frågor, frågorna 1",
    "fi": "kysymys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v287",
    "sv": "en färd, färden, färder, färderna 3",
    "fi": "matka, retki, ajo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v288",
    "sv": "en följd, följden, följder, följderna 3",
    "fi": "seuraamus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v289",
    "sv": "en förbindelse, -n, -r, -rna 4",
    "fi": "yhteys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v290",
    "sv": "en fördom, fördomen, fördomar, fördomarna 2",
    "fi": "ennakkoluulo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v291",
    "sv": "en föreläsning, -en, -ar, -arna 2",
    "fi": "luento, esitelmä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v292",
    "sv": "ett föredrag, -et, -, -en 5",
    "fi": "esitelmä, luento",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v293",
    "sv": "en förfining, -en, -ar, -arna 2",
    "fi": "hienostuneisuus, sivistyneisyys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v294",
    "sv": "en förhoppning, -en, -ar, -arna 2",
    "fi": "toive, toivo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v295",
    "sv": "en förkylning, -en, -ar, -arna 2",
    "fi": "flunssa, vilustuminen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v296",
    "sv": "en förläggare, -n, -, -na 5",
    "fi": "kustantaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v297",
    "sv": "en förmyndare, -n, -, -na 5",
    "fi": "huoltaja, holhooja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v298",
    "sv": "en förmåga, förmågan, förmågor, förmågorna 1",
    "fi": "kyky, taito",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v299",
    "sv": "en förmån, förmånen, förmåner, förmånerna 3",
    "fi": "etu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v300",
    "sv": "en förort, förorten, förorter, förorterna 3",
    "fi": "lähiö, esikaupunki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v301",
    "sv": "en förvaring, -en, -ar, -arna 2",
    "fi": "säilytys, varasto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v302",
    "sv": "en förvirring, -en, -ar, -arna 2",
    "fi": "hämmennys, sekaannus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v303",
    "sv": "en förväntning, -en, -ar, -arna 2",
    "fi": "odotus, toive",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v304",
    "sv": "en gemenskap, -en, -er, -erna 3",
    "fi": "yhteisyys, yhteisöllisyys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v305",
    "sv": "en genväg, genvägen, genvägar, genvägarna 2",
    "fi": "oikotie",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v306",
    "sv": "en givare, -n, -, -na 5",
    "fi": "lahjoittaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v307",
    "sv": "en grej, grejen, grejer, grejerna 3",
    "fi": "tavara, juttu, asia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v308",
    "sv": "en grundskola, -n, -or, -orna 1",
    "fi": "peruskoulu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v309",
    "sv": "en grupphandledare, -n, -, -na 5",
    "fi": "ryhmänohjaaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v310",
    "sv": "en gryta, grytan, grytor, grytorna 1",
    "fi": "pata, kattila, muhennos",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v311",
    "sv": "en gräns, gränsen, gränser, gränserna 3",
    "fi": "raja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v312",
    "sv": "en gurka, gurkan, gurkor, gurkorna 1",
    "fi": "kurkku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v313",
    "sv": "en gymnasieskola, -n, -or, -orna 1",
    "fi": "lukio",
    "note": "riikinruotsi",
    "kind": "word"
  },
  {
    "id": "v314",
    "sv": "en gymnasist, -en, -er, -erna 3",
    "fi": "lukiolainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v315",
    "sv": "en gymnasieelev, -en, -er, -erna 3",
    "fi": "lukiolainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v316",
    "sv": "en gång för alla",
    "fi": "kerta kaikkiaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v317",
    "sv": "en gåva, gåvan, gåvor, gåvorna 1",
    "fi": "lahja, kyky",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v318",
    "sv": "en halsduk, -en, -ar, -arna 2",
    "fi": "kaulaliina",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v319",
    "sv": "en halvbror, -brodern, -bröder, -bröderna",
    "fi": "velipuoli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v320",
    "sv": "en halvsyster, -systern, -systrar, -systrarna 1",
    "fi": "siskopuoli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v321",
    "sv": "en halvtimme",
    "fi": "puoli tuntia",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v322",
    "sv": "ett halvt kilo",
    "fi": "puoli kiloa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v323",
    "sv": "en hatt, hatten, hattar, hattarna 2",
    "fi": "hattu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v324",
    "sv": "en hederssak, -en, -er, -erna 3",
    "fi": "kunnia-asia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v325",
    "sv": "en hel del",
    "fi": "paljon",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v326",
    "sv": "en helt vanlig finländare",
    "fi": "aivan tavallinen suomalainen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v327",
    "sv": "en hitlåt, -en, -ar, -arna 2",
    "fi": "hittibiisi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v328",
    "sv": "en hjälte, hjälten, hjältar, hjältarna 2",
    "fi": "sankari",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v329",
    "sv": "en hobby, hobbyn, hobbyer, hobbyerna 3",
    "fi": "harrastus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v330",
    "sv": "en hudkräm, -en, -er, -erna 3",
    "fi": "ihovoide",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v331",
    "sv": "en huvudsak, -en, -er, -erna 3",
    "fi": "pääasia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v332",
    "sv": "en hyresgäst, -en, -er, -erna 3",
    "fi": "vuokralainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v333",
    "sv": "en håltimme, -n, -ar, -arna 2",
    "fi": "hyppytunti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v334",
    "sv": "en hälft, -en, -er, -erna 3",
    "fi": "puolikas, puolet",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v335",
    "sv": "en högtid, -en, -er, -erna 3",
    "fi": "juhla, pyhäpäivä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v336",
    "sv": "en höjd, höjden, höjder, höjderna 3",
    "fi": "korkeus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v337",
    "sv": "en iakttagelse, -n, -r, -rna 4",
    "fi": "havainto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v338",
    "sv": "en identitet, -en, -er, -erna 3",
    "fi": "identiteetti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v339",
    "sv": "en idrottsgren, -en, -ar, -arna 2",
    "fi": "urheilulaji",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v340",
    "sv": "en influerare, -n, -, -na 5",
    "fi": "somevaikuttaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v341",
    "sv": "en inkomst, -en, -er, -erna 3",
    "fi": "ansio, tulot",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v342",
    "sv": "en insikt, -en, -er, -erna 3",
    "fi": "tieto, oivallus, tietoisuus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v343",
    "sv": "en inställning, -en, -ar, -arna 2",
    "fi": "asenne, suhtautuminen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v344",
    "sv": "en insändare, -n, -, -na 5",
    "fi": "yleisönosastokirjoitus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v345",
    "sv": "en internetuppkoppling, -en, -ar, -arna 2",
    "fi": "internetyhteys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v346",
    "sv": "en jacka, jackan, jackor, jackorna 1",
    "fi": "takki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v347",
    "sv": "en jordgubbe, jordgubben, jordgubbar, jordgubbarna 2",
    "fi": "mansikka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v348",
    "sv": "en journalist, journalisten, journalister, journalisterna 3",
    "fi": "toimittaja, journalisti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v349",
    "sv": "en jurist, juristen, jurister, juristerna 3",
    "fi": "juristi, lakimies",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v350",
    "sv": "en jämställdhet, -en",
    "fi": "tasa-arvo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v351",
    "sv": "en jämlikhet, -en",
    "fi": "yhdenvertaisuus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v352",
    "sv": "en jämförelse, -n, -r, -rna 4",
    "fi": "vertailu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v353",
    "sv": "en kaka, kakan, kakor, kakorna 1",
    "fi": "kakku, leivonnainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v354",
    "sv": "en kampanj, -en, -er, -erna 3",
    "fi": "kampanja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v355",
    "sv": "en kanal, kanalen, kanaler, kanalerna 3",
    "fi": "kanava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v356",
    "sv": "en kandidat, kandidaten, kandidater, kandidaterna 3",
    "fi": "kandidaatti, ehdokas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v357",
    "sv": "en kappa, kappan, kappor, kapporna 1",
    "fi": "päällystakki, viitta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v358",
    "sv": "en karriär, -en, -er, -erna 3",
    "fi": "ura",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v359",
    "sv": "en kassörska, -n, -or, -orna 1",
    "fi": "kassanhoitaja (nainen)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v360",
    "sv": "en katt, katten, katter, katterna 3",
    "fi": "kissa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v361",
    "sv": "en kavaj, kavajen, kavajer, kavajerna 3",
    "fi": "pikkutakki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v362",
    "sv": "en keps, kepsen, kepsar, kepsarna 2",
    "fi": "lippis, lippalakki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v363",
    "sv": "en kille, killen, killar, killarna 2",
    "fi": "poika, kaveri, tyyppi",
    "note": "puhekielinen",
    "kind": "word"
  },
  {
    "id": "v364",
    "sv": "en kjol, kjolen, kjolar, kjolarna 2",
    "fi": "hame",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v365",
    "sv": "en klass, klassen, klasser, klasserna 3",
    "fi": "luokka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v366",
    "sv": "en klasskamrat, -en, -er, -erna 3",
    "fi": "luokkatoveri",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v367",
    "sv": "en klänning, -en, -ar, -arna 2",
    "fi": "mekko, leninki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v368",
    "sv": "en komedi, -n, -er, -erna 3",
    "fi": "komedia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v369",
    "sv": "en kommentar, -en, -er, -erna 3",
    "fi": "kommentti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v370",
    "sv": "en kommunikation, -en, -er, -erna 3",
    "fi": "viestintä, kommunikointi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v371",
    "sv": "en kompis, kompisen, kompisar, kompisarna 2",
    "fi": "kaveri, kamut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v372",
    "sv": "en konsert, konserten, konserter, konserterna 3",
    "fi": "konsertti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v373",
    "sv": "en konsult, konsulten, konsulter, konsulterna 3",
    "fi": "konsultti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v374",
    "sv": "en kontakt, kontakten, kontakter, kontakterna 3",
    "fi": "kontakti, yhteys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v375",
    "sv": "en kontrast, kontrasten, kontraster, kontrasterna 3",
    "fi": "kontrasti, vastakohta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v376",
    "sv": "en kontroll, kontrollen, kontroller, kontrollerna 3",
    "fi": "kontrolli, tarkastus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v377",
    "sv": "en kopia, kopian, kopior, kopiorna 1",
    "fi": "kopio",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v378",
    "sv": "en kostym, kostymen, kostymer, kostymerna 3",
    "fi": "puku, miesten puku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v379",
    "sv": "en kritik, kritiken, kritiker, kritikerna 3",
    "fi": "kritiikki, arvostelu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v380",
    "sv": "en kultur, kulturen, kulturer, kulturerna 3",
    "fi": "kulttuuri",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v381",
    "sv": "en kund, kunden, kunder, kunderna 3",
    "fi": "asiakas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v382",
    "sv": "en kurs, kursen, kurser, kurserna 3",
    "fi": "kurssi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v383",
    "sv": "en kväll, kvällen, kvällar, kvällarna 2",
    "fi": "ilta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v384",
    "sv": "en kvinna, kvinnan, kvinnor, kvinnorna 1",
    "fi": "nainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v385",
    "sv": "en känsla, känslan, känslor, känslorna 1",
    "fi": "tunne, aavistus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v386",
    "sv": "en köpare, -n, -, -na 5",
    "fi": "ostaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v387",
    "sv": "en ledare, -n, -, -na 5",
    "fi": "johtaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v388",
    "sv": "en ledig dag",
    "fi": "vapaapäivä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v389",
    "sv": "en ledtråd, -en, -ar, -arna 2",
    "fi": "johtolanka, vihje",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v390",
    "sv": "en lektion, lektionen, lektioner, lektionerna 3",
    "fi": "oppitunti, opetus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v391",
    "sv": "en livsstil, -en, -ar, -arna 2",
    "fi": "elämäntyyli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v392",
    "sv": "en lokal, lokalen, lokaler, lokalerna 3",
    "fi": "toimitila, huoneisto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v393",
    "sv": "en lön, lönen, löner, lönerna 3",
    "fi": "palkka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v394",
    "sv": "en löneförhöjning, -en, -ar, -arna 2",
    "fi": "palkankorotus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v395",
    "sv": "en lösning, -en, -ar, -arna 2",
    "fi": "ratkaisu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v396",
    "sv": "en låda, lådan, lådor, lådorna 1",
    "fi": "laatikko, rasian",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v397",
    "sv": "en lägenhet, -en, -er, -erna 3",
    "fi": "asunto, huoneisto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v398",
    "sv": "en läkare, -n, -, -na 5",
    "fi": "lääkäri",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v399",
    "sv": "en lärare, -n, -, -na 5",
    "fi": "opettaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v400",
    "sv": "en lördag, -en, -ar, -arna 2",
    "fi": "lauantai",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v401",
    "sv": "en makt, makten, makter, makterna 3",
    "fi": "valta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v402",
    "sv": "en man, mannen, män, männen",
    "fi": "mies",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v403",
    "sv": "en marknad, -en, -er, -erna 3",
    "fi": "markkina, tori",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v404",
    "sv": "en medborgare, -n, -, -na 5",
    "fi": "kansalainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v405",
    "sv": "en medlem, medlemmen, medlemmar, medlemmarna 2",
    "fi": "jäsen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v406",
    "sv": "en meningsmotståndare, -n, -, -na 5",
    "fi": "eri mieltä oleva, vastustaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v407",
    "sv": "en mentalitet, -en, -er, -erna 3",
    "fi": "mentaliteetti, ajattelutapa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v408",
    "sv": "en metod, metoden, metoder, metoderna 3",
    "fi": "menetelmä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v409",
    "sv": "en miljon, -en, -er, -erna 3",
    "fi": "miljoona",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v410",
    "sv": "en miljonär, -en, -er, -erna 3",
    "fi": "miljonääri",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v411",
    "sv": "en minskning, -en, -ar, -arna 2",
    "fi": "väheneminen, pieneneminen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v412",
    "sv": "en minut, minuten, minuter, minuterna 3",
    "fi": "minuutti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v413",
    "sv": "en misstanke, -n, -r, -rna 4",
    "fi": "epäilys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v414",
    "sv": "en modebloggare, -n, -, -na 5",
    "fi": "muotibloggaaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v415",
    "sv": "en modell, modellen, modeller, modellerna 3",
    "fi": "malli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v416",
    "sv": "en morbror, morbrodern, morbröder, morbröderna",
    "fi": "eno",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v417",
    "sv": "en moster, mostern, mostrar, mostrarna 1",
    "fi": "täti (äidin sisar)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v418",
    "sv": "en motivering, -en, -ar, -arna 2",
    "fi": "perustelu, motivaatio",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v419",
    "sv": "en motpart, -en, -er, -erna 3",
    "fi": "vastapuoli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v420",
    "sv": "en motsats, -en, -er, -erna 3",
    "fi": "vastakohta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v421",
    "sv": "en motståndare, -n, -, -na 5",
    "fi": "vastustaja, kilpailija",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v422",
    "sv": "en målgrupp, -en, -er, -erna 3",
    "fi": "kohderyhmä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v423",
    "sv": "en måltid, -en, -er, -erna 3",
    "fi": "ateria",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v424",
    "sv": "en månad, månaden, månader, månaderna 3",
    "fi": "kuukausi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v425",
    "sv": "en måndag, -en, -ar, -arna 2",
    "fi": "maanantai",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v426",
    "sv": "en märkesvara, -n, -or, -orna 1",
    "fi": "merkkituote",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v427",
    "sv": "en mössa, mössan, mössor, mössorna 1",
    "fi": "pipo, myssy",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v428",
    "sv": "en möjlighet, -en, -er, -erna 3",
    "fi": "mahdollisuus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v429",
    "sv": "en nackdel, -en, -ar, -arna 2",
    "fi": "haitta, varjopuoli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v430",
    "sv": "en nation, -en, -er, -erna 3",
    "fi": "kansakunta, valtio",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v431",
    "sv": "en norm, normen, normer, normerna 3",
    "fi": "normi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v432",
    "sv": "en nutid, -en, -er, -erna 3",
    "fi": "nykyaika",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v433",
    "sv": "en nyhet, -en, -er, -erna 3",
    "fi": "uutinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v434",
    "sv": "en närvaro, -n",
    "fi": "läsnäolo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v435",
    "sv": "en nödvändighet, -en, -er, -erna 3",
    "fi": "välttämättömyys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v436",
    "sv": "en och annan",
    "fi": "yksi ja toinen, silloin tällöin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v437",
    "sv": "en okej lösning",
    "fi": "ihan ok ratkaisu",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v438",
    "sv": "en omgivning, -en, -ar, -arna 2",
    "fi": "ympäristö, lähiympäristö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v439",
    "sv": "en omständighet, -en, -er, -erna 3",
    "fi": "seikka, olosuhde, asianhaara",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v440",
    "sv": "en omsorg, -en, -er, -erna 3",
    "fi": "huolenpito, hoiva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v441",
    "sv": "en ond cirkel, onda cirkeln, onda cirklar, onda cirklarna 2",
    "fi": "noidankehä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v442",
    "sv": "en opinion, -en, -er, -erna 3",
    "fi": "mielipide, yleinen mielipide",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v443",
    "sv": "en ordvits, -en, -ar, -arna 2",
    "fi": "sanaleikki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v444",
    "sv": "en organisation, -en, -er, -erna 3",
    "fi": "organisaatio, järjestö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v445",
    "sv": "en orsak, orsaken, orsaker, orsakerna 3",
    "fi": "syy, aihe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v446",
    "sv": "en ort, orten, orter, orterna 3",
    "fi": "paikkakunta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v447",
    "sv": "en otrygghet, -en, -er, -erna 3",
    "fi": "turvattomuus, epävarmuus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v448",
    "sv": "en panel, panelen, paneler, panelerna 3",
    "fi": "paneeli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v449",
    "sv": "en paroll, parollen, paroller, parollerna 3",
    "fi": "tunnuslause, iskulause",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v450",
    "sv": "en part, parten, parter, parterna 3",
    "fi": "osapuoli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v451",
    "sv": "en passagerare, -n, -, -na 5",
    "fi": "matkustaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v452",
    "sv": "en pendlarbiljett, -en, -er, -erna 3",
    "fi": "työmatkalippu, kausilippu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v453",
    "sv": "en period, perioden, perioder, perioderna 3",
    "fi": "jakso, kausi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v454",
    "sv": "en personal, -en",
    "fi": "henkilökunta, henkilöstö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v455",
    "sv": "en person, personen, personer, personerna 3",
    "fi": "henkilö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v456",
    "sv": "en personlighet, -en, -er, -erna 3",
    "fi": "persoonallisuus, persoona",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v457",
    "sv": "en personlighetsförändring, -en, -ar, -arna 2",
    "fi": "persoonallisuuden muutos",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v458",
    "sv": "en plan, planen, planer, planerna 3",
    "fi": "suunnitelma, taso",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v459",
    "sv": "en plats, platsen, platser, platserna 3",
    "fi": "paikka, sija",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v460",
    "sv": "en plånbok, -boken, -böcker, -böckerna",
    "fi": "lompakko",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v461",
    "sv": "en poäng, -en, -er, -erna 3",
    "fi": "piste, pointti, ydin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v462",
    "sv": "en prenumeration, -en, -er, -erna 3",
    "fi": "tilaus (esim. lehden)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v463",
    "sv": "en prestation, -en, -er, -erna 3",
    "fi": "suoritus, saavutus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v464",
    "sv": "en prinsessa, prinsessan, prinsessor, prinsessorna 1",
    "fi": "prinsessa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v465",
    "sv": "en prioritet, -en, -er, -erna 3",
    "fi": "prioriteetti, tärkeysjärjestys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v466",
    "sv": "en process, processen, processer, processerna 3",
    "fi": "prosessi, kulku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v467",
    "sv": "en produkt, produkten, produkter, produkterna 3",
    "fi": "tuote",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v468",
    "sv": "en profil, profilen, profiler, profilerna 3",
    "fi": "profiili",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v469",
    "sv": "en prognos, prognosen, prognoser, prognoserna 3",
    "fi": "ennuste",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v470",
    "sv": "en promotion, promotionen, promotioner, promotionerna 3",
    "fi": "promootio, ylentäminen, mainos",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v471",
    "sv": "en promenad, promenaden, promenader, promenaderna 3",
    "fi": "kävely, kävelylenkki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v472",
    "sv": "en protest, protesten, protester, protesterna 3",
    "fi": "protesti, vastalause",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v473",
    "sv": "en publik, publiken, publiker, publikerna 3",
    "fi": "yleisö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v474",
    "sv": "en påföljd, -en, -er, -erna 3",
    "fi": "seuraamus, rangaistus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v475",
    "sv": "en påminnelse, -n, -r, -rna 4",
    "fi": "muistutus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v476",
    "sv": "en ram, ramen, ramar, ramarna 2",
    "fi": "kehys, puitteet",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v477",
    "sv": "en rapport, rapporten, rapporter, rapporterna 3",
    "fi": "raportti, selonteko",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v478",
    "sv": "en reaktion, -en, -er, -erna 3",
    "fi": "reaktio",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v479",
    "sv": "en reklam, reklamen, reklamer, reklamerna 3",
    "fi": "mainos, mainonta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v480",
    "sv": "en relation, -en, -er, -erna 3",
    "fi": "suhde, yhteys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v481",
    "sv": "en renovering, -en, -ar, -arna 2",
    "fi": "remontti, kunnostus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v482",
    "sv": "en reportermicrofon",
    "fi": "reportterimikrofoni",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v483",
    "sv": "en resa, resan, resor, resorna 1",
    "fi": "matka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v484",
    "sv": "en resenär, -en, -er, -erna 3",
    "fi": "matkustaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v485",
    "sv": "en respekt, respekten",
    "fi": "kunnioitus, arvostus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v486",
    "sv": "en rest, resten, rester, resterna 3",
    "fi": "jäänne, tähteet",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v487",
    "sv": "en restaurang, -en, -er, -erna 3",
    "fi": "ravintola",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v488",
    "sv": "en resultatrapport, -en, -er, -erna 3",
    "fi": "tulosraportti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v489",
    "sv": "en retsamhet, -en",
    "fi": "ärtyisyys, pisteliäisyys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v490",
    "sv": "en revansch, -en, -er, -erna 3",
    "fi": "revanssi, hyvitys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v491",
    "sv": "en risk, risken, risker, riskerna 3",
    "fi": "riski, vaara",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v492",
    "sv": "en roll, rollen, roller, rollerna 3",
    "fi": "rooli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v493",
    "sv": "en romantisk komedi",
    "fi": "romanttinen komedia",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v494",
    "sv": "en rundtur, -en, -er, -erna 3",
    "fi": "kierros, kiertoajelu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v495",
    "sv": "en röst, rösten, röster, rösterna 3",
    "fi": "ääni, äänestysääni",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v496",
    "sv": "en röstning, -en, -ar, -arna 2",
    "fi": "äänestys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v497",
    "sv": "en satsning, -en, -ar, -arna 2",
    "fi": "panostus, satsaus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v498",
    "sv": "en sedan länge",
    "fi": "jo kauan sitten",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v499",
    "sv": "en serie, -n, -r, -rna 4",
    "fi": "sarja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v500",
    "sv": "en servering, -en, -ar, -arna 2",
    "fi": "tarjoilu, anniskelu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v501",
    "sv": "en sevärdhet, -en, -er, -erna 3",
    "fi": "nähtävyys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v502",
    "sv": "en signal, signalen, signaler, signalerna 3",
    "fi": "signaali, merkki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v503",
    "sv": "en situation, -en, -er, -erna 3",
    "fi": "tilanne",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v504",
    "sv": "en siffra, siffran, siffror, siffrorna 1",
    "fi": "numero, luku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v505",
    "sv": "en skada, skadan, skador, skadorna 1",
    "fi": "vahinko, vaurio, vamma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v506",
    "sv": "en skandal, skandalen, skandaler, skandalerna 3",
    "fi": "skandaali",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v507",
    "sv": "en skillnad, skillnaden, skillnader, skillnaderna 3",
    "fi": "ero, erotus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v508",
    "sv": "en skiva, skivan, skivor, skivorna 1",
    "fi": "levy, viipale",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v509",
    "sv": "en skjorta, skjortan, skjortor, skjortorna 1",
    "fi": "paita, kauluspaita",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v510",
    "sv": "en skola, skolan, skolor, skolarna 1",
    "fi": "koulu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v511",
    "sv": "en skolkamrat, -en, -er, -erna 3",
    "fi": "koulukaveri, luokkatoveri",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v512",
    "sv": "en skribent, skribenten, skribenter, skribenterna 3",
    "fi": "kirjoittaja, kolumnisti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v513",
    "sv": "en skuld, skulden, skulder, skulderna 3",
    "fi": "velka, syyllisyys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v514",
    "sv": "en slutsats, -en, -er, -erna 3",
    "fi": "johtopäätös",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v515",
    "sv": "en smak, smaken, smaker, smakerna 3",
    "fi": "maku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v516",
    "sv": "en social medier-strategi",
    "fi": "somestrategia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v517",
    "sv": "en socka, sockan, sockor, sockorna 1",
    "fi": "sukka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v518",
    "sv": "en soffa, soffan, soffor, sofforna 1",
    "fi": "sohva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v519",
    "sv": "en solstol, -en, -ar, -arna 2",
    "fi": "aurinkotuoli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v520",
    "sv": "en sommar, sommaren, somrar, somrarna 1",
    "fi": "kesä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v521",
    "sv": "en son, sonen, söner, sönerna",
    "fi": "poika (lapsi)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v522",
    "sv": "en sorts",
    "fi": "eräänlainen, jonkinlainen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v523",
    "sv": "en spaning, -en, -ar, -arna 2",
    "fi": "havainto, tiedustelu, etsintä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v524",
    "sv": "en specialitet, -en, -er, -erna 3",
    "fi": "erikoisuus, erikoisala",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v525",
    "sv": "en specialist, specialisten, specialister, specialisterna 3",
    "fi": "erikoislääkäri, asiantuntija",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v526",
    "sv": "en spelare, -n, -, -na 5",
    "fi": "pelaaja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v527",
    "sv": "en spänning, -en, -ar, -arna 2",
    "fi": "jännitys, jännite",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v528",
    "sv": "en stad, staden, städer, städerna",
    "fi": "kaupunki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v529",
    "sv": "en start, starten, starter, starterna 3",
    "fi": "alku, lähtö, käynnistys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v530",
    "sv": "en startpunkt, -en, -er, -erna 3",
    "fi": "lähtöpiste, alkupiste",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v531",
    "sv": "en stat, staten, stater, staterna 3",
    "fi": "valtio",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v532",
    "sv": "en statistik, statistiken",
    "fi": "tilasto, tilastotiede",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v533",
    "sv": "en status, statusen, statusar, statusarna 2",
    "fi": "status, asema, tila",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v534",
    "sv": "en stil, stilen, stilar, stilarna 2",
    "fi": "tyyli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v535",
    "sv": "en stor del",
    "fi": "suuri osa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v536",
    "sv": "en stor skillnad",
    "fi": "suuri ero",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v537",
    "sv": "en stor ökning",
    "fi": "suuri kasvu",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v538",
    "sv": "en storm, stormen, stormar, stormarna 2",
    "fi": "myrsky",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v539",
    "sv": "en strand, stranden, stränder, stränderna 3",
    "fi": "ranta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v540",
    "sv": "en strategi, -n, -er, -erna 3",
    "fi": "strategia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v541",
    "sv": "en sträcka, sträckan, sträckor, sträckorna 1",
    "fi": "matka, osuus, välimatka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v542",
    "sv": "en student, studenten, studenter, studenterna 3",
    "fi": "opiskelija, ylioppilas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v543",
    "sv": "en studie, -n, -r, -rna 4",
    "fi": "tutkimus, opinto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v544",
    "sv": "en stund, stunden, stunder, stunderna 3",
    "fi": "hetki, tuokio",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v545",
    "sv": "en svårighet, -en, -er, -erna 3",
    "fi": "vaikeus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v546",
    "sv": "en sysselsättning, -en, -ar, -arna 2",
    "fi": "työllisyys, puuha, askare",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v547",
    "sv": "en syster, systern, systrar, systrarna 1",
    "fi": "sisar, sisko",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v548",
    "sv": "en tröst",
    "fi": "lohtu, lohdutus, helpotus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v549",
    "sv": "trösta, tröstar, tröstade, tröstat",
    "fi": "lohduttaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v550",
    "sv": "en tumm, tummen, tummar, tummarna 2",
    "fi": "peukalo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v551",
    "sv": "en tvilling, -en, -ar, -arna 2",
    "fi": "kaksonen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v552",
    "sv": "en tårta, tårtan, tårtor, tårtorna 1",
    "fi": "(täyte)kakku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v553",
    "sv": "en täckjacka, -n, -or, -orna 1",
    "fi": "toppatakki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v554",
    "sv": "en tät buske",
    "fi": "tiheä pusikko",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v555",
    "sv": "en udde, udden, uddar, uddarna 2",
    "fi": "niemi, niemimaa, niemenkärki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v556",
    "sv": "en uppfattning, -en, -ar, -arna 2",
    "fi": "käsitys, mielipide",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v557",
    "sv": "en uppgift, -en, -er, -erna 3",
    "fi": "tehtävä, tieto (jostakin)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v558",
    "sv": "en uppoffring, -en, -ar, -arna 2",
    "fi": "uhraus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v559",
    "sv": "en uppsats, uppsatsen, uppsatser, uppsatserna 3",
    "fi": "tutkielma, kirjoitelma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v560",
    "sv": "en utbyteselev, -en, -er, -erna 3",
    "fi": "vaihto-oppilas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v561",
    "sv": "en utmaning, -en, -ar, -arna 2",
    "fi": "haaste",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v562",
    "sv": "en utredare, -n, -, -na 5",
    "fi": "selvittäjä, tutkija",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v563",
    "sv": "en utställning, -en, -ar, -arna 2",
    "fi": "näyttely, esittely, näytös",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v564",
    "sv": "en valborgsmässoafton, -en",
    "fi": "vapunaatto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v565",
    "sv": "en valborg, -en",
    "fi": "vappu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v566",
    "sv": "en vara, varan, varor, varorna 1",
    "fi": "tuote, tavara",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v567",
    "sv": "en varelse, -n, -r, -rna 4",
    "fi": "olento",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v568",
    "sv": "en vass och böjlig fiskkniv",
    "fi": "terävä ja taipuisa kalaveitsi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v569",
    "sv": "en vecka, veckan, veckor, veckorna 1",
    "fi": "viikko",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v570",
    "sv": "en vegoburgare, -n, -, -na 5",
    "fi": "vegehampurilainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v571",
    "sv": "en verksamhet, -en, -er, -erna 3",
    "fi": "toiminta, toimi, ala, toimiala",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v572",
    "sv": "en vidskepelse, -n, -r, -rna 4",
    "fi": "taikausko",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v573",
    "sv": "en vilopaus, -en, -er, -erna 3",
    "fi": "lepotauko",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v574",
    "sv": "en vinge, vingen, vingar, vingarna 2",
    "fi": "siipi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v575",
    "sv": "en vinst, vinsten, vinster, vinsterna 3",
    "fi": "voitto, hyöty",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v576",
    "sv": "en förlust, -en, -er, -erna 3",
    "fi": "häviö, tappio, menetys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v577",
    "sv": "en volontär, volontären, volontärer, volontärerna 3",
    "fi": "vapaaehtoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v578",
    "sv": "en våning, -en, -ar, -arna 2",
    "fi": "kerros, taso",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v579",
    "sv": "en vård, vården",
    "fi": "hoito, hoiva, huolenpito",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v580",
    "sv": "en välfärdsstat, -en, -er, -erna 3",
    "fi": "hyvinvointivaltio",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v581",
    "sv": "en välgörenhet, -en, -er, -erna 3",
    "fi": "hyväntekeväisyys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v582",
    "sv": "en vän, vännen, vänner, vännerna 3",
    "fi": "ystävä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v583",
    "sv": "en vändpunkt, -en, -er, -erna 3",
    "fi": "käännekohta, murros",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v584",
    "sv": "en värd, värden, värdar, värdarna 2",
    "fi": "isäntä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v585",
    "sv": "en värdinna, -n, -or, -orna 1",
    "fi": "emäntä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v586",
    "sv": "en värdfamilj, -en, -er, -erna 3",
    "fi": "isäntäperhe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v587",
    "sv": "en ylletröja, -n, -or, -orna 1",
    "fi": "villapaita",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v588",
    "sv": "en åklagare, -n, -, -na 5",
    "fi": "syyttäjä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v589",
    "sv": "en ålder, åldern, åldrar, åldrarna 2",
    "fi": "ikä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v590",
    "sv": "en åldersgräns, -en, -er, -erna 3",
    "fi": "ikäraja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v591",
    "sv": "en årstid, -en, -er, -erna 3",
    "fi": "vuodenaika",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v592",
    "sv": "en återförening, -en, -ar, -arna 2",
    "fi": "uudelleenyhdistyminen, jälleentapaaminen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v593",
    "sv": "en förening, -en, -ar, -arna 2",
    "fi": "yhdistys, yhteys, yhdistäminen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v594",
    "sv": "en åtgärd, -en, -er, -erna 3",
    "fi": "toimenpide",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v595",
    "sv": "en ägodel, -en, -ar, -arna 2",
    "fi": "tavara, omaisuus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v596",
    "sv": "en ärm, ärmen, ärmar, ärmarna 2",
    "fi": "hiha",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v597",
    "sv": "en övertygelse, -n, -r, -rna 4",
    "fi": "vakaumus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v598",
    "sv": "enbart",
    "fi": "ainoastaan, yksinomaan, pelkästään",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v599",
    "sv": "enda barnet",
    "fi": "ainoa lapsi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v600",
    "sv": "endast",
    "fi": "vain, ainoastaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v601",
    "sv": "energi, energin",
    "fi": "energia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v602",
    "sv": "enformighet, -en",
    "fi": "yksitoikkoisuus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v603",
    "sv": "enfärgad, enfärgat, enfärgade",
    "fi": "yksivärinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v604",
    "sv": "engelska, engelskan",
    "fi": "englannin kieli, englanti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v605",
    "sv": "enhetlig, -t, -a",
    "fi": "yhtenäinen, ehjä, yhdenmukainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v606",
    "sv": "enkom",
    "fi": "erityisesti, nimenomaisesti, nimenomaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v607",
    "sv": "ensam, -t, -ma",
    "fi": "yksin, yksinäinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v608",
    "sv": "ensamhet, -en",
    "fi": "yksinäisyys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v609",
    "sv": "enstaka (tpm)",
    "fi": "yksittäinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v610",
    "sv": "erfara, erfar, erfor, erfarit",
    "fi": "kokea",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v611",
    "sv": "erfaren, erfaret, erfarna",
    "fi": "kokenut, taitava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v612",
    "sv": "erövra sakta terräng",
    "fi": "vallata vähitellen alaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v613",
    "sv": "erövra, erövrar, erövrade, erövrat",
    "fi": "valloittaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v614",
    "sv": "ett (klädes)plagg, -et, -, -en 5",
    "fi": "vaatekappale",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v615",
    "sv": "ett alster, alstret, alster, alstren 5",
    "fi": "tuote, teos",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v616",
    "sv": "ett alternativ, alternativet, alternativ, alternativen 5",
    "fi": "vaihtoehto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v617",
    "sv": "ett andetag, -et, -, -en 5",
    "fi": "hengenveto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v618",
    "sv": "ett anlag, -et, -, -en 5",
    "fi": "taipumus, kyky",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v619",
    "sv": "ett ansvar, -et",
    "fi": "vastuu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v620",
    "sv": "ett arv, arvet, arv, arven 5",
    "fi": "perintö, perinne",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v621",
    "sv": "ett avsnitt, -et, -, -en 5",
    "fi": "jakso",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v622",
    "sv": "ett avtal, -et, -, -en 5",
    "fi": "sopimus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v623",
    "sv": "avtala, avtalar, avtalade, avtalat",
    "fi": "sopia, sitoutua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v624",
    "sv": "ett barn, -et, -, -en 5",
    "fi": "lapsi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v625",
    "sv": "ett begrepp, -et, -, -en 5",
    "fi": "käsite, käsitys, ymmärrys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v626",
    "sv": "ett behag, -et",
    "fi": "mieltymys, viehätys, huvi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v627",
    "sv": "göra något efter sitt behag",
    "fi": "tehdä jotakin mielensä mukaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v628",
    "sv": "ett bestick, -et, -, -en 5",
    "fi": "ruokailuväline(et)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v629",
    "sv": "ett beteende, -t, -n, -na 4",
    "fi": "käytös, käyttäytyminen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v630",
    "sv": "ett betyg, -et, -, -en 5",
    "fi": "arvosana, todistus",
    "note": "riikinruotsi",
    "kind": "word"
  },
  {
    "id": "v631",
    "sv": "ett bevis, -et, -, -en 5",
    "fi": "todiste",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v632",
    "sv": "ett bildkonstprogram, -programmet",
    "fi": "kuvataideohjelma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v633",
    "sv": "ett bistånd, -et",
    "fi": "apu, avustaminen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v634",
    "sv": "ett blad, -et, -, -en 5",
    "fi": "sanomalehti, sivu, kasvin lehti, terä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v635",
    "sv": "ett blåbär, -et, -, -en 5",
    "fi": "mustikka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v636",
    "sv": "ett bolag, -et, -, -en 5",
    "fi": "yhtiö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v637",
    "sv": "ett bostadsbidrag, -et, -, -en 5",
    "fi": "asumistuki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v638",
    "sv": "ett bränsle, -t, -n, -na 4",
    "fi": "polttoaine",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v639",
    "sv": "ett bröllop, -et, -, -en 5",
    "fi": "häät",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v640",
    "sv": "ett bälte, -t, -n, -na 4",
    "fi": "vyö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v641",
    "sv": "ett skärp, -et, -, -en 5",
    "fi": "vyö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v642",
    "sv": "ett dygn, -et, -, -en 5",
    "fi": "vuorokausi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v643",
    "sv": "ett däggdjur, -et, -, -en 5",
    "fi": "nisäkäs",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v644",
    "sv": "ett egnahemshus, -et, -, -en 5",
    "fi": "omakotitalo",
    "note": "suomenruotsi",
    "kind": "word"
  },
  {
    "id": "v645",
    "sv": "en villa, villan, villor, villorna 1",
    "fi": "omakotitalo, huvila",
    "note": "riikinruotsi",
    "kind": "word"
  },
  {
    "id": "v646",
    "sv": "ett radhus, -et, -, -en 5",
    "fi": "rivitalo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v647",
    "sv": "ett höghus, -et, -, -en 5",
    "fi": "kerrostalo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v648",
    "sv": "ett engagemang, -et, -, -en 5",
    "fi": "kiinnostus, panostus, omistautuminen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v649",
    "sv": "ett erbjudande, -t, -n, -na 4",
    "fi": "tarjous",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v650",
    "sv": "ett fartyg, -et, -, -en 5",
    "fi": "laiva, alus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v651",
    "sv": "ett fel, -et, -, -en 5",
    "fi": "virhe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v652",
    "sv": "ett fingeravtryck, -et, -, -en 5",
    "fi": "sormenjälki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v653",
    "sv": "ett foster, fostret, foster, fostren 5",
    "fi": "sikiö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v654",
    "sv": "ett fåtal, -et",
    "fi": "vähemmistö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v655",
    "sv": "ett föremål, -et, -, -en 5",
    "fi": "esine, kohde, tavara",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v656",
    "sv": "ett förslag, -et, -, -en 5",
    "fi": "ehdotus, aloite",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v657",
    "sv": "ett genombrott, -et, -, -en 5",
    "fi": "läpimurto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v658",
    "sv": "ett golv, -et, -, -en 5",
    "fi": "lattia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v659",
    "sv": "ett grannland, -landet, -länder, -länderna 3",
    "fi": "naapurimaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v660",
    "sv": "ett guld, guldet",
    "fi": "kulta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v661",
    "sv": "gyllene (tpm)",
    "fi": "kultainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v662",
    "sv": "ett gymnasium, gymnasiet, gymnasier, gymnasierna 3",
    "fi": "lukio",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v663",
    "sv": "ett hallon, -et, -, -en 5",
    "fi": "vadelma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v664",
    "sv": "ett hemland, -landet, -länder, -länderna 3",
    "fi": "kotimaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v665",
    "sv": "ett inflytande, -t, -n, -na 4",
    "fi": "vaikutus(valta)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v666",
    "sv": "ett inlägg, -et, -, -en 5",
    "fi": "kannanotto, postaus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v667",
    "sv": "ett instrument, instrumentet, instrument, instrumenten 5",
    "fi": "soitin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v668",
    "sv": "ett instrument, instrumentet, instrument, instrumenten",
    "fi": "soitin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v669",
    "sv": "ett intresse, intresset, intressen, intressena",
    "fi": "harrastus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v670",
    "sv": "ett intresse, -t, -n, -na",
    "fi": "harrastus (i)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v671",
    "sv": "ett intryck",
    "fi": "vaikutus, vaikutelma, vaikute, käsitys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v672",
    "sv": "ett inträdesprov",
    "fi": "pääsykoe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v673",
    "sv": "ett jordskalv, jordskalvet, jordskalv, jordskalven 5",
    "fi": "maanjäristys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v674",
    "sv": "en jordbävning, -en, -ar, -arna 2",
    "fi": "maanjäristys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v675",
    "sv": "ett klädesplagg",
    "fi": "vaatekappale",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v676",
    "sv": "ett knep, knepet, knep, knepen 5",
    "fi": "temppu, niksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v677",
    "sv": "ett konto, -t, -n, -na",
    "fi": "tili",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v678",
    "sv": "ett krav",
    "fi": "vaatimus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v679",
    "sv": "ett krav, kravet, krav, kraven 5",
    "fi": "vaatimus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v680",
    "sv": "ett kuvert",
    "fi": "kirjekuori",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v681",
    "sv": "ett lag, -et, -, -en",
    "fi": "joukkue",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v682",
    "sv": "ett land, landet, länder, länderna 3",
    "fi": "maa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v683",
    "sv": "ett land, landet, länder, länderna",
    "fi": "maa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v684",
    "sv": "ett lantbruk, lantbruket",
    "fi": "maanviljely, maatalous",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v685",
    "sv": "ett ekolantbruk, -et",
    "fi": "ekologinen maanviljely",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v686",
    "sv": "ett liv, livet, liv, liven",
    "fi": "elämä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v687",
    "sv": "ett livsmedel",
    "fi": "elintarvike",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v688",
    "sv": "ett läge",
    "fi": "sijainti, paikka, tilanne, olosuhteet",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v689",
    "sv": "ett läsår, -et, -, -en",
    "fi": "lukuvuosi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v690",
    "sv": "ett löfte",
    "fi": "lupaus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v691",
    "sv": "ett lösenord",
    "fi": "salasana",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v692",
    "sv": "ett lösenord, -et, -, -en 5",
    "fi": "salasana",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v693",
    "sv": "ett meddelande, -t, -n, -na 4",
    "fi": "viesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v694",
    "sv": "ett medieprogram, -programmet",
    "fi": "mediaohjelma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v695",
    "sv": "ett mellanmål, -målet, -mål, -målen 5",
    "fi": "välipala",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v696",
    "sv": "ett mellanmål",
    "fi": "välipala",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v697",
    "sv": "ett mellanmål, -et, -, -en 5",
    "fi": "välipala",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v698",
    "sv": "ett minne, minnet, minnen, minnena 4",
    "fi": "muisto, muisti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v699",
    "sv": "ett missförstånd",
    "fi": "väärinkäsitys, -ymmärrys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v700",
    "sv": "ett misstag",
    "fi": "virhe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v701",
    "sv": "ett misstag, misstaget, misstag, misstagen",
    "fi": "virhe, erehdys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v702",
    "sv": "ett missöde",
    "fi": "vahinko, onnettomuus, vaurio",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v703",
    "sv": "ett mjöl",
    "fi": "jauho(t)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v704",
    "sv": "ett modersmål, -et, -, -en",
    "fi": "äidinkieli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v705",
    "sv": "ett nyhetsflöde, -t, -n, -na 4",
    "fi": "uutisvirta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v706",
    "sv": "ett nyår, -et",
    "fi": "uusi vuosi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v707",
    "sv": "ett näringsliv",
    "fi": "elinkeinoelämä, talouselämä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v708",
    "sv": "ett nätverk, -et, -, -en",
    "fi": "verkosto, sosiaaliset suhteet",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v709",
    "sv": "ett offer, offret, offer, offren 5",
    "fi": "uhri",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v710",
    "sv": "en offert, offerten, offerter, offerterna 3",
    "fi": "tarjous",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v711",
    "sv": "ett omprov, -et, -, -en",
    "fi": "uusintakoe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v712",
    "sv": "ett par människor",
    "fi": "pari tai muutama ihminen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v713",
    "sv": "ett program, -met, -, -men 5",
    "fi": "ohjelma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v714",
    "sv": "ett program, programmet, program, programmen 5",
    "fi": "ohjelma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v715",
    "sv": "ett projekt, projektet, projekt, projekten 5",
    "fi": "projekti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v716",
    "sv": "ett prov, -et, -, -en 5",
    "fi": "koe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v717",
    "sv": "ett prov, provet, prov, proven",
    "fi": "koe",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v718",
    "sv": "ett resultat, resultatet, resultat, resultaten 5",
    "fi": "tulos",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v719",
    "sv": "ett råd, rådet, råd, råden 5",
    "fi": "neuvo, vihje",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v720",
    "sv": "ett samband",
    "fi": "yhteys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v721",
    "sv": "ett sammanhang",
    "fi": "asiayhteys, konteksti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v722",
    "sv": "ett sammanhang, -et, -, -en 5",
    "fi": "yhteys, tilanne",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v723",
    "sv": "ett samvete",
    "fi": "omatunto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v724",
    "sv": "ett självmord",
    "fi": "itsemurha",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v725",
    "sv": "ett skepp",
    "fi": "laiva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v726",
    "sv": "ett skolarbete, -arbetet, -arbeten, arbetena 4",
    "fi": "koulutyö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v727",
    "sv": "ett slutarbete, -arbetet, -arbeten, -arbetena 4",
    "fi": "päättötyö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v728",
    "sv": "ett smycke",
    "fi": "koru, koriste, aarre, koruesine",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v729",
    "sv": "ett spel, spelet, spel, spelen",
    "fi": "peli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v730",
    "sv": "ett språk, -et, -, -en 5",
    "fi": "kieli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v731",
    "sv": "ett spår",
    "fi": "jälki, raide",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v732",
    "sv": "ett steg, steget, steg, stegen 5",
    "fi": "askel",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v733",
    "sv": "ett straff",
    "fi": "tuomio, rangaistus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v734",
    "sv": "ett studieavsnitt, -et, -, -en",
    "fi": "opintojakso",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v735",
    "sv": "ett ställe",
    "fi": "paikka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v736",
    "sv": "ett syfte",
    "fi": "syy, tarkoitus, aie, tavoite, päämäärä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v737",
    "sv": "ett synsätt",
    "fi": "näkemys, katsomus, näkökanta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v738",
    "sv": "ett syskon, -et, -, -en 5",
    "fi": "sisarus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v739",
    "sv": "ett syskon, -et, -, -en",
    "fi": "sisarus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v740",
    "sv": "ett sätt, sättet, sätt, sätten",
    "fi": "tapa, keino",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v741",
    "sv": "ett tag",
    "fi": "hetki, jonkin aikaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v742",
    "sv": "ett tak",
    "fi": "katto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v743",
    "sv": "ett tecken, tecknet, tecken, tecknen",
    "fi": "tunnusmerkki, tuntomerkki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v744",
    "sv": "ett tillfälle att slappna av",
    "fi": "tilaisuus, hetki, mahdollisuus rentoutua",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v745",
    "sv": "ett tillstånd, -et, -, -en 5",
    "fi": "lupa, tila",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v746",
    "sv": "med föräldrarnas tillstånd",
    "fi": "vanhempien luvalla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v747",
    "sv": "ett tonår, -et",
    "fi": "teini-ikä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v748",
    "sv": "en tonåring, -en, -ar, -arna 2",
    "fi": "teini-ikäinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v749",
    "sv": "ett tryck, trycket",
    "fi": "paine",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v750",
    "sv": "högtryck",
    "fi": "korkeapaine",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v751",
    "sv": "ett tryggt samhälle",
    "fi": "turvallinen yhteiskunta",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v752",
    "sv": "ett tyg",
    "fi": "kangas, vaate",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v753",
    "sv": "ett undantag",
    "fi": "poikkeus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v754",
    "sv": "ett underverk, -et, -, -en 5",
    "fi": "ihme",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v755",
    "sv": "göra underverk för någon",
    "fi": "tehdä jollekulle ihmeitä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v756",
    "sv": "ett uppdrag",
    "fi": "tehtävä, toimeksianto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v757",
    "sv": "ett urval",
    "fi": "valikoima, valinta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v758",
    "sv": "ett utbud",
    "fi": "tarjonta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v759",
    "sv": "ett utrymme",
    "fi": "tila(a), sija, syvennys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v760",
    "sv": "ett varumärke",
    "fi": "tuotemerkki, tavaramerkki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v761",
    "sv": "ett veckoslut, -slutet, -slut, -sluten",
    "fi": "viikonloppu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v762",
    "sv": "ett verktyg",
    "fi": "väline, työkalu, työväline",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v763",
    "sv": "ett videoklipp, -et, -, -en 5",
    "fi": "videoklippi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v764",
    "sv": "ett vitsord, -et, -, -en 5",
    "fi": "arvosana",
    "note": "suomenruotsi",
    "kind": "word"
  },
  {
    "id": "v765",
    "sv": "ett välbefinnande",
    "fi": "hyvinvointi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v766",
    "sv": "ett år, året, år, åren",
    "fi": "vuosi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v767",
    "sv": "ett årtionde",
    "fi": "vuosikymmen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v768",
    "sv": "ett ägg, -et, -, -en 5",
    "fi": "kananmuna",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v769",
    "sv": "ett ägg, ägget, ägg, äggen 5",
    "fi": "kananmuna",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v770",
    "sv": "ett ändamål",
    "fi": "päämäärä, tarkoitus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v771",
    "sv": "ett äpple, -t, -n, -na 4",
    "fi": "omena",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v772",
    "sv": "ett önskemål",
    "fi": "toive",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v773",
    "sv": "falsk, - t, -a",
    "fi": "valheellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v774",
    "sv": "fatta beslut att göra något",
    "fi": "tehdä päätös tehdä jotakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v775",
    "sv": "favoritmat, -en",
    "fi": "lempiruoka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v776",
    "sv": "fet, -t, -a",
    "fi": "rasvainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v777",
    "sv": "fetma",
    "fi": "lihavuus, ylipaino",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v778",
    "sv": "filosofi",
    "fi": "filosofia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v779",
    "sv": "fin, fint, fina",
    "fi": "hieno",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v780",
    "sv": "finlandssvensk, -t, -a",
    "fi": "suomenruotsalainen (adj.)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v781",
    "sv": "finnas, finns, fanns, funnits",
    "fi": "olla olemassa",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v782",
    "sv": "finsk, -t, -a",
    "fi": "suomalainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v783",
    "sv": "finländsk, -t, -a",
    "fi": "suomalainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v784",
    "sv": "finska flaggan",
    "fi": "Suomen lippu",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v785",
    "sv": "finska som andraspråkn",
    "fi": "suomi toisena kielenä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v786",
    "sv": "finska, -n",
    "fi": "suomi, suomen kieli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v787",
    "sv": "fira, firar, firade, firat jul",
    "fi": "viettää joulua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v788",
    "sv": "fira, firar, firade, firat midsommar",
    "fi": "viettää juhannusta",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v789",
    "sv": "fira, firar, firade, firat påsk",
    "fi": "viettää pääsiäistä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v790",
    "sv": "fira, firar, firade, firat stort",
    "fi": "juhlia kunnolla",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v791",
    "sv": "fisk, -en",
    "fi": "kala",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v792",
    "sv": "fisk, fisken",
    "fi": "kala",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v793",
    "sv": "fiskart, -er",
    "fi": "kalalaji",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v794",
    "sv": "fjäll och vildmarker",
    "fi": "tuntureita ja erämaita",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v795",
    "sv": "fler",
    "fi": "enemmän, useita",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v796",
    "sv": "flitig",
    "fi": "ahkera, tunnollinen, huolellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v797",
    "sv": "flöda, flödar, flödade, flödat",
    "fi": "virrata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v798",
    "sv": "fotboll, -en",
    "fi": "jalkapallo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v799",
    "sv": "fotografera, fotograferar, fotograferade, fotograferat",
    "fi": "valokuvata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v800",
    "sv": "fota, fotar, fotade, fotat",
    "fi": "valokuvata",
    "note": "taivutus I; puhekielinen",
    "kind": "word"
  },
  {
    "id": "v801",
    "sv": "framför",
    "fi": "edessä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v802",
    "sv": "framgå, framgår, framgick, framgått",
    "fi": "ilmetä, selvitä",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v803",
    "sv": "framhäva, framhäver, framhävde, framhävt",
    "fi": "korostaa, painottaa, nostaa esille",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v804",
    "sv": "framkomma, framkommer, framkom, framkommit",
    "fi": "tulla esiin, ilmetä, käydä ilmi",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v805",
    "sv": "framstå som",
    "fi": "osoittautua joksikin, vaikuttaa joltakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v806",
    "sv": "framstående",
    "fi": "taitava, merkittävä, hieno, huomattava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v807",
    "sv": "framställa, framställer, framställde, framställt",
    "fi": "valmistaa, esittää, ilmestyä",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v808",
    "sv": "framträda, framträder, framträdde, framträtt",
    "fi": "ilmestyä, ilmetä, tulla näkyviin",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v809",
    "sv": "framträdande",
    "fi": "huomattava, näkyvä, tärkeä, merkittävä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v810",
    "sv": "framåt",
    "fi": "eteenpäin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v811",
    "sv": "franska",
    "fi": "ranska",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v812",
    "sv": "friidrott, -en",
    "fi": "yleisurheilu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v813",
    "sv": "friluftsliv, -et",
    "fi": "ulkoileminen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v814",
    "sv": "frisk, -t, -a",
    "fi": "terve",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v815",
    "sv": "frivillig",
    "fi": "vapaaehtoinen, valinnainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v816",
    "sv": "frodas, frodas, frodades, frodats",
    "fi": "viihtyä, kukoistaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v817",
    "sv": "frukost, -en",
    "fi": "aamiainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v818",
    "sv": "frukta, fruktar, fruktade, fruktat",
    "fi": "pelätä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v819",
    "sv": "jag fruktar det",
    "fi": "pelkään niin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v820",
    "sv": "fråga, frågar, frågade, frågat",
    "fi": "kysyä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v821",
    "sv": "från Helsingfors",
    "fi": "Helsingistä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v822",
    "sv": "från",
    "fi": "-sta, -stä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v823",
    "sv": "främja, främjar, främjade, främjat",
    "fi": "tukea, edistää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v824",
    "sv": "fuktig",
    "fi": "kostea",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v825",
    "sv": "ful, -t, -a",
    "fi": "ruma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v826",
    "sv": "fungera, fungerar, fungerade, fungerat",
    "fi": "toimia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v827",
    "sv": "fyra olika årstider",
    "fi": "neljä eri vuodenaikaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v828",
    "sv": "fysik",
    "fi": "fysiikka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v829",
    "sv": "få för sig att göra någonting",
    "fi": "saada idea / päähänsä tehdä jotakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v830",
    "sv": "få på köpet",
    "fi": "saada kaupan päälle",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v831",
    "sv": "få reda på (att)",
    "fi": "saada tietää (että)",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v832",
    "sv": "få reda på att",
    "fi": "saada tietää / selville että",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v833",
    "sv": "få slut på bensin",
    "fi": "loppua (esim. bensa)",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v834",
    "sv": "få sparken",
    "fi": "saada potkut",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v835",
    "sv": "få tag på någon",
    "fi": "tavoittaa joku henkilö",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v836",
    "sv": "få tillräckligt med något",
    "fi": "saada jotakin tarpeeksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v837",
    "sv": "få uppmärksamhet av någon",
    "fi": "saada huomiota joltakulta",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v838",
    "sv": "få ut mer av ngt",
    "fi": "saada jostakin enemmän irti",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v839",
    "sv": "få, får, fick, fått sömnproblem",
    "fi": "tulla uniongelmia",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v840",
    "sv": "få turister åker till Finland",
    "fi": "harvat turistit matkustavat suomeen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v841",
    "sv": "färre turister åker till Finland",
    "fi": "harvemmat turistit matkustavat suomeen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v842",
    "sv": "fånig",
    "fi": "hassu, hölmö, hullu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v843",
    "sv": "fängslande (tpm)",
    "fi": "kiehtova, koukuttava",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v844",
    "sv": "färggrann, färggrant, färggranna",
    "fi": "värikäs",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v845",
    "sv": "färsk, -t, -a",
    "fi": "tuore",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v846",
    "sv": "färsk, -t, -a",
    "fi": "tuore",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v847",
    "sv": "fästa uppmärksamhet vid något",
    "fi": "kiinnittää huomiota johonkin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v848",
    "sv": "fästa, fäster, fäste, fäst",
    "fi": "kiinnittää, liittää",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v849",
    "sv": "fästa uppmärksamhet",
    "fi": "kiinnittää huomiota",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v850",
    "sv": "föda, föder, födde, fött",
    "fi": "synnyttää",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v851",
    "sv": "födas, föds, föddes, fötts",
    "fi": "syntyä",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v852",
    "sv": "följa, följer, följde, följt modet",
    "fi": "seurata muotia",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v853",
    "sv": "följa, följer, följde, följt ngt",
    "fi": "seurata jtak",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v854",
    "sv": "följa, följer, följde, följt med sport",
    "fi": "seurata urheilua",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v855",
    "sv": "följaktligen",
    "fi": "näin ollen, täten, siten, siksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v856",
    "sv": "för att vara X",
    "fi": "ollakseen jtkn",
    "note": "lauseenvastike",
    "kind": "phrase"
  },
  {
    "id": "v857",
    "sv": "för att vinna",
    "fi": "voittaakseen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v858",
    "sv": "för lätta för mig",
    "fi": "liian helppoja minulle",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v859",
    "sv": "för",
    "fi": "liian, sillä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v860",
    "sv": "föra, för, förde, fört",
    "fi": "kuljettaa, viedä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v861",
    "sv": "förbereda, förbereder, förberedde, förberett",
    "fi": "valmistella, valmistaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v862",
    "sv": "förbli, -blir, -blev, -blivit",
    "fi": "jäädä, pysyä",
    "note": "verbi",
    "kind": "word"
  },
  {
    "id": "v863",
    "sv": "förbruka, förbrukar, förbrukade, förbrukat",
    "fi": "kuluttaa",
    "note": "verbi",
    "kind": "word"
  },
  {
    "id": "v864",
    "sv": "förbättra, förbättrar, förbättrade, förbättrat",
    "fi": "parantaa",
    "note": "verbi",
    "kind": "word"
  },
  {
    "id": "v865",
    "sv": "fördelaktig",
    "fi": "edullinen, hyödyllinen, suotuisa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v866",
    "sv": "fördelen med något",
    "fi": "etu, hyvä puoli jossakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v867",
    "sv": "nackdelen med något",
    "fi": "haitta, huono puoli jossakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v868",
    "sv": "förebygga, förebygger, förebyggde, förebyggt",
    "fi": "ennaltaehkäistä",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v869",
    "sv": "förena, förenar, förenade, förenat",
    "fi": "yhdistää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v870",
    "sv": "föreställa, föreställer, föreställde, föreställt",
    "fi": "esittää, kuvata",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v871",
    "sv": "föreställa sig, föreställer sig, föreställde sig, föreställt sig",
    "fi": "kuvitella",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v872",
    "sv": "förfalska, förfalskar, förfalskade, förfalskat",
    "fi": "väärentää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v873",
    "sv": "en förfalskning, -en, -ar, -arna 2",
    "fi": "väärennös",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v874",
    "sv": "förfina, förfinar, förfinade, förfinat",
    "fi": "kaunistaa, kehittää, jalostaa, hioa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v875",
    "sv": "förfinad",
    "fi": "hienostunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v876",
    "sv": "förgäves",
    "fi": "turhaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v877",
    "sv": "i onödan",
    "fi": "turhaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v878",
    "sv": "förhöra, förhör, förhörde, förhört",
    "fi": "kuulustella",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v879",
    "sv": "förklara, förklarar, förklarade, förklarat",
    "fi": "selittää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v880",
    "sv": "förlora fotfäste",
    "fi": "menettää jalansijaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v881",
    "sv": "förmedla, förmedlar, förmedlade, förmedlat",
    "fi": "välittää, toimittaa, jakaa, julkistaa, paljastaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v882",
    "sv": "förmånlig",
    "fi": "edullinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v883",
    "sv": "förneka, förnekar, förnekade, förnekat",
    "fi": "kieltää, kiistää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v884",
    "sv": "neka, nekar, nekade, nekat",
    "fi": "kieltää, kieltäytyä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v885",
    "sv": "vägra, vägrar, vägrade, vägrat",
    "fi": "kieltäytyä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v886",
    "sv": "förnya, förnyar, förnyade, förnyat",
    "fi": "uudistaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v887",
    "sv": "förra veckan",
    "fi": "viime viikolla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v888",
    "sv": "båda / bägge ",
    "fi": "molemmat",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v889",
    "sv": "hela dagen",
    "fi": "koko päivä(n)",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v890",
    "sv": "själv presidenten",
    "fi": "itse presidentti",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v891",
    "sv": "försiktigt",
    "fi": "varovaisesti, huolellisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v892",
    "sv": "varsamt",
    "fi": "varovaisesti, hellävaraisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v893",
    "sv": "första maj",
    "fi": "vappu",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v894",
    "sv": "förstående (tpm)",
    "fi": "ymmärtäväinen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v895",
    "sv": "förstöra, förstör, förstörde, förstört",
    "fi": "rikkoa, tuhota, hajottaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v896",
    "sv": "förstöras, förstörs, förstördes, förstörts",
    "fi": "rikkoutua, tuhoutua",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v897",
    "sv": "försvara, försvarar, försvarade, försvarat",
    "fi": "puolustaa, puolustella",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v898",
    "sv": "försvåra, försvårar, försvårade, försvårat",
    "fi": "vaikeuttaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v899",
    "sv": "försäkra, försäkrar, försäkrade, försäkrat",
    "fi": "vakuuttaa, varmistaa, varmistua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v900",
    "sv": "försöka, försöker, försökte, försökt",
    "fi": "yrittää",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v901",
    "sv": "försörja, försörjer, försörjde, försörjt (sig)",
    "fi": "elättää (itsensä)",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v902",
    "sv": "förtrycka, förtrycker, förtryckte, förtryckt",
    "fi": "sortaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v903",
    "sv": "ett förtryck, -et",
    "fi": "sorto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v904",
    "sv": "förtvina, förtvinar, förtvinade, förtvinat",
    "fi": "vähentyä, vähetä, huveta",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v905",
    "sv": "förtydliga, förtydligar, förtydligade, förtydligat",
    "fi": "selkeyttää, selventää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v906",
    "sv": "förverkliga, förverkligar, förverkligade, förverkligat",
    "fi": "toteuttaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v907",
    "sv": "förvränga, förvränger, förvrängde, förvrängt",
    "fi": "johtaa harhaan, vääristää, vääristellä, vääntää",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v908",
    "sv": "föråldras || föräldas",
    "fi": "vanhentua || jalostua, jalostetaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v909",
    "sv": "föräldrar, -na",
    "fi": "vanhemmat",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v910",
    "sv": "gammalmodig, -t, -a",
    "fi": "vanhanaikainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v911",
    "sv": "gammaldags (tpm)",
    "fi": "vanhanaikainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v912",
    "sv": "ganska",
    "fi": "melko",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v913",
    "sv": "ge sig",
    "fi": "antaa periksi, luovuttaa, antautua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v914",
    "sv": "ge, ger, gav, gettgivit",
    "fi": "antaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v915",
    "sv": "gemensam, -t, -ma",
    "fi": "yhteinen, yhteis-",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v916",
    "sv": "generad",
    "fi": "nolostunut, nolo, vaivautunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v917",
    "sv": "genomföra, -för, -förde, -fört",
    "fi": "toteuttaa, suorittaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v918",
    "sv": "genomtänka, genomtänker, genomtänkte, genomtänkt",
    "fi": "harkita kunnolla",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v919",
    "sv": "genomtänkt",
    "fi": "hyvin harkittu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v920",
    "sv": "geografi",
    "fi": "maantiede",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v921",
    "sv": "giftig, giftigt, giftiga",
    "fi": "myrkyllinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v922",
    "sv": "begåvad, begåvat, begåvade",
    "fi": "lahjakas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v923",
    "sv": "gilla, gillar, gillade, gillat att göra ngt på fritiden",
    "fi": "vapaa-ajalla",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v924",
    "sv": "gilla, gillar, gillade, gillat ngtngn",
    "fi": "pitää jstak / jksta, tykätä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v925",
    "sv": "gilla, gillar, gillade, gillat",
    "fi": "pitää, tykätä jstak",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v926",
    "sv": "given, givet, givna",
    "fi": "kiistaton, tietty, sovittu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v927",
    "sv": "glad, glatt, glada",
    "fi": "iloinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v928",
    "sv": "glass, -en",
    "fi": "jäätelö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v929",
    "sv": "god, gott, goda",
    "fi": "hyvä, hyvänmakuinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v930",
    "sv": "godis, godiset",
    "fi": "karkki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v931",
    "sv": "godkänd, -t, -da",
    "fi": "hyväksytty",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v932",
    "sv": "godkänna, godkänner, godkände, godkänt",
    "fi": "hyväksyä",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v933",
    "sv": "godta, godtar, godtog, godtagit",
    "fi": "hyväksyä",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v934",
    "sv": "googla, googlar, googlade, googlat",
    "fi": "googlettaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v935",
    "sv": "gratis utbildning",
    "fi": "ilmainen koulutus",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v936",
    "sv": "gratis",
    "fi": "ilmainen, maksuton",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v937",
    "sv": "gravad fisk",
    "fi": "graavikala",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v938",
    "sv": "greppa, greppar, greppade, greppat",
    "fi": "tarttua johonkin",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v939",
    "sv": "grov",
    "fi": "törkeä, karkea, kömpelö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v940",
    "sv": "grå, -tt, -a",
    "fi": "harmaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v941",
    "sv": "grädde, -n",
    "fi": "kerma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v942",
    "sv": "gräva, gräver, grävde, grävt",
    "fi": "kaivaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v943",
    "sv": "grön, -t, -a",
    "fi": "vihreä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v944",
    "sv": "grönsaker, grönsakerna",
    "fi": "vihannekset, kasvikset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v945",
    "sv": "gröt, -en",
    "fi": "puuro",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v946",
    "sv": "gul, -t, -a",
    "fi": "keltainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v947",
    "sv": "gymnastik",
    "fi": "liikunta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v948",
    "sv": "gynna, -r (miljövänligare bilar)",
    "fi": "suosia (luontoystävällisempiä autoja)",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v949",
    "sv": "gynnsam, -t, -ma",
    "fi": "suotuisa, edullinen, myönteinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v950",
    "sv": "ogynnsam, -t, -ma",
    "fi": "epäsuotuisa, epäedullinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v951",
    "sv": "gå första året ipå gymnasiet",
    "fi": "käydä 1. vuotta lukiota",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v952",
    "sv": "gå ipå gymnasiet",
    "fi": "käydä lukiota",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v953",
    "sv": "gå till läkaren",
    "fi": "mennä lääkäriin",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v954",
    "sv": "gå till skolsköterskan [",
    "fi": "mennä kouluterveydenhoitajalle",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v955",
    "sv": "gå upp i vikt",
    "fi": "lihoa",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v956",
    "sv": "gå iväg på några sekunder",
    "fi": "mennä pois muutamassa sekunnissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v957",
    "sv": "gå på bio",
    "fi": "käydä elokuvissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v958",
    "sv": "gå på konserter",
    "fi": "käydä konserteissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v959",
    "sv": "gå på spelningar",
    "fi": "käydä keikoilla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v960",
    "sv": "gå rakt på sak",
    "fi": "mennä suoraan asiaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v961",
    "sv": "gå snett",
    "fi": "mennä pieleen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v962",
    "sv": "sned, snett, sneda",
    "fi": "vino, kalteva, kiero",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v963",
    "sv": "gå ut genom fönstret",
    "fi": "mennä ulos ikkunasta",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v964",
    "sv": "gå ut och fika",
    "fi": "käydä kahvilla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v965",
    "sv": "gå ut och shoppa",
    "fi": "käydä ostoksilla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v966",
    "sv": "gå ut och äta",
    "fi": "käydä syömässä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v967",
    "sv": "gå, går, gick, gått i skola",
    "fi": "käydä koulua",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v968",
    "sv": "gå, går, gick, gått i skola(n)",
    "fi": "käydä koulua",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v969",
    "sv": "gå, går, gick, gått ner i vikt",
    "fi": "laihtua",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v970",
    "sv": "gå, går, gick, gått på danslektioner",
    "fi": "käydä tanssitunneilla",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v971",
    "sv": "gå, går, gick, gått på gruppträning",
    "fi": "käydä ryhmäliikuntatunneilla",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v972",
    "sv": "gå, går, gick, gått på gym",
    "fi": "käydä kuntosalilla",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v973",
    "sv": "gå, går, gick, gått på gymnasiet",
    "fi": "käydä lukiota",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v974",
    "sv": "gå, går, gick, gått på ishockeymatcher",
    "fi": "käydä jääkiekko-otteluissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v975",
    "sv": "gå, går, gick, gått på lågstadiet",
    "fi": "käydä alakoulua",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v976",
    "sv": "gå, går, gick, gått på promenad",
    "fi": "käydä kävelyllä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v977",
    "sv": "gång på gång",
    "fi": "yhä uudelleen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v978",
    "sv": "går andra året på gymnasiet",
    "fi": "käy toista vuotta lukiota",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v979",
    "sv": "gälla, gäller, gällde, gällt",
    "fi": "koskea jotakin / jotakuta (angå) olla voimassa täytyy",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v980",
    "sv": "gärna",
    "fi": "mielellään",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v981",
    "sv": "gömma, -eren gömma, -or",
    "fi": "piilottaa, piiloutua, kätkeä / piilopaikka, kätkö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v982",
    "sv": "göra bort sig",
    "fi": "nolata itsensä, mokata",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v983",
    "sv": "göra vinst",
    "fi": "tehdä voittoa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v984",
    "sv": "göra, gör, gjorde, gjort videor",
    "fi": "tehdä videoita",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v985",
    "sv": "ha framgång",
    "fi": "menestyä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v986",
    "sv": "vara framgångsrik, -t, -a",
    "fi": "olla menestyksekäs",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v987",
    "sv": "ha blå(a) ögon",
    "fi": "olla siniset silmät",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v988",
    "sv": "ha bruna ögon",
    "fi": "olla ruskeat silmät",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v989",
    "sv": "ha ekologiskt hållbara matvanor",
    "fi": "olla ekologisesti kestävät ruokailutottumukset",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v990",
    "sv": "ha feber",
    "fi": "olla kuumetta",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v991",
    "sv": "ha gemensamt",
    "fi": "olla yhteistä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v992",
    "sv": "ha glasögon",
    "fi": "olla silmälasit",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v993",
    "sv": "ha grå(a) ögon",
    "fi": "olla harmaat silmät",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v994",
    "sv": "ha gröna ögon",
    "fi": "olla vihreät silmät",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v995",
    "sv": "ha hosta",
    "fi": "olla yskää",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v996",
    "sv": "ha huvudvärk",
    "fi": "olla päänsärkyä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v997",
    "sv": "ha kort hår",
    "fi": "olla lyhyet hiukset",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v998",
    "sv": "ha liten mun",
    "fi": "olla pieni suu",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v999",
    "sv": "ha liten näsa",
    "fi": "olla pieni nenä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1000",
    "sv": "ha ljust hår",
    "fi": "olla vaaleat hiukset",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1001",
    "sv": "ha lockigt hår",
    "fi": "olla kiharat hiukset",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1002",
    "sv": "ha långt hår",
    "fi": "olla pitkät hiukset",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1003",
    "sv": "ha mustasch",
    "fi": "olla viikset",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1004",
    "sv": "ha mörkt hår",
    "fi": "olla tummat hiukset",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1005",
    "sv": "ha ngt på sig",
    "fi": "olla jtk päällä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1006",
    "sv": "ha ont i halsen",
    "fi": "olla kurkku kipeä / vatsa kipeä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1007",
    "sv": "ha ont i magen",
    "fi": "olla vatsa kipeä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1008",
    "sv": "ha runda kinder",
    "fi": "olla pyöreät posket",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1009",
    "sv": "ha runt ansikte",
    "fi": "olla pyöreät kasvot",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1010",
    "sv": "ha rött hår",
    "fi": "olla punaiset hiukset",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1011",
    "sv": "ha skägg",
    "fi": "olla parta",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1012",
    "sv": "ha smalt ansikte",
    "fi": "olla kapeat kasvot",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1013",
    "sv": "ha snuva",
    "fi": "olla nuhaa",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1014",
    "sv": "ha stor mun",
    "fi": "olla suuri suu",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1015",
    "sv": "ha stor näsa",
    "fi": "olla suuri nenä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1016",
    "sv": "ha sömnproblem",
    "fi": "olla uniongelmia",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1017",
    "sv": "ha tandvärk",
    "fi": "olla hammassärkyä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1018",
    "sv": "ha träning",
    "fi": "olla harjoitukset, treenit",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1019",
    "sv": "ha mage att göra något",
    "fi": "olla sisua / uskaltaa tehdä jotain",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1020",
    "sv": "ha råd med ngtatt göra ngt",
    "fi": "olla varaa johonkin / tehdä jotakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1021",
    "sv": "ha sönder",
    "fi": "rikkoa, hajottaa",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1022",
    "sv": "gå sönder",
    "fi": "mennä rikki, hajota",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1023",
    "sv": "ha, har, hade, haft gemensamt",
    "fi": "olla yhteistä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1024",
    "sv": "ha, har, hade, haft bråttom",
    "fi": "olla kiire",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1025",
    "sv": "ha, har, hade, haft koll på ngt",
    "fi": "olla perillä jstak",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1026",
    "sv": "ha, har, hade, haft",
    "fi": "olla, omistaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1027",
    "sv": "halv två kvart i fyra tio över fem",
    "fi": "puoli kaksi varttia vaille neljä kymmenen yli viisi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1028",
    "sv": "han har för vana att komma för sent",
    "fi": "hänellä on tapana tulla liian myöhään",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1029",
    "sv": "hon har gjort sitt yttersta för mig",
    "fi": "hän on tehnyt äärimmäisen paljon / kaikkensa minun hyväkseni",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1030",
    "sv": "han kom hit för att träffa dig",
    "fi": "hän tuli tänne tavatakseen sinut",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1031",
    "sv": "han kommer rakt mot oss",
    "fi": "hän tulee suoraan meitä kohti",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1032",
    "sv": "hen kopplar av genom att läsa spännande böcker",
    "fi": "hän rentoutuu lukemalla jännittäviä kirjoja",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1033",
    "sv": "han vantrivs på sitt nya jobb",
    "fi": "hän viihtyy huonosti uudessa työssään",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1034",
    "sv": "hon åkte till skolan utan att äta frukost",
    "fi": "hän meni kouluun syömättä aamupalaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1035",
    "sv": "hon är inte anträffbar",
    "fi": "hän ei ole tavoitettavissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1036",
    "sv": "vara på väg",
    "fi": "olla matkalla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1037",
    "sv": "han är på väg att hitta det",
    "fi": "hän on löytämäisillään sen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1038",
    "sv": "handskas med något",
    "fi": "käsitellä jtkin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1039",
    "sv": "hantera, hanterar, hanterade, hanterat",
    "fi": "käsitellä, kohdella",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1040",
    "sv": "hav och skärgård",
    "fi": "meri ja saaristo",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1041",
    "sv": "hela mitt liv",
    "fi": "koko elämäni",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1042",
    "sv": "hela tiden",
    "fi": "koko ajan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1043",
    "sv": "hela världen",
    "fi": "koko maailma",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1044",
    "sv": "hela året",
    "fi": "koko vuoden",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1045",
    "sv": "helst",
    "fi": "mieluiten",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1046",
    "sv": "helt enkelt",
    "fi": "yksinkertaisesti",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1047",
    "sv": "helt och hållet",
    "fi": "kokonaan, täysin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1048",
    "sv": "hemlighålla",
    "fi": "pitää salassa / omana tietona, piilottaa tieto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1049",
    "sv": "hemma",
    "fi": "kotona",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1050",
    "sv": "hennes",
    "fi": "hänen (nainen)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1051",
    "sv": "historia",
    "fi": "historia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1052",
    "sv": "hjälpa, hjälper, hjälpte, hjälpt",
    "fi": "auttaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1053",
    "sv": "hjälpa, hjälper, hjälpte, hjälpt mot ngt",
    "fi": "auttaa jtak vastaan",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1054",
    "sv": "hjälpsam, -t, -ma",
    "fi": "auttavainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1055",
    "sv": "Hon ser bra ut.",
    "fi": "Hän näyttää hyvältä.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1056",
    "sv": "hon",
    "fi": "hän (nainen)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1057",
    "sv": "hoppa, hoppar, hoppade, hoppat över ngt",
    "fi": "jättää väliin, hypätä yli",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1058",
    "sv": "hos hennes familj",
    "fi": "hänen perheensä luona",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1059",
    "sv": "humoristisk, -t, -a",
    "fi": "huumorintajuinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1060",
    "sv": "hungrig, -t, -a",
    "fi": "nälkäinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1061",
    "sv": "Hur långt är det dit? Det är en mil dit.",
    "fi": "Kuinka pitkä sinne on? Sinne on 10 km.",
    "note": "1 mil = 10 km",
    "kind": "phrase"
  },
  {
    "id": "v1062",
    "sv": "hur mycket blir det?",
    "fi": "paljonko se tekee / maksaa?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1063",
    "sv": "hur mycket",
    "fi": "kuinka paljon",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1064",
    "sv": "Hur mår du?",
    "fi": "Kuinka voit?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1065",
    "sv": "Hur är det med dig?",
    "fi": "Miten sinulla menee?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1066",
    "sv": "Hur är läget?",
    "fi": "Miten menee?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1067",
    "sv": "Hur har du det?",
    "fi": "Miten sinulla menee?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1068",
    "sv": "hur",
    "fi": "miten, kuinka, millainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1069",
    "sv": "hurdan, hurdant, hurdana",
    "fi": "millainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1070",
    "sv": "hygglig",
    "fi": "mukava, kohtuullinen, kiva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1071",
    "sv": "Hyvinvointi",
    "fi": "Välbefinnande",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1072",
    "sv": "hålla med någon",
    "fi": "olla samaa mieltä jonkun kanssa, yhtyä toisen mielipiteeseen, kannattaa toisen mielipidettä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1073",
    "sv": "hålla reda på",
    "fi": "pitää silmällä, seurata",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1074",
    "sv": "hålla på med något",
    "fi": "puuhata jotakin, harrastaa jotakin",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1075",
    "sv": "hålla, håller, höll, hållit på med ngt",
    "fi": "harrastaa jtak, puuhata jtak",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1076",
    "sv": "hånfull",
    "fi": "halveksiva, ylimielinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1077",
    "sv": "häkta, häktar, häktade, häktat",
    "fi": "vangita",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1078",
    "sv": "hälften av eleverna",
    "fi": "puolet oppilaista",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1079",
    "sv": "hälsokunskap",
    "fi": "terveystieto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1080",
    "sv": "hälsosam, -t, -ma",
    "fi": "terveellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1081",
    "sv": "nyttig, -t, -a",
    "fi": "terveellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1082",
    "sv": "hälsosamt",
    "fi": "terveellisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1083",
    "sv": "hämnas, hämnas, hämnades, hämnats på ngn",
    "fi": "kostaa jollekulle",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1084",
    "sv": "hänga, hänger, hängde, hängt med kompisar",
    "fi": "olla kavereiden kanssa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1085",
    "sv": "hänga på sociala medier",
    "fi": "somettaa, olla sosiaalisessa mediassa",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1086",
    "sv": "hänga på nätet",
    "fi": "olla netissä",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1087",
    "sv": "vara på nätet",
    "fi": "olla netissä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1088",
    "sv": "hänvisa till (någonstans)",
    "fi": "viitata johonkin, (neuvoa jonnekin)",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1089",
    "sv": "häpnad",
    "fi": "tyrmistys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1090",
    "sv": "härlig, härligt, härliga",
    "fi": "ihana",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1091",
    "sv": "härma, härmar, härmade, härmat",
    "fi": "jäljitellä, apinoida, matkia",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1092",
    "sv": "härstamma från",
    "fi": "olla peräisin jostakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1093",
    "sv": "hävda, hävdar, hävdade, hävdat",
    "fi": "väittää, ylläpitää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1094",
    "sv": "hävda att...",
    "fi": "väittää, että...",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1095",
    "sv": "hög, högt, höga",
    "fi": "korkea",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1096",
    "sv": "högljudd, högljutt, högljudda",
    "fi": "kovaääninen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1097",
    "sv": "höga förväntningar på oss",
    "fi": "korkeat odotukset meidän suhteen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1098",
    "sv": "höja, höjer, höjde, höjt priserna",
    "fi": "nostaa hintoja",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1099",
    "sv": "sänka, sänker, sänkte, sänkt priserna",
    "fi": "laskea hintoja",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1100",
    "sv": "höra hemma någonstans",
    "fi": "kuulua jonnekin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1101",
    "sv": "höra hemma på scenen",
    "fi": "kuulua lavalle",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1102",
    "sv": "höstfärger",
    "fi": "ruska",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1103",
    "sv": "i början",
    "fi": "alussa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1104",
    "sv": "i Dalarna",
    "fi": "Taalainmaalla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1105",
    "sv": "i dess helhet",
    "fi": "kokonaisuudessaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1106",
    "sv": "i form av något",
    "fi": "jossain muodossa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1107",
    "sv": "i god tid",
    "fi": "hyvissä ajoin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1108",
    "sv": "i hela världen",
    "fi": "koko maailmassa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1109",
    "sv": "i jämförelse med ngt",
    "fi": "johonkin verrattuna tai: jämfört med ngt",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1110",
    "sv": "i läsordningen",
    "fi": "lukujärjestyksessä",
    "note": "suomenruotsi",
    "kind": "phrase"
  },
  {
    "id": "v1111",
    "sv": "i morse",
    "fi": "tänä aamuna",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1112",
    "sv": "i går",
    "fi": "eilen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1113",
    "sv": "i förrgår",
    "fi": "toissapäivänä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1114",
    "sv": "i somras",
    "fi": "viime kesänä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1115",
    "sv": "i julas",
    "fi": "viime jouluna",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1116",
    "sv": "i fjol",
    "fi": "viime vuonna",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1117",
    "sv": "i och med någonting",
    "fi": "jonkin myötä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1118",
    "sv": "i samråd med någon",
    "fi": "yksissä tuumin, yhteisvoimin, yhdessä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1119",
    "sv": "i skolan",
    "fi": "koulussa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1120",
    "sv": "i skuggan av någon / något",
    "fi": "jonkun / jonkin varjossa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1121",
    "sv": "skugga, skuggar, skuggade, skuggat",
    "fi": "varjostaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1122",
    "sv": "i stället",
    "fi": "sen sijaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1123",
    "sv": "i Sverige",
    "fi": "Ruotsissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1124",
    "sv": "i sällskap med någon",
    "fi": "jonkun seurassa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1125",
    "sv": "i tid",
    "fi": "ajoissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1126",
    "sv": "i värsta fall",
    "fi": "huonoimmassa tapauksessa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1127",
    "sv": "i bästa fall",
    "fi": "parhaassa tapauksessa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1128",
    "sv": "i",
    "fi": "-ssa, -ssä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1129",
    "sv": "i / på gymnasiet",
    "fi": "lukiossa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1130",
    "sv": "ibland",
    "fi": "joskus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1131",
    "sv": "idrott, idrotten",
    "fi": "urheilu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1132",
    "sv": "idrotta, idrottar, idrottade, idrottat",
    "fi": "urheilla",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1133",
    "sv": "sporta, sportar, sportade, sportat",
    "fi": "urheilla",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1134",
    "sv": "ifrågasätta (ep.)",
    "fi": "kyseenalaistaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1135",
    "sv": "imponerande",
    "fi": "vaikuttava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1136",
    "sv": "inblandad",
    "fi": "sekaantunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1137",
    "sv": "inflytelserik",
    "fi": "vaikutusvaltainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1138",
    "sv": "inför",
    "fi": "ennen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1139",
    "sv": "ingen, inget, inga",
    "fi": "ei kukaan, ei mitään",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1140",
    "sv": "ingenting krånglar",
    "fi": "mikään ei reistaile, kaikki toimii",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1141",
    "sv": "inget speciellt knep för det",
    "fi": "ei mitään erityistä niksiä siihen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1142",
    "sv": "Inget vidare.",
    "fi": "Eipä kummempia.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1143",
    "sv": "ingå, ingår, ingick, ingått",
    "fi": "kuulua johonkin, sisältyä jhkin",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1144",
    "sv": "inhemsk, -t, -a",
    "fi": "kotimainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1145",
    "sv": "innebandy, innebandyn",
    "fi": "salibandy, sähly",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1146",
    "sv": "innebära, innebär, innebar, inneburit",
    "fi": "sisältää, tarkoittaa, merkitä",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1147",
    "sv": "innehållsrik",
    "fi": "kattava, sisältöpitoinen, laaja, kokonaisvaltainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1148",
    "sv": "inreda, indreder, inredde, inrett ett rum",
    "fi": "sisustaa / kalustaa huone",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1149",
    "sv": "inredning, inredningen",
    "fi": "sisustus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1150",
    "sv": "inrikesnyheter, -na",
    "fi": "kotimaan uutiset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1151",
    "sv": "insjukna, insjuknar, insjuknade, insjuknat",
    "fi": "sairastua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1152",
    "sv": "inspela, inspelar, inspelade, inspelat",
    "fi": "äänittää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1153",
    "sv": "inte alls",
    "fi": "ei ollenkaan, ei lainkaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1154",
    "sv": "inte ens",
    "fi": "ei edes",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1155",
    "sv": "inte heller",
    "fi": "ei myöskään",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1156",
    "sv": "inte längre",
    "fi": "ei enää",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1157",
    "sv": "Inte så bra.",
    "fi": "Ei niin hyvin.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1158",
    "sv": "intressant, -, -a",
    "fi": "mielenkiintoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1159",
    "sv": "intressera, intresserar, intresserade, intresserat",
    "fi": "kiinnostaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1160",
    "sv": "inträffa, inträffar, inträffade, inträffat",
    "fi": "sattua, tapahtua, kohdata, osua, käydä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1161",
    "sv": "inverka, inverkar, inverkade, inverkat på något",
    "fi": "vaikuttaa johonkin",
    "note": "på-prepositio",
    "kind": "phrase"
  },
  {
    "id": "v1162",
    "sv": "påverka, påverkar, påverkade, påverkat något",
    "fi": "vaikuttaa johonkin",
    "note": "ei prepositiota",
    "kind": "phrase"
  },
  {
    "id": "v1163",
    "sv": "inåtvänd, -vänt, -vända",
    "fi": "sisäänpäin kääntynyt, sulkeutunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1165",
    "sv": "irriterad, irriterat, irriterade",
    "fi": "ärsyyntynyt, ärtynyt",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1166",
    "sv": "italienska",
    "fi": "italia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1167",
    "sv": "iögonfallande",
    "fi": "silmäänpistävä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1168",
    "sv": "jag brukar inte tänka",
    "fi": "minulla ei ole tapana ajatella",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1169",
    "sv": "jag dricker varken kaffe eller te",
    "fi": "en juo kahvia enkä teetä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1170",
    "sv": "jag duger till ingenting",
    "fi": "en kelpaa mihinkään",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1171",
    "sv": "jag har en likadan tröja som du",
    "fi": "minulla on samanlainen paita kuin sinulla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1172",
    "sv": "jag har en fråga till",
    "fi": "minulla on vielä yksi kysymys",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1173",
    "sv": "jag har inte hört något från honom sedan dess",
    "fi": "en ole kuullut hänestä sen jälkeen / siitä lähtien",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1174",
    "sv": "Jag håller på med fotografering.",
    "fi": "Harrastan valokuvausta. (h)",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1175",
    "sv": "jag kan inte tacka nog",
    "fi": "en voi kiittää kylliksi, tarpeeksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1176",
    "sv": "jag klarar på egen hand",
    "fi": "selviän omin päin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1177",
    "sv": "jag låter bli att göra det",
    "fi": "jätän sen tekemättä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1178",
    "sv": "Jag mår bra.",
    "fi": "Voin hyvin.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1179",
    "sv": "Jag mår dåligt.",
    "fi": "Voin huonosti.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1180",
    "sv": "jag ska hyra en etta eller en liten tvåa",
    "fi": "aion vuokrata joko yksiön tai pienen kaksion",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1181",
    "sv": "Jag sysslar med fotografering.",
    "fi": "Harrastan valokuvausta.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1182",
    "sv": "jag tyckte det var roligt",
    "fi": "minusta se oli hauskaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1183",
    "sv": "jag väger 65 kilo",
    "fi": "painan 65 kiloa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1184",
    "sv": "jag är inte bara bra på det utan också på musik",
    "fi": "en ole hyvä vain siinä vaan myös musiikissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1185",
    "sv": "jag är inte van vid att stiga upp tidigt på morgonen",
    "fi": "en ole tottunut nousemaan ylös aikaisin aamulla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1186",
    "sv": "Jag är lite sjuk.",
    "fi": "Olen vähän kipeä.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1187",
    "sv": "Jag är släkt med ...",
    "fi": "Olen sukua...",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1188",
    "sv": "jobba, jobbar, jobbade, jobbat",
    "fi": "työskennellä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1189",
    "sv": "jobba, jobbar, jobbade, jobbbat",
    "fi": "työskennellä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1190",
    "sv": "jogga, joggar, joggade, joggat",
    "fi": "lenkkeillä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1191",
    "sv": "joggingbyxor, -na",
    "fi": "verkkarit",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1192",
    "sv": "ju fler kockar desto sämre soppa",
    "fi": "mitä useampi kokki sitä huonompi soppa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1193",
    "sv": "juice, -n",
    "fi": "tuoremehu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1195",
    "sv": "just",
    "fi": "juuri",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1196",
    "sv": "jämfört med något",
    "fi": "johonkin verrattuna",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1197",
    "sv": "jämlikhet",
    "fi": "tasa-arvo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1198",
    "sv": "jämna ut",
    "fi": "tasoittaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1199",
    "sv": "jämställdhet mellan könen",
    "fi": "sukupuolten välinen tasa-arvo",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1200",
    "sv": "kaffe, -t",
    "fi": "kahvi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1201",
    "sv": "kakao, -n",
    "fi": "kaakao",
    "note": "suomenruotsi",
    "kind": "word"
  },
  {
    "id": "v1202",
    "sv": "kanske",
    "fi": "ehkä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1203",
    "sv": "karelsk stek",
    "fi": "karjalanpaisti",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1204",
    "sv": "karelska piroger och äggsmör",
    "fi": "karjalanpiirakat ja munavoi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1205",
    "sv": "kemi",
    "fi": "kemia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1206",
    "sv": "kinesiska",
    "fi": "kiina",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1207",
    "sv": "klaga, klagar, klagade, klagat",
    "fi": "valittaa, inistä, nurista",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1208",
    "sv": "klara, klarar, klarade, klarat sig med ngt",
    "fi": "selviytyä, suoriutua jonkin kanssa",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1209",
    "sv": "klimatsmart, -smart, -smarta",
    "fi": "ilmastotietoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1210",
    "sv": "klä sig i ngt",
    "fi": "pukeutua jhk",
    "note": "taivutus III",
    "kind": "phrase"
  },
  {
    "id": "v1211",
    "sv": "klä, klär, klädde, klätt på sig",
    "fi": "pukea päälleen, pukeutua",
    "note": "taivutus III",
    "kind": "phrase"
  },
  {
    "id": "v1212",
    "sv": "kläder, kläderna",
    "fi": "vaatteet",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1213",
    "sv": "klättra, klättrar, klättrade, klättrat",
    "fi": "kiivetä, kohota, nousta",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1214",
    "sv": "kodning, -en",
    "fi": "koodaus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1215",
    "sv": "kokt, kokt, kokta",
    "fi": "keitetty",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1216",
    "sv": "komma med bestämda steg",
    "fi": "tulla määrätietoisesti (päättäväisin askelin)",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1217",
    "sv": "komma till",
    "fi": "valmistua, syntyä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1218",
    "sv": "komma, kommer, kom, kommit",
    "fi": "tulla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1219",
    "sv": "kommentera, kommenterar, kommenterade, kommenterat",
    "fi": "kommentoida",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1220",
    "sv": "kommunicera, kommunicerar, kommunicerade, kommunicerat visuellt",
    "fi": "kommunikoida, viestiä visuaalisesti",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1221",
    "sv": "koncentrera, koncentrerar, koncentrerade, koncentrerat sig på ngt",
    "fi": "keskittyä jhk",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1222",
    "sv": "kondition, konditionen",
    "fi": "kunto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1223",
    "sv": "konkurrera, konkurrerar, konkurrerade, konkurrerat",
    "fi": "kilpailla",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1224",
    "sv": "en konkurrent, -en, -er, -erna 3",
    "fi": "kilpailija",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1225",
    "sv": "konstatera, konstaterar, konstaterade, konstaterat",
    "fi": "todeta",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1226",
    "sv": "konstgjord",
    "fi": "keinotekoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1227",
    "sv": "koppla av, kopplar av, kopplade av, kopplat av",
    "fi": "rentoutua",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1228",
    "sv": "slappna av, slappnar av, slappnade av, slappnat av",
    "fi": "rentoutua",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1229",
    "sv": "kort lärokurs i matematik",
    "fi": "lyhyt matikka",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1230",
    "sv": "korv, -en",
    "fi": "makkara",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1231",
    "sv": "kryddad, kryddat, kryddade",
    "fi": "mausteinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1232",
    "sv": "krympa, krymper, krympte, krympt",
    "fi": "kutistaa, supistaa / kutistua, supistua",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1233",
    "sv": "krympa statens roll",
    "fi": "supistaa valtion roolia",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1234",
    "sv": "krångla, krånglar, krånglade, krånglat",
    "fi": "reistailla, juonitella, riidellä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1235",
    "sv": "krånglig",
    "fi": "ikävä, hankala, reistaileva, vaivalloinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1236",
    "sv": "kräsen, kräset, kräsna",
    "fi": "nirso, valikoiva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1237",
    "sv": "kräva, kräver, krävde, krävt",
    "fi": "vaatia",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1238",
    "sv": "kura ihop sig",
    "fi": "käpertyä, olla kumarassa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1239",
    "sv": "huka sig",
    "fi": "kyyristyä, olla kumarassa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1240",
    "sv": "kvällsmat, -en",
    "fi": "iltapala",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1241",
    "sv": "kyckling, -en",
    "fi": "kana, broileri",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1242",
    "sv": "kyckling, kycklingen",
    "fi": "kana, broileri",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1243",
    "sv": "kåldolmar, -na",
    "fi": "kaalikääryleet",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1244",
    "sv": "källkritisk, -t, -a",
    "fi": "lähdekriittinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1245",
    "sv": "kämpa, kämpar, kämpade, kämpat",
    "fi": "taistella, tsempata",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1246",
    "sv": "känna, känner, kände, känt sig stress / ad, -at, -ade",
    "fi": "tuntea itsensä stressaantuneeksi",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1247",
    "sv": "känna, känner, kände, känt sig trött, -, -a",
    "fi": "tuntea itsensä väsyneeksi",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1248",
    "sv": "känd, känt, kända",
    "fi": "tunnettu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1249",
    "sv": "känna, känner, kännde, kännt sig utanför",
    "fi": "tuntea itsensä ulkopuoliseksi",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1250",
    "sv": "känna på sig",
    "fi": "tuntea, aavistaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1251",
    "sv": "känna, känner, kände, känt",
    "fi": "tuntea",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1252",
    "sv": "kännas, känns, kändes, känts",
    "fi": "tuntua",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1253",
    "sv": "kännetecknande för",
    "fi": "tunnusomaista, tyypillistä jollekin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1254",
    "sv": "känslomässig",
    "fi": "tunneperäinen, tunteenomainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1255",
    "sv": "kär, kärt, kära",
    "fi": "rakas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1256",
    "sv": "kött, -et",
    "fi": "liha",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1257",
    "sv": "kött, köttet",
    "fi": "liha",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1258",
    "sv": "Köttbullar, sushi eller vegoburgare?",
    "fi": "Lihapullia, sushia vai vegehampurilaisia?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1259",
    "sv": "köttfärs, -en",
    "fi": "jauheliha",
    "note": "riikinruotsi",
    "kind": "word"
  },
  {
    "id": "v1260",
    "sv": "ladda upp, laddar upp, laddade upp, laddat upp",
    "fi": "ladata (jonnekin)",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1261",
    "sv": "ladda ner, laddar ner, laddade ner, laddat ner",
    "fi": "ladata (jostakin)",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1262",
    "sv": "laga, lagar, lagade, lagat mat",
    "fi": "laittaa ruokaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1263",
    "sv": "lagom (tpm)",
    "fi": "kohtuullinen, sopiva",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1264",
    "sv": "lagra, lagrar, lagrade, lagrat",
    "fi": "varastoida, säilyttää, tallettaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1265",
    "sv": "laxsoppa, -n",
    "fi": "lohikeitto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1266",
    "sv": "le -> leende",
    "fi": "hymyillä -> hymyillen",
    "note": "partisiippi I (-ende)",
    "kind": "phrase"
  },
  {
    "id": "v1267",
    "sv": "gå -> gående",
    "fi": "kävellä -> kävellen",
    "note": "partisiippi I (-ende)",
    "kind": "phrase"
  },
  {
    "id": "v1268",
    "sv": "stråla -> strålande",
    "fi": "loistaa -> loistavasti",
    "note": "partisiippi I (-ende)",
    "kind": "phrase"
  },
  {
    "id": "v1269",
    "sv": "ledsen, -et, -na",
    "fi": "surullinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1270",
    "sv": "ledsen, ledset, ledsna",
    "fi": "surullinen, murheellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1271",
    "sv": "bröd, bakelser och spannmålsprodukter",
    "fi": "leipää, leivonnaisia ja viljatuotteita",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1272",
    "sv": "leta, letar, letade, letat",
    "fi": "etsiä, hakea",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1273",
    "sv": "leverlåda, -n",
    "fi": "maksalaatikko",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1274",
    "sv": "kött, fisk och kyckling",
    "fi": "liha, kala ja kana",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1275",
    "sv": "likasinnad, -t, -e",
    "fi": "samanhenkinen, samanmielinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1276",
    "sv": "liknande",
    "fi": "samantapainen, vastaava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1277",
    "sv": "lila (tpm)",
    "fi": "violetti",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1278",
    "sv": "lindrig, -t, -a",
    "fi": "lievä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1279",
    "sv": "lita, litar, litade, litat på ngn",
    "fi": "luottaa jhk",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1280",
    "sv": "lite",
    "fi": "hieman, vähän",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1281",
    "sv": "liten, litet, lilla, små",
    "fi": "pieni",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1282",
    "sv": "livsåskådningskunskap",
    "fi": "elämäkatsomustieto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1283",
    "sv": "ljusa sommarnätter",
    "fi": "valoisat kesäyöt",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1284",
    "sv": "ljusblå, -tt, -a",
    "fi": "vaaleansininen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1285",
    "sv": "lunch, -en",
    "fi": "lounas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1286",
    "sv": "Luonto",
    "fi": "Natur",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1287",
    "sv": "lura, lurar, lurade, lurat",
    "fi": "huijata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1288",
    "sv": "lura på någon",
    "fi": "väijyä jotakuta",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1289",
    "sv": "lustig",
    "fi": "kiva, hauska, huvittava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1290",
    "sv": "luta, -r mot",
    "fi": "kallistua jtkin kohden, nojata jotakin vasten",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1291",
    "sv": "lycklig, -t, -a",
    "fi": "onnellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1292",
    "sv": "lyckligtvis",
    "fi": "onneksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1293",
    "sv": "till all lycka",
    "fi": "onneksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1294",
    "sv": "lyckosam",
    "fi": "onnekas, hyväonninen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1295",
    "sv": "lyssna, lyssnar, lyssnade, lyssnat på ljudböcker",
    "fi": "kuunnella äänikirjoja",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1296",
    "sv": "lyssna, lyssnar, lyssnade, lyssnat på musik",
    "fi": "kuunnella musiikkia",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1297",
    "sv": "lyssna, lyssnar, lyssnade, lyssnat på ngn",
    "fi": "kuunnella jtak",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1298",
    "sv": "lång lärokurs i matematik",
    "fi": "pitkä matikka",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1299",
    "sv": "lång, långt, långa",
    "fi": "pitkä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1300",
    "sv": "långt bort",
    "fi": "kauas",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1301",
    "sv": "låtsas, låtsas, låtsades, låtsats",
    "fi": "teeskennellä, olla olevinaan, esittää, väittää valheellisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1302",
    "sv": "läcker, läckert, läckra",
    "fi": "maukas, herkullinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1303",
    "sv": "en läckerhet, -en, -er, -erna 3",
    "fi": "herkku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1304",
    "sv": "lägga, lägger, lade, lagt sig i tid",
    "fi": "mennä ajoissa nukkumaan",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1305",
    "sv": "lägga, lägger, lade, lagt ut ngt på nätet",
    "fi": "laittaa jtak nettiin",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1306",
    "sv": "lämna, lämnar, lämnade, lämnat ngn utanför",
    "fi": "jättää jk ulkopuolelle",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1307",
    "sv": "lämna det jordiska",
    "fi": "heittää henkensä, potkaista tyhjää. KUOLLA",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1308",
    "sv": "lämplig",
    "fi": "sopiva, kelvollinen, oikea, asianmukainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1309",
    "sv": "lära, lär, lärde, lärt känna varandra",
    "fi": "oppia tuntemaan toisensa",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1310",
    "sv": "lära, lär, lärde, lärt känna ngn",
    "fi": "oppia tuntemaan jku",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1311",
    "sv": "lära, lär, lärde, lärt sig",
    "fi": "oppia, opetella",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1312",
    "sv": "lärorik",
    "fi": "opettavainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1313",
    "sv": "lärorik, -t, -a",
    "fi": "opettavainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1314",
    "sv": "läsa, läser, läste, läst",
    "fi": "lukea",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1315",
    "sv": "läsk, -en",
    "fi": "limsa, virvoitusjuoma",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1316",
    "sv": "lätt, lätt, lätta",
    "fi": "helppo, kevyt",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1317",
    "sv": "läxor, läxorna",
    "fi": "läksyt",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1318",
    "sv": "läxor, -na",
    "fi": "läksyt",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1319",
    "sv": "lögnaktig",
    "fi": "valheellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1320",
    "sv": "lök, -en",
    "fi": "sipuli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1321",
    "sv": "lönsam",
    "fi": "kannattava, tuottoisa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1322",
    "sv": "löpa, löper, löpte, löpt",
    "fi": "juosta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1323",
    "sv": "lös, -t, -a",
    "fi": "löysä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1324",
    "sv": "Maitotuotteita",
    "fi": "Mjölkprodukter",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1325",
    "sv": "malet kött",
    "fi": "jauheliha",
    "note": "suomenruotsi",
    "kind": "phrase"
  },
  {
    "id": "v1326",
    "sv": "man får rösta i val",
    "fi": "saa äänestää vaaleissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1327",
    "sv": "man har någonting roligt och meningsfullt att göra",
    "fi": "on jotakin hauskaa ja mielekästä tekemistä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1328",
    "sv": "man kan skapa",
    "fi": "voi luoda",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1329",
    "sv": "man väljer mellan olika program",
    "fi": "valitaan eri ohjelmien väliltä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1330",
    "sv": "marknadsföra, marknadsför, marknadsförde, marknadsfört",
    "fi": "markkinoida",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1331",
    "sv": "mat, -en",
    "fi": "ruoka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1332",
    "sv": "matvanor, -na",
    "fi": "ruokailutottumukset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1333",
    "sv": "matematik; matte",
    "fi": "matikka",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1334",
    "sv": "med andra människor",
    "fi": "muiden ihmisten kanssa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1335",
    "sv": "med andra",
    "fi": "muiden kanssa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1336",
    "sv": "med hänsyn till det dåliga vädret körde vi försiktigt",
    "fi": "huonon sään huomioon ottaen ajoimme varovasti",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1337",
    "sv": "med",
    "fi": "kanssa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1338",
    "sv": "medan",
    "fi": "sillä aikaa, sillä välin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1339",
    "sv": "medelmåttig",
    "fi": "keskimääräinen, keskiverto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1340",
    "sv": "medföra, medför, medförde, medfört (att)",
    "fi": "aiheuttaa, tuoda mukanaan",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1341",
    "sv": "minskningen har medfört att den genomsnittliga restiden har minskat",
    "fi": "vähennyksestä on seurannut, että keskimääräinen matkustusaika on lyhentynyt",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1342",
    "sv": "medievanor, -na",
    "fi": "mediatottumukset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1343",
    "sv": "medverka, medverkar, medverkade, medverkat",
    "fi": "avustaa, osallistua, myötävaikuttaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1344",
    "sv": "mellan fyra ögon",
    "fi": "kahden kesken (luottamuksellisesti)",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1345",
    "sv": "memma, -n",
    "fi": "mämmi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1346",
    "sv": "men",
    "fi": "mutta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1347",
    "sv": "meningsfull, -fullt, -fulla",
    "fi": "mielekäs, merkityksellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1348",
    "sv": "mer teoretiska",
    "fi": "teoreettisempia",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1349",
    "sv": "mer",
    "fi": "enemmän",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1350",
    "sv": "middag, -en",
    "fi": "päivällinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1351",
    "sv": "min allra bästa vän",
    "fi": "minun kaikkein parhain ystäväni",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1352",
    "sv": "Min familj består av ...",
    "fi": "Perheeni koostuu...",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1353",
    "sv": "min grej",
    "fi": "minun juttuni",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1354",
    "sv": "min lärare i matematik",
    "fi": "matematiikanopettajani",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1355",
    "sv": "min, mitt, mina",
    "fi": "minun",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1356",
    "sv": "Mina föräldrar är skilda",
    "fi": "Vanhempani ovat eronneet",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1357",
    "sv": "Mina föräldrar har skilt sig",
    "fi": "Vanhempani ovat eronneet",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1358",
    "sv": "mindre",
    "fi": "vähemmän, pienempi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1359",
    "sv": "minsann",
    "fi": "tosiaan, todellakin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1360",
    "sv": "utnyttja, utnyttjar, utnyttjade, utnyttjat",
    "fi": "hyödyntää, käyttää hyväksi",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1361",
    "sv": "minska, minskar, minskade, minskat",
    "fi": "vähetä, vähentyä, pienentyä, pienentää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1362",
    "sv": "minst lika viktigt",
    "fi": "vähintään yhtä tärkeää",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1363",
    "sv": "misshandla, misshandlar, misshandlade, misshandlat",
    "fi": "pahoinpidellä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1364",
    "sv": "misstänka, -er, -te, -t",
    "fi": "epäillä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1365",
    "sv": "mista, mister, miste, mist",
    "fi": "menettää, kadottaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1366",
    "sv": "mitt på dagen",
    "fi": "keskellä päivää",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1367",
    "sv": "mitt i natten",
    "fi": "keskellä yötä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1368",
    "sv": "mitt starkaste språk",
    "fi": "vahvin kieleni",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1369",
    "sv": "mjuk",
    "fi": "pehmeä, sulava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1370",
    "sv": "mjölk, -en",
    "fi": "maito",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1371",
    "sv": "mobba, mobbar, mobbade, mobbat",
    "fi": "kiusata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1372",
    "sv": "mobba, mobbar, mobbade, mobbat",
    "fi": "kiusata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1373",
    "sv": "mode, -t",
    "fi": "muoti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1374",
    "sv": "modern, -t, -a",
    "fi": "muodikas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1375",
    "sv": "modersmål och litteratur",
    "fi": "äidinkieli ja kirjallisuus",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1376",
    "sv": "mogen",
    "fi": "kypsä, valmis, tuulettunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1377",
    "sv": "morföräldrar, -na",
    "fi": "isovanhemmat (äidin vanhemmat)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1378",
    "sv": "farföräldrar, -na",
    "fi": "isovanhemmat (isän vanhemmat)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1379",
    "sv": "motsvarande",
    "fi": "(jotakin) vastaava, (samankaltainen, yhdenmukainen)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1380",
    "sv": "motsägelsefull",
    "fi": "ristiriitainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1381",
    "sv": "motsätta sig ngt",
    "fi": "vastustaa jtkin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1382",
    "sv": "Andra familjemedlemmar och släktingar",
    "fi": "Muita perheenjäseniä ja sukulaisia",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1383",
    "sv": "musik, musiken",
    "fi": "musiikki",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1384",
    "sv": "Musik, sport, datorer ‒ eller något annat?",
    "fi": "Musiikki, urheilu, tietokoneet - vai jotakin muuta?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1385",
    "sv": "Andra intressen",
    "fi": "Muut harrastukset",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1386",
    "sv": "mycket länge",
    "fi": "hyvin pitkään",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1387",
    "sv": "mycket mer än",
    "fi": "paljon enemmän kuin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1388",
    "sv": "mycket",
    "fi": "paljon",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1389",
    "sv": "myndig",
    "fi": "täysi-ikäinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1390",
    "sv": "må, mår, mådde, mått",
    "fi": "voida (olotila)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1391",
    "sv": "må, mår, mådde, mått bra",
    "fi": "voida hyvin",
    "note": "taivutus III",
    "kind": "phrase"
  },
  {
    "id": "v1392",
    "sv": "må, mår, mådde, mått dåligt",
    "fi": "voida huonosti",
    "note": "taivutus III",
    "kind": "phrase"
  },
  {
    "id": "v1393",
    "sv": "må, mår, mådde, mått illa",
    "fi": "voida pahoin",
    "note": "taivutus III",
    "kind": "phrase"
  },
  {
    "id": "v1394",
    "sv": "måla, målar, målade, målat",
    "fi": "maalata",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1395",
    "sv": "många",
    "fi": "monet, moni",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1396",
    "sv": "många finländare",
    "fi": "useat suomalaiset",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1397",
    "sv": "flera finländare",
    "fi": "useammat suomalaiset",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1398",
    "sv": "de flesta finländare",
    "fi": "useimmat suomalaiset",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1399",
    "sv": "mångfalt",
    "fi": "moninkertaisesti, monta kertaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1400",
    "sv": "mångsidigt",
    "fi": "monipuolisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1401",
    "sv": "mänsklig",
    "fi": "inhimillinen, ihmismäinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1402",
    "sv": "märka, märker, märkte, märkt",
    "fi": "huomata",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1403",
    "sv": "märkeskläder, -na",
    "fi": "merkkivaatteet",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1404",
    "sv": "mäta, mäter, mätte, mätt",
    "fi": "mitata",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1405",
    "sv": "mätt, -, -a",
    "fi": "kylläinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1406",
    "sv": "mätt, mätt, mätta",
    "fi": "kylläinen, täysi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1407",
    "sv": "möjlig, möjligt, möjliga",
    "fi": "mahdollinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1408",
    "sv": "möjliggöra, möjliggör, möjliggjorde, möjliggjort",
    "fi": "mahdollistaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1409",
    "sv": "mörkblå, -tt, -a",
    "fi": "tummansininen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1410",
    "sv": "möta, -er, -tte, -tt",
    "fi": "tavata, kohdata, nähdä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1411",
    "sv": "naturvetenskaplig, -vetenskapligt, -vetenskapliga",
    "fi": "luonnontieteellinen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1412",
    "sv": "naturligtvis",
    "fi": "luonnollisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1413",
    "sv": "nicka, nickar, nickade, nickat",
    "fi": "nyökyttää, nyökytellä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1414",
    "sv": "noggrann, noggrant, noggranna",
    "fi": "perusteellinen, tarkka, täsmällinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1415",
    "sv": "noggrant",
    "fi": "perusteellisesti, tarkasti, tunnollisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1416",
    "sv": "norrsken",
    "fi": "revontulet",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1417",
    "sv": "nu är det dags för något",
    "fi": "nyt on jonkin aika",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1418",
    "sv": "nyfiken, nyfiket, nyfikna",
    "fi": "utelias",
    "note": "prepositio på",
    "kind": "word"
  },
  {
    "id": "v1419",
    "sv": "Nyland",
    "fi": "Uusimaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1420",
    "sv": "nysa, nyser, nös, nyst",
    "fi": "aivastaa",
    "note": "verbi",
    "kind": "word"
  },
  {
    "id": "v1421",
    "sv": "nyttig, -t, -a",
    "fi": "hyödyllinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1422",
    "sv": "nå, når, nådde, nått",
    "fi": "saavuttaa, tavoittaa",
    "note": "verbi",
    "kind": "word"
  },
  {
    "id": "v1423",
    "sv": "någonting sött",
    "fi": "jotain makeaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1424",
    "sv": "någonting",
    "fi": "jotain, jotakin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1425",
    "sv": "något annat",
    "fi": "jotakin muuta",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1428",
    "sv": "när jag inte längre var rädd för ngt",
    "fi": "kun en enää pelännyt tehdä jtkn",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1429",
    "sv": "när",
    "fi": "kun",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1430",
    "sv": "närheten till naturen är viktig",
    "fi": "luonnonläheisyys on tärkeää",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1431",
    "sv": "nästan",
    "fi": "melkein",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1432",
    "sv": "nödvändig",
    "fi": "välttämätön, tarpeellinen, tärkeä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1433",
    "sv": "nödvändigtvis",
    "fi": "välttämättä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1435",
    "sv": "nöja, nöjer, nöjde, nöjt sig med ngt",
    "fi": "tyytyä johonkin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1436",
    "sv": "nöjesnyheter, -na",
    "fi": "viihdeuutiset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1437",
    "sv": "oavsett att det hände",
    "fi": "siitä huolimatta / riippumatta siitä, että se tapahtui",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1438",
    "sv": "obegriplig",
    "fi": "käsittämätön, uskomaton",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1439",
    "sv": "obligatorisk, -t, -a",
    "fi": "pakollinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1440",
    "sv": "oblikatorisk",
    "fi": "pakollinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1441",
    "sv": "och",
    "fi": "ja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1442",
    "sv": "också",
    "fi": "myös",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1443",
    "sv": "offentlig",
    "fi": "julkinen (allmän, publik)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1444",
    "sv": "offentlig, -t, -a",
    "fi": "julkinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1445",
    "sv": "ofta",
    "fi": "usein",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1446",
    "sv": "oftast blir det kött",
    "fi": "useimmiten (syön) lihaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1447",
    "sv": "oftast",
    "fi": "useimmiten",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1448",
    "sv": "ohälsosam, -t, -ma",
    "fi": "epäterveellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1449",
    "sv": "onyttig, -t, -a",
    "fi": "epäterveellinen, hyödytön",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1450",
    "sv": "ointressant, -, -a",
    "fi": "mielenkiinnoton",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1451",
    "sv": "olik, olikt, olika",
    "fi": "erilainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1452",
    "sv": "olycklig, -t, -a",
    "fi": "onneton",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1453",
    "sv": "olyckligtvis",
    "fi": "valitettavasti, epäonneksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1454",
    "sv": "om tre dagar",
    "fi": "kolmen päivän päästä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1455",
    "sv": "i tre dagar",
    "fi": "kolmen päivän aikana",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1456",
    "sv": "på tre dagar",
    "fi": "kolmessa päivässä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1457",
    "sv": "om",
    "fi": "jos",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1458",
    "sv": "omge, omger, omgav, omgett (ep.)",
    "fi": "ympäröidä",
    "note": "taivutus IV; epäsäännöllinen",
    "kind": "word"
  },
  {
    "id": "v1459",
    "sv": "omkring",
    "fi": "noin, suunnilleen; ympärillä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1460",
    "sv": "cirka",
    "fi": "noin, suunnilleen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1461",
    "sv": "ungefär",
    "fi": "noin, suunnilleen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1462",
    "sv": "omodern, -t, -a",
    "fi": "epämuodikas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1463",
    "sv": "omtyckt, omtyckt, omtyckta",
    "fi": "pidetty",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1464",
    "sv": "omtänksam, -t, -ma",
    "fi": "huomaavainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1465",
    "sv": "ond, värre, värst",
    "fi": "paha, pahempi, pahin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1466",
    "sv": "onekligen",
    "fi": "kieltämättä, kiistämättä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1467",
    "sv": "vi har onekligen sett det",
    "fi": "olemme kieltämättä nähneet sen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1468",
    "sv": "onyttig, onyttigt, onyttiga",
    "fi": "epäterveellinen, hyödytön",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1469",
    "sv": "onödig, -t, -a",
    "fi": "turha",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1470",
    "sv": "orange (tpm)",
    "fi": "oranssi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1471",
    "sv": "ordentlig",
    "fi": "kunnon, kunnollinen, rehellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1472",
    "sv": "ordna, ordnar, ordnade, ordnat",
    "fi": "järjestää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1473",
    "sv": "orka, orkar, orkade, orkat",
    "fi": "jaksaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1474",
    "sv": "orsaka, orsakar, orsakade, orsakat",
    "fi": "aiheuttaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1475",
    "sv": "orsaka, orsakar, orsakade, orsakat",
    "fi": "aiheuttaa, saada aikaan",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1476",
    "sv": "oskadd",
    "fi": "terve, kunnossa, vahingoittumaton",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1477",
    "sv": "ost, -en",
    "fi": "juusto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1478",
    "sv": "osynlig, -t, -a",
    "fi": "näkymätön",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1479",
    "sv": "synlig, -t, -a",
    "fi": "näkyvä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1480",
    "sv": "otalig",
    "fi": "lukematon (määrä)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1481",
    "sv": "otålig",
    "fi": "kärsimätön",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1482",
    "sv": "oundviklig, -t, -a",
    "fi": "väistämätön",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1483",
    "sv": "oundvikligen",
    "fi": "väistämättä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1484",
    "sv": "oändlig",
    "fi": "loputon, ääretön, rajaton",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1485",
    "sv": "passa, passar, passade, passat",
    "fi": "sopia",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1486",
    "sv": "passa ihop",
    "fi": "sopia yhteen",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1487",
    "sv": "matcha, matchar, matchade, matchat",
    "fi": "sopia yhteen",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1488",
    "sv": "peppa, peppar, peppade, peppat",
    "fi": "kannustaa, rohkaista",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1489",
    "sv": "uppmuntra, uppmuntrar, uppmuntrade, uppmuntrat",
    "fi": "kannustaa, rohkaista",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1490",
    "sv": "per person",
    "fi": "henkeä kohden",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1491",
    "sv": "Perheitä",
    "fi": "Familjer",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1492",
    "sv": "Traditionella maträtter",
    "fi": "Perinteisiä ruokia",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1493",
    "sv": "Perinteitä ja juhlia",
    "fi": "Traditioner och fester",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1494",
    "sv": "personlig, -t, -a",
    "fi": "persoonallinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1495",
    "sv": "pigg, -t, -a",
    "fi": "pirteä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1497",
    "sv": "pinsam, pinsamt, pinsamma",
    "fi": "kiusallinen, piinallinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1498",
    "sv": "planera, planerar, planerade, planerat sin tid",
    "fi": "suunnitella ajankäyttöään",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1499",
    "sv": "plikttrogen",
    "fi": "velvollisuudentuntoinen, tunnollinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1500",
    "sv": "plocka, plockar, plockade, plockat",
    "fi": "poimia, noukkia, hypistellä, näprätä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1501",
    "sv": "plugga, pluggar, pluggade, pluggat till provet",
    "fi": "lukea, päntätä kokeeseen",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1502",
    "sv": "plugga, pluggar, pluggade, pluggat",
    "fi": "päntätä, opiskella",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1503",
    "sv": "porös",
    "fi": "huokoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1504",
    "sv": "positiv, positivt, positiva",
    "fi": "positiivinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1505",
    "sv": "posta, postar, postade, postat",
    "fi": "postata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1506",
    "sv": "potatis, -en",
    "fi": "peruna",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1507",
    "sv": "poängtera, poängterar, poängterade, poängterat",
    "fi": "korostaa, painottaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1508",
    "sv": "praktisk, praktiskt, praktiska",
    "fi": "käytännöllinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1509",
    "sv": "prata, pratar, pratade, pratat",
    "fi": "puhua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1510",
    "sv": "pratsam, -t, -ma",
    "fi": "puhelias",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1511",
    "sv": "precis",
    "fi": "aivan, juuri",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1512",
    "sv": "prenumerera, prenumererar, prenumererade, prenumererat på en tidning",
    "fi": "tilata lehteä",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1513",
    "sv": "prenumerera, prenumererar, prenumererade, prenumererat på en kanal",
    "fi": "tilata kanavaa",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1514",
    "sv": "press, -en",
    "fi": "lehdistö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1515",
    "sv": "prioritera, prioriterar, prioriterade, prioriterat",
    "fi": "asettaa etusijalle, priorisoida",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1516",
    "sv": "priset på tavlan är för högt",
    "fi": "taulun hinta on liian korkea",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1517",
    "sv": "programmera, programmerar, programmerade, programmerat",
    "fi": "ohjelmoida",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1518",
    "sv": "prova, provar, provade, provat",
    "fi": "sovittaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1519",
    "sv": "pryda, pryder, prydde, prytt",
    "fi": "koristella, koristaa, kaunistaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1520",
    "sv": "psykologi",
    "fi": "psykologia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1521",
    "sv": "punktlig, punktligt, punktliga",
    "fi": "täsmällinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1522",
    "sv": "på 1900- / 90-talet",
    "fi": "1900- / 90-luvulla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1523",
    "sv": "i början / mitten / slutet av 80-talet",
    "fi": "80-luvun alussa / puolivälissä / lopussa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1524",
    "sv": "på en gång",
    "fi": "kerralla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1525",
    "sv": "på ett barnhem",
    "fi": "lastenkodissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1526",
    "sv": "på ett år",
    "fi": "vuodessa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1527",
    "sv": "på finska",
    "fi": "suomeksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1528",
    "sv": "på fritiden",
    "fi": "vapaa-ajalla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1529",
    "sv": "på första maj på valborg",
    "fi": "vappuna",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1530",
    "sv": "på halva tallriken har jag alltid sallad",
    "fi": "puolet lautasesta on aina salaattia",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1531",
    "sv": "på högstadiet",
    "fi": "yläkoulussa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1532",
    "sv": "på hösten",
    "fi": "syksyllä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1533",
    "sv": "på julen",
    "fi": "jouluna",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1534",
    "sv": "på midsommaren",
    "fi": "juhannuksena",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1535",
    "sv": "på någon fest eller stor klubb",
    "fi": "joissakin juhlissa tai jollakin klubilla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1536",
    "sv": "på något sätt",
    "fi": "jollakin tavalla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1537",
    "sv": "på något vis",
    "fi": "jollain tavalla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1538",
    "sv": "på nätet",
    "fi": "netissä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1539",
    "sv": "på påsken",
    "fi": "pääsiäisena",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1540",
    "sv": "på schemat",
    "fi": "lukujärjestyksessä",
    "note": "riikinruotsi",
    "kind": "phrase"
  },
  {
    "id": "v1541",
    "sv": "på självständighetsdagen",
    "fi": "itsenäisyyspäivänä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1542",
    "sv": "på sommaren",
    "fi": "kesällä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1543",
    "sv": "på svenska",
    "fi": "ruotsiksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1544",
    "sv": "på vilket sätt",
    "fi": "millä tavalla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1545",
    "sv": "på vintern",
    "fi": "talvella",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1546",
    "sv": "på våren",
    "fi": "keväällä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1547",
    "sv": "på / om höstarna",
    "fi": "syksyisin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1548",
    "sv": "på / om somrarna",
    "fi": "kesäisin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1549",
    "sv": "på / om vintrarna",
    "fi": "talvisin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1550",
    "sv": "på / om vårarna",
    "fi": "keväisin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1551",
    "sv": "pålitlig, -t, -a",
    "fi": "luotettava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1552",
    "sv": "påminna sig om",
    "fi": "muistaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1553",
    "sv": "påminna, påminner, påminde, påmint (om)",
    "fi": "muistuttaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1554",
    "sv": "påtaglig",
    "fi": "huomattava, merkittävä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1555",
    "sv": "påträffa, påträffar, påträffade, påträffat",
    "fi": "tavata, törmätä, kohdata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1556",
    "sv": "påverkad",
    "fi": "päihtynyt, humalassa, aineissa, vaikutuksen alaisena",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1557",
    "sv": "Radio ja tv",
    "fi": "Radio och tv",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1558",
    "sv": "ramla, ramlar, ramlade, ramlat",
    "fi": "kaatua, pudota, romahtaa, kellahtaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1559",
    "sv": "randig, -t, -a",
    "fi": "raidallinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1560",
    "sv": "redan",
    "fi": "jo",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1561",
    "sv": "redo",
    "fi": "valmis (johonkin)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1562",
    "sv": "reell",
    "fi": "todellinen, tosiasiallinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1563",
    "sv": "reformera, reformerar, reformerade, reformerat",
    "fi": "uudistaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1564",
    "sv": "regelbunden",
    "fi": "säännöllinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1565",
    "sv": "regelbundet",
    "fi": "säännöllisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1566",
    "sv": "religion",
    "fi": "uskonto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1567",
    "sv": "ren luft",
    "fi": "puhdas ilma",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1568",
    "sv": "ren natur",
    "fi": "puhdas luonto",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1569",
    "sv": "renskav, -et",
    "fi": "poronkäristys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1570",
    "sv": "reparera, reparerar, reparerade, reparerat ett fordon",
    "fi": "korjata ajoneuvo",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1571",
    "sv": "åtgärda, åtgärdar, åtgärdade, åtgärdat ett fordon",
    "fi": "korjata ajoneuvo",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1572",
    "sv": "rimlig",
    "fi": "mahdollinen, kohtuullinen, hyväksyttävä, kohtalainen, kelvollinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1573",
    "sv": "rita, ritar, ritade, ritat",
    "fi": "piirtää",
    "note": "riikinruotsi",
    "kind": "word"
  },
  {
    "id": "v1574",
    "sv": "road, roat, roade",
    "fi": "huvittunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1575",
    "sv": "roa, roar, roade, roat",
    "fi": "huvittaa, viihdyttää, hauskuuttaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1576",
    "sv": "rolig, roligt, roliga",
    "fi": "hauska",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1577",
    "sv": "rosa (tpm)",
    "fi": "vaaleanpunainen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1578",
    "sv": "rutig, -t, -a",
    "fi": "ruudullinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1579",
    "sv": "rymd, -en",
    "fi": "avaruus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1580",
    "sv": "rymlig",
    "fi": "tilava, avara",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1581",
    "sv": "ryska",
    "fi": "venäjä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1582",
    "sv": "råda, råder, rådde, rått",
    "fi": "neuvoa, opastaa, kehottaa; vallita",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1583",
    "sv": "det råder en magisk tystnad",
    "fi": "vallitsee maaginen hiljaisuus",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1584",
    "sv": "rågbröd, -et",
    "fi": "ruisleipä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1585",
    "sv": "råka, -r ut för en olycka",
    "fi": "joutua onnettomuuteen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1586",
    "sv": "råna, rånar, rånade, rånat",
    "fi": "ryöstää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1587",
    "sv": "rätt bra",
    "fi": "melko hyvin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1588",
    "sv": "röd, rött, röda",
    "fi": "punainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1589",
    "sv": "röka, röker, rökte, rökt",
    "fi": "tupakoida",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1590",
    "sv": "motionera, motionerar, motionerade, motionerat",
    "fi": "kuntoilla, liikkua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1591",
    "sv": "röra, rör, rörde, rört på sig",
    "fi": "kuntoilla, liikkua",
    "note": "taivutus II; riikinruotsi",
    "kind": "phrase"
  },
  {
    "id": "v1592",
    "sv": "röra, rör, rörde, rört",
    "fi": "liikkua, koskea, sekoittaa, vaikuttaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1593",
    "sv": "rösta, -r för",
    "fi": "äänestää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1594",
    "sv": "rött kött",
    "fi": "punainen liha",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1595",
    "sv": "saft, -en",
    "fi": "mehu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1596",
    "sv": "saknas helt",
    "fi": "puuttua täysin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1597",
    "sv": "saknas, saknas, saknades, saknats",
    "fi": "puuttua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1598",
    "sv": "sakta, saktar, saktade, saktat",
    "fi": "hiljentää, hidastaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1599",
    "sv": "sakta",
    "fi": "hiljaa, hitaasti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1600",
    "sv": "sallad, -en",
    "fi": "salaatti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1601",
    "sv": "salt, -, -a",
    "fi": "suolainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1602",
    "sv": "samarbeta, samarbetar, samarbetade, samarbetat",
    "fi": "tehdä yhteistyötä, toimia yhteistyössä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1603",
    "sv": "samhället tar hand om alla",
    "fi": "yhteiskunta pitää huolta kaikista",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1604",
    "sv": "samhällslära",
    "fi": "yhteiskuntaoppi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1605",
    "sv": "samla, -r (ihop)",
    "fi": "kerätä (kasaan), kasata, koota",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1606",
    "sv": "samma schema",
    "fi": "sama lukujärjestys",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1607",
    "sv": "samma",
    "fi": "sama",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1608",
    "sv": "sammanställa, sammanställer, sammanställde, sammanställt",
    "fi": "koota, koostaa, (järjestää, saada aikaan)",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1609",
    "sv": "sann, sant, sanna",
    "fi": "tosi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1610",
    "sv": "en tidskrift, tidskriften, tidskrifter, tidskrifterna",
    "fi": "aikakauslehti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1611",
    "sv": "schyst, -, -a",
    "fi": "reilu, mukava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1612",
    "sv": "se fram emot något",
    "fi": "odottaa jotakin innolla",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1613",
    "sv": "se till (att)",
    "fi": "varmistaa, huomioida",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1614",
    "sv": "se, ser, såg, sett ut",
    "fi": "näyttää jltak",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1615",
    "sv": "sedan",
    "fi": "sitten",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1616",
    "sv": "seder och bruk",
    "fi": "tavat ja tottumukset",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1617",
    "sv": "sedermera",
    "fi": "myöhemmin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1618",
    "sv": "senaste nytt",
    "fi": "tuoreimmat uutiset",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1619",
    "sv": "sex gånger i veckan",
    "fi": "kuusi kertaa viikossa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1620",
    "sv": "simma, simmar, simmade, simmat",
    "fi": "uida",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1621",
    "sv": "sin fritid",
    "fi": "vapaa-ajastaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1622",
    "sv": "sin, sitt, sina",
    "fi": "-nsa, -nsä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1623",
    "sv": "sjuk, -t, -a",
    "fi": "sairas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1624",
    "sv": "sjunga, sjunger, sjöng, sjungit i kör",
    "fi": "laulaa kuorossa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1625",
    "sv": "sjunga, sjunger, sjöng, sjungit",
    "fi": "laulaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1626",
    "sv": "själv, självt, själva",
    "fi": "itse",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1627",
    "sv": "självisk, -t, -a",
    "fi": "itsekäs",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1628",
    "sv": "ska vi träffas prick tre?",
    "fi": "tavataanko tasan kello kolme?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1629",
    "sv": "ska",
    "fi": "aikoa, pitää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1630",
    "sv": "skadlig, -t, -a",
    "fi": "haitallinen, vahingollinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1631",
    "sv": "skada, skadar, skadade, skadat",
    "fi": "vahingoittaa, loukata, haitata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1632",
    "sv": "skaldjur, -djuren",
    "fi": "äyriäiset",
    "note": "monikko",
    "kind": "phrase"
  },
  {
    "id": "v1633",
    "sv": "skandalös, -t, -a",
    "fi": "järkyttävä, pöyristyttävä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1634",
    "sv": "skapa, skapar, skapade, skapat",
    "fi": "luoda",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1635",
    "sv": "ske, sker, skedde, skett",
    "fi": "tapahtua",
    "note": "taivutus III",
    "kind": "word"
  },
  {
    "id": "v1636",
    "sv": "utspelas, utspelas, utspelades, utspelats",
    "fi": "tapahtua, sijoittua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1637",
    "sv": "inträffa, inträffar, inträffade, inträffat",
    "fi": "tapahtua, sattua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1638",
    "sv": "skicka, skickar, skickade, skickat",
    "fi": "lähettää (esim. viesti)",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1639",
    "sv": "skicklig",
    "fi": "taitava, pätevä, hieno",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1640",
    "sv": "skilja, skiljer, skilde, skilt sig från ngt",
    "fi": "erota jstak",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1641",
    "sv": "skinande",
    "fi": "kiiltävä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1642",
    "sv": "skinka, -n",
    "fi": "kinkku",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1643",
    "sv": "skogar",
    "fi": "metsiä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1644",
    "sv": "skolka, skolkar, skolkade, skolkat",
    "fi": "lintsata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1645",
    "sv": "skor, -na",
    "fi": "kengät",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1646",
    "sv": "skriva ut",
    "fi": "tulostaa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1647",
    "sv": "skriva, skriver, skrev, skrivit om ngt",
    "fi": "kirjoittaa jstak",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1648",
    "sv": "skriva, skriver, skrev, skrivit",
    "fi": "kirjoittaa",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1649",
    "sv": "skulle",
    "fi": "-isi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1650",
    "sv": "skydda, skyddar, skyddade, skyddat",
    "fi": "suojella",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1651",
    "sv": "skämma ut någon / sig",
    "fi": "nolata joku / itsensä",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1652",
    "sv": "sköta, sköter, skötte, skött sin hälsa",
    "fi": "hoitaa terveyttään",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1653",
    "sv": "sköta, sköter, skötte, skött sin kondition",
    "fi": "hoitaa kuntoaan",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1654",
    "sv": "sköta, sköter, skötte, skött",
    "fi": "hoitaa, huoltaa, huolehtia, toimittaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1655",
    "sv": "sköta, sköter, skötte, skött",
    "fi": "hoitaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1656",
    "sv": "slappna, slappnar, slappnade, slappnat av",
    "fi": "rentoutua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1657",
    "sv": "slarvig",
    "fi": "huolimaton",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1658",
    "sv": "sliten, slitet, slitna",
    "fi": "kulunut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1659",
    "sv": "slutligen",
    "fi": "lopulta, lopuksi, viimeinkin, vihdoinkin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1660",
    "sv": "slå sig till ro",
    "fi": "asettua aloilleen, vakiintua, rauhoittua, kotiutua",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1661",
    "sv": "slänga, slänger, slängde, slängt",
    "fi": "heittää menemään",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1662",
    "sv": "släpp ut mig!",
    "fi": "päästä minut ulos",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1663",
    "sv": "smaka, smakar, smakade, smakat",
    "fi": "maistua, maistaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1664",
    "sv": "Smaklig måltid!",
    "fi": "Hyvää ruokahalua!",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1665",
    "sv": "smaklig, -t, -a",
    "fi": "maukas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1666",
    "sv": "välsmakande (tpm)",
    "fi": "maukas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1667",
    "sv": "smidig",
    "fi": "sujuva, sileä, tasainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1668",
    "sv": "smita, smiter, smet, smitit",
    "fi": "paeta, poistua",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1669",
    "sv": "småprata, småpratar, småpratade, småpratat",
    "fi": "jutella",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1670",
    "sv": "småskalig",
    "fi": "pienikokoinen",
    "note": "'pienellä skaalalla'",
    "kind": "word"
  },
  {
    "id": "v1671",
    "sv": "smör, -et",
    "fi": "voi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1672",
    "sv": "snabbmat, -maten",
    "fi": "pikaruoka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1673",
    "sv": "snusa, snusar, snusade, snusat",
    "fi": "nuuskata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1674",
    "sv": "snäll, snällt, snälla",
    "fi": "kiltti, ystävällinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1675",
    "sv": "snäll, -t, -a",
    "fi": "kiltti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1676",
    "sv": "social, socialt, sociala",
    "fi": "sosiaalinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1677",
    "sv": "som DJ",
    "fi": "DJ:nä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1678",
    "sv": "som land",
    "fi": "maana",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1679",
    "sv": "som liten",
    "fi": "pienenä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1680",
    "sv": "som modersmål",
    "fi": "äidinkielenä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1681",
    "sv": "som nioåring",
    "fi": "9-vuotiaana",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1682",
    "sv": "som utbyteselev",
    "fi": "vaihto-oppilaana",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1683",
    "sv": "som volontär",
    "fi": "vapaaehtoisena",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1684",
    "sv": "som",
    "fi": "joka, jotka",
    "note": "relatiivipronomini",
    "kind": "word"
  },
  {
    "id": "v1685",
    "sv": "somna, somnar, somnade, somnat",
    "fi": "nukahtaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1686",
    "sv": "sorglig, sorgligt, sorgliga",
    "fi": "surullinen, valitettava, murheellinen, ikävä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1687",
    "sv": "Sociala medier",
    "fi": "Sosiaalinen media",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1688",
    "sv": "sova för lite",
    "fi": "nukkua liian vähän",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1689",
    "sv": "sova, sover, sov, sovit tillräckligt",
    "fi": "nukkua riittävästi",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1690",
    "sv": "spanska",
    "fi": "espanja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1691",
    "sv": "sparka, sparkar, sparkade, sparkat",
    "fi": "potkaista",
    "note": "verbi",
    "kind": "word"
  },
  {
    "id": "v1692",
    "sv": "speciell, speciellt, speciella",
    "fi": "erityinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1693",
    "sv": "spegla, speglar, speglade, speglat",
    "fi": "kuvastaa",
    "note": "verbi",
    "kind": "word"
  },
  {
    "id": "v1694",
    "sv": "spela, spelar, spelade, spelat basket",
    "fi": "pelata koripalloa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1695",
    "sv": "spela, spelar, spelade, spelat boboll",
    "fi": "pelata pesäpalloa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1696",
    "sv": "spela, spelar, spelade, spelat fotboll",
    "fi": "pelata jalkapalloa",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1697",
    "sv": "spela, spelar, spelade, spelat ishockey",
    "fi": "pelata jääkiekkoa",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1698",
    "sv": "spela, spelar, spelade, spelat innebandy",
    "fi": "pelata salibandyä, sählyä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1699",
    "sv": "spela dator / dataspel / datorspel",
    "fi": "pelata tietokoneella",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1700",
    "sv": "spela brädspel",
    "fi": "pelata lautapelejä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1701",
    "sv": "spela fiol",
    "fi": "soittaa viulua",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1702",
    "sv": "spela gitarr",
    "fi": "soittaa kitaraa",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1703",
    "sv": "spela i ett band",
    "fi": "soittaa bändissä",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1704",
    "sv": "spela teater",
    "fi": "näytellä (teatterissa)",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1705",
    "sv": "spela trummor",
    "fi": "soittaa rumpuja",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1706",
    "sv": "spela kort",
    "fi": "pelata korttia",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1707",
    "sv": "spela onlinespel",
    "fi": "pelata online-pelejä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1708",
    "sv": "spela, spelar, spelade, spelat",
    "fi": "soittaa, pelata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1709",
    "sv": "sport, sporten",
    "fi": "urheilu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1710",
    "sv": "sportig, -t, -a",
    "fi": "urheilullinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1711",
    "sv": "springa, springer, sprang, sprungit",
    "fi": "juosta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1712",
    "sv": "spänd, spänt, spända",
    "fi": "kireä, jännittynyt",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1713",
    "sv": "stark, starkt, starka",
    "fi": "vahva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1714",
    "sv": "stekt siklöja",
    "fi": "paistetut muikut",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1715",
    "sv": "stilig, -t, -a",
    "fi": "tyylikäs",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1716",
    "sv": "storslagen, -t, -na",
    "fi": "suurenmoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1717",
    "sv": "straffa, -r för ngt",
    "fi": "rangaista jostakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1718",
    "sv": "straffbar",
    "fi": "rangaistava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1719",
    "sv": "strax efter klockan nio",
    "fi": "heti / pian kello yhdeksän jälkeen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1720",
    "sv": "streama, streamar, streamade, streamat",
    "fi": "striimata, suoratoistaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1721",
    "sv": "strömma, strömmar, strömmade, strömmat",
    "fi": "suoratoistaa, virrata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1722",
    "sv": "stress, stressen",
    "fi": "stressi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1723",
    "sv": "stressa, stressar, stressade, stressat över ngt",
    "fi": "stressata jstak",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1724",
    "sv": "stressad, stressat, stressade",
    "fi": "stressaantunut",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1725",
    "sv": "stressa, stressar, stressade, stressat",
    "fi": "stressata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1726",
    "sv": "strunta, -r i ngt",
    "fi": "vähät välittää jostakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1727",
    "sv": "sträva, -r efter",
    "fi": "ahertaa, ponnistella, pyrkiä, *tavoitella*",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1728",
    "sv": "strömma, strömmar, strömmade, strömmat",
    "fi": "virrata, juosta",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1729",
    "sv": "studentskrivningar, -skrivningarna",
    "fi": "ylioppilaskirjoitukset",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1730",
    "sv": "studentskrivningar, -na",
    "fi": "ylioppilaskirjoitukset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1731",
    "sv": "studera, studerar, studerade, studerat",
    "fi": "opiskella",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1732",
    "sv": "studera på distans",
    "fi": "opiskella etänä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1733",
    "sv": "studiehandledning",
    "fi": "oppilaanohjaus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1734",
    "sv": "studier, -na",
    "fi": "opinnot",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1735",
    "sv": "ställa upp",
    "fi": "auttaa, osallistua, asettaa esille",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1736",
    "sv": "stärka, stärker, stärkte, stärkt",
    "fi": "vahvistaa, voimistaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1737",
    "sv": "förstärka, förstärker, förstärkte, förstärkt",
    "fi": "vahvistaa, voimistaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1738",
    "sv": "stöda, stöder, stödde, stött",
    "fi": "tukea",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1739",
    "sv": "stökig",
    "fi": "sotkuinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1740",
    "sv": "stötta, stöttar, stöttade, stöttat",
    "fi": "tukea",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1741",
    "sv": "stövlar, -na",
    "fi": "saappaat",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1742",
    "sv": "sudda ut något",
    "fi": "pyyhkiä (pois)",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1743",
    "sv": "suddas ut",
    "fi": "pyyhkiytyä pois",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1744",
    "sv": "sund, sunt, sunda",
    "fi": "terveellinen, luonnollinen, raikas, raitis, terve",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1745",
    "sv": "ett sund, sundet, sund, sunden 5",
    "fi": "salmi, lahti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1746",
    "sv": "sur, surt, sura",
    "fi": "hapan, pahantuulinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1747",
    "sv": "svag, svagt, svaga",
    "fi": "heikko, laimea, lievä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1748",
    "sv": "svart, svart, svarta",
    "fi": "musta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1749",
    "sv": "svensk, svenskt, svenska",
    "fi": "ruotsalainen (adj.)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1750",
    "sv": "svenska, svenskan",
    "fi": "ruotsin kieli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1751",
    "sv": "Svenskfinland",
    "fi": "ruotsinkielinen Suomi, Suomen ruotsinkielinen alue",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1752",
    "sv": "svenskspråkig, -t, -a",
    "fi": "ruotsinkielinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1753",
    "sv": "Sverige - landet där lagom är bäst",
    "fi": "Ruotsi - maa, jossa kohtuus on parasta",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1754",
    "sv": "svika, sviker, svek, svikit",
    "fi": "pettää, (hylätä)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1755",
    "sv": "svår, -t, -a",
    "fi": "vaikea",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1756",
    "sv": "svårbegriplig, -t, -a",
    "fi": "vaikeaselkoinen, vaikea ymmärtää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1757",
    "sv": "begripa, begriper, begrep, begripit",
    "fi": "ymmärtää, käsittää",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1758",
    "sv": "sydlig",
    "fi": "eteläinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1759",
    "sv": "synas, syns, syndes, synts",
    "fi": "näkyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1760",
    "sv": "sysselsätta, sysselsätter, sysselsatte, sysselsatt",
    "fi": "työllistää",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1761",
    "sv": "syssla med yoga / hålla på med yoga",
    "fi": "harrastaa joogaa",
    "note": "taivutus I; taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1762",
    "sv": "syssla med dans / hålla på med dans",
    "fi": "harrastaa tanssia",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1763",
    "sv": "syssla med friidrott / hålla på med friidrott",
    "fi": "harrastaa yleisurheilua",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1764",
    "sv": "syssla med kampsporter / hålla på med kampsporter",
    "fi": "harrastaa kamppailulajeja",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1765",
    "sv": "syssla med lagsporter / hålla på med lagsporter",
    "fi": "harrastaa joukkuelajeja",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1766",
    "sv": "syssla, sysslar, sysslade, sysslat med ngt",
    "fi": "puuhata, puuhailla jnk kanssa",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1767",
    "sv": "så gott jag kan",
    "fi": "niin hyvin kuin osaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1768",
    "sv": "så länge någonting händer",
    "fi": "kunhan jotain tapahtuu",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1769",
    "sv": "så",
    "fi": "niin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1770",
    "sv": "Sådär.",
    "fi": "Kas noin.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1771",
    "sv": "sågtandad",
    "fi": "sahalaitainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1772",
    "sv": "såra, sårar, sårade, sårat",
    "fi": "loukata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1773",
    "sv": "såsom, det är såsom jag säger",
    "fi": "niin kuin, kuten",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1774",
    "sv": "såväl - som",
    "fi": "sekä - että",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1775",
    "sv": "säga, säger, sade, sagt",
    "fi": "sanoa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1776",
    "sv": "sända, sänder, sände, sänt",
    "fi": "lähettää (esim. tv:stä)",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1777",
    "sv": "särskild",
    "fi": "erityinen, tietty, erillinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1778",
    "sv": "särskilt",
    "fi": "erityisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1779",
    "sv": "sätta på sig skorna; ta av sig skorna",
    "fi": "laittaa kengät jalkaan; ottaa kengät pois",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1780",
    "sv": "söka, söker, sökte, sökt information på nätet",
    "fi": "etsiä tietoa netistä",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1781",
    "sv": "sörja över något",
    "fi": "surra, murehtia jotakin",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1782",
    "sv": "sörja för något",
    "fi": "huolehtia jostakin",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1783",
    "sv": "söt",
    "fi": "makea, söpö, suloinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1784",
    "sv": "söt, sött, söta",
    "fi": "suloinen, makea, söpö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1785",
    "sv": "söt, -t, -a",
    "fi": "makea",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1786",
    "sv": "sötsaker, sötsakerna",
    "fi": "makeiset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1787",
    "sv": "ta det säkra före det osäkra",
    "fi": "pelata varman päälle",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1788",
    "sv": "ta emot",
    "fi": "saada, vastaanottaa",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1789",
    "sv": "ta ett steg",
    "fi": "ottaa askel",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1790",
    "sv": "ta i land",
    "fi": "mennä, nousta maihin",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1791",
    "sv": "ta illa upp",
    "fi": "pahoittaa mielensä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1792",
    "sv": "ta itu med något",
    "fi": "ryhtyä jhkin, käsitellä jtkin, hoitaa jtkin, kohdata",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1793",
    "sv": "ta något till fånga",
    "fi": "ottaa kiinni / saaliikseen, vangita",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1794",
    "sv": "ta seden dit man kommer",
    "fi": "(olla) maassa maan tavalla",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1795",
    "sv": "ta sig någonstans / till Finland",
    "fi": "mennä / päästä jonnekin",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1796",
    "sv": "ta ställning till",
    "fi": "ottaa kantaa jhkin",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1797",
    "sv": "ta av sig något",
    "fi": "riisuutua, riisua yltään",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1798",
    "sv": "klä av sig något",
    "fi": "riisuutua, riisua yltään",
    "note": "taivutus III",
    "kind": "phrase"
  },
  {
    "id": "v1799",
    "sv": "ta, tar, tog, tagit det lugnt",
    "fi": "ottaa rauhallisesti",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1800",
    "sv": "ta, tar, tog, tagit spellektioner",
    "fi": "ottaa soittotunteja",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1801",
    "sv": "ta studenten",
    "fi": "päästä ylioppilaaksi",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1802",
    "sv": "skriva studenten",
    "fi": "kirjoittaa ylioppilaaksi",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1803",
    "sv": "bli student",
    "fi": "tulla ylioppilaaksi",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1804",
    "sv": "Tack, bara bra.",
    "fi": "Kiitos, hyvää.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1805",
    "sv": "Tack, jag har det bra.",
    "fi": "Kiitos, minulla menee hyvin.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1806",
    "sv": "Tack för maten.",
    "fi": "Kiitos ruoasta.",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1807",
    "sv": "tack vare X",
    "fi": "kiitos X:n",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1808",
    "sv": "tack",
    "fi": "kiitos",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1809",
    "sv": "tajt, -, -a",
    "fi": "tiukka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1810",
    "sv": "tala, talar, talade, talat",
    "fi": "puhua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1811",
    "sv": "tala för något",
    "fi": "puhua jonkin puolesta, kannattaa",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1812",
    "sv": "tala med någon",
    "fi": "puhua jollekulle / jonkun kanssa",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1813",
    "sv": "taskig, -t, -a",
    "fi": "ilkeä, inhottava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1814",
    "sv": "teckna, tecknar, tecknade, tecknat",
    "fi": "piirtää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1815",
    "sv": "teoretisk, teoretiskt, teoretiska",
    "fi": "teoreettinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1816",
    "sv": "Thailand",
    "fi": "Thaimaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1817",
    "sv": "tidsödande",
    "fi": "aikaavievä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1818",
    "sv": "tidvis är hon trött på det",
    "fi": "hän on ajoittain kyllästynyt siihen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1819",
    "sv": "tidvis",
    "fi": "ajoittain",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1820",
    "sv": "till efterrätt",
    "fi": "jälkiruoaksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1821",
    "sv": "till exempel",
    "fi": "esimerkiksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1822",
    "sv": "till följd av något",
    "fi": "jonkin seurauksena",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1823",
    "sv": "på grund av något",
    "fi": "jonkin takia / vuoksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1824",
    "sv": "Till min familj hör ...",
    "fi": "Perheeseeni kuuluu...",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1825",
    "sv": "till minne av ngn",
    "fi": "jonkun muistoksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1826",
    "sv": "till råga på allt",
    "fi": "kaiken kukkuraksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1827",
    "sv": "till slut",
    "fi": "lopulta",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1828",
    "sv": "Till Sverige - varför inte?",
    "fi": "Ruotsiin - miksi ei?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1829",
    "sv": "till Sverige",
    "fi": "Ruotsiin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1830",
    "sv": "till utlandet",
    "fi": "ulkomaille",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1831",
    "sv": "till varandra",
    "fi": "toisilleen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1832",
    "sv": "till / för halva priset",
    "fi": "puoleen hintaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1833",
    "sv": "tillbringa, tillbringar, tillbringade, tillbringat",
    "fi": "viettää & kuluttaa aikaa, käyttää, kuluttaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1834",
    "sv": "tillbringa, tillbringar, tillbringade, tillbringat",
    "fi": "viettää (aikaa)",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1835",
    "sv": "tillfredsställd",
    "fi": "tyytyväinen (nöjd)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1836",
    "sv": "tillfråga, tillfrågar, tillfrågade, tillfrågat",
    "fi": "kysyä, kysellä, tiedustella",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1837",
    "sv": "tillförlitlig, -t, -a",
    "fi": "luotettava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1838",
    "sv": "tillgodose, -ser, -såg, -sett",
    "fi": "tyydyttää, täyttää, huolehtia, hankkia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1839",
    "sv": "tillgänglig",
    "fi": "saatavissa / käytettävissä oleva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1840",
    "sv": "tillhöra, tillhör, tillhörde, tillhört",
    "fi": "kuulua johonkin / (joukkoon)",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1841",
    "sv": "tillmötesgå någon / (en önska)",
    "fi": "tehdä jollekin mieliksi, (täyttää jonkun toive)",
    "note": "kirjakielinen",
    "kind": "phrase"
  },
  {
    "id": "v1842",
    "sv": "tillsammans",
    "fi": "yhdessä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1843",
    "sv": "tiotals människor",
    "fi": "kymmeniä ihmisiä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1844",
    "sv": "ett tiotal människor",
    "fi": "kymmenkunta ihmistä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1845",
    "sv": "ett femtiotal människor",
    "fi": "viitisenkymmentä ihmistä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1846",
    "sv": "titta, tittar, tittade, tittat på filmer",
    "fi": "katsoa elokuvia",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1847",
    "sv": "titta, tittar, tittade, tittat på serier",
    "fi": "katsoa sarjoja",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1848",
    "sv": "tjock",
    "fi": "paksu, tiheä, sakea",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1849",
    "sv": "toppnyheter, -na",
    "fi": "pääuutiset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1850",
    "sv": "torr",
    "fi": "kuiva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1851",
    "sv": "traditionell, -t, -a",
    "fi": "perinteinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1852",
    "sv": "tre gånger i veckan",
    "fi": "kolme kertaa viikossa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1853",
    "sv": "tredje gången gillt",
    "fi": "kolmas kerta toden sanoo",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1854",
    "sv": "trendig, -t, -a",
    "fi": "trendikäs",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1855",
    "sv": "trevlig, -t, -a",
    "fi": "mukava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1856",
    "sv": "trist",
    "fi": "synkkä, harmaa, ankea",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1857",
    "sv": "tro, tror, trodde, trott",
    "fi": "uskoa, luulla",
    "note": "taivutus III",
    "kind": "word"
  },
  {
    "id": "v1858",
    "sv": "trogen, troget, trogna",
    "fi": "uskollinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1859",
    "sv": "lojal, -t, -a",
    "fi": "uskollinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1860",
    "sv": "trovärdig, -t, -a",
    "fi": "uskottava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1861",
    "sv": "trycka, trycker, tryckte, tryckt",
    "fi": "painaa, naputella",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1862",
    "sv": "trygg, tryggt, trygga",
    "fi": "turvallinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1863",
    "sv": "en trygghet, -en",
    "fi": "turvallisuus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1864",
    "sv": "träna, tränar, tränade, tränat",
    "fi": "harjoitella, treenata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1865",
    "sv": "trött, -, -a",
    "fi": "väsynyt",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1866",
    "sv": "tunn, tunt, tunna",
    "fi": "ohut",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1867",
    "sv": "smal, -t, -a",
    "fi": "kapea, laiha, hoikka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1868",
    "sv": "tusentals sjöar",
    "fi": "tuhansia järviä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1869",
    "sv": "tveksam",
    "fi": "epäileväinen, epäilevä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1870",
    "sv": "tvivla på någon / något",
    "fi": "epäillä jotakuta / jotakin, kyseenalaistaa jtkin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1871",
    "sv": "tvåspråkig, -t, -a",
    "fi": "kaksikielinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1872",
    "sv": "tweeta, tweetar, tweetade, tweetat",
    "fi": "tviitata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1873",
    "sv": "twittra, twittrar, twittrade, twittrat",
    "fi": "tviitata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1874",
    "sv": "tycka, tycker, tyckte, tyckt om att göra ngt",
    "fi": "pitää jnk tekemisestä",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1875",
    "sv": "tycka, tycker, tyckte, tyckt",
    "fi": "olla jtak mieltä",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1876",
    "sv": "tycka, tycker, tyckte, tyckt om ngt",
    "fi": "pitää, tykätä jstak",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1877",
    "sv": "tyckas, tycks, tycktes, tycks",
    "fi": "tuntua, vaikuttaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1878",
    "sv": "tydlig",
    "fi": "selvä, kirkas, selkeä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1879",
    "sv": "tydligen",
    "fi": "näköjään, ilmeisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1880",
    "sv": "bevisligen",
    "fi": "todistetusti, ilmeisesti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1881",
    "sv": "typiskt för ngn",
    "fi": "tyypillistä jllkn",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1882",
    "sv": "tysk, tyskt, tyska",
    "fi": "saksalainen (adj.)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1883",
    "sv": "tyska",
    "fi": "saksa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1884",
    "sv": "tyst, tyst, tysta",
    "fi": "hiljainen, äänetön",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1885",
    "sv": "tystlåten, -låtet, -låtna",
    "fi": "hiljainen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1886",
    "sv": "Tyypillistä Suomelle",
    "fi": "Typiskt för Finland",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1887",
    "sv": "tåla, tål, tålde, tålt",
    "fi": "sietää, kestää, suvaita",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1888",
    "sv": "tålig",
    "fi": "kärsivällinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1889",
    "sv": "tålmodig",
    "fi": "kärsivällinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1890",
    "sv": "tålmodig, -t, -a",
    "fi": "kärsivällinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1891",
    "sv": "tända, tänder, tände, tänt",
    "fi": "sytyttää",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1892",
    "sv": "tänka, tänker, tänkte, tänkt positivt",
    "fi": "ajatella positiivisesti",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1893",
    "sv": "tänka, tänker, tänkte, tänkt på ngt",
    "fi": "ajatella jtak",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v1894",
    "sv": "tänkbar",
    "fi": "ajateltavissa - kuviteltavissa oleva,",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1895",
    "sv": "tävla, tävlar, tävlade, tävlat",
    "fi": "kilpailla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1896",
    "sv": "tävlingsinriktad, -inriktat, -inriktade",
    "fi": "kilpailuhenkinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1897",
    "sv": "törstig, -t, -a",
    "fi": "janoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1898",
    "sv": "umgås, umgås, umgicks, umgåtts med kompisar",
    "fi": "olla kavereiden kanssa",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1899",
    "sv": "undvika, undviker, undvek, undvikit",
    "fi": "välttää",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1900",
    "sv": "undan",
    "fi": "pois, pois alta, syrjässä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1901",
    "sv": "hålla sig undan något",
    "fi": "välttää jotakin, pysytellä erossa jostakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1902",
    "sv": "undanhålla, undanhåller, undanhöll, undanhållit",
    "fi": "kätkeä, salata, olla antamatta jtkin jollekin",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1903",
    "sv": "undersöka, undersöker, undersökte, undersökt",
    "fi": "tutkia",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1904",
    "sv": "underbar",
    "fi": "ihmeellinen, ihana, kiva, mukava, upea, hieno",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1905",
    "sv": "underhållande (tpm)",
    "fi": "viihdyttävä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1906",
    "sv": "underkänd, underkänt, underkända",
    "fi": "hylätty",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1907",
    "sv": "underlig",
    "fi": "kummallinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1908",
    "sv": "understöda, understöder, understödde, understött ngt",
    "fi": "kannattaa jtkin",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1909",
    "sv": "undervisa, undervisar, undervisade, undervisat",
    "fi": "opettaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1910",
    "sv": "undervisa i engelska",
    "fi": "opettaa englantia",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1911",
    "sv": "undervisning, -en",
    "fi": "opetus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1912",
    "sv": "ungdomar, ungdomarna",
    "fi": "nuoret",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1913",
    "sv": "unna någon något",
    "fi": "suoda jollekin jotakin",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1914",
    "sv": "unna henne ledighet",
    "fi": "suoda hänelle vapaata",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1915",
    "sv": "unna, unnar, unnade, unnat sig ngt",
    "fi": "suoda itselleen jtak",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v1916",
    "sv": "uppdatera, uppdaterar, uppdaterade, uppdaterat",
    "fi": "päivittää",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1917",
    "sv": "uppfylla, uppfyller, uppfyllde, uppfyllt",
    "fi": "toteuttaa, täyttää (esim. jtkin ehdot)",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1918",
    "sv": "uppföra, -för, -förde, -fört",
    "fi": "rakentaa, rakennuttaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1919",
    "sv": "uppge, uppger, uppgav, uppgett",
    "fi": "ilmoittaa, kertoa",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1920",
    "sv": "upphetsad",
    "fi": "innostunut, kiihtynyt",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1921",
    "sv": "uppmuntra, uppmuntrar, uppmuntrade, uppmuntrat",
    "fi": "kannustaa, viihdyttää, ilahduttaa, rohkaista",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1922",
    "sv": "uppmärksamma, uppmärksammar, uppmärksammade, uppmärksammat",
    "fi": "kiinnittää huomio johonkin, huomata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1923",
    "sv": "upprepa, upprepar, upprepade, upprepat",
    "fi": "toistaa, kerrata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1924",
    "sv": "uppräkna, uppräknar, uppräknade, uppräknat",
    "fi": "luetella",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1925",
    "sv": "uppskatta, uppskattar, uppskattade, uppskattat",
    "fi": "arvioida, arvostaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1926",
    "sv": "uppträda, uppträder, uppträdde, uppträtt",
    "fi": "esiintyä",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1927",
    "sv": "upptäcka, -er, -te, -t (något)",
    "fi": "huomata, havaita jotain",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1928",
    "sv": "uppvisa, uppvisar, uppvisade, uppvisat",
    "fi": "näyttää, osoittaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1929",
    "sv": "sport, -en",
    "fi": "urheilu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1930",
    "sv": "ursäkta",
    "fi": "anteeksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1931",
    "sv": "utan minsta tanke",
    "fi": "ilman pienintäkään aavistusta / ajatusta",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1932",
    "sv": "utan tvivel",
    "fi": "epäilemättä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1933",
    "sv": "utan tvekan",
    "fi": "epäilemättä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1934",
    "sv": "utan tvivel / tvekan har någon fel",
    "fi": "epäilemättä joku on väärässä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1935",
    "sv": "utan",
    "fi": "vaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1936",
    "sv": "utbilda sig till läkare",
    "fi": "kouluttautua lääkäriksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1937",
    "sv": "utbryta, utbryter, utbröt, utbrutit",
    "fi": "alkaa, puhjeta, syttyä",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1938",
    "sv": "när brand utbryter",
    "fi": "kun syttyy tulipalo",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1939",
    "sv": "utgå, utgår, utgick, utgått",
    "fi": "lähteä, tulla ulos",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v1940",
    "sv": "utgå från någonstans",
    "fi": "olla peräisin jostakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1941",
    "sv": "utmana, utmanar, utmanade, utmanat",
    "fi": "ärsyttää, uhmata, haastaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1942",
    "sv": "utomlands",
    "fi": "ulkomailla, ulkomaille",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1943",
    "sv": "utomordentlig",
    "fi": "erinomainen, suurenmoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1944",
    "sv": "utrikesnyheter, -na",
    "fi": "ulkomaan uutiset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1945",
    "sv": "utseende, -t",
    "fi": "ulkonäkö",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1946",
    "sv": "utsträcka, utsträcker, utsträckte, utsträckt",
    "fi": "ulottaa, laajentaa, ojentaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1947",
    "sv": "en utsträckning, -en, -ar, -arna 2",
    "fi": "laajuus, ulottuvuus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1948",
    "sv": "uttrycka, uttrycker, uttryckte, uttryckt",
    "fi": "ilmaista, pukea sanoiksi",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1949",
    "sv": "ett uttryck, -et, -, -en 5",
    "fi": "ilmaus, sanontatapa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1950",
    "sv": "uttråkad",
    "fi": "tylsistynyt, kyllästynyt",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1951",
    "sv": "utveckla, utvecklar, utvecklade, utvecklat",
    "fi": "kehittää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1952",
    "sv": "utvisa, utvisar, utvisade, utvisat",
    "fi": "osoittaa, näyttää, karkottaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1953",
    "sv": "utöver",
    "fi": "lisäksi, yli",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1954",
    "sv": "därutöver",
    "fi": "lisäksi, sen lisäksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1955",
    "sv": "vacker, vackert, vackra",
    "fi": "kaunis",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1956",
    "sv": "vad du har för livsstil",
    "fi": "millainen elämäntyyli sinulla on",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1957",
    "sv": "vad har du för mobilnummer?",
    "fi": "mikä kännykkänumerosi on?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1958",
    "sv": "vad som helst",
    "fi": "mitä tahansa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1959",
    "sv": "valfri",
    "fi": "valinnainen, vapaavalintainen, vapaaehtoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1960",
    "sv": "valfri, -tt, -a",
    "fi": "valinnainen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1961",
    "sv": "vanlig, -t, -a",
    "fi": "tavallinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1962",
    "sv": "var så god",
    "fi": "ole hyvä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1963",
    "sv": "vara bekymrad över någon",
    "fi": "olla huolissaan jostakusta",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1964",
    "sv": "vara giltig",
    "fi": "olla voimassa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1965",
    "sv": "vara i kläm",
    "fi": "olla puristuksissa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1966",
    "sv": "klämma, klämmer, klämde, klämt",
    "fi": "puristaa, ahdistaa, sulloa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v1967",
    "sv": "vara instängd",
    "fi": "olla suljettuna (sisään), lukkojen takana",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1968",
    "sv": "vara bra på ngt",
    "fi": "olla hyvä jssak",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1969",
    "sv": "vara född, fött, födda",
    "fi": "olla syntynyt",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1970",
    "sv": "vara förkyld, förkylt, förkylda",
    "fi": "olla vilustunut",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1971",
    "sv": "vara klädd, klätt, klädda i ngt",
    "fi": "olla pukeutunut jhk",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1972",
    "sv": "vara kort, -t, -a",
    "fi": "olla lyhyt",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1973",
    "sv": "vara ljushårig, -t, -a",
    "fi": "olla vaaleahiuksinen",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1974",
    "sv": "vara lång, -t, -a",
    "fi": "olla pitkä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1975",
    "sv": "vara mager, magert, magra",
    "fi": "olla laiha",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1976",
    "sv": "vara med i scouterna",
    "fi": "olla partiossa",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1977",
    "sv": "vara mörkhårig, -t, -a",
    "fi": "olla tummahiuksinen",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1978",
    "sv": "vara skallig, -t, -a",
    "fi": "olla kalju",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1979",
    "sv": "vara slank, -t, -a",
    "fi": "olla hoikka",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1980",
    "sv": "vara sportig, -t, -a",
    "fi": "olla urheilullinen",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1981",
    "sv": "vara till sin karaktär / personlighet",
    "fi": "olla luonteeltaan",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1982",
    "sv": "vara tjock, -t, -a",
    "fi": "olla lihava",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1983",
    "sv": "vara med i församlingen",
    "fi": "olla mukana seurakunnan toiminnassa",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1984",
    "sv": "vara, är, var, varit beroende av ngt",
    "fi": "olla riippuvainen jstak",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1985",
    "sv": "vara, är, var, varit sig själv",
    "fi": "olla oma itsensä",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1986",
    "sv": "vara, är, var, varit vid datorn",
    "fi": "olla koneella",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v1987",
    "sv": "vara, är, var, varit",
    "fi": "olla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1988",
    "sv": "varaktig",
    "fi": "pysyvästi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1989",
    "sv": "varandra",
    "fi": "toisensa, toisiaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1990",
    "sv": "varannan, var(t) tredje, var(t) fjärde",
    "fi": "joka toinen, kolmas, neljäs",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1991",
    "sv": "vartannat / vart tredje år",
    "fi": "joka toinen / joka kolmas vuosi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1992",
    "sv": "vardaglig, -t, -a",
    "fi": "arkinen, arkipäiväinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1993",
    "sv": "varför",
    "fi": "miksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1994",
    "sv": "vartannat veckoslut",
    "fi": "joka toinen viikonloppu",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1995",
    "sv": "varva, varvar, varvade, varvat ner",
    "fi": "hidastaa tahtia",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1996",
    "sv": "vegansk mat",
    "fi": "vegaaninen ruoka",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v1997",
    "sv": "vem",
    "fi": "kuka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v1998",
    "sv": "verka, verkar, verkade, verkat",
    "fi": "vaikuttaa (joltakin)",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v1999",
    "sv": "verkligen",
    "fi": "todellakin, tosiaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2000",
    "sv": "veta på förhand / i förväg",
    "fi": "tietää etukäteen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2001",
    "sv": "veta, vet, visste, vetat om ngt",
    "fi": "tietää jstak",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2002",
    "sv": "vetenskapsnyheter, -na",
    "fi": "tiedeuutiset",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2004",
    "sv": "vid andra försöket",
    "fi": "toisella yrittämällä",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2005",
    "sv": "grönsaker, frukt och bär",
    "fi": "vihanneksia, hedelmiä ja marjoja",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2006",
    "sv": "viktig, viktigt, viktiga för ngn",
    "fi": "tärkeä jklle",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2007",
    "sv": "viktigare",
    "fi": "tärkeämpi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2008",
    "sv": "vila, vilar, vilade, vilat",
    "fi": "levätä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2009",
    "sv": "vila, vilar, vilade, vilat",
    "fi": "levätä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2010",
    "sv": "vilja, vill, ville, velat",
    "fi": "haluta, tahtoa",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v2011",
    "sv": "vilken, vilket, vilka",
    "fi": "mikä, mitkä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2012",
    "sv": "vilket datum är det i dag? vad är det för datum i dag?",
    "fi": "monesko päivä tänään on?",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2013",
    "sv": "vingla, vinglar, vinglade, vinglat",
    "fi": "horjua, huojua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2014",
    "sv": "vinna, vinner, vann, vunnit",
    "fi": "voittaa",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v2015",
    "sv": "vinterbada, vinterbadar, vinterbadade, vinterbadat",
    "fi": "uida avannossa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2016",
    "sv": "vintermörker polarnatt",
    "fi": "kaamos",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2017",
    "sv": "viral, -t, -a",
    "fi": "viraali",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2018",
    "sv": "visa, visar, visade, visat",
    "fi": "näyttää, osoittaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2019",
    "sv": "visserligen",
    "fi": "tosin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2020",
    "sv": "vistas, vistas, vistades, vistats i naturen",
    "fi": "olla, oleskella luonnossa",
    "note": "taivutus I",
    "kind": "phrase"
  },
  {
    "id": "v2021",
    "sv": "vistas, vistas, vistades, vistats",
    "fi": "oleskella",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2022",
    "sv": "vit, -t, -a",
    "fi": "valkoinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2023",
    "sv": "våga, vågar, vågade, vågat",
    "fi": "uskaltaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2024",
    "sv": "Våga vara dig själv!",
    "fi": "Uskalla olla oma itsesi!",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2025",
    "sv": "vår, vårt, våra",
    "fi": "meidän",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2026",
    "sv": "vägra, -r göra något",
    "fi": "kieltäytyä tekemästä jotakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2027",
    "sv": "väldigt mycket",
    "fi": "valtavan paljon",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2028",
    "sv": "väldigt",
    "fi": "valtavan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2029",
    "sv": "välfärd",
    "fi": "hyvinvointi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2030",
    "sv": "välja, väljer, valde, valt",
    "fi": "valita",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2031",
    "sv": "vända, vänder, vände, vänt",
    "fi": "kääntyä, kääntää",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v2032",
    "sv": "vänja sig vid något (ep.)",
    "fi": "tottua johonkin",
    "note": "epäsäännöllinen",
    "kind": "phrase"
  },
  {
    "id": "v2033",
    "sv": "vänlig, -t, -a",
    "fi": "ystävällinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2034",
    "sv": "vänskap, -en",
    "fi": "ystävyys",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2035",
    "sv": "värd att besöka",
    "fi": "vierailun (käynnin) arvoinen",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2036",
    "sv": "Värejä",
    "fi": "Färger",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2037",
    "sv": "väsentlig, -t, -a",
    "fi": "olennainen, tärkeä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2038",
    "sv": "förlänga hållbarheten väsentligt",
    "fi": "pidentää säilyvyyttä olennaisesti",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2039",
    "sv": "växa, växer, växte, växt / vuxit",
    "fi": "kasvaa",
    "note": "taivutus II / IV",
    "kind": "word"
  },
  {
    "id": "v2040",
    "sv": "växa upp",
    "fi": "kasvaa aikuiseksi, varttua",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2041",
    "sv": "yoghurt, -en",
    "fi": "jogurtti",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2042",
    "sv": "yrkeskunskap",
    "fi": "ammattitaito",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2043",
    "sv": "ytterligare",
    "fi": "lisäksi, vielä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2044",
    "sv": "yttrandefrihet, -en",
    "fi": "sananvapaus",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2045",
    "sv": "åka, åker, åkte, åkt skidor",
    "fi": "hiihtää",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v2046",
    "sv": "åka långt bort som utbyteselever",
    "fi": "lähteä kauas vaihto-oppilaiksi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2047",
    "sv": "åka skateboard",
    "fi": "skeitata",
    "note": "taivutus II",
    "kind": "phrase"
  },
  {
    "id": "v2048",
    "sv": "skejta, skejtar, skejtade, skejtat",
    "fi": "skeitata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2049",
    "sv": "åka skridskor",
    "fi": "luistella",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2050",
    "sv": "åka utför",
    "fi": "lasketella",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2051",
    "sv": "åka, åker, åkte, åkt",
    "fi": "mennä, matkustaa",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v2052",
    "sv": "åldras, åldras, åldrades, åldrats",
    "fi": "vanhentua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2053",
    "sv": "ångra, ångrar, ångrade, ångrat",
    "fi": "katua, olla pahoillaan, (kumota)",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2054",
    "sv": "åstadkomma, åstadkommer, åstadkom, åstadkommit",
    "fi": "aiheuttaa, toteuttaa, saada aikaan, saavuttaa",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v2055",
    "sv": "åt vilket håll",
    "fi": "mihin suuntaan",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2056",
    "sv": "återhämta, återhämtar, återhämtade, återhämtat sig",
    "fi": "palautua, toipua",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2058",
    "sv": "återvända, återvänder, återvände, återvänt",
    "fi": "palata",
    "note": "taivutus II",
    "kind": "word"
  },
  {
    "id": "v2059",
    "sv": "åtgärda, åtgärdar, åtgärdade, åtgärdat",
    "fi": "korjata",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2060",
    "sv": "ägna, ägnar, ägnade, ägnat",
    "fi": "omistaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2061",
    "sv": "äkta (tpm)",
    "fi": "aito",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2062",
    "sv": "älska, älskar, älskade, älskat",
    "fi": "rakastaa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2063",
    "sv": "ändå",
    "fi": "silti, kuitenkin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2064",
    "sv": "ängslig",
    "fi": "levoton, huolestunut, pelokas",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2065",
    "sv": "det är i min smak",
    "fi": "se on minun makuuni",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2066",
    "sv": "ärlig, -t, -a",
    "fi": "rehellinen",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2067",
    "sv": "äta, äter, åt, ätit gott",
    "fi": "syödä hyvin",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v2068",
    "sv": "äta, äter, åt, ätit hälsosamt",
    "fi": "syödä terveellisesti",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v2069",
    "sv": "äta, äter, åt, ätit ohälsosamt",
    "fi": "syödä epäterveellisesti",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v2070",
    "sv": "äta, äter, åt, ätit regelbundet",
    "fi": "syödä säännöllisesti",
    "note": "taivutus IV",
    "kind": "phrase"
  },
  {
    "id": "v2071",
    "sv": "äta, äter, åt, ätit",
    "fi": "syödä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2072",
    "sv": "även",
    "fi": "jopa, vieläpä, myös, -kin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2073",
    "sv": "öka markant",
    "fi": "kasvaa selvästi, huomattavasti, silmiinpistävästi",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2074",
    "sv": "en ökning med 20 %",
    "fi": "20 prosentin kasvu",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2075",
    "sv": "öm, ömt, ömma",
    "fi": "hellä, herkkä, arka",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2076",
    "sv": "önska, önskar, önskade, önskat",
    "fi": "haluta, toivoa",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2077",
    "sv": "önskad, önskat, önskade",
    "fi": "haluttu, toivottu",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2078",
    "sv": "öppen, öppet, öppna",
    "fi": "avoin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2079",
    "sv": "överdriven, -t, -na",
    "fi": "liioiteltu, kohtuuton",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2080",
    "sv": "övergiven, övergivet, övergivna",
    "fi": "hylätty",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2081",
    "sv": "överge, överger, övergav, övergivit",
    "fi": "hylätä, luopua, lakkauttaa, lopettaa",
    "note": "taivutus IV",
    "kind": "word"
  },
  {
    "id": "v2082",
    "sv": "överklaga, överklagar, överklagade, överklagat",
    "fi": "valittaa (virallisesti)",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2083",
    "sv": "överlämna, överlämnar, överlämnade, överlämnat",
    "fi": "jättää, antaa, luovuttaa, antaa huoleksi",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2084",
    "sv": "överraskande annorlunda än",
    "fi": "yllättävän erilaista kuin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2085",
    "sv": "överträffa sig, överträffar sig, överträffade sig, överträffat sig",
    "fi": "ylittää, voittaa itsensä",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2086",
    "sv": "övertyga, övertygar, övertygade, övertygat",
    "fi": "vakuuttaa, saada vakuuttuneeksi",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2087",
    "sv": "övertygad om något",
    "fi": "vakuuttunut, varma jostakin",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2088",
    "sv": "övervaka, övervakar, övervakade, övervakat",
    "fi": "valvoa, tarkkailla",
    "note": "taivutus I",
    "kind": "word"
  },
  {
    "id": "v2089",
    "sv": "överväldigande",
    "fi": "ylivoimainen, musertava",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2090",
    "sv": "övrig, -t, -a",
    "fi": "toinen, muu, jäljellä oleva",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2091",
    "sv": "binda, binder, band, bundit",
    "fi": "sitoa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2092",
    "sv": "bita, biter, bet, bitit",
    "fi": "purra",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2093",
    "sv": "bjuda, bjuder, bjöd, bjudit",
    "fi": "tarjota (jotain konkreettista)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2094",
    "sv": "erbjuda, erbjuder, erbjöd, erbjudit",
    "fi": "tarjota (jotain abstraktia)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2095",
    "sv": "förbjuda, förbjuder, förbjöd, förbjudit",
    "fi": "kieltää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2096",
    "sv": "brinna, brinner, brann, brunnit",
    "fi": "palaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2097",
    "sv": "brista, brister, brast, brustit",
    "fi": "mennä rikki, murtua, puuttua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2098",
    "sv": "avbryta, avbryter, avbröt, avbrutit",
    "fi": "keskeyttää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2099",
    "sv": "böra, bör, borde, bort",
    "fi": "pitää, tulee tehdä jotakin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2100",
    "sv": "dra, drar, drog, dragit",
    "fi": "vetää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2101",
    "sv": "bedra, bedrar, bedrog, bedragit",
    "fi": "pettää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2102",
    "sv": "bidra, bidrar, bidrog, bidragit",
    "fi": "myötävaikuttaa, avustaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2103",
    "sv": "föredra, föredrar, föredrog, föredragit",
    "fi": "pitää parempana, suosia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2104",
    "sv": "driva, driver, drev, drivit",
    "fi": "ajaa, ajelehtia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2105",
    "sv": "duga, duger, dög, dugt",
    "fi": "kelvata",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2106",
    "sv": "dyka, dyker, dök, dykt",
    "fi": "sukeltaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2107",
    "sv": "dö, dör, dog, dött",
    "fi": "kuolla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2108",
    "sv": "dölja, döljer, dolde, dolt",
    "fi": "kätkeä, piilottaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2109",
    "sv": "falla, faller, föll, fallit",
    "fi": "pudota, kaatua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2110",
    "sv": "fara, far, for, farit",
    "fi": "matkustaa, mennä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2111",
    "sv": "finna, finner, fann, funnit",
    "fi": "löytää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2112",
    "sv": "flyga, flyger, flög, flugit",
    "fi": "lentää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2113",
    "sv": "flyta, flyter, flöt, flutit",
    "fi": "kellua, virrata",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2114",
    "sv": "frysa, fryser, frös, frusit",
    "fi": "palella, jäätyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2115",
    "sv": "få, får, fick, fått",
    "fi": "saada",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2116",
    "sv": "försvinna, försvinner, försvann, försvunnit",
    "fi": "kadota",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2117",
    "sv": "ge, ger, gav, gett",
    "fi": "antaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2118",
    "sv": "gripa, griper, grep, gripit",
    "fi": "tarttua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2119",
    "sv": "gråta, gråter, grät, gråtit",
    "fi": "itkeä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2120",
    "sv": "gå, går, gick, gått",
    "fi": "kävellä, mennä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2121",
    "sv": "göra, gör, gjorde, gjort",
    "fi": "tehdä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2122",
    "sv": "heta, heter, hette, hetat",
    "fi": "olla nimeltään",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2123",
    "sv": "hinna, hinner, hann, hunnit",
    "fi": "ehtiä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2124",
    "sv": "hålla, håller, höll, hållit",
    "fi": "pitää (esim. puhe)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2125",
    "sv": "kliva, kliver, klev, klivit",
    "fi": "kiivetä, astua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2126",
    "sv": "knyta, knyter, knöt, knutit",
    "fi": "solmia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2127",
    "sv": "kunna, kan, kunde, kunnat",
    "fi": "osata, voida",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2128",
    "sv": "le, ler, log, lett",
    "fi": "hymyillä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2129",
    "sv": "lida, lider, led, lidit",
    "fi": "kärsiä, kulua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2130",
    "sv": "ligga, ligger, låg, legat",
    "fi": "maata, sijaita",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2131",
    "sv": "ljuga, ljuger, ljög, ljugit",
    "fi": "valehdella",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2132",
    "sv": "låta, låter, lät, låtit",
    "fi": "antaa, sallia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2133",
    "sv": "förlåta, förlåter, förlät, förlåtit",
    "fi": "antaa anteeksi",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2134",
    "sv": "lägga, lägger, lade, lagt",
    "fi": "asettaa makuulle",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2135",
    "sv": "-, måste, måste, -",
    "fi": "täytyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2136",
    "sv": "njuta, njuter, njöt, njutit",
    "fi": "nauttia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2137",
    "sv": "rida, rider, red, ridit",
    "fi": "ratsastaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2138",
    "sv": "rinna, rinner, rann, runnit",
    "fi": "valua, virrata",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2139",
    "sv": "riva, river, rev, rivit",
    "fi": "repiä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2140",
    "sv": "se, ser, såg, sett",
    "fi": "nähdä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2141",
    "sv": "sitta, sitter, satt, suttit",
    "fi": "istua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2142",
    "sv": "sjunka, sjunker, sjönk, sjunkit",
    "fi": "upota, laskea",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2143",
    "sv": "skina, skiner, sken, skinit",
    "fi": "paistaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2144",
    "sv": "skjuta, skjuter, sköt, skjutit",
    "fi": "ampua, työntää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2145",
    "sv": "-, ska, skulle, -",
    "fi": "pitää, tulee tehdä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2146",
    "sv": "skrika, skriker, skrek, skrikit",
    "fi": "huutaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2147",
    "sv": "sluta, sluter, slöt, slutit",
    "fi": "sulkea, solmia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2148",
    "sv": "slå, slår, slog, slagit",
    "fi": "lyödä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2149",
    "sv": "slåss, slåss, slogs, slagits",
    "fi": "tapella",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2150",
    "sv": "sova, sover, sov, sovit",
    "fi": "nukkua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2151",
    "sv": "spricka, spricker, sprack, spruckit",
    "fi": "haljeta, puhjeta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2152",
    "sv": "sprida, sprider, spred, spridit",
    "fi": "levittää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2153",
    "sv": "sticka, sticker, stack, stuckit",
    "fi": "pistää, häipyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2154",
    "sv": "stiga, stiger, steg, stigit",
    "fi": "nousta, astua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2155",
    "sv": "stjäla, stjäl, stal, stulit",
    "fi": "varastaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2156",
    "sv": "stryka, stryker, strök, strukit",
    "fi": "silittää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2157",
    "sv": "stå, står, stod, stått",
    "fi": "seisoa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2158",
    "sv": "suga, suger, sög, sugit",
    "fi": "imeä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2159",
    "sv": "supa, super, söp, supit",
    "fi": "ryypätä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2160",
    "sv": "svära, svär, svor, svurit",
    "fi": "vannoa, kirota",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2161",
    "sv": "sälja, säljer, sålde, sålt",
    "fi": "myydä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2162",
    "sv": "sätta, sätter, satte, satt",
    "fi": "asettaa istumaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2163",
    "sv": "ta, tar, tog, tagit",
    "fi": "ottaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2164",
    "sv": "veta, vet, visste, vetat",
    "fi": "tietää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2165",
    "sv": "vika, viker, vek, vikit",
    "fi": "taittaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2166",
    "sv": "vänja, vänjer, vande, vant",
    "fi": "totuttaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2167",
    "sv": "innebära, innebär, innebar, inneburit",
    "fi": "tarkoittaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2168",
    "sv": "dyka upp, dyker upp, dök upp, dykt upp",
    "fi": "ilmestyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2169",
    "sv": "befinna sig, befinner sig, befann sig, befunnit sig",
    "fi": "oleskella",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2170",
    "sv": "uppfinna, uppfinner, uppfann, uppfunnit",
    "fi": "keksiä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2171",
    "sv": "ge upp, ger upp, gav upp, givit upp",
    "fi": "luovuttaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2172",
    "sv": "medge, medger, medgav, medgivit",
    "fi": "myöntää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2173",
    "sv": "utge, utger, utgav, utgivit",
    "fi": "julkaista",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2174",
    "sv": "angå, angår, angick, angått",
    "fi": "koskea (asiaa)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2175",
    "sv": "avgå, avgår, avgick, avgått",
    "fi": "lähteä (liikenneväline)",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2176",
    "sv": "begå, begår, begick, begått",
    "fi": "tehdä jotain kielteistä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2177",
    "sv": "ingå, ingår, ingick, ingått",
    "fi": "sisältyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2178",
    "sv": "pågå, pågår, pågick, pågått",
    "fi": "olla käynnissä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2179",
    "sv": "umgås, umgås, umgicks, umgåtts",
    "fi": "olla tekemisissä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2180",
    "sv": "hålla på, håller på, höll på, hållit på",
    "fi": "olla tekemässä jotakin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2181",
    "sv": "behålla, behåller, behöll, behållit",
    "fi": "säilyttää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2182",
    "sv": "förhålla sig, förhåller sig, förhöll sig, förhållit sig",
    "fi": "suhtautua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2183",
    "sv": "innehålla, innehåller, innehöll, innehållit",
    "fi": "sisältää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2184",
    "sv": "underhålla, underhåller, underhöll, underhållit",
    "fi": "viihdyttää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2185",
    "sv": "förekomma, förekommer, förekom, förekommit",
    "fi": "ilmetä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2186",
    "sv": "omkomma, omkommer, omkom, omkommit",
    "fi": "menehtyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2187",
    "sv": "tillåta, tillåter, tillät, tillåtit",
    "fi": "sallia",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2188",
    "sv": "lägga sig, lägger sig, lade sig, lagt sig",
    "fi": "mennä nukkumaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2189",
    "sv": "avlägga, avlägger, avlade, avlagt",
    "fi": "suorittaa tutkinto",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2190",
    "sv": "tillägga, tillägger, tillade, tillagt",
    "fi": "lisätä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2191",
    "sv": "riva ner, river ner, rev ner, rivit ner",
    "fi": "purkaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2192",
    "sv": "se ut, ser ut, såg ut, sett ut",
    "fi": "näyttää joltakin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2193",
    "sv": "se upp, ser upp, såg upp, sett upp",
    "fi": "varoa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2194",
    "sv": "anse, anser, ansåg, ansett",
    "fi": "olla jotakin mieltä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2195",
    "sv": "förutse, förutser, förutsåg, förutsett",
    "fi": "aavistaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2196",
    "sv": "inse, inser, insåg, insett",
    "fi": "tajuta",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2197",
    "sv": "skjuta upp, skjuter upp, sköt upp, skjutit upp",
    "fi": "lykätä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2198",
    "sv": "beskriva, beskriver, beskrev, beskrivit",
    "fi": "kuvailla",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2199",
    "sv": "föreslå, föreslår, föreslog, föreslagit",
    "fi": "ehdottaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2200",
    "sv": "försova sig, försover sig, försov sig, försovit sig",
    "fi": "nukkua pommiin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2201",
    "sv": "avstå, avstår, avstod, avstått",
    "fi": "luopua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2202",
    "sv": "bestå, består, bestod, bestått",
    "fi": "pysyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2203",
    "sv": "bestå av, består av, bestod av, bestått av",
    "fi": "koostua jostakin",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2204",
    "sv": "förstå, förstår, förstod, förstått",
    "fi": "ymmärtää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2205",
    "sv": "påstå, påstår, påstod, påstått",
    "fi": "väittää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2206",
    "sv": "uppstå, uppstår, uppstod, uppstått",
    "fi": "saada alkunsa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2207",
    "sv": "utstå, utstår, utstod, utstått",
    "fi": "sietää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2208",
    "sv": "återstå, återstår, återstod, återstått",
    "fi": "jäädä jäljelle",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2209",
    "sv": "sätta sig, sätter sig, satte sig, satt sig",
    "fi": "istuutua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2210",
    "sv": "bosätta sig, bosätter sig, bosatte sig, bosatt sig",
    "fi": "asettua asumaan",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2211",
    "sv": "ersätta, ersätter, ersatte, ersatt",
    "fi": "korvata",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2212",
    "sv": "fortsätta, fortsätter, fortsatte, fortsatt",
    "fi": "jatkaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2213",
    "sv": "förutsätta, förutsätter, förutsatte, förutsatt",
    "fi": "edellyttää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2214",
    "sv": "översätta, översätter, översatte, översatt",
    "fi": "kääntää",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2215",
    "sv": "anta, antar, antog, antagit",
    "fi": "olettaa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2216",
    "sv": "avta, avtar, avtog, avtagit",
    "fi": "vähentyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2217",
    "sv": "delta, deltar, deltog, deltagit",
    "fi": "osallistua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2218",
    "sv": "tillta, tilltar, tilltog, tilltagit",
    "fi": "lisääntyä",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2219",
    "sv": "avvika, avviker, avvek, avvikit",
    "fi": "poiketa",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2220",
    "sv": "vänja sig, vänjer sig, vande sig, vant sig",
    "fi": "tottua",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2221",
    "sv": "lågtryck, -et",
    "fi": "matalapaine",
    "note": "",
    "kind": "word"
  },
  {
    "id": "v2223",
    "sv": "en minskning med 20 %",
    "fi": "20 prosentin vähennys",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2224",
    "sv": "så länge ingenting händer",
    "fi": "kunhan mitään ei tapahdu",
    "note": "",
    "kind": "phrase"
  },
  {
    "id": "v2225",
    "sv": "frisk, friskt, friska",
    "fi": "terve",
    "note": "",
    "kind": "word"
  },
];
