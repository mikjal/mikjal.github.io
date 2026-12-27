const mt_raw_data = // Spesiaalit ja muut taskukirjat
[ 
    ["MH2002","(2002)","Mä Hessu","70 vuotta Hessuttelua! 288 sivua",20020913],
    ["HJTL2003","(2003)","Hiiri joka tiesi liikaa","Mikki 75 vuotta, 290 sivua",20031010],
    ["SHSP2005","(2005)","Superhessu - sankari paikallaan","Tilanteen tasalla jo 40 vuotta. 256 sivua",20050819],
    ["PJ+2010","(2010)","Puhdasta jälkeä","Annettu lahjana Omo-tuotteiden ostajalle, 132 sivua",20100408],
    ["TATO2012","(2012)","Tähtitoimittaja","Pokkari, 132 sivua",20121011],
    ["2015TK","Taskarispesiaali (2015)","Täyskäki","304 sivua",20151117],
    ["2016LL","Taskarispesiaali (2016)","N:o 436 1/2 - Lamalääke","304 sivua",20160211], // omistan Savonlinna
    ["2016FS","Taskarin futisspesiaali (2016)","Kolmosvoitto","304 sivua",20160614], // omistan
    ["2016MP","Taskarispesiaali (2016)","Munaajan parhaat","304 sivua",20161026],
    ["2017PP","Taskarispesiaali (2017)","N:o 449 1/2 - Peli poikki","256 sivua",20170222],  // omistan Savonlinna
    ["2017KN","Taskarin koodausspesiaali (2017)","Kosketusnäyttö","240 sivua sarjakuvaa! Koodaustietoa ja -tehtäviä! 256 sivua",20170712],
    ["2017KS","Taskarin kesäspesiaali (2017)","Vesipeto","304 sivua",20170614],
    ["2018KT","Taskarin kevätspesiaali (2018)","Setiä ja serkkuja","304 sivua",20180418],
    ["2018KS","Taskarin kesäspesiaali (2018)","Riemuloma","304 sivua",20180613],
    ["2018RT","Rokki-Taskari (2018)","Turmion räpylät","320 sivua",20180815],
    ["2018JT","Joulu-Taskari (2018)","Joulun jättipotti","512 sivua",20181106], // omistan
    ["2019JU","Juhla-Taskari (2019)","Ykkösankka","304 sivua",20190116],
    ["2019HT","Huussi-Taskari (2019)","Täysistunto","304 sivua",20190515],
    ["2019RS","Rötös-Taskari (2019)","Mustakaapu","304 sivua",20190612],
    ["2019JT","Joulu-Taskari (2019)","Hyvää joulua!","512 sivua",20191017],  // omistan
    ["2020FT","Futis-Taskari (2020)","Pöllö peliin!","512 sivua",20200212],
    ["2020UT","Urheilu-Taskari (2020)","Hutikuti","512 sivua",20200407],
    ["2020TK","Taskarispesiaali (2020)","Täyttä kultaa","928 sivua",20200610], // omistan
    ["2020AM","Taskarispesiaali (2020)","Ankkalinnan mestarivarkaat","Tuplataskari, 512 sivua",20200811],
    ["2020ET","Egypti-Taskari (2020)","Matkaopas Egyptiin","164 sivua",20201009],
    ["2020JT","Joulu-Taskari (2020)","Joululahja","512 sivua",20201027],
    ["2020FY","Fyffe-Taskari (2020)","Haluatko triljonääriksi?","Rikastumisen käsikirja. 512 sivua",20201111],
    ["2021ST","Sankari-Taskari (2021)","Arjen supersankarit","512 sivua",20210210],
    ["2021RT","Reissu-Taskari (2021)","Seikkailijan opas","512 sivua",20210414], // omistan
    ["JN2021","Aku Ankan 70v-juhlataskari (2021)","Juhlanokka","Aku Ankka-lehden parhaat sarjat seitsemältä vuosikymmeneltä, 928 sivua.",20210609],
    ["2021AT","Ankanpojat-Taskari (2021)","Voi veljet!","512 sivua",20210811],
    ["2021JT","Joulu-Taskari (2021)","Pakettiratkaisu","512 sivua",20211027],
    ["2021KT","Konna-Taskari (2021)","Hymyä!","512 sivua",20211110],
    ["2022KT","Kulkupeli-Taskari (2022)","Menomankeli","512 sivua",20220208], // omistan
    ["2022ST","Sudenpentu-Taskari (2022)","P.Ä.Ä.J.E.H.U.T.","512 sivua",20220412],
    ["VM2022","Visukintun juhlakirja (2022)","Voi mammona!","Visukintun juhlakirja, 928 sivua",20220607],
    ["2022RT","Retkeily-Taskari (2022)","Hupulla tuulee","512 sivua",20220809],
    ["2022JT","Joulu-Taskari (2022)","Joulu on taas","512 sivua",20221025], // omistan
    ["2022AE","Taskarispesiaali (2022)","Ankalliseepos","Väinön kannel ja muita ankallisklassikoita, 320 sivua",20221122],
    ["2023MA","Taskarispesiaali (2023)","Minä Aku","512 sivua",20230207],
    ["2023AA","Taskarispesiaali (2023)","Astu Ankkalinnaan","160 sivua",20230221],
    ["2023AD","Taskarispesiaali (2023)","Ankkadynastia","512 sivua",20230412],
    ["ANSU2023","(2023)","Ankkojen Suomi","Pokkaripainos vuonna 2017 julkaistusta samannimisestä kovakantisesta sarjakuvakirjasta. Kari Korhonen, 196 sivua",20230516],
    ["TL2023","(2023)","Tiiliskivi","928 sivua",20230613],
    ["2023EL","Taskarispesiaali (2023)","Ensilantti","512 sivua",20230808],
    ["2023JT","Joulu-Taskari (2023)","Joulun tähti","512 sivua",20231024],
    ["2023KK","Taskarispesiaali (2023)","Kuka kukin on?","Ankkalinnan hulvattomimmat nimiväännökset, 320 sivua",20231107],
    ["2024MR","Taskarispesiaali (2024)","Minä Roope","512 sivua",20240213],
    ["2024ST","Sportti-Taskari (2024)","Urheiluruutu","512 sivua",20240409],
    ["2024LT","Leffa-Taskari (2024)","Ankka vailla menneisyyttä / Elävän kuvan taika","Kääntökirja, sisältää Ankka vailla menneisyyttä sekä Elävän kuvan taika. 340 sivua",20240514],
    ["AY2024","(2024)","Aku 90","928 sivua",20240611],
    ["2024SK","Taskarispesiaali (2024)","Sudenpentujen käsikirja","512 sivua",20240813],
    ["2024JK","Joulu-taskari (2024)","Joulukalenteri","Taskaritarina joka päivälle! 512 sivua",20241022],
    ["2024SN","Taskarispesiaali (2024)","Sätkynukke","Mustakaavun nerokkaimmat seikkailut. 320 sivua",20241112], // omistan
    ["2025PT","Pressi-Taskari (2025)","Ilta-Pulu","512 sivua",20250213],
    ["2025DT","Dekkari-Taskari (2025)","Nuuskija","512 sivua",20250410],
    ["2025RK","Taskarispesiaali (2025)","Rokkikukot","Sisältää Rokkikukot 1 & 2 - kovimmat hitit yksissä kansissa. 340 sivua",20250515],
    ["SK2025","(2025)","Sukukronikka","928 sivua",20250612], // omistan Savonlinna
    ["2025RT","Ritari-Taskari (2025)","Sir Aku","512 sivua",20250814], // omistan
    ["2025JT","Joulu-taskari (2025)","Joulun taikaa","512 sivua",20251023],
    ["2025AA","Taskarispesiaali (2025)","Akun ammatit","512 sivua",20251113], // omistan
    ["2026TT","Taide-Taskari (2026)","Ankallisgalleria","512 sivua",20260212],
    ["2026RT","Reissu-Taskari (2026)","Karttapalloilijat","512 sivua",20260409], // omistan
    ["ANKK2026","(2026)","Ankkojen Ankka","928 sivua",20260611], // omistan
    ["2026ST","Sportti-Taskari (2026)","Sporttivartti","512 sivua",20260813], // omistan
    ["2026JT","Joulu-taskari (2026)","Jouluntuoja","512 sivua",20261022],
    ["TX2026RS","Rötös-taskari (2026)","Hämärähommia","Kansi loistaa pimeässä, 512 sivua",20261112]
]

let mt_data = [];

// Muut taskukirjat
mt_raw_data.forEach(
    function(da,index) {
        let data = {
            nro: index+1,
            id: da[0],
            na: da[1],
            ti: da[2],
            st: da[3],
            co: safeFilename(da[0]).toLowerCase() + ".jpg",
            ts: da[4]
        }
        mt_data.push(data);
    }
)
