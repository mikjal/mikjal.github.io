// =========================================================
// SUPABASE
// =========================================================

const SUPABASE_URL =
    "https://haiohgzdfusksjyesmun.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_m2M7-mHwydQvF42UUpA9WQ_kbvLJQG1";


const supabaseClient =
    window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );

// =========================================================
// TILAMUUTTUJAT
// =========================================================

let ownedBooks = [], slnBooks = [];
let editMode = false;


// =========================================================
// DOM-ELEMENTIT
// =========================================================

const bookList = document.getElementById("book-list");
const quickLinks = document.getElementById("quick-links");
const editModeButton = document.getElementById("edit-mode-button");
const latestButton = document.getElementById("latest-button");
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const stats = document.getElementById("stats");
const last_update = document.getElementById("last-update");

const dropdown = document.querySelector(".dropdown");
const dropdown_bookser = document.querySelector(".dropdown-bookser");

const dropdownButton = document.querySelector(".dropdown-button");
const dropdownButton2 = document.querySelector(".book-series-button");

let aa_data = [], rs_data = [], t2_data= [], mt_data=[], al_data=[], latest=[];
/*
const special = ["aa-134","aa-149","aa-151","aa-152","aa-155","aa-156","aa-249","aa-264","aa-294","aa-321","aa-343","aa-356","aa-368","aa-424","aa-448","aa-462","aa-468","aa-476",
                 "aa-447","aa-458","aa-469","aa-470","aa-471","aa-473","aa-474","aa-484","aa-487","aa-490","aa-499","aa-500","aa-501","aa-502","aa-504","aa-505","aa-506","aa-519","aa-543","aa-545","aa-549","t2-11",
                 "t2-15","t2-34","t2-35","t2-37","t2-47","t2-87","t2-109"];
*/
// Luodaan kaikki Aku Ankan taskukirjojen tiedot
aa_nimet.forEach(
    function (da, index) {
        let sn=(index+1).toString();
        while (sn.length<3) { sn = "+"+sn; }
        let ext = (index+1 == 534 || index+1 == 540) ? ".png" : ".jpg";
        let rel = (da[2]!="") ? "("+da[2]+")" : "";
                let data = {
            id: "AATK"+sn,
            na: "Nro " + (index+1) + " " + rel,
            ti: da[0],
            st: da[1],
            co: "aa-" + (index+1) + ext,
            ts: (da.length == 4) ? da[3] : 0
        };
        aa_data.push(data);
    }
);

// Luodaan Roope-Setien tiedot
rs_partial_data.forEach(
    function (da, index) {
        let sn = "";
        if (da[0].length>0) {
            const snarr = da[0].split("-");
            sn = "("+snarr[1]+"/"+snarr[0]+")";
        }
        let data = {
            id: "RS" + da[0],
            na: "Nro " + (index+1) + " " + sn,
            ti: da[1],
            st: "",
            co: "rs-" + (index+1) + ".jpg",
            ts: 0
        }
        rs_data.push(data);
    }
)

// Lisätään numerollisten Roope-Setien perään muut Roope-Sedät
// id, ti, st
mr_partial_data.forEach(
    function(da) {
        let name = (da[2].toLowerCase().includes("lahja")) ? "Tilaajalahja" : 
                   (da[2].toLowerCase().includes("englanninoppia")) ? "Erikoispainos" :
                   (da[2].toLowerCase().includes("mukana")) ? "Liite" :
                   (da[2].toLowerCase().includes("vuosikerta")) ? "Vuosikerta" :
                   //(da.st.toLowerCase().includes("näytelehti")) ? "Näytelehti" :
                   (da[2].toLowerCase().includes("juhlistaa")) ? "Juhla-albumi":
                   "";
        let addtext = (da[0].includes("-") || da[0].at(4) == "E" || da[0].at(4) == "N") ? da[0].slice(0,4):
                      (da[0].at(4) == "A" || da[0].at(4) == "B") ? da[0].slice(-2).replace("0","") + da[0].at(4) + "/" + da[0].slice(0,4) :
                      da[0];
        let data = {
            id: da[0],
            na: name + " (" + addtext + ")",
            ti: da[1],
            st: (da[2] == "Tilaajalahja") /* || da.st == "Näytelehti") */ ? "" : da[2],
            co: "rs-"+da[0].toLowerCase() + ".jpg",
            ts: 0
        }
        rs_data.push(data);
    }
)

