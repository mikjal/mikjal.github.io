/* Super */
const ts_partial_data = // Supertaskarit --> Taskarisarjat
[
/* id: AAST++1, co: aast-1.jpg*/
    [ "Sankaruus kunniaan","2014" ],
    [ "Vaaroja päin","2014" ],
    [ "Yön herra","2015" ],
    [ "Myrskyvaroitus","2015" ],
    [ "Haukan katse","2016" ],
    [ "Tuhon uhka","2016" ],
    [ "Virusvahti","2017" ],
    [ "Valvoja","2017" ],
    [ "Läpimurto","2018" ],
    [ "Ukkosisku","2018" ],
    [ "Teräsnyrkki","2019" ],
    [ "Lopun alku","2019" ]
]

/* Teema */
const tt_partial_data = // Teema-taskarit --> Taskarisarjat
[
    /* id: AATT++1, co: aatt-1.jpg */
    [ "Pala Kakkua","2001" ],
    [ "Tutkivaa journalismia","2001" ],
    [ "Hattutemppu","2002" ],
    [ "Munaaja","2002" ],
    [ "Velhojen valtakunta","2003" ],
    [ "Rekiretki","2003" ],
    [ "Kääk!","2004" ],
    [ "Kultainen joulu","2004" ],
    [ "Valkokankaan sankarit","2005" ],
    [ "Pakettimatka","2005" ],
    [ "Banzai","2006" ],
    [ "Lahjajahti","2006" ],
    [ "Nimeni on Ankka, Aku Ankka","2007" ],
    [ "Laki ja järjestys","2007" ],
    [ "Puhu pukille","2007" ],
    [ "Munaajan paluu","2008" ],
    [ "Kelmien kerho","2008" ],
    [ "Lahjaunelmia","2008" ],
    [ "Kaksoiselämää","2009" ],
    [ "Tuhat ja yksi työtä","2009" ],
    [ "Todellisia tonttuja","2009" ],
    [ "Sohvaperuna","2010" ],
    [ "Ultrasankarit vs. Paha Seiska","2010" ],
    [ "Joulun taikaa","2010" ],
    [ "Munaajan veljenpoika","2011" ],
    [ "Kultakuume","2011" ],
    [ "Pehmeä paketti","2011" ],
    [ "Urku auki!","2012" ],
    [ "Kymppipaikka","2012" ],
    [ "Joulun tähdet","2012" ],
    [ "Salaiset aseet","2013" ],
    [ "Ensilantti","2013" ],
    [ "Tuutin täydeltä","2013" ],
    [ "Tunteiden tulkki","2013" ],
    [ "Pukin pallopoika","2013" ],
    [ "Minä, robotti","2013" ],
    [ "Täyttä timanttia","2014" ],
    [ "Älypeli","2014" ],
    [ "Pim!","2014" ],
    [ "Kuusijuhlan tähti","2014" ],
    [ "Piraatteja ja pikipöksyjä","2015" ],
    [ "Köyhät ritarit","2015" ],
    [ "Pieni askel ankalle","2015" ],
    [ "Tähtituisku","2015" ],
    [ "Antikkin sankari","2016" ],
    [ "Maalitykki","2016" ],
    [ "Inkojen suursaituri","2016" ],
    [ "Aaton sankari","2016" ],
    [ "Juhlakattaus","2017" ],
    [ "Piraatin palkkapäivä","2017" ],
    [ "Pääoma","2017" ],
    [ "Joulun valot","2017" ],
    [ "Luola-ankkojen klaani","2018" ],
    [ "Don Zorro","2018" ]

]


/* T2-listan lisät (taskarisarjat) */
const t2_additional_data = // Loput taskarisarjat
[
    ["SSMK2017", "Aku Ankan taskukirja (2021)", "Suuri suomalainen murrekirja", "Pokkaripainos vuonna 2017 julkaistusta samannimisestä kovakantisesta kirjasta, 264 sivua.", 0],
    ["SSMK2022", "Aku Ankan taskukirja (2022)", "Suuri suomalainen murrekirja 2", "", 0],
    ["AMH+1", "Ankkojen maailmanhistoria 1 (2017)", "Kivi, papyrus ja sakset", 'Pokkaripainos vuonna 2009 julkaistusta kovakantisesta kirjasta "Ankkojen maailmanhistoria 1: Esihistoria ja varhaiset korkeakulttuurit"',0],
    ["AMH+2", "Ankkojen maailmanhistoria 2 (2017)", "Vuonna miekka ja kypärä", 'Pokkaripainos vuonna 2010 julkaistusta kovakantisesta kirjasta "Ankkojen maailmanhistoria 2: Antiikin aika"',0],
    ["AMH+3", "Ankkojen maailmanhistoria 3 (2018)", "Köyhät ritarit - rautaisia tarinoita", 'Pokkaripainos vuonna 2010 julkaistusta kovakantisesta kirjasta "Ankkojen maailmanhistoria 3: Keskiaika"',0],
    ["AMH+4", "Ankkojen maailmanhistoria 4 (2018)", "Hoviherroja ja neropatteja", 'Pokkaripainos vuonna 2011 julkaistusta kovakantisesta kirjasta "Ankkojen maailmanhistoria 4: Renessanssista suuriin vallankumouksiin"',0],
    ["AMH+5", "Ankkojen maailmanhistoria 5 (2019)", "Löytöretkiä ja muutama merirosvo", 'Pokkaripainos vuonna 2011 julkaistusta kovakantisesta kirjasta "Ankkojen maailmanhistoria 5: Löytöretket ja uusi maailma"',0],
    ["AMH+6", "Ankkojen maailmanhistoria 6 (2019)", "Keksintöjä, kahnauksia ja kuuraketteja", 'Pokkaripainos vuonna 2012 julkaistusta kovakantisesta kirjasta "Ankkojen maailmanhistoria 6: Nykyaika"',0],
    ["TKD2013", "Taskarin kesädekkari (2013)", "Laitakaupungin laki", "",0],
    ["TKD2014", "Taskarin kesädekkari (2014)", "Kova koukku", "",0],
    ["TKD2015", "Taskarin kesädekkari (2015)", "Lahjattomat", "",0],
    ["TKD2016", "Taskarin kesädekkari (2016)", "Salainen ase", "",0],
    ["TKD2017", "Taskarin kesädekkari (2017)", "Kahden keikka", "",0],
    ["TKD2018", "Taskarin kesädekkari (2018)", "Lupa lentää", "",0],
    ["TTJ2013", "Taskarin talvijännäri (2013)", "Lain kylmä koura", "",0],
    ["TTJ2014", "Taskarin talvijännäri (2014)", "Varjojen vahti", "",0],
    ["TTJ2015", "Taskarin talvijännäri (2015)", "Jäämies", "",0],
    ["TTJ2016", "Taskarin talvijännäri (2016)", "Kaikki vastaan Roope", "",0],
    ["TTJ2017", "Taskarin talvijännäri (2017)", "Hyytävää yötä!", "",0],
    ["TTJ2018", "Taskarin talvijännäri (2018)", "Jääkauhu", "",0],
    ["TJS2015", "Taskarin jouluspesiaali (2015)", "Huippuhetki", "",0],
    ["TJS2016", "Taskarin jouluspesiaali (2016)", "Pyrypallo", "",0],
    ["TJS2017", "Taskarin jouluspesiaali (2017)", "Tonttujoukko", "",0],
    ["TP+1", "Taskarin parhaat 1 (2010)", "1970-1979", "",0],
    ["TP+2", "Taskarin parhaat 2 (2010)", "1980-1989", "",0],
    ["TP+3", "Taskarin parhaat 3 (2010)", "1990-1999", "",0],
    ["TP+4", "Taskarin parhaat 4 (2010)", "2000-2009", "",0],
    ["TKS+1", "Taskarin sankarit 1 (2011)", "Agentit asialla", "",0],
    ["TKS+2", "Taskarin sankarit 2 (2011)", "Oikeuden puolustajat", "",0],
    ["TKS+3", "Taskarin sankarit 3 (2011)", "Etsivä löytää", "",0],
    ["TKS+4", "Taskarin sankarit 4 (2011)", "Kaukana kotoa", "",0],
    ["TKTH+1", "Taskarin tähtihetket 1 (2012)", "Viihteen mestarit", "",0],
    ["TKTH+2", "Taskarin tähtihetket 2 (2012)", "Pörssihai", "",0],
    ["TKTH+3", "Taskarin tähtihetket 3 (2012)", "Kilpakenttien kuningas", "",0],
    ["TKTH+4", "Taskarin tähtihetket 4 (2012)", "Arjen sankari", "",0],
    ["AATX+1984", "Aku Ankan taskukirja Erikoisnumero (1984)", "Onneksi olkoon Aku Ankka", "",0],
    ["AATX+1988", "Aku Ankan taskukirja Erikoisnumero (1988)", "Vanha kunnon Mikki-Hiiri", "",0],
    ["AATX+1989", "Aku Ankan taskukirja Erikoisnumero (1989)", "Jose Carioca", "",0],
    ["AATX+1990", "Aku Ankan taskukirja Erikoisnumero (1990)", "Karhukopla vaarallisilla vesillä", "",0],
    ["AATX+1991", "Aku Ankan taskukirja Erikoisnumero (1991)", "Tupu, Hupu ja Lupu - hiljaa mäessä!", "",0],
    ["AATX+1992", "Aku Ankan taskukirja Erikoisnumero (1992)", "Olympiakuume", "",0],
    ["AATX+1993", "Aku Ankan taskukirja Erikoisnumero (1993)", "Kesäleski", "",0],
    ["AATX+1994", "Aku Ankan taskukirja Erikoisnumero (1994)", "Vanhassa vara parempi", "",0],
    ["AATX+1998", "Aku Ankan taskukirja Erikoisnumero (1998)", "Mikki Hiiri - Kalin kynsi", "Romano Scarpan parhaita",0],
    ["AATX+1999", "Aku Ankan taskukirja Erikoisnumero (1999)", "Viitan varjo", "Taikaviitan parhaita",0],
    ["AATX+2000", "Aku Ankan taskukirja Erikoisnumero (2000)", "Ruotsalaiset tulitikut", "Taskarin parhaita 1970-2000",0],
    ["AAAK+1", "Aku Ankan aikakone 1 (2003)", "Alkuankkoja ja esilintuja", "",0],
    ["AAAK+2", "Aku Ankan aikakone 2 (2005)", "Ankkojen dynastian vaiheita", "",0],
    ["AAAK+3", "Aku Ankan aikakone 3 (2006)", "Uljaat antiikin ankat", "",0],
    ["AAAK+4", "Aku Ankan aikakone 4 (2006)", "Tut-Ank-Amonin taikaa", "",0],
    ["AAAK+5", "Aku Ankan aikakone 5 (2007)", "Vuodesta toiseen", "",0],
    ["AAAK+6", "Aku Ankan aikakone 6 (2007)", "Vitruviuksen ankka", "",0],
    ["AAAK+7", "Aku Ankan aikakone 7 (2008)", "Yksinäinen ratsastaja", "",0],
    ["AAAK+8", "Aku Ankan aikakone 8 (2008)", "Luola-ankkojen aika", "",0],
    ["AAAK+9", "Aku Ankan aikakone 9 (2009)", "Ritarien retket", "",0],
    ["AAAK10", "Aku Ankan aikakone 10 (2009)", "Antiikkia, antiikkia", "",0],
    ["AAAK11", "Aku Ankan aikakone 11 (2010)", "Tulevaisuuden ankka", "",0],
    ["AAAK12", "Aku Ankan aikakone 12 (2010)", "Valloittavat viikingit", "",0],
    ["AAJ++1", "Aku Ankka Jumbo 1 (1999,2011)", "Jumbo Nro 1", "",0],
    ["AAJ++2", "Aku Ankka Jumbo 2 (1999,2012)", "Jumbo Nro 2", "",0],
    ["AAJ++3", "Aku Ankka Jumbo 3 (2000)", "Jumbo Nro 3", "",0],
    ["AAJ++4", "Aku Ankka Jumbo 4 (2000)", "Jumbo Nro 4", "",0],
    ["AAJ++5", "Aku Ankka Jumbo 5 (2001)", "Jumbo Nro 5", "",0],
    ["AAJ++6", "Aku Ankka Jumbo 6 (2001)", "Jumbo Nro 6", "",0],
    ["AAJ++7", "Aku Ankka Jumbo 7 (2002)", "Vesipeto", "",0],
    ["AAJ++8", "Aku Ankka Jumbo 8 (2003)", "Paikka auringossa", "",0],
    ["AAJ++9", "Aku Ankka Jumbo 9 (2004)", "Lintu vai kala?", "",0],
    ["AAJ+10", "Aku Ankka Jumbo 10 (2005)", "Läpisyöttö", "",0],
    ["AAJ+11", "Aku Ankka Jumbo 11 (2006)", "Sataa ja paistaa", "",0],
    ["AAJ+12", "Aku Ankka Jumbo 12 (2007)", "Kautta rantain", "",0],
    ["AAJ+13", "Aku Ankka Jumbo 13 (2007)", "Kultakylpy", "",0],
    ["AAJ+14", "Aku Ankka Jumbo 14 (2008)", "Lämmintä luvassa", "",0],
    ["AAJ+15", "Aku Ankka Jumbo 15 (2008)", "Kokkisota", "",0],
    ["AAJ+16", "Aku Ankka Jumbo 16 (2009)", "Kesäherkku", "",0],
    ["AAJ+17", "Aku Ankka Jumbo 17 (2009)", "Ramppikuume", "",0],
    ["AAJ+18", "Aku Ankka Jumbo 18 (2010)", "Kaupunkiloma", "",0],
    ["AAJ+19", "Aku Ankka Jumbo 19 (2010)", "Haukansilmä", "",0],
    ["AAJ+20", "Aku Ankka Jumbo 20 (2011)", "Kesäkatu", "",0],
    ["AAJ+21", "Aku Ankka Jumbo 21 (2011)", "Taikahuilu", "",0],
    ["AAJ+22", "Aku Ankka Jumbo 22 (2012)", "Vesimiehen aika", "",0],
    ["AAJ+23", "Aku Ankka Jumbo 23 (2012)", "Kultalöytö", "",0],
    ["AAJ+24", "Aku Ankka Jumbo 24 (2013)", "Lepoloma", "",0],
    ["AAJ+25", "Aku Ankka Jumbo 25 (2013)", "Menolippu", "",0],
    ["AAJ+26", "Aku Ankka Jumbo 26 (2014)", "Olipa kerran ankka", "",0],
    ["AAJ+27", "Aku Ankka Jumbo 27 (2014)", "Kovan onnen kaava", "",0],
    ["AAJ+28", "Aku Ankka Jumbo 28 (2015)", "Akut ladattu", "",0],
    ["AAJ+29", "Aku Ankka Jumbo 29 (2015)", "Oi muumio!", "",0],
    ["AAJ+30", "Aku Ankka Jumbo 30 (2016)", "Rantapalloilua", "",0],
    ["AAJ+31", "Aku Ankka Jumbo 31 (2016)", "Akusta toiseen", "",0],
    ["MD1994-01", "Mikin Dekkaripokkari (1994)", "Mikin Dekkaripokkari 1", "",0],
    ["MD1994-02", "Mikin Dekkaripokkari (1994)", "Mikin Dekkaripokkari 2", "",0],
    ["MD1994-03", "Mikin Dekkaripokkari (1994)", "Mikin Dekkaripokkari 3", "",0],
    ["MD1994-04", "Mikin Dekkaripokkari (1994)", "Mikin Dekkaripokkari 4", "",0],
    ["MD1995-01", "Mikin Dekkaripokkari (1995)", "Mikin Dekkaripokkari 5", "",0],
    ["MD1995-02", "Mikin Dekkaripokkari (1995)", "Mikin Dekkaripokkari 6", "",0],
    ["MD1995-03", "Mikin Dekkaripokkari (1995)", "Mikin Dekkaripokkari 7", "",0],
    ["MD1995-04", "Mikin Dekkaripokkari (1995)", "Mikin Dekkaripokkari 8", "",0],
    ["MD1995-05", "Mikin Dekkaripokkari (1995)", "Mikin Dekkaripokkari 9", "",0],
    ["MD1995-06", "Mikin Dekkaripokkari (1995)", "Mikin Dekkaripokkari 10", "",0],
    ["MMY+1", "Mikin mysteerit 1 (2000)", "Murtotulva", "",0],
    ["MMY+2", "Mikin mysteerit 2 (2000)", "Kummituskartano", "",0],
    ["MMY+3", "Mikin mysteerit 3 (2000)", "Vaarallinen tehtävä", "",0],
    ["MMY+4", "Mikin mysteerit 4 (2000)", "Likaista peliä", "",0],
    ["CBE2014", "Donald Duck (2014)", "Carl Barks in English", "Klassikkosarjakuvaa alkuperäiskielellä, sisältää sanaston",0],
    ["CBE2015", "Donald Duck (2015)", "Carl Barks in English 2", "Klassikkosarjakuvaa alkuperäiskielellä, sisältää sanaston",0],
    ["AATE++1", "Aku Ankan taskukirja In English (2011)", "In English 1", "Stories from Duckburg",0],
    ["AATE++2", "Aku Ankan taskukirja In English (2012)", "In English 2", "Stories from Duckburg",0],
    ["AATE++3", "Aku Ankan taskukirja In English (2012)", "In English 3", "Stories from Duckburg",0],
    ["AATE++4", "Aku Ankan taskukirja In English (2013)", "In English 4", "Sisältää sanaston",0],
    ["AATE++5", "Aku Ankan taskukirja In English (2013)", "In English 5", "Sisältää sanaston",0],
    ["MINITK+1", "Mini-Taskari 1 (2007)", "Aku on ykkönen", "",0],
    ["MINITK+2", "Mini-Taskari 2 (2008)", "Rikkaista rikkain", "",0],
    ["MINITK+3", "Mini-Taskari 3 (2008)", "Kolmen kopla", "",0],
    ["MINITK+4", "Mini-Taskari 4 (2008)", "Kuvassa Aku", "",0],
    ["MINITK+5", "Mini-Taskari 5 (2008)", "Eläköön Mikki", "",0],
    ["MINITK+6", "Mini-Taskari 6 (2009)", "Rinta rottingilla", "",0],
    ["MINITK+7", "Mini-Taskari 7 (2009)", "Aina valmiina", "",0],
    ["MINITK+8", "Mini-Taskari 8 (2009)", "Taikaisku", "",0],
    ["MINITK+9", "Mini-Taskari 9 (2009)", "Viittasankari", "",0],
    ["MINITK10", "Mini-Taskari 10 (2010)", "Valvova silmä", "",0],
    ["MINITK11", "Mini-Taskari 11 (2010)", "Kolme iloista rosvoa", "",0],
    ["MINITK12", "Mini-Taskari 12 (2010)", "Akussa riittää virtaa", "",0],
    ["MINITK13", "Mini-Taskari 13 (2010)", "Pörssihai", "",0],
    ["MINITK14", "Mini-Taskari 14 (2011)", "Onni hymyilee", "",0],
    ["MINITK15", "Mini-Taskari 15 (2011)", "Mahtimies Roope", "",0],
    ["MINITK16", "Mini-Taskari 16 (2011)", "Nasta lautaan", "",0],
    ["MINITK17", "Mini-Taskari 17 (2011)", "Raha ratkaisee", "",0],
    ["AATKT++1-2","Kaksoistaskari (2014)","Mikki kiipelissä / Aku Ankka ja Karhukopla","Sisältää Aku Ankan taskukirjat 1 Mikki kiipelissä (6. painos) sekä 2 Aku Ankka ja Karhukopla (7. painos). Kääntökirja, kaikki sivut ovat värillisiä, 516 sivua",20140520],
    ["AATKT++2-3","Kaksoistaskari (2010)","Aku Ankka ja karhukopla / Mikki ja viidakon vaara","Sisältää Aku Ankan taskukirjat 2 Aku Ankka ja Karhukopla (6. painos) sekä 3 Mikki ja viidakon vaarat (5. painos). Kääntökirja, kaikki sivut ovat värillisiä, 516 sivua",20100301],
    ["AATKT++3-4","Kaksoistaskari (2014)","Mikki ja viidakon vaarat / Älä hermoile, Roope-setä","Sisältää Aku Ankan taskukirjat 3 Mikki ja viidakon vaarat (6. painos) sekä 4 Älä hermoile, Roope-setä (5. painos). Kääntökirja, kaikki sivut ovat värillisiä, 516 sivua",20140916],
    ["AATKT++5-6","Kaksoistaskari (2015)","Mikki ja Hessu timanttien jäljillä / Aku Baba ja viisi rosvoa","Sisältää Aku Ankan taskukirjat 5 Mikki ja Hessu timanttien jäljillä (5. painos) sekä 6 Aku Baba ja viisi rosvoa (6. painos). Kääntökirja, kaikki sivut ovat värillisiä, 516 sivua",20150317],
    ["AATKT++7-8","Kaksoistaskari (2015)","Mikki Hiiren kuuma kesä / Aku ja Amerikan keisari","Sisältää Aku Ankan taskukirjat 7 Mikki Hiiren kuuma kesä (5. painos) sekä 8 Aku ja Amerikan keisari (6. painos). Kääntökirja, kaikki sivut ovat värillisiä, 516 sivua",20150915],
    ["AATKT++9-11","Kolmoistaskari (2016)","Ota rennosti, Aku / Roope näkee punaista / Roope Suuri","Sisältää Aku Ankan taskukirjat 9 Ota rennosti, Aku (5. painos) sekä 10 Roope näkee punaista (4. painos) ja 11 Roope Suuri (4. painos). Kääntökirja, kaikki sivut ovat värillisä, 772 sivua",20160316],
    ["AATKT+12-14","Kolmoistaskari (2016)","Tervetuloa Ankkalinnaan / Ritari Peloton / Perhonen sentään","Sisältää Aku Ankan taskukirjat 12 Tervetuloa Ankkalinnaan (4. painos) sekä 13 Ritari Peloton (4. painos) ja 14 Perhonen sentään (4. painos). Kääntökirja, kaikki sivut ovat värillisä, 772 sivua",20160914],
    ["AATKT+15-17","Kolmoistaskari (2017)","Varsinainen välkky / Voimakolmikko / Roopen joulutervehdys","Sisältää Aku Ankan taskukirjat 15 Varsinainen välkky (4. painos) sekä 16 Voimakolmikko (4. painos) ja 17 Roopen joulutervehdys (4. painos). Kääntökirja, kaikki sivut ovat värillisiä, 772 sivua",20170208],
    ["AATKT+18-20","Kolmoistaskari (2017)","Aku urhokas / Roope-sedän miljoonat / Aku, Villin lännen kuningas","Sisältää Aku Ankan taskukirjat 18 Aku urhokas (4. painos) sekä 19 Roope-sedän miljoonat (4. uudistettu painos) ja 20 Aku, Villin lännen kuningas (4. painos). Kääntökirja, kaikki sivut ovat värillisiä, 772 sivua",20170927],
    ["AATKT158-159","Kaksoistaskari (2015)","Yli esteiden / Haavi auki!","Sisältää Aku Ankan taskukirjat 158 Yli esteiden (2. painos) sekä 159 Haavi auki! (2. painos). Kääntökirja, 516 sivua",20150714],
    ["AATKT160-161","Kaksoistaskari (2016)","Monta rautaa tulessa / Ruuvit löysällä","Sisältää Aku Ankan taskukirjat 160 Monta rautaa tulessa (2. painos) sekä 161 Ruuvit löysällä (2. painos). Kääntökirja, 516 sivua",20160713],
    ["AATKT162-164","Kolmoistaskari (2017)","Koira vieköön! / Siipiveikkojen suosikki / Luonnon ihmeitä","Sisältää Aku Ankan taskukirjat 162 Koira vieköön! (2. painos) sekä 163 Siipiveikkojen suosikki (2. painos) ja 164 Luonnon ihmeitä (2. painos). Kääntökirja, 772 sivua",20170628],
    ["ANLE++1", "Ankkalegendat 1 (2026)", "Carl Barks & Don Rosa - Kielletyn laakson tarinat ja muita klassikoita", "Pokkaripainos vuoden 2014 samannimisestä kovakantisesta kirjasta, 256 sivua",20260515],
    ["AAPP1950", "Aku Ankan parhaat osa 1 (2020)", "Lumottu papukaija", "Kaikki Carl Barksin sarjat vuodelta 1950",0],
    ["AAPP1951", "Aku Ankan parhaat osa 2 (2021)", "Ankkalinnan pamaus", "Kaikki Carl Barksin sarjat vuodelta 1951",0],
    ["AAPP1952", "Aku Ankan parhaat osa 3 (2022)", "Kultainen kypärä", "Kaikki Carl Barksin sarjat vuodelta 1952",0],
    ["AAPP1953", "Aku Ankan parhaat osa 4 (2023)", "Takaisin Klondikeen", "Kaikki Carl Barksin sarjat vuodelta 1953",0],
    ["AAPP1954", "Aku Ankan parhaat osa 5 (2024)", "Musiikin lumoissa", "Kaikki Carl Barksin sarjat vuodelta 1954",0],
    ["AAPP1955", "Aku Ankan parhaat osa 5 (2025)", "Viisasten kivi", "Kaikki Carl Barksin sarjat vuodelta 1955, 255 sivua",20260710],
    ["AAPP1956", "Aku Ankan parhaat osa 6 (2026)", "Maanalainen maailma", "Kaikki Carl Barksin sarjat vuodelta 1956, 320 sivua",20260709],

]

function safeFilename(nam) {
    return nam.replaceAll("+","_");
}


runner = 1;
let t2_data = [];

// Luodaan Aku Ankan Super-taskukirjojen tiedot sarjataskareihin
ts_partial_data.forEach(
    function(da, index) {
        let sn=(index+1).toString();
        while (sn.length<3) { sn = "+"+sn; }
        let data = {
            nro: runner+index,
            id: "AAST" + sn,
            na: "Supertaskari nro "+(index+1)+" ("+da[1]+")",
            ti: da[0],
            st: "",
            co: "aast-"+(index+1)+".jpg",
            ts: 0
        }
        t2_data.push(data);
    }
)

runner += ts_partial_data.length;

// Luodaan Aku Ankan teema-taskukirjojen tiedot sarjataskareihin
tt_partial_data.forEach(
    function(da, index) {
        let sn=(index+1).toString();
        while (sn.length<3) { sn = "+"+sn; }
        let data = {
            nro: runner+index,
            id: "AATT"+sn,
            na: "Taskarin teemanumero " + (index+1) + " (" + da[1]+")",
            ti: da[0],
            st: "",
            co: "aatt-"+(index+1)+".jpg",
            ts: 0
        }
        t2_data.push(data);
    }
)

runner += tt_partial_data.length;

// Luodaan muut sarjataskarien tiedot sarjataskareihin
t2_additional_data.forEach(
    function(da,index) {
        let data = {
            nro: runner+index,
            id: da[0],
            na: da[1],
            ti: da[2],
            st: da[3],
            co: safeFilename(da[0]).toLowerCase()+".jpg",
            ts: da[4]
        }
        t2_data.push(data);

    }
)