// Luodaan Aku Ankan Super-taskukirjojen tiedot sarjataskareihin
ts_partial_data.forEach(
    function(da, index) {
        let sn=(index+1).toString();
        while (sn.length<3) { sn = "+"+sn; }
        let data = {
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

// Luodaan Aku Ankan teema-taskukirjojen tiedot sarjataskareihin
tt_partial_data.forEach(
    function(da, index) {
        let sn=(index+1).toString();
        while (sn.length<3) { sn = "+"+sn; }
        let data = {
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

// Luodaan muut sarjataskarien tiedot sarjataskareihin
t2_additional_data.forEach(
    function(da) {
        let data = {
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

/*
// Taskarispesiaalit
tp_partial_data.forEach(
    function(da) {
        let ext = (da.id == "2024LT") ? ".png" : ".jpg";
        let data = {
            id: da.id,
            na: da.na + " (" + da.id.slice(0,4)+")",
            ti: da.ti,
            st: da.st,
            co: da.id.toLowerCase() + ext
        }
        tp_data.push(data);
    }
)
*/

// Muut taskukirjat
mt_raw_data.forEach(
    function(da) {
        let data = {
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

// Kirjat ja albumit
al_raw_data.forEach(
    function(da) {
        let data = {
            id: da[0],
            na: da[1],
            ti: da[2],
            st: da[3],
            co: safeFilename(da[0]).toLowerCase() + ".jpg",
            ts: da[4]
        }
        al_data.push(data);
    }
)


// aa_data = Aku Ankan taskukirjat
// aa_data = aa_nimet

// rs_data = Roope-sedät (numerolliset + muut)
// rs_data = rs_partial_data + mr_partial_data 

// t2_data = Taskarisarjat
// t2_data = ts_partial_data + tt_partial_data + t2_additional_data

// EI KÄYTÖSSÄ: tp_data = Taskarispesiaalit --> yhdistyy muiden taskukirjojen kanssa
// EI KÄYTÖSSÄ: tp_data = tp_partial_data

// mt_data = Muut taskukirjat --> spesiaalit ja muut taskukirjat
// mt_data = mt_raw_data (oli mt_partial_data)

// al_data = Kirjat ja albumit
// al_data = al_raw_data

function findLatest(inp,sernam) {
    let temp = [];
    inp.forEach((itm, ndx) => {
        if (itm.ts>0) {
            itm.ii = sernam + "-" + ndx.toString();
            temp.push(itm);
        }
    });
    if (temp.length > 0) {
        temp.sort((a,b) => { return b.ts - a.ts});
        temp = temp.slice(0,20);
    }
    return temp;
}

latest = latest.concat(findLatest(aa_data,"aa"));
latest = latest.concat(findLatest(rs_data,"rs"));
latest = latest.concat(findLatest(t2_data,"t2"));
latest = latest.concat(findLatest(mt_data,"mt"));
latest = latest.concat(findLatest(al_data,"al"));
latest.sort((a,b) => { return b.ts - a.ts });
latest = latest.slice(0,20);


function setTableName(tablename) {
    const bl = document.getElementById('book-list');
    bl.setAttribute('data-table',tablename);
}

function setTableMax(max) {
    const bl = document.getElementById('book-list');
    bl.setAttribute('data-max',max);
}

function getTableName() {
    const bl = document.getElementById('book-list');
    return bl.getAttribute('data-table');
}

function getTableMax() {
    const bl = document.getElementById('book-list');
    return bl.getAttribute('data-max');
}

function safeFilename(nam) {
    return nam.replaceAll("+","_");
}

function unsafeFilenam(nam) {
    return nam.replaceAll("_","+");
}

// =========================================================
// SIVUN KÄYNNISTYS
// =========================================================

document.addEventListener("DOMContentLoaded", function() {
/*
    let urlparams = new URLSearchParams(document.location.search);
    if (urlparams.has("sivu")) {
        let sivu = urlparams.get("sivu");
        if (sivu.length > 2) {
            console.log("viimeksi lisatyt")
        } else {
            if (["aa","rs","t2","mt","al"].includes(sivu)) {
                showSeries(sivu,0);
            } else {
                showSeries("aa",0);
            }
            
        }
    } else if (sessionStorage.getItem('series')) {
            showSeries(sessionStorage.getItem('series'),0);
        } else {
            showSeries("aa",0);
        }
*/
    // tarkista session storage
    if (sessionStorage.getItem('series')) {
            showSeries(sessionStorage.getItem('series'),0);
        } else {
            showSeries("aa",0);
        }

});

async function readLastUpdateTime(table) {
    const { data, error } = await supabaseClient
    .from('upd')
    .select('paivitetty')
    .eq('nimi', table)
    .single();

    if (error) {
        console.error('Virhe haettaessa viimeisintä päivitysaikaa: ', error);
    } else {
        const p_aika = new Date(data.paivitetty)
        const const_text = document.createElement("p");
        const_text.textContent = "Sivun tietoja on muutettu viimeksi";
        const update_text = document.createElement("p");
        const dows = ["sunnun","maanan","tiis","keskiviikko","tors","perjan","lauan"];
        const dow = p_aika.getDay();
        update_text.textContent = (dow == 3) ? dows[dow]+ "na " + p_aika.toLocaleString(): dows[dow]+ "taina " + p_aika.toLocaleString();

        last_update.innerHTML = "";
        last_update.classList.remove('hidden');
        last_update.appendChild(const_text);
        last_update.appendChild(update_text);

       /*  console.log(table+'-taulun päivitysaika:', p_aika); */
}
}

dropdown_bookser.querySelectorAll(".series-link").forEach(
    function(itm) {
        itm.addEventListener("click", function(event) {
            event.stopPropagation();
            let ser = event.target.id.replace("menu-","");
            if (ser != sessionStorage.getItem("series")) {
                hideBackButton();
                closedropdown_bookser();
                showSeries(ser,0);
            }

        })
});

function showSeries(nimi,moveto) {

    if (dropdown_bookser) {
        dropdown_bookser.querySelectorAll("a").forEach(
            function(itm) {
                itm.classList.remove('disabled');
            }
        )
    }

    selseries = nimi;
    //history.pushState({ sivu: selseries },"","?sivu="+selseries);
    switch(nimi) {
        default:
        case "aa":
            document.querySelector('#menu-aa').classList.add('disabled');
            document.querySelector('#seriestitle').innerHTML = "Akun Ankan taskukirjat";
            sessionStorage.setItem('series','aa');
            setTableName('aa');
            setTableMax(aa_data.length);
            initializePage("aa",aa_data,moveto);
            break;
        case "rs":
            document.querySelector('#menu-rs').classList.add('disabled');
            document.querySelector('#seriestitle').innerHTML = "Roope-sedät";
            sessionStorage.setItem('series','rs');
            setTableName('rs');
            setTableMax(rs_data.length);
            initializePage("rs",rs_data,moveto);
            break;
        case "t2":
            document.querySelector('#menu-t2').classList.add('disabled');
            document.querySelector('#seriestitle').innerHTML = "Taskarisarjat";
            sessionStorage.setItem('series','t2');
            setTableName('t2');
            setTableMax(t2_data.length);
            initializePage("t2",t2_data,moveto);
            break;
/*
        case "tp":
            document.querySelector('#menu-tp').classList.add('disabled');
            document.querySelector('#seriestitle').innerHTML = "Taskarispesiaalit";
            sessionStorage.setItem('series','tp');
            setTableName('tp');
            setTableMax(tp_data.length);
            initializePage("tp",tp_data);
            break;
*/
        case "mt":
            document.querySelector('#menu-mt').classList.add('disabled');
            document.querySelector('#seriestitle').innerHTML = "Spesiaalit ja muut taskukirjat";
            sessionStorage.setItem('series','mt');
            setTableName('mt');
            setTableMax(mt_data.length);
            initializePage("mt",mt_data,moveto);
            break;
        case "al":
            document.querySelector('#menu-al').classList.add('disabled');
            document.querySelector('#seriestitle').innerHTML = "Kirjat ja albumit";
            sessionStorage.setItem('series','al');
            setTableName('al');
            setTableMax(al_data.length);
            initializePage("al",al_data,moveto);
            break;
    }
}

function updateStats(cur,max) {
    if (cur > 0) {
        const owned_text = document.createElement("p");
        const pros = (cur/max*100);
        owned_text.innerHTML = "Omistan <b>"+ cur +"</b> kirjaa ("+ pros.toFixed(1).replace(".",",") +"%) tämän sivun <b>"+max+"</b> kirjasta.";

        const owned_bar = document.createElement("div");
        owned_bar.className = "owned-bar";

        const owned_fill = document.createElement("span");
        //owned_fill.style = "width: "+pros.toFixed()+"%;";
        let cnames = (pros > 95) ? "owned-fill owned-fill-end owned-fill-slow-trans" : (pros > 20) ? "owned-fill owned-fill-slow-trans" : "owned-fill owned-fill-fast-trans";
        owned_fill.className = cnames;

        owned_bar.appendChild(owned_fill);

        stats.innerHTML = "";
        stats.classList.remove('hidden');
        stats.appendChild(owned_text);
        stats.appendChild(owned_bar);

        setTimeout(() => {
            owned_fill.style = "width: "+pros.toFixed()+"%;";
        }, 100);
    } else {
        stats.innerHTML = "";
    }

}

async function initializePage(sername, data, moveto) {

    const max = data.length;
    let step = (max < 80) ? 10 : (max < 160) ? 20 : (max < 240) ? 40 : 50;
    // Luodaan pikavalinnat.
    createQuickLinks(step,data.length);


    document.getElementById('odota').classList.add('nayta');

    // Haetaan omistustiedot.
    await loadOwnership(sername);

    // Luodaan kirjalista.
    createBookList(sername, data);


    /*
     * Tarkistetaan, onko käyttäjällä
     * jo aktiivinen Supabase-istunto.
     */

    await checkExistingSession();
    last_update.innerHTML = "Tietoa haetaan...";
    await readLastUpdateTime(sername);

   document.getElementById('odota').classList.remove('nayta');

   updateStats(ownedBooks.length,data.length);
 
    if (moveto == 0) {
        document.querySelector('#stats').scrollIntoView('{ block: "start", behavior: "instant"}');
    } else {
        document.querySelector('#book-'+moveto).scrollIntoView('{ block: "start", behavior: "instant"}');
    }
   
}


// =========================================================
// PIKAVALINNAT
// =========================================================

function createQuickLinks(step, max) {

    if (!quickLinks) {
        console.error("#quick-links puuttuu.");
        return;
    }


    quickLinks.innerHTML = "";

    let numu = [1];
//    for (let nunu= QUICK_LINK_STEP; nunu <= QUICK_LINK_MAX; nunu += QUICK_LINK_STEP) {
    for (let nunu= step; nunu < max; nunu += step) {
        numu.push(nunu);
    }
    if (numu.at(-1)<max) numu.push(max);


/*
    for (
        let number = QUICK_LINK_STEP;
        number <= QUICK_LINK_MAX;
        number += QUICK_LINK_STEP
    ) {
*/

    const siirrydiv = document.createElement("div");
    siirrydiv.className = "siirrycustom";

    const flex1 = document.createElement("div");
    flex1.className = "siirry-flex-input";
    
    const siirryinput = document.createElement("input");
    siirryinput.className = "siirry-input";
    siirryinput.id = "siirryinputfield";
    siirryinput.type = "number";
    siirryinput.min = 1;
    siirryinput.max = max;
    siirryinput.step = 1;
    siirryinput.placeholder = "Kirjan numero";
    siirryinput.addEventListener("keypress", function(eve) {
        if (eve.key == "Enter") {
            eve.preventDefault();
            siirryNumeroon(siirryinput.value,max);
        }
    });
    //siirryinput.pattern = "^[1-9][0-9]{0,2}$";

    flex1.appendChild(siirryinput);

    const flex2 = document.createElement("div");
    flex2.className = "siirry-flex-button";
    const siirrybutton = document.createElement("button");
    siirrybutton.className = "siirry-button";
    siirrybutton.textContent = "SIIRRY";
    siirrybutton.addEventListener("click", function() {
        siirryNumeroon(siirryinput.value,max);
    })
    
    flex2.appendChild(siirrybutton);

    siirrydiv.appendChild(flex1);
    siirrydiv.appendChild(flex2);

    quickLinks.appendChild(siirrydiv);


    for (let i=0; i<numu.length; i++)
    {
        let number = numu[i];

        if (number > max) {
            continue;
        }

        const link = document.createElement("a");
        link.className = "quick-link";
        link.href = "#book-" + number;
        link.textContent = number;
        link.addEventListener("click", function () {
                closeDropdown();
                closeMobileMenu();
            }
        );

        quickLinks.appendChild(link);

    }

    // Viimeiseksi mahdollisuus syöttää haluttu numero

}

function siirryNumeroon(valu,max) {

    let passThrough = false;
    const ip = document.getElementById('siirryinputfield');

    if (valu.indexOf(".") == -1 && valu.indexOf(",") == -1) {
        const num = Number.parseInt(valu);
        if (!Number.isNaN(num)) {
            if (num > 0 && num <= max) {
                passThrough = true;
                closeDropdown();
                closeMobileMenu();
                ip.value = "";
                setTimeout(() => {
                    document.querySelector('#book-'+num).scrollIntoView('{ block: "start", behavior: "instant"}');
                },200)
            }
            
        }
    }

    if (!passThrough) {
        ip.addEventListener("animationend", function() {
            ip.classList.remove("shake");
        });
        ip.classList.add("shake");
    }
    
}

function createCopyrightNotice() {
    const notice = document.createElement("article");
    notice.className = "copynotice";

    const copytext = document.createElement("h4");
    copytext.innerHTML = 'Sivuston esittelemät kansikuvat ja hahmot © Disney / Sanoma Media Finland / Story House Egmont.<br>Katso tarkemmat tekijänoikeustiedot <a href="javascript:copyrightAlert()">tästä</a>.<br>Sivulla on hyödynnetty <a href="javascript:inducksAlert()">Inducks-tietokannan</a> tietoja.'

    notice.appendChild(copytext);

    bookList.appendChild(notice);
}

/*
Sivuston esittelemät kansikuvat ja hahmot © Disney. Katso tarkemmat tekijänoikeustiedot sivun alalaidasta.

© Disney. Kaikki Aku Ankan taskukirjojen hahmot, nimet ja kansikuvat ovat The Walt Disney Companyn tekijänoikeudella suojattua omaisuutta. Kansikuvia käytetään tällä sivustolla hyvän tavan mukaisesti tiedotus-, esittely- ja harrastustarkoituksessa (sitaattioikeus). Sivusto on epävirallinen fanisivusto, eikä sillä ole kaupallisia tavoitteita tai yhteyttä The Walt Disney Companyyn tai Sanoma Media Finlandiin.

© Disney. Kaikki sivustolla esiintyvät Disney-sarjakuvien hahmot, nimet ja kansikuvat ovat The Walt Disney Companyn tekijänoikeudella suojattua omaisuutta. Kuvia käytetään harrastus- ja esittelytarkoituksessa sitaattioikeuden nojalla. Sivusto on epävirallinen harrastajasivu.
*/

function copyrightAlert() {
    alert("© Disney / Sanoma Media Finland / Story House Egmont. Kaikki Aku Ankan kirjojen, albumeiden ja taskukirjojen sekä Roope-setä-lehtien hahmot, nimet ja kansikuvat ovat The Walt Disney Companyn, Sanoma Media Finlandin tai Story House Egmontin tekijänoikeudella suojattua omaisuutta. Kansikuvia käytetään tällä sivustolla hyvän tavan mukaisesti tiedotus-, esittely- ja harrastustarkoituksessa (sitaattioikeus). Sivusto on epävirallinen fanisivusto, eikä sillä ole kaupallisia tavoitteita tai yhteyttä edellä mainittuihin yrityksiin.")
}

function inducksAlert() {
    alert("The data presented here is based on information from the freely available Inducks database.\n\nhttp://inducks.org")
}

// =========================================================
// KIRJALISTA
// =========================================================

function createBookList(sername, data) {

    if (!bookList) {
        console.error("#book-list puuttuu.");
        return;
    }

    bookList.innerHTML = "";

    createCopyrightNotice();
    /*
     * Yksi kirja jokaista nimeä kohti.
     */

    data.forEach(
        function (itm, index) {
            createBook(itm, index+1, sername);
        }
    );

}

function fileExists(url) {
    let httpreq = new XMLHttpRequest();
    httpreq.open('HEAD',url,false);
    httpreq.send();

    return httpreq.status != 404;
}

// =========================================================
// YKSITTÄISEN KIRJAN LUOMINEN
// =========================================================

function createBook(itm,ndx,sername) {

    const book = document.createElement("article");

    book.className = "book";
    book.id = "book-" + ndx;
    // book.setAttribute("data-table",sername);

    // -----------------------------------------
    // Kansikuva
    // -----------------------------------------

    const image = document.createElement("img");

    image.className = "book-cover";
    image.alt = itm.ti;
    image.src = "images/" + itm.co;
    image.loading = 'lazy'; 
    //image.width = (sername == "al") ? 92 : 80;
    image.width = 80;
    image.height = 121;

    let svg = (sername == "aa" || sername == "rs") ? 
        // kun kuvaa ei löydy, näytetään tilalla harmaa suorakulmio
        // jos kirjasarja on taskukirjat tai Roope-Sedät, näytetään numero
        "data:image/svg+xml," +
        "<svg xmlns='http://www.w3.org/2000/svg' " +
        "width='80' height='121'>" +
        "<rect width='80' height='121' " +
        "fill='%23dddddd'/>" +
        "<text x='40' y='60' " +
        "text-anchor='middle' " +
        "font-family='Arial' " +
        "font-size='12' " +
        "fill='%23666666'>" +
        + ndx +
        "</text>" +
        "</svg>" :
        // jos kirjasarja on jokin muu
        "data:image/svg+xml," +
        "<svg xmlns='http://www.w3.org/2000/svg' " +
        "width='80' height='121'>" +
        "<rect width='80' height='121' " +
        "fill='%23dddddd'/>" +
        "<text x='40' y='60' " +
        "text-anchor='middle' " +
        "font-family='Arial' " +
        "font-size='12' " +
        "fill='%23666666'>" +
        "<tspan>" + safeFilename(itm.id) + "</tspan>" +
        "</text>" +
        "</svg>";

    /*
     * Jos kuvaa ei löydy,
     * piilotetaan rikkinäinen kuva.
     */

    image.onerror = function() {

        this.onerror = null;
        this.src = svg;
    };


    // -----------------------------------------
    // Tiedot
    // -----------------------------------------

    const info = document.createElement("div");
    info.className = "book-info";

    // Numero
    const numberElement = document.createElement("div");
    numberElement.className = "book-number";
    numberElement.textContent =  itm.na;
    //numberElement.innerHTML =  itm.na;

    // Nimi
    const title = document.createElement("div");
    title.className = "book-title";
    title.textContent = itm.ti;

    // pikkuteksti
    const pikkuteksti = document.createElement("div");
    pikkuteksti.className = "book-pikkuteksti";
    pikkuteksti.textContent = itm.st;

    // Omistustieto
    const ownership = document.createElement("div");
    ownership.className = "ownership";

    updateOwnershipDisplay(ownership, ndx);

    // Kootaan
    info.appendChild(numberElement);
    info.appendChild(title);
    info.appendChild(pikkuteksti);
    
    const ownershipdiv = document.createElement("div");
    //info.appendChild(ownership);
    ownershipdiv.className = "ownershipdiv";
    ownershipdiv.appendChild(ownership);
    info.appendChild(ownershipdiv);

    /*
    let specialflag = false;

    special.forEach((one) => {
        let osat = one.split("-");
        if (osat[0]==sername) {
            if (parseInt(osat[1])==ndx) {
                specialflag = true;
            }
        }
    });
    */

    const otherdiv = document.createElement("div");
    otherdiv.className = "otherdiv"
    otherdiv.textContent = "#"+ndx;
    //otherdiv.textContent = (specialflag == true) ? "###" : "#"+ndx;

    book.appendChild(otherdiv);
    book.appendChild(image);
    book.appendChild(info);

    bookList.appendChild(book);

}


// =========================================================
// OMISTUSTIEDON NÄYTTÄMINEN
// =========================================================

function updateOwnershipDisplay(element, number) {

    const owned = ownedBooks.includes(number);
    const sln = slnBooks.includes(number);

    element.classList.remove("owned", "not-owned");

    if (owned) {    
        element.classList.add("owned");
        let lisa = (sln) ? " (S)" : "";
        element.textContent = "✓ Omistan tämän" + lisa;
    } else {
        element.classList.add("not-owned");
        element.textContent = "✗ En omista tätä";
    }

}


// =========================================================
// SUPABASE: OMISTUSTIEDOT
// =========================================================

async function loadOwnership(table) {

    const { data, error } =
        await supabaseClient
            .from(table)
            .select(
                "numero, omistan, sln"
            );


    if (error) {
        console.error("Omistustietojen haku epäonnistui:", error);
        ownedBooks = [];
        slnBooks = [];
        return;
    }


    /*
     * Otetaan listaan vain ne kirjat,
     * joiden omistan-arvo on true.
     */

    ownedBooks =
        data
            .filter(
                function (row) {
                    return (row.omistan === true);
                }
            )
            .map(
                function (row) {
                    return Number(row.numero);
                }
            );

    slnBooks =
        data
            .filter(
                function (row) {
                    return (row.sln === true);
                }
            )
            .map(
                function (row) {
                    return Number(row.numero);
                }
            );

}

function createSpecialBook(itm,ndx) {
        
        const book = document.createElement("article");
        book.className = "book latest-list";
        book.id = "book-" + (ndx+1);

        book.addEventListener("click", () => {
            specialBookClick(itm.ii);
        });
        const image = document.createElement("img");
        image.className = "book-cover";
        image.alt = itm.ti;
        image.src = "images/" + itm.co;
        image.width = 80;
        image.height = 121;

        let svg = 
            "data:image/svg+xml," +
            "<svg xmlns='http://www.w3.org/2000/svg' " +
            "width='80' height='121'>" +
            "<rect width='80' height='121' " +
            "fill='%23dddddd'/>" +
            "<text x='40' y='60' " +
            "text-anchor='middle' " +
            "font-family='Arial' " +
            "font-size='12' " +
            "fill='%23666666'>" +
            "<tspan>" + safeFilename(itm.id) + "</tspan>" +
            "</text>" +
            "</svg>";

        image.onerror = function() {

            this.onerror = null;
            this.src = svg;
        };

        const info = document.createElement("div");
        info.className = "book-info";

        // Numero
        const numberElement = document.createElement("div");
        numberElement.className = "book-number";
        numberElement.textContent =  itm.na;

        // Nimi
        const title = document.createElement("div");
        title.className = "book-title";
        title.textContent = itm.ti;

        // pikkuteksti
        const pikkuteksti = document.createElement("div");
        pikkuteksti.className = "book-pikkuteksti";
        pikkuteksti.textContent = itm.st;


        const otherdiv = document.createElement("div");
        otherdiv.className = "otherdiv"
        otherdiv.textContent = "#"+(ndx+1);

        const serinfo = document.createElement("div");
        serinfo.className = "serinfo";

        let iser = itm.ii.slice(0,2).toUpperCase();
        serinfo.textContent = (iser == "AA") ? "Akun Ankan taskukirjat" : (iser == "T2") ? "Taskarisarjat" : (iser == "MT") ? "Spesiaalit ja muut taskukirjat" : (iser == "RS") ? "Roope-setä" : (iser == "AL") ? "Kirjat ja albumit" : "";

        // Kootaan
        if (iser != "") info.appendChild(serinfo);
        info.appendChild(numberElement);
        info.appendChild(title);
        info.appendChild(pikkuteksti);

        book.appendChild(otherdiv);
        book.appendChild(image);
        book.appendChild(info);

        bookList.appendChild(book);


}

function showBackButton(source) {
    const backButtonClose = document.getElementById("backButtonClose");
    backButtonClose.classList = "back-close-hidden";
    backButtonClose.addEventListener("click", () => {
        hideBackButton();
    })
    setTimeout(() => {
        const backButton = document.getElementById("backButton");
        backButton.classList = "back-button";

        // Takaisin-painikkeen toiminto
        backButton.addEventListener("click", () => {
            if (source == "viimlis") {
                listLatest();
            }
        });
        // Kutistetaan nappula 3 sekunnin kuluttua
        setTimeout(() => {
            backButton.classList.add("collapsed");
            backButton.addEventListener("transitionend", () => {
                backButtonClose.classList = "back-close";
            });
        }, 3000);
    }, 1000);

}

function hideBackButton() {
    const backButton = document.getElementById("backButton");
    backButton.classList = "hidden";
    const backButtonClose = document.getElementById("backButtonClose");
    backButtonClose.classList = "back-close-hidden";
}

function specialBookClick(source) {
    
    let sourceData = source.split("-");
    sourceData[1] = parseInt(sourceData[1])+1;
    showSeries(sourceData[0],sourceData[1]);
    showBackButton("viimlis");
}

function etsiYksi(item,hakutermi) {
    let out = false;
    if (item.na.toLowerCase().search(hakutermi) >= 0) out=true;
    if (item.ti.toLowerCase().search(hakutermi) >= 0) out=true;
    if (item.st.toLowerCase().search(hakutermi) >= 0) out=true;  
    return out
}

function merkkaaHakutermi(inputstr, hakutermi) {

    let lcinput = inputstr.toLowerCase();
    hakutermi = hakutermi.toLowerCase();

    if (lcinput.indexOf(hakutermi) >= 0) {
        let newstring = "";
        
        while (lcinput.indexOf(hakutermi) >= 0) {
            let startpos = lcinput.indexOf(hakutermi);
            newstring += inputstr.slice(0,startpos);
            newstring += '<span class="yellow-bg">'+ inputstr.slice(startpos,startpos+hakutermi.length) + '</span>';
            lcinput = lcinput.slice(startpos+hakutermi.length);
            if (lcinput.indexOf(hakutermi) == -1) {
                newstring += inputstr.slice(startpos+hakutermi.length);
            }
            inputstr = inputstr.slice(startpos+hakutermi.length);
        }
        return newstring;
    } else return inputstr;
}

function hae(hakutermi) {
    if (hakutermi.length < 3) return;
    let loydetyt = [];

    hakutermi = hakutermi.toLowerCase();
    
    aa_data.forEach((itm, ndx) => {
        if (etsiYksi(itm,hakutermi)) {
            let temp = {};
            temp.id = itm.id;
            temp.na = merkkaaHakutermi(itm.na,hakutermi);
            temp.ti = merkkaaHakutermi(itm.ti,hakutermi);
            temp.st = merkkaaHakutermi(itm.st,hakutermi);
            temp.ii = "aa-" + ndx.toString();
            temp.co = itm.co;
            temp.ts = itm.ts;
            loydetyt.push(temp);
        }
    });

    console.log(loydetyt);

// aa_data = Aku Ankan taskukirjat
// rs_data = Roope-sedät (numerolliset + muut)
// t2_data = Taskarisarjat
// mt_data = Muut taskukirjat --> spesiaalit ja muut taskukirjat
// al_data = Kirjat ja albumit
/*
        id: "AAST" + sn,
        na: "Supertaskari nro "+(index+1)+" ("+da[1]+")",
        ti: kirjan nimi,
        st: kuvaus,
        co: "aast-"+(index+1)+".jpg",
        ts: 0
*/
}

function listLatest() {

    hideBackButton();

    stats.innerHTML = "";
    stats.classList.add('hidden');
    last_update.innerHTML = "";
    last_update.classList.add('hidden');
    bookList.innerHTML = "";
    Array.from(document.getElementsByClassName('series-link')).forEach((itm) => {
        itm.classList.remove('disabled');
    });
    document.querySelector('#seriestitle').innerHTML = "Viimeksi lisätyt";
    sessionStorage.setItem('series','');
    setTableName('');
    setTableMax(0);

    // book-list
    const otsikko = document.createElement('h1');
    otsikko.textContent = "20 viimeksi lisättyä (uusin ensin)";
    otsikko.className = "latest-header";
    otsikko.id = "latest-head";

    bookList.appendChild(otsikko);

    latest.forEach((itm,ndx) => {
        createSpecialBook(itm,ndx);
    })

    document.querySelector('#latest-head').scrollIntoView('{ block: "start", behavior: "instant"}');

    createQuickLinks(10,20);
}

// 20 viimeksi lisättyä -button

if (latestButton) {
    latestButton.addEventListener("click", function () {
        listLatest();
        closeMobileMenu();
    });
}


// =========================================================
// MUOKKAUSTILA
// =========================================================

if (editModeButton) {

    editModeButton.addEventListener("click", function () {
            if (editMode) {
                logoutAdmin();
                closeMobileMenu();
            } else {
                loginToEditMode();
                closeMobileMenu();                
            }

        }
    );

}


// =========================================================
// KIRJAUTUMINEN
// =========================================================

async function loginToEditMode() {

    const password = prompt("Anna muokkaustilan salasana:");

    document.getElementById('odota').classList.add('nayta');

        // Käyttäjä painoi Peruuta.
    if (password === null) {
        document.getElementById('odota').classList.remove('nayta');
        return;
    }

    // Tyhjä salasana.
    if (password.trim() === "") {
        document.getElementById('odota').classList.remove('nayta');
        alert("Anna salasana.");
        return;
    }


    // Kutsutaan Edge Functionia.

    const {data, error} =
        await supabaseClient.functions.invoke(
            "login-admin",
            {
                body: {
                    password:
                        password
                }
            }
        );


    if (error) {
        document.getElementById('odota').classList.remove('nayta');

        console.error("login-admin error:", error);
        alert("Virheellinen salasana tai kirjautumisessa tapahtui virhe.");

        return;
    }


    /*
     * Edge Functionin pitää palauttaa:
     *
     * access_token
     * refresh_token
     */

    if (!data || !data.access_token || !data.refresh_token) {
        document.getElementById('odota').classList.remove('nayta');

        console.error("Edge Function ei palauttanut session tietoja:", data);
        alert("Kirjautuminen epäonnistui.");

        return;
    }


    /*
     * Asetetaan Supabase Auth -session.
     */

    const {
        error: sessionError
    } =
        await supabaseClient.auth.setSession(
            {
                access_token:
                    data.access_token,

                refresh_token:
                    data.refresh_token
            }
        );


    if (sessionError) {
        document.getElementById('odota').classList.remove('nayta');
        console.error("Session asettaminen epäonnistui:", sessionError);
        alert("Kirjautumista ei voitu viimeistellä.");
        return;
    }


    /*
     * Muokkaustila käyttöön.
     */

    
    editMode = true;

    updateEditButton();


    /*
     * Lisätään checkboxit.
     */

    addOwnershipEditors();

    document.getElementById('odota').classList.remove('nayta');

    console.log(
        "Muokkaustila käytössä."
    );

}


// =========================================================
// OLEMASSA OLEVAN SESSION TARKISTUS
// =========================================================

async function checkExistingSession() {

    const {
        data,
        error
    } =
        await supabaseClient.auth.getSession();


    if (error) {

        document.getElementById('odota').classList.remove('nayta');
        console.error("Session tarkistus epäonnistui:", error);
        return;
    }


    if (
        data &&
        data.session
    ) {

        editMode = true;

        updateEditButton();

        addOwnershipEditors();

    }

}


// =========================================================
// MUOKKAUSTILAN PAINIKKEEN TEKSTI
// =========================================================

function updateEditButton() {

    if (!editModeButton) {
        return;
    }


    if (editMode) {

        editModeButton.textContent = "Poistu muokkaustilasta";
        editModeButton.classList.add("active");

    } else {

        editModeButton.textContent = "Muokkaustila";
        editModeButton.classList.remove("active");

    }

}


// =========================================================
// CHECKBOXIEN LISÄÄMINEN
// =========================================================

function addOwnershipEditors() {

    document
        .querySelectorAll(".book")
        .forEach(
            function (book) {

                addOwnershipEditor(book);

            }
        );

}


// =========================================================
// YHDEN CHECKBOXIN LISÄÄMINEN
// =========================================================

function addOwnershipEditor(book) {

    /*
     * Estetään saman editorin lisääminen
     * useita kertoja.
     */

    if (book.querySelector(".ownership-editor")) {
        return;
    }


    /*
     * Haetaan kirjan numero:
     *
     * book-123
     * ↓
     * 123
     */

    
    
    /* const tbl = book.getAttribute("data-table"); */
    const tbl = getTableName();

    const number = Number(book.id.replace("book-", ""));

    //const info = book.querySelector(".book-info");
    const info = book.querySelector(".ownershipdiv");

    if (!info) {
        return;
    }

    const editor = document.createElement("div");
    editor.className = "ownership-editor";

    const checkbox = document.createElement("input");
    checkbox.type ="checkbox";
    checkbox.id = "owned-" + number;
    checkbox.checked = ownedBooks.includes(number);

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = "Omistan tämän kirjan";

    const div = document.createElement("div");
    div.className = "checkboxdiv";
    div.appendChild(checkbox);
    div.appendChild(label);

    editor.appendChild(div);

//    editor.appendChild(checkbox);
//    editor.appendChild(label);

    // Lisätään toinen checkbox

    const otherCheckbox = document.createElement("input");
    otherCheckbox.type = "checkbox";
    otherCheckbox.id = "sln-" + number;
    otherCheckbox.disabled = !ownedBooks.includes(number);
    if (!otherCheckbox.disabled) {
        otherCheckbox.checked = slnBooks.includes(number);
    }

    const otherLabel = document.createElement("label");
    otherLabel.htmlFor = otherCheckbox.id;
    otherLabel.textContent = "Kirja on Savonlinnassa";

    const otherDiv = document.createElement("div");
    otherDiv.className = "checkboxdiv";
    otherDiv.appendChild(otherCheckbox);
    otherDiv.appendChild(otherLabel);

    editor.appendChild(otherDiv);

    info.appendChild(editor);

    if (otherCheckbox.disabled) otherCheckbox.parentElement.classList.add('hidden');

    book.classList.add("editing");


    /*
     * Tallennetaan muutos Supabaseen.
     */

    checkbox.addEventListener("change", async function () {

            document.getElementById('odota').classList.add('nayta');
            
            const newValue = checkbox.checked;
            checkbox.disabled = true;
            otherCheckbox.disabled = true;

            const success = await saveOwnership(number,newValue,tbl);
           
            /*
             * Jos tallennus epäonnistuu, palautetaan vanha arvo.
             */

            if (!success) {
                checkbox.checked = !newValue;
            } 

            checkbox.disabled = false;
            otherCheckbox.disabled = false;

            if (checkbox.checked) {
                otherCheckbox.disabled = false;
                otherCheckbox.parentElement.classList.remove("hidden");
            } else {
                otherCheckbox.checked = false;
                otherCheckbox.disabled = true;
                otherCheckbox.parentElement.classList.add("hidden");
            }

            document.getElementById('odota').classList.remove('nayta');
        } 
    ); // END checkbox.addEventListener

    otherCheckbox.addEventListener("change", async function() {

        document.getElementById('odota').classList.add('nayta');

        const newVal = otherCheckbox.checked;
        checkbox.disabled = true;
        otherCheckbox.disabled = true;

        const success = await saveSlnVal(number,newVal,tbl);

        if (!success) {
            checkbox.checked = !newVal;
        } 

        checkbox.disabled = false;
        otherCheckbox.disabled = false;

        document.getElementById('odota').classList.remove('nayta');

        }
    );

}

// =========================================================
// KIRJA SAVONLINNASSA TIEDON TALLENTAMINEN
// =========================================================
async function saveSlnVal(number,sln,table) {

    /*
     * Varmistetaan ensin, että käyttäjä
     * on edelleen kirjautuneena.
     */

    const { data, error } = await supabaseClient.auth.getUser();


    if (error || !data || !data.user) {
        alert("Kirjautuminen on päättynyt. Kirjaudu uudelleen.");
        await logoutAdmin();
        return false;
    }


    // Oletusarvoisesti rivi löytyy, koska sen omistustieto on jo tallennettu
    // Eli ei tarvitse INSERTtiä vaan UPDATEn pitäisi toimia aina

    const { nexterror } =
        await supabaseClient
            .from(table)
            .update({
                sln: sln
            })
            .eq(
                "numero",
                number
            );
    
    if (nexterror) {

        console.error("Omistustiedon tallennus epäonnistui:", nexterror);
        if (nexterror.code === "42501") {
            alert("Sinulla ei ole oikeutta muuttaa tietoja.");
        } else {
            alert("Omistustiedon tallennus epäonnistui.");
        }
        return false;
    }


    if (sln) {

        if (!slnBooks.includes(number)) {
            slnBooks.push(number);
        }

    } else {

        slnBooks = slnBooks.filter(
                function (bookNumber) {
                    return (bookNumber !== number);
                }
            );

    }


    /*
     * Päivitetään näkyvä omistusteksti.
     */

    const book = document.getElementById("book-" + number);

    if (book) {

        const ownership = book.querySelector(".ownership");

        if (ownership) {
            updateOwnershipDisplay(ownership, number);
        }

    }

    /* console.log("Omistustieto tallennettu:", number, owned); */
    
    last_update.innerHTML = "Tietoja päivitetään...";
    await readLastUpdateTime(getTableName());
    
    return true;
}

// =========================================================
// OMISTUSTIEDON TALLENTAMINEN
// =========================================================

async function saveOwnership(number,owned,table) {

    /*
     * Varmistetaan ensin, että käyttäjä
     * on edelleen kirjautuneena.
     */

    const { data, error } = await supabaseClient.auth.getUser();


    if (error || !data || !data.user) {
        alert("Kirjautuminen on päättynyt. Kirjaudu uudelleen.");
        await logoutAdmin();
        return false;
    }


    /*
     * Tarkistetaan, löytyykö rivi jo.
     */

    const { data: existing, error: findError } =
        await supabaseClient
            .from(table)
            .select("numero")
            .eq(
                "numero",
                number
            )
            .maybeSingle();


    if (findError) {

        console.error("Tietokannan haku epäonnistui:", findError);
        alert("Tietokantaa ei voitu lukea.");
        return false;
    }


    let saveError = null;


    // -----------------------------------------
    // Rivi löytyy → UPDATE
    // -----------------------------------------

    if (existing) {

        if (!owned) {
            const { error } =
                await supabaseClient
                    .from(table)
                    .update({
                        omistan: owned,
                        sln: owned
                    })
                    .eq(
                        "numero",
                        number
                    );

            saveError = error;

        } else {
            const { error } =
                await supabaseClient
                    .from(table)
                    .update({
                        omistan: owned
                    })
                    .eq(
                        "numero",
                        number
                    );
            
                saveError = error;
        }
    } // END if


    // -----------------------------------------
    // Riviä ei löydy → INSERT
    // -----------------------------------------

    else {

        const { error } =
            await supabaseClient
                .from(table)
                .insert({
                    numero: number,
                    omistan: owned,
                    sln: false
                });

        saveError = error;

    }


    /*
     * Tarkistetaan tallennus.
     */

    if (saveError) {

        console.error("Omistustiedon tallennus epäonnistui:", saveError);

        if (saveError.code === "42501") {
            alert("Sinulla ei ole oikeutta muuttaa tietoja.");
        } else {
            alert("Omistustiedon tallennus epäonnistui.");
        }

        return false;
    }


    /*
     * Päivitetään paikallinen lista.
     */

    if (owned) {

        if (!ownedBooks.includes(number)) {
            ownedBooks.push(number);
        }

    } else {

        ownedBooks = ownedBooks.filter(
                function (bookNumber) {
                    return (bookNumber !== number);
                }
            );
        slnBooks = slnBooks.filter(
                function (bookNumber) {
                    return (bookNumber !== number);
                }
            );

    }


    /*
     * Päivitetään näkyvä omistusteksti.
     */

    const book = document.getElementById("book-" + number);


    if (book) {

        const ownership = book.querySelector(".ownership");

        if (ownership) {
            updateOwnershipDisplay(ownership, number);
        }

    }


    /* console.log("Omistustieto tallennettu:", number, owned); */
    
    last_update.innerHTML = "Tietoja päivitetään...";
    await readLastUpdateTime(getTableName());
  
    updateStats(ownedBooks.length,getTableMax());
    
    return true;

}


// =========================================================
// ULOSKIRJAUTUMINEN
// =========================================================

async function logoutAdmin() {

    const {
        error
    } =
        await supabaseClient.auth.signOut();


    if (error) {
        console.error("Uloskirjautuminen epäonnistui:",error);
    }

    editMode = false;
    updateEditButton();


    /*
     * Poistetaan checkboxit.
     */

    document.querySelectorAll(".ownership-editor").forEach(
            function (editor) {
                editor.remove();
            }
        );


    /*
     * Poistetaan muokkaustilan korostukset.
     */

    document.querySelectorAll(".book").forEach(
            function (book) {
                book.classList.remove("editing");
            }
        );


}


// =========================================================
// DROPDOWN
// =========================================================

if (dropdown && dropdownButton) {

    dropdownButton.addEventListener(
        "click",
        function (event) {
            closedropdown_bookser();
            event.stopPropagation();

            const isOpen = dropdown.classList.toggle("open");

            dropdownButton.setAttribute("aria-expanded", isOpen ? "true" : "false");
        }
    );

}

if (dropdown_bookser && dropdownButton2) {

    dropdownButton2.addEventListener("click", function (event) {
            closeDropdown();
            event.stopPropagation();

            const isOpen = dropdown_bookser.classList.toggle("open");

            dropdownButton2.setAttribute("aria-expanded", isOpen ? "true" : "false");
        }
    );

}


// =========================================================
// DROPDOWNIN SULKEMINEN
// =========================================================

function closeDropdown() {

    if (!dropdown) {
        return;
    }

    dropdown.classList.remove("open");

    if (dropdownButton) {
        dropdownButton.setAttribute(
            "aria-expanded",
            "false"
        );

    }

}

function closedropdown_bookser() {

    if (!dropdown_bookser) {
        return;
    }

    dropdown_bookser.classList.remove("open");

    if (dropdownButton2) {
        dropdownButton2.setAttribute(
            "aria-expanded",
            "false"
        );

    }

}

// Klikkaus valikon ulkopuolella sulkee valikot
document.addEventListener("click", function (event) {
     
        if (dropdown && !dropdown.contains(event.target)) {
            closeDropdown();
        }

        if (dropdown_bookser && !dropdown_bookser.contains(event.target)) {
            closedropdown_bookser();
        }

    }
);


// =========================================================
// HAMBURGER
// =========================================================

if (hamburger && navLinks) {

    hamburger.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            hamburger.classList.toggle("active", isOpen);

            hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");

        }
    );

}


// =========================================================
// MOBIILIVALIKON SULKEMINEN
// =========================================================

function closeMobileMenu() {

    if (navLinks) {
        navLinks.classList.remove("open");
    }


    if (hamburger) {
        hamburger.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");

    }

}


// =========================================================
// SULJE MOBIILIVALIKKO, KUN LINKKIÄ PAINETAAN
// =========================================================

if (navLinks) {

    navLinks.querySelectorAll("a").forEach(function (link) {

                link.addEventListener("click", function () {
                        closeMobileMenu();
                    }
                );
        }
    );

}




// =========================================================
// SULJE MOBIILIVALIKKO, KUN KLIKATAAN SEN ULKOPUOLELLE
// =========================================================

document.addEventListener("click", function (event) {

        if (!navLinks || !hamburger) {
            return;
        }


        if (window.innerWidth > 700) {
            return;
        }

        const clickedMenu = navLinks.contains(event.target);
        const clickedButton = hamburger.contains(event.target);

        if (!clickedMenu && !clickedButton) {
            closeMobileMenu();
        }

    }
);