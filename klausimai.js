/* S – vienas atsakymas, M – keli atsakymai, T – teisinga / neteisinga, P – poros.
   Paskutinis skaičius – knygos puslapis. Teisingas atsakymas (-ai) rašomas pirmas, puslapyje variantai sumaišomi. */
const SKYRIAI = [];
const S = (q, ok, bad, why, p) => ({ t: "S", q, ok: [ok], bad, why, p });
const M = (q, ok, bad, why, p) => ({ t: "M", q, ok, bad, why, p });
const T = (q, v, why, p) => ({ t: "T", q, ok: [v ? "Teisinga" : "Neteisinga"], bad: [v ? "Neteisinga" : "Teisinga"], why, p });
const P = (q, pairs, why, p) => ({ t: "P", q, pairs, why, p });

SKYRIAI.push({ id: "ligos", pav: "Simptomas, sindromas, liga", psl: "4–6", kl: [
S("Kurie sindromai knygoje priskiriami lengviausiam (I) sunkumo laipsniui?", "Neuroziniai ir psichopatiniai", ["Depresinis ir maniakinis", "Paranojinis ir paranoidinis", "Katatoninis ir hebefreninis"], "I laipsnis – neuroziniai ir psichopatiniai, II – afektiniai, III – šizofrenijos grupės sindromai.", 4),
P("Suporuok sindromą su jo sunkumo laipsniu.", [["Psichopatinis", "I laipsnis"], ["Maniakinis", "II laipsnis"], ["Parafreninis", "III laipsnis"]], "Aukštesnio laipsnio sindromo struktūroje gali būti ir lengvesnių laipsnių sutrikimų.", 4),
S("Ką rodo tai, kad prie I laipsnio sindromo prisideda afektiniai sindromai arba kliedesiai?", "Kad liga progredientiška", ["Kad liga baigiasi remisija", "Kad diagnozė buvo klaidinga", "Kad sutrikimas yra psichogeninis"], "Sindromo dinamika nuo lengvesnio prie sunkesnio laipsnio reiškia ligos progresavimą.", 4),
T("Psichiatrijoje dažnai pasitaiko visiškai izoliuotų simptomų.", false, "Izoliuotų simptomų nebūna: jie visada jungiasi į derinius, t. y. sindromus.", 4),
S("Kas laikomas nozologinės krypties pradininku?", "E. Krepelinas", ["K. Bonheferis", "K. Jaspersas", "V. Kandinskis"], "Krepelinas stebėjo ligų dinamiką ir aprašė pagrindinius nozologinius vienetus.", 4),
S("Kokį principą iškėlė K. Bonheferis?", "Egzogeninių reakcijų", ["Endogeninio defekto", "Psichinio automatizmo", "Asmenybės projekcijos"], "Pasak jo, įvairūs smegenis veikiantys žalingi veiksniai sukelia vienodas reakcijas – sindromus.", 5),
S("Kokiu kriterijumi E. Krepelinas rėmėsi klasifikuodamas psichines ligas?", "Ligos eiga", ["Ligos priežastimi", "Paciento amžiumi", "Gydymo veiksmingumu"], "Daugelio ligų etiologija dar buvo nežinoma, todėl jis vadovavosi eiga ir baigtimi.", 5),
M("Kurias ligas ar būkles knyga nurodo kaip iš esmės paveldimumo nulemtas?", ["Fenilketonurija", "Dauno liga"], ["Senatvinė silpnaprotystė", "Reaktyvioji psichozė"], "Tai oligofrenijų grupės ligos. Šizofrenijai ir maniakinei-depresinei psichozei paveldimumas daro nemažą įtaką, bet nėra vienintelė priežastis.", 5),
T("Jei šeimoje yra sergančių endogenine psichoze, kiti šeimos nariai ja būtinai susirgs.", false, "Padidėja tik rizika susirgti, ypač veikiant neigiamiems veiksniams.", 5),
S("Kodėl galvos smegenų pažeidimų psichopatologija vadinama polimorfiška?", "Gali pasireikšti visi psichiatrijoje žinomi simptomai", ["Visada pasireiškia tik vienas pastovus sindromas", "Simptomai priklauso tik nuo paveldimumo", "Simptomai būna tik neuroziniai"], "Sergant epilepsija ar organiniais pažeidimais, gali pasitaikyti bet kurie simptomai ir sindromai.", 4),
M("Kurie veiksniai priskiriami psichogeniniams?", ["Stipri trumpalaikė psichinė trauma", "Ilgai trunkanti nestipri psichinė trauma"], ["Smalkių intoksikacija", "Gimdymo metu patirta hipoksija"], "Reikšmingos ir stiprios trumpos, ir silpnesnės, bet ilgalaikės traumos.", 6),
]});

SKYRIAI.push({ id: "tyrimas", pav: "Ligonių tyrimo metodai", psl: "6–18", kl: [
S("Kas yra objektyvi anamnezė?", "Iš artimųjų ir kitų asmenų surinkti duomenys", ["Paties ligonio pasakojimas apie save", "Laboratorinių tyrimų rezultatai", "Psichologinių testų išvados"], "Ji būtina, nes ligonis įvykius gali perteikti „per psichopatologijos prizmę“.", 6),
S("Kaip vadinamas anksčiau sakytų kliedesinių minčių neigimas ir slėpimas?", "Disimuliacija", ["Simuliacija", "Agravacija", "Projekcija"], "Disimuliuodamas ligonis slepia savo ligos požymius.", 7),
S("Kaip geriausia elgtis pirmojo pokalbio metu su ligoniu, turinčiu persekiojimo kliedesį?", "Nei sutikti, nei prieštarauti", ["Iš karto įrodinėti, kad jis klysta", "Pritarti, kad būtų ramiau", "Nutraukti pokalbį, kol kliedesys praeis"], "Prieštaraudamas gydytojas gali prarasti pasitikėjimą ir pats tapti įsivaizduojamu priešu.", 9),
S("Kaip reikėtų klausti apie depresiją?", "Prašyti apibūdinti savo nuotaiką", ["Klausti, ar jis yra depresiškas", "Pasiūlyti paruoštą atsakymą", "Vardyti ligos simptomus ir laukti pritarimo"], "Pasyvus pritarimas gydytojo formuluotei diagnozei nereikšmingas ir gali klaidinti.", 8),
S("Koks pokalbis vadinamas formaliu kontaktu?", "Ligonis tik atsako į užduotus klausimus", ["Ligonis noriai viską pasakoja pats", "Ligonis visai atsisako bendrauti", "Ligonis neigia ankstesnius savo žodžius"], "Geras kontaktas – kai ligonis pats aktyviai pasakoja; formalus – kai tik atsakinėja.", 7),
P("Suporuok Rozencveigo testo reakcijos tipą su kaltės kryptimi.", [["Ekstrapunityvi", "Kaltinamas kitas žmogus"], ["Intrapunityvi", "Kaltė prisiimama sau"], ["Impunityvi", "Kaltė išdalijama arba nematoma"]], "Testas vertina, kaip žmogus reaguoja į frustraciją.", 13),
M("Kurie testai yra projekciniai?", ["Roršacho rašalo dėmių", "Teminės apercepcijos", "Nebaigtų sakinių"], ["MMPI", "Vekslerio"], "MMPI yra klausimynas, o Vekslerio metodas skirtas intelektui tirti.", 13),
S("Kiek lentelių sudaro Roršacho testą?", "10", ["5", "24", "70"], "24 paveikslėlius turi Rozencveigo testas, 70 kortelių – klasifikacijos metodas, 5 lenteles – Šultės.", 14),
S("Kiek teiginių sudaro originalų MMPI testą, minimą knygoje?", "566", ["395", "240", "185"], "395 klausimus turi lietuviškas variantas.", 14),
T("Kvalifikuotas psichologas testais turi nustatyti psichiatrinę diagnozę.", false, "Psichologo kompetencija – parinkti metodus ir atsakyti į gydytojo klausimus; diagnozę nustato psichiatras.", 17),
P("Suporuok metodą su tuo, kam jis skirtas.", [["Piktogramų metodas", "Asociacijoms"], ["10 žodžių testas", "Atminčiai"], ["Krepelino lentelės", "Darbingumui ir nuovargiui"], ["Vekslerio metodas", "Intelektui"]], "Šultės lentelės taip pat skirtos dėmesiui ir sensomotorinių reakcijų greičiui.", 15),
S("Kaip kartojant 10 žodžių kinta rezultatai, kai yra asteninis sindromas?", "Iš pradžių pagerėja, paskui vėl blogėja", ["Nuosekliai gerėja iki pat galo", "Visai nesikeičia nuo pirmo karto", "Nuo antro karto lieka visiškai vienodi"], "Labai sutrikus atminčiai (pvz., Korsakovo sindromas) kartojimas nieko nekeičia.", 16),
S("Kada elektroencefalografija yra tiksli?", "Kai ligonis negauna neuroleptikų", ["Kai ligonis gauna neuroleptikų", "Kai ligonis yra ką tik pavalgęs", "Kai ligonis serga lėtine liga"], "Neuroleptikai gali patys sukelti elektroencefalogramos pakitimų.", 17),
]});

SKYRIAI.push({ id: "anamneze", pav: "Anamnezės ir psichikos būsenos schema", psl: "18–23", kl: [
S("Kas yra katamnezė?", "Duomenys apie pacientą nuo ankstesnio išrašymo iki atvykimo", ["Duomenys apie paciento vystymąsi iki mokyklos", "Paciento artimųjų ligų sąrašas", "Paciento psichikos būklės aprašymas"], "Ji renkama, kai pacientas toje ligoninėje jau gydėsi ir yra ankstesnė ligos istorija.", 21),
S("Kokia tvarka aprašoma psichikos būsena?", "Pirma požymio pasireiškimas, paskui terminas", ["Pirma terminas, paskui požymio pasireiškimas", "Tik psichiatriniai terminai", "Tik paciento žodžiai be terminų"], "Taip mažėja subjektyvumas, o kitas gydytojas gali susidaryti visą vaizdą.", 21),
S("Kuri ligos istorijos dalis vadinama svarbiausia?", "Psichikos būsenos aprašymas", ["Šeimos anamnezė", "Darbo istorija", "Paraklinikinių tyrimų sąrašas"], "Diagnozė remiasi psichikos būsena, anamneze ir paraklinikiniais duomenimis.", 21),
P("Suporuok duomenį su psichikos būsenos dalimi, kurioje jis aprašomas.", [["Orientacija laike", "Sąmonė"], ["Senestopatijos", "Suvokimas"], ["Neologizmai", "Mąstymas"], ["Abulija", "Valia"]], "Laikantis vienodos schemos, aprašymai tampa palyginami.", 22),
M("Kas aprašoma skyrelyje „Mąstymas“?", ["Nuoseklumas ir greitis", "Įkyrios idėjos", "Kliedesiai"], ["Disforija", "Hipermnezija"], "Disforija priklauso emocijoms, hipermnezija – atminčiai.", 22),
S("Kuri užduotis tinka dėmesiui tirti?", "Iš 100 vis atimti po 7", ["Papasakoti vaikystės įvykį", "Paaiškinti patarlės prasmę", "Įvardyti dabartinę vietą"], "Taip pat galima prašyti išvardyti mėnesius atgaline tvarka arba naudoti Šultės lenteles.", 23),
S("Kas rašoma, kai diagnozei patikslinti dar reikia tyrimų ir stebėjimo?", "Preliminarinė diagnozė", ["Galutinė diagnozė", "Tik ligos simptomai", "Diagnozė visai nerašoma"], "Vėliau, tinkamai motyvuojant, ji gali būti pakeista.", 23),
T("Per pirmąjį pokalbį būtina užduoti visus schemos klausimus kiekvienam ligoniui.", false, "Schema bendra; parenkami informatyvūs klausimai, o likę duomenys papildomi vėliau.", 19),
M("Ką reikia įvertinti apie objektyvios anamnezės pateikėją?", ["Jo santykį su pacientu", "Jo suinteresuotumą", "Jo požiūrį į paciento ligą"], ["Jo intelekto koeficientą", "Jo kraujo grupę"], "Nuo šių aplinkybių priklauso, kiek tikros yra suteiktos žinios.", 21),
S("Kuriam skyreliui priklauso paciento ateities planų realumas?", "Kritiškumas", ["Išvaizda", "Potraukiai", "Suvokimas"], "Čia vertinamas savo padėties ir ligos supratimas bei planų realumas.", 23),
]});

SKYRIAI.push({ id: "suvokimas", pav: "Suvokimo sutrikimai", psl: "23–35", kl: [
S("Kuo iliuzija skiriasi nuo haliucinacijos?", "Iliuzijai būtinas realus dirgiklis", ["Haliucinacijai būtinas realus dirgiklis", "Iliuzijos būna tik sergantiems žmonėms", "Haliucinacijos būna tik regos"], "Iliuzija – iškreiptas esamo objekto suvokimas, haliucinacija – suvokimas be objekto.", 28),
S("Koks pojūčio slenkstis būna esant hiperestezijai?", "Žemas", ["Aukštas", "Nepakitęs", "Nuolat svyruojantis"], "Kuo slenkstis žemesnis, tuo silpnesnio dirgiklio pakanka pojūčiui kilti.", 24),
P("Suporuok sąvoką su apibūdinimu.", [["Hipestezija", "Dirgikliai suvokiami silpniau"], ["Hiperpatija", "Suvokimas emociškai ryškesnis"], ["Agnozija", "Daiktas neatpažįstamas"], ["Sinestezija", "Garsas sukelia spalvos pojūtį"]], "Hiperpatija būdinga maniakiniam sindromui, hipopatija – depresijai.", 24),
S("Kaip vadinami keisti, nemalonūs, sunkiai nusakomi ir neaiškiai lokalizuoti kūno pojūčiai?", "Senestopatijos", ["Lietimo haliucinacijos", "Metamorfopsijos", "Akoazmos"], "Nuo lietimo haliucinacijų jos skiriasi neaiškumu: ligonis tiksliai nepasako, kas ir kur vyksta.", 26),
S("Žmogus, žiūrėdamas į apmušalų raštą, mato fantastiškus peizažus ir kaukes. Kas tai?", "Pareidolija", ["Fotopsija", "Poropsija", "Autoskopinė haliucinacija"], "Pareidolijos – sudėtingos fantastinės iliuzijos, dažnos delyro pradžioje.", 28),
P("Suporuok haliucinacijas su apibūdinimu.", [["Hipnagoginės", "Atsiranda užmiegant"], ["Hipnopompinės", "Atsiranda prabundant"], ["Ekstrakampinės", "Yra už jutimo organo ribų"], ["Autoskopinės", "Ligonis mato pats save"]], "Hipnagoginės haliucinacijos dažnos alkoholinio delyro pradžioje.", 29),
S("Besiartinančios mašinos ūžesyje ligonis girdi balsus, kurie nutyla, kai ūžesys dingsta. Kokios tai haliucinacijos?", "Funkcinės", ["Visceralinės", "Hipnagoginės", "Adelomorfinės"], "Tai refleksinių haliucinacijų rūšis, kai dalyvauja vienas analizatorius; realus dirgiklis taip pat girdimas.", 32),
S("Koks požymis svarbiausias pseudohaliucinacijoms atpažinti?", "Jos atrodo nerealios, tarsi padarytos", ["Jos visada lokalizuojasi aplinkoje", "Jos būna tik regos", "Jos praeina vos prabudus"], "Vien lokalizacija (galvoje ar aplinkoje) remtis negalima.", 33),
S("Kas pirmasis išsamiai aprašė pseudohaliucinacijas?", "V. Kandinskis", ["J. Eskirolis", "G. Huberis", "M. Gurevičius"], "Eskirolis atskyrė iliuzijas nuo haliucinacijų, Huberis suskirstė senestopatijas.", 32),
P("Suporuok klausos haliucinacijas su tuo, ką daro balsai.", [["Imperatyvinės", "Įsakinėja"], ["Komentuojamosios", "Aptaria elgesį"], ["Antagonistinės", "Tai kaltina, tai gina"], ["Pranašaujamosios", "Kalba apie ateitį"]], "Antagonistinės (kontrastinės) dažniausiai būdingos alkoholinei haliucinozei.", 31),
S("Kas yra akoazmos?", "Elementarios klausos haliucinacijos", ["Sudėtingos klausos haliucinacijos", "Elementarios regos haliucinacijos", "Klausos iliuzijos"], "Akoazmos – garsai (ūžesys, šūviai), fonemos – žodžiai ir kalba, fotopsijos – elementarios regos haliucinacijos.", 31),
S("Kaip vadinamos aklo žmogaus, kurio regos centras nepažeistas, haliucinacijos?", "Šarlio Bonė", ["Kandinskio–Klerambo", "Lipmano", "Fregolio"], "Jos gali kilti, pavyzdžiui, sergant glaukoma ar katarakta.", 30),
M("Kurie sutrikimai priklauso psichosensorinės sintezės sutrikimams?", ["Metamorfopsija", "Kūno schemos sutrikimas", "Dismegalopsija"], ["Fotopsija", "Analgezija"], "Matomi realūs daiktai, tik pakitusių formų, dydžio ar išsidėstymo.", 34),
T("Pseudohaliucinacijos dažniausiai atsiranda ligos pradžioje ir vėliau virsta tikrosiomis.", false, "Atvirkščiai: pradžioje dažniau būna tikrosios, kurios ilgainiui virsta pseudohaliucinacijomis.", 33),
]});

SKYRIAI.push({ id: "mastymas", pav: "Mąstymo sutrikimai", psl: "35–41", kl: [
P("Suporuok mąstymo operaciją su apibūdinimu.", [["Analizė", "Skaidymas į dalis"], ["Sintezė", "Dalių jungimas į visumą"], ["Abstrahavimas", "Atitrūkimas nuo jutiminių savybių"]], "Šiomis operacijomis, palyginimu ir apibendrinimu paremtas mąstymas.", 35),
S("Koks išprotavimas eina nuo bendro teiginio prie konkretaus?", "Dedukcinis", ["Indukcinis", "Konkretusis", "Paralogiškas"], "Indukcinis eina nuo konkrečių faktų prie bendros išvados.", 36),
S("Paklaustas, kuo panašūs šuo ir liūtas, žmogus atsako: „Turi keturias kojas ir uodegą.“ Koks tai mąstymas?", "Konkretus", ["Abstraktus", "Simboliškas", "Autistiškas"], "Abstrakčiai mąstantis nurodytų, kad abu yra žvėrys. Konkretus mąstymas būdingas silpnaprotystei.", 36),
S("Kas yra fuga idearum?", "Minčių antplūdis", ["Minčių nutrūkimas", "Minčių atėmimas", "Žodžių kartojimas"], "Nesulaikomas šnekumas vadinamas logorėja; abu reiškiniai būdingi manijai.", 36),
S("Į kiekvieną naują klausimą ligonis atsako kartodamas savo pavardę. Kas tai?", "Perseveracija", ["Stereotipija", "Verbigeracija", "Logorėja"], "Perseveracijai reikia naujų klausimų; stereotipija kyla savaime.", 38),
S("Kuo šperungas skiriasi nuo mažojo epilepsijos priepuolio?", "Sąmonė nesutrinka ir būsena prisimenama", ["Sąmonė sutrinka ir atsiranda amnezija", "Būna traukulių ir šlapimo nelaikymas", "Mintis lėtėja, bet niekada nenutrūksta"], "Per šperungą ligonis jaučia galvoje tuštumą ir vėliau gali apie tai papasakoti.", 38),
S("Kuo padrikas mąstymas skiriasi nuo nerišlaus?", "Išlieka taisyklinga sakinio gramatika", ["Sąmonė visada būna sutrikusi", "Išlieka logiškas minčių ryšys", "Minčių tėkmė visada pagreitėjusi"], "Nerišliame mąstyme suyra ir gramatinė struktūra; jis būdingas amencijai.", 38),
S("Tušti, logika nepagrįsti samprotavimai, kai neatsakoma į paprastą klausimą, vadinami:", "Rezonieriškumu", ["Klampumu", "Mentizmu", "Šizofazija"], "Rezonieriškas mąstymas būdingas šizofrenijai, ypač paprastajai formai.", 39),
S("Kas pasiūlė autizmo terminą?", "E. Bleuleris", ["E. Krepelinas", "G. Klerambo", "K. Jaspersas"], "Autistiškai mąstant realybė konstruojama savo mintimis.", 40),
P("Suporuok mąstymo sutrikimą su būkle, kuriai jis būdingas.", [["Klampumas", "Epilepsija"], ["Pagreitėjimas", "Maniakinis sindromas"], ["Sulėtėjimas", "Depresija"], ["Nerišlumas", "Amencija"]], "Šperungas, padrikumas ir simboliškumas dažniausi sergant šizofrenija.", 37),
M("Kurie sutrikimai yra mąstymo sutrikimai pagal turinį?", ["Kliedesys", "Įkyrios idėjos", "Patologiškas fantazavimas"], ["Padrikas mąstymas", "Perseveracija"], "Pagal formą sutrinka mąstymo vientisumas, kryptingumas ir tempas.", 41),
T("Pagreitėjus mąstymui per maniją, jo produktyvumas taip pat padidėja.", false, "Išvados tampa paviršutiniškos, dėmesys nepastovus, todėl produktyvumas sumažėja.", 36),
S("Kaip vadinami paties ligonio sugalvoti, jokioje kalboje neegzistuojantys žodžiai?", "Neologizmai", ["Paralogizmai", "Verbigeracijos", "Paramimijos"], "Manoma, kad jų griebiamasi, kai keistiems išgyvenimams trūksta įprastų žodžių.", 40),
]});

SKYRIAI.push({ id: "kliedesys", pav: "Kliedesys", psl: "41–49", kl: [
M("Kurie požymiai apibūdina kliedesį?", ["Neatitinka tikrovės", "Nepasiduoda koregavimui", "Lemia ligonio elgesį"], ["Ligonis jį vertina kritiškai", "Ligonis su juo kovoja"], "Kritiškumas ir kova būdingi įkyrumams, ne kliedesiui.", 41),
S("Kokia interpretavimo kliedesio formavimosi seka?", "Pervertinimo idėjos → pervertinimo kliedesys → paranojinis sindromas", ["Paranojinis sindromas → pervertinimo idėjos → pervertinimo kliedesys", "Afektiniai sutrikimai → atpažinimo klaidos → paranojinis sindromas", "Pervertinimo kliedesys → afektiniai sutrikimai → pervertinimo idėjos"], "Kuo lėčiau kliedesys formuojasi, tuo ryškesni etapai.", 42),
S("Koks bruožas skiria interpretavimo kliedesį nuo vaizdinio?", "Turi sistemą ir argumentų grandinę", ["Atsiranda staiga, tarsi „nušvinta protas“", "Greitai keičiasi ir yra prieštaringas", "Visada praeina per kelias dienas"], "Vaizdinis kliedesys kyla staiga, be įrodymų ir sistemos.", 42),
M("Kurios ypatybės būdingos vaizdiniam kliedesiui?", ["Staigi pradžia", "Kintamumas", "Afektyvumas"], ["Nuosekli loginė sistema", "Ilgas latentinis periodas"], "Taip pat būdinga konkretumas, polimorfizmas, ekstensyvumas ir difuziškumas.", 43),
S("Koks yra pirmasis vaizdinio kliedesio etapas?", "Afektiniai sutrikimai", ["Inscenizavimo simptomas", "Atpažinimo klaidos", "Kliedesinis interpretavimas"], "Toliau eina kliedesinis suvokimas, atpažinimo klaidos, inscenizavimas ir ūmus kliedesinis interpretavimas.", 44),
S("Ligoniui atrodo, kad ligoninė – filmavimo aikštelė, tyčia įrengta jo sugebėjimams išbandyti. Koks tai kliedesys?", "Inscenizavimo", ["Nihilistinis", "Santykio", "Ekspansyvus"], "Jis dar vadinamas intermetamorfozės kliedesiu.", 47),
S("Ligonis savo tikrą motiną laiko svetima, tik nusigrimavusia moterimi. Koks tai kliedesys?", "Neigiamo dvynio", ["Teigiamo dvynio", "Metamorfozės", "Antagonistinis"], "Teigiamo dvynio atveju svetimi žmonės atrodo esą pažįstami ar giminės.", 47),
P("Suporuok kliedesį su grupe.", [["Pavydo", "Interpretavimo"], ["Ypatingos reikšmės", "Vaizdinių"], ["Savęs apkaltinimo", "Afektinių"], ["Indukuotas", "Psichogeninių"]], "Knygoje kliedesiai skirstomi į šias keturias grupes.", 46),
S("Ligonis tvirtina, kad jo širdis susitraukė ir visai išnyko. Koks tai kliedesys?", "Nihilistinis", ["Hipochondrinis", "Dismorfofobijos", "Metamorfozės"], "Nihilistinis kliedesys gali apimti ir visą pasaulį – tuomet turinys ekspansyvus.", 48),
M("Kokios sąlygos palankios indukuotam kliedesiui atsirasti?", ["Žmonės gyvena izoliuoti", "Klausytojas kliedinčiajam pritaria"], ["Abu žmonės serga organine liga", "Klausytojas turi aukštą intelektą"], "Dažniau persiduoda riboto intelekto žmonėms; juos išskyrus, indukuotajam paprastai praeina savaime.", 48),
S("Kam būdingi nuostolio ir pavydo kliedesiai, konkretūs ir mažos apimties?", "Pagyvenusiems žmonėms", ["Mažiems vaikams", "Paauglėms mergaitėms", "Jauniems vyrams"], "Paaugliams dažnesnė dismorfofobija, vaikams – tik kliedesių rudimentai.", 49),
T("Vaizdinis kliedesys šizofrenijos priepuolio metu rodo blogesnę prognozę.", false, "Priešingai, galima tikėtis, kad priepuolis bus trumpesnis ir prognozė gera.", 45),
S("Kuo skiriasi mažos ir didelės apimties kliedesio turinys?", "Mažos – buitinis, didelės – fantastinis", ["Mažos – fantastinis, didelės – buitinis", "Mažos – didybės, didelės – pavydo", "Turiniu jie visai nesiskiria"], "Mažos apimties kliedesys liečia kaimynus, šeimą, bendradarbius ir neplinta.", 45),
]});

SKYRIAI.push({ id: "paranoja", pav: "Paranojinis, paranoidinis ir parafreninis sindromai", psl: "49–59", kl: [
S("Kokia sindromų seka būdinga nenutrūkstamos eigos paranoidinei šizofrenijai?", "Paranojinis → paranoidinis → parafreninis", ["Paranoidinis → paranojinis → parafreninis", "Parafreninis → paranoidinis → paranojinis", "Paranojinis → parafreninis → paranoidinis"], "Kartais liga stabilizuojasi viename iš etapų.", 49),
S("Ko nebūna paranojinio sindromo metu?", "Haliucinacijų", ["Kliedesio", "Aktyvumo", "Ryšio su realiais įvykiais"], "Haliucinacijos prisideda formuojantis paranoidiniam sindromui.", 49),
P("Suporuok sindromą su jam būdingu požymiu.", [["Paranojinis", "Sisteminis interpretavimo kliedesys"], ["Paranoidinis", "Kliedesiai ir haliucinacijos"], ["Parafreninis", "Fantastinis didybės kliedesys"]], "Dinamika siejama su ligos proceso plitimu.", 51),
M("Kokios automatizmo rūšys įeina į Kandinskio–Klerambo sindromą?", ["Asociacinis", "Senestopatinis", "Kinezinis"], ["Ambulatorinis", "Vegetacinis"], "Ambulatorinis automatizmas – prieblandinės būsenos variantas.", 52),
S("Kokia tvarka paprastai atsiranda automatizmai sergant šizofrenija?", "Asociacinis → senestopatinis → kinezinis", ["Kinezinis → senestopatinis → asociacinis", "Senestopatinis → kinezinis → asociacinis", "Asociacinis → kinezinis → senestopatinis"], "Kartais sindromas pasireiškia tik vienu automatizmu.", 53),
S("Ligonis sako, kad kalba ne jis, o „jie“ judina jo liežuvį. Koks tai automatizmas?", "Kinezinis", ["Asociacinis", "Senestopatinis", "Ambulatorinis"], "Motorinis (kinezinis) automatizmas – judesiai valdomi iš šalies.", 52),
S("Kaip vadinamas įsitikinimas, kad ir kiti žmonės jaučia tą patį poveikį?", "Tranzityvizmas", ["Ambivalentiškumas", "Mentizmas", "Autizmas"], "Jis dažnai lydi persekiojimo ir poveikio kliedesius.", 53),
S("Ligonė tvirtina, kad jos sūnus – persirengęs apsimetėlis, nužudęs tikrąjį sūnų. Koks tai sindromas?", "Kapgro", ["Kotaro", "Fregolio", "Kandinskio–Klerambo"], "Tariamasis artimasis laikomas dvyniu, todėl ligonis jam priešiškas.", 56),
S("Persekiotojas, pasak ligonio, keičia išvaizdą ir pasirodo tai kaip draugas, tai kaip šeimos narys. Koks tai sindromas?", "Fregolio", ["Kapgro", "Kotaro", "Korsakovo"], "Pavadintas garsaus italo pantomimos aktoriaus vardu.", 56),
M("Kas būdinga Kotaro sindromui?", ["Nihilistinis kliedesys", "Depresija", "Nemirtingumo kaip kančios idėjos"], ["Pakili nuotaika", "Gera kritika savo būklei"], "Ligonis tvirtina, kad nyksta jo organai, jausmai ar visas pasaulis.", 56),
S("Kurios parafrenijos metu ligonis fantazuoja ir pasakoja nebūtus įvykius?", "Konfabuliacinės", ["Sisteminės", "Ekspansinės", "Haliucinacinės"], "Pasakojimuose susipina didybės ir persekiojimo kliedesiai.", 57),
S("Kuriai parafrenijai būdinga pakili nuotaika, erotinis ar religinis didybės kliedesys ir nėra persekiojimo?", "Ekspansinei", ["Sisteminei", "Konfabuliacinei", "Haliucinacinei"], "Ji atsiranda staigiau negu sisteminė.", 57),
S("Kuo potrauminės kilmės Kandinskio–Klerambo sindromas skiriasi nuo šizofreninio?", "Nebūna autizmo, emocijos labilios", ["Vyrauja autizmas ir emocinis bukumas", "Vyrauja asociacinis automatizmas", "Visada progresuoja trimis etapais"], "Vyrauja senestopatinis ir kinezinis automatizmas, turinys konkretus ir neplinta.", 53),
T("Pervertinimo idėjos kyla be jokio realaus pagrindo.", false, "Jos kyla iš realaus įvykio, kuriam suteikiama per didelė reikšmė.", 58),
S("Kaip sveikas vaikas fantazuodamas skiriasi nuo sergančio?", "Žino ribą tarp fantazijos ir realybės", ["Ištisas valandas praranda savąjį „aš“", "Kartoja stereotipiškas schemas", "Visiškai įsikūnija į fantazijos objektą"], "Sakoma, kad sveikas vaikas fantazijose yra svečias, o sergantis – svečias realybėje.", 59),
]});

SKYRIAI.push({ id: "atmintis", pav: "Atminties sutrikimai", psl: "60–65", kl: [
S("Ko ligonis neprisimena, kai yra retrogradinė amnezija?", "Įvykių iki ligos ar traumos", ["Įvykių po ligos ar traumos", "Tik dabarties įvykių", "Tik nemalonių įvykių"], "Anterogradinė amnezija liečia įvykius po ligos pradžios.", 62),
S("Koks sutrikimas yra Korsakovo sindromo pagrindas?", "Fiksacinė amnezija", ["Retrogradinė amnezija", "Afektogeninė amnezija", "Hipermnezija"], "Dėl jos atsiranda dezorientacija ir paramnezijos.", 65),
P("Suporuok amneziją su apibūdinimu.", [["Retarduota", "Išgyvenimai pamirštami ne iš karto"], ["Dalinė", "Prisimenami tik kai kurie epizodai"], ["Fiksacinė", "Neįsimenama nieko nauja"], ["Elektyvi", "Užmirštamas konkretus gyvenimo tarpsnis"]], "Retarduota amnezija dažniausia po sąmonės sutrikimo.", 62),
S("Pagal Ribo dėsnį atmintis pirmiausia nyksta:", "Apie pačius naujausius įvykius", ["Apie ankstyvą vaikystę", "Apie automatizuotus įgūdžius", "Apie emociškai ryškius įvykius"], "Progresuojanti amnezija eina nuo naujausių įvykių vis tolyn į praeitį.", 62),
S("Ligonis, mėnesį gulintis ligoninėje, sako vakar buvęs teatre, kur iš tiesų lankėsi seniau. Kas tai?", "Pseudoreminiscencija", ["Konfabuliacija", "Kriptomnezija", "Ekmnezija"], "Įvykis tikras, tik supainiotas jo laikas.", 63),
S("Kuo konfabuliacija skiriasi nuo pseudoreminiscencijos?", "Spraga užpildoma nebūtais įvykiais", ["Tikras įvykis perkeliamas į kitą laiką", "Ligonis sąmoningai meluoja", "Svetima mintis laikoma sava"], "Ligonis tuo pats tiki; pasakojimai nenuoseklūs ir greitai keičiasi.", 64),
S("Skaitytą mintį ligonis nesąmoningai pateikia kaip savo. Kas tai?", "Kriptomnezija", ["Plagiatas", "Hipermnezija", "Konfabuliozė"], "Tai ne plagiatas, nes nėra noro apgauti.", 64),
M("Kurie sutrikimai yra kokybiniai (paramnezijos)?", ["Konfabuliacija", "Kriptomnezija", "Pseudoreminiscencija"], ["Hipomnezija", "Fiksacinė amnezija"], "Amnezijos, hipomnezija ir hipermnezija priskiriamos kiekybiniams sutrikimams.", 63),
S("Senatvine silpnaprotyste serganti ligonė jaučiasi gyvenanti jaunystėje ir personalą laiko savo šeima. Kas tai?", "Ekmnezija", ["Eidetizmas", "Hipermnezija", "Retarduota amnezija"], "Kai kurie autoriai ją laiko savotiška konfabuliacijos forma.", 64),
S("Kas yra eidetizmas?", "Ypač ryški regimoji atmintis", ["Ypač ryški girdimoji atmintis", "Silpna loginė atmintis", "Nevalingas užmiršimas"], "Eidetikų dažniau pasitaiko tarp vaikų.", 61),
T("Korsakovo psichozė ir Korsakovo sindromas – tapačios sąvokos.", false, "Psichozė – alkoholinės kilmės su polineuritu, o sindromas gali būti ir kitų organinių pažeidimų metu.", 65),
S("Kada galima hipermnezija?", "Hipnozės metu", ["Po delyro", "Komos metu", "Pervargus"], "Ji gali pasireikšti ir depresijos metu, kai smulkiai prisimenamos senos klaidos.", 63),
T("Dezorientacija laike dėl fiksacinės amnezijos reiškia, kad sutrikusi sąmonė.", false, "Tokia dezorientacija su sąmonės sutrikimais nesusijusi – ją lemia įsiminimo sutrikimas.", 62),
]});

SKYRIAI.push({ id: "emocijos", pav: "Emocijos ir manija", psl: "65–73", kl: [
S("Kuo nerimas skiriasi nuo baimės?", "Nerimas nukreiptas į ateitį, be aiškaus turinio", ["Nerimas turi konkretų dabarties objektą", "Baimė niekada neturi konkretaus turinio", "Baimė būna tik sergantiems žmonėms"], "Baimė susijusi su esamuoju laiku, žmogus žino, ko bijo.", 67),
S("Koks požymis skiria patologinį afektą nuo fiziologinio?", "Sutrinka sąmonė", ["Pakyla balsas", "Atsiranda ašarų", "Kyla po įžeidimo"], "Po patologinio afekto būna dalinė ar visiška amnezija ir išsekimas.", 66),
P("Suporuok sąvoką su apibūdinimu.", [["Disforija", "Pikta, prislėgta nuotaika"], ["Euforija", "Nepagrįstai pakili nuotaika"], ["Apatija", "Visiškas abejingumas"], ["Morija", "Pakilumas su kvailiojimu"]], "Morija dažnesnė, kai pažeidžiama galvos smegenų kaktinė dalis.", 67),
S("Kuriai ligai labai būdinga staiga prasidedanti ir praeinanti disforija?", "Epilepsijai", ["Neurastenijai", "Katatonijai", "Oligofrenijai"], "Ji pasitaiko ir esant abstinencijai ar psichopatinei dekompensacijai.", 68),
S("Ligonis vienu metu jaučia motinai ir meilę, ir neapykantą. Kaip tai vadinama?", "Ambivalentiškumas", ["Labilumas", "Neadekvatiškumas", "Silpnadvasiškumas"], "Sveikam žmogui priešingos emocijos eina viena po kitos ir turi priežastį.", 69),
S("Sužinojęs apie žmonos mirtį, ligonis nusišypso. Koks tai sutrikimas?", "Kokybinis emocijų neadekvatiškumas", ["Kiekybinis emocijų neadekvatiškumas", "Emocijų labilumas", "Emocijų monotoniškumas"], "Reakcija priešinga, negu įprasta; dažna sergant šizofrenija.", 69),
S("Kas yra silpnadvasiškumas?", "Emocijų labilumas dėl organinio pažeidimo", ["Emocijų skurdumas dėl šizofrenijos", "Pakili nuotaika su kvailiojimu", "Vienalaikės priešingos emocijos"], "Dažnas sergant galvos smegenų ateroskleroze.", 69),
S("Kokia emocijų nuskurdimo seka būdinga šizofrenijai?", "Monotoniškumas → šaltumas → bukumas", ["Bukumas → šaltumas → monotoniškumas", "Šaltumas → monotoniškumas → bukumas", "Šaltumas → bukumas → monotoniškumas"], "Bukumo stadijoje ligonis abejingas ir aplinkai, ir sau.", 68),
M("Kas sudaro maniakinę triadą?", ["Linksma nuotaika", "Pagreitėjusios asociacijos", "Suaktyvėję judesiai"], ["Didybės kliedesys", "Klausos haliucinacijos"], "Tai priešingybė depresinei triadai.", 70),
S("Kuo apatiškas ligonis skiriasi nuo depresiško, kuris skundžiasi bejausmiškumu?", "Dėl abejingumo nesisieloja", ["Nuolat dėl abejingumo sau priekaištauja", "Aktyviai ieško pagalbos", "Vakare jaučiasi blogiau"], "Depresiškas ligonis kenčia dėl to, kad nebegali išgyventi kaip anksčiau.", 68),
P("Suporuok manijos variantą su apibūdinimu.", [["Pikta manija", "Pakilumas ir dirglumas"], ["Neproduktyvi manija", "Linksmi, bet pasyvūs"], ["Manija su stuporu", "Linksmi, bet užslopinti judesiai"]], "Manijos su stuporu metu lieka tik vienas triados komponentas.", 72),
S("Koks maniakinio kliedesio bruožas svarbus diferencinei diagnostikai?", "Kinta kartu su nuotaika", ["Nepriklauso nuo nuotaikos", "Turi sudėtingą argumentų sistemą", "Nesusijęs su realybe"], "Blėstant pakiliai nuotaikai, blėsta ir kliedesys.", 72),
S("Kuo maniakinis sujaudinimas skiriasi nuo katatoninio?", "Išlieka veiklos kryptingumas", ["Judesiai beprasmiai ir chaotiški", "Mimika neatitinka nuotaikos", "Visiškai nutrūksta kontaktas"], "Maniakinis ligonis turi planų, tik nesugeba jų užbaigti.", 71),
]});

SKYRIAI.push({ id: "depresija", pav: "Depresija", psl: "73–90", kl: [
M("Kas sudaro endogeninės depresijos triadą?", ["Prislėgta nuotaika", "Sulėtėjusios asociacijos", "Užslopinti judesiai"], ["Sumažėjęs apetitas", "Savęs kaltinimas"], "Kiti požymiai dažni, bet į triadą neįeina.", 74),
S("Kaip per parą dažniausiai svyruoja endogeninė depresija?", "Sunkiausia rytą, vakare lengviau", ["Sunkiausia vakare, rytą lengviau", "Sunkiausia vidurdienį", "Per parą niekada nesikeičia"], "Reaktyvioji depresija dažnai būna gilesnė vakare. Labai sunkios depresijos metu svyravimų gali nebūti.", 75),
S("Kaip vadinama kenčiama būsena, kai ligonis skundžiasi nebegalintis jausti ir sielotis dėl artimųjų?", "Skausmingoji psichinė nejautra", ["Emocinis bukumas", "Emocijų ambivalentiškumas", "Hipestezija"], "Anaesthesia dolorosa psychica – ją svarbu skirti nuo apatijos.", 76),
M("Kas sudaro K. Jasperso reaktyviosios depresijos triadą?", ["Kyla dėl traumuojančios situacijos", "Trauma atsispindi depresijoje", "Situacijai praėjus, depresija išnyksta"], ["Kartojasi fazėmis", "Rytais būna sunkiausia"], "Reaktyviajai depresijai būtina psichinė trauma.", 80),
P("Suporuok požymį su depresijos rūšimi.", [["Kaltina save", "Endogeninė"], ["Kaltina kitus", "Reaktyvioji"], ["Gerėja kartu su kūno liga", "Somatinė"]], "Kriterijai nekategoriški: pasitaiko atipiškų atvejų.", 81),
S("Kas yra Veraguto raukšlė?", "Viršutinio voko raukšlė jo vidinėje pusėje", ["Vertikali raukšlė tarp antakių", "Gili raukšlė prie burnos kampų", "Skersinė raukšlė ant kaklo"], "Ji primena trečiąjį voką ir priklauso depresiško veido išraiškai.", 74),
M("Kas verčia įtarti užmaskuotą depresiją, o ne somatinę ligą?", ["Skausmai migruoja", "Analgetikai neveikia, antidepresantai padeda", "Rytais savijauta blogesnė"], ["Skausmas atitinka inervacijos zoną", "Tyrimai rodo aiškią organų patologiją"], "Ligonių skundai savotiški, nepaaiškinami tyrimais, būklė linkusi kartotis.", 83),
P("Suporuok alginio-senestopatinio sindromo variantą su lokalizacija.", [["Abdominalinis", "Pilvas"], ["Kardialginis", "Širdies plotas"], ["Cefalginis", "Galva"], ["Panalginis", "Skausmas keičia vietą"]], "Visų variantų pagrindas – skausmas, o depresijos požymiai neryškūs.", 83),
S("Koks yra agripnijos sindromo pagrindinis požymis?", "Sutrikęs miegas", ["Kvėpavimo sutrikimas", "Migruojantis skausmas", "Potraukis alkoholiui"], "Ligonis sunkiai užmiega ir labai anksti pabunda, migdomieji nepadeda.", 85),
S("Kodėl alkoholį vartoja ligonis, kuriam yra narkomaninis užmaskuotos depresijos sindromas?", "Kad palengvintų slegiančią būseną", ["Kad patirtų euforiją", "Kad pritaptų prie draugų", "Kad įveiktų abstinenciją"], "Tai simptominis, antrinis alkoholizmas.", 86),
S("Kaip vadinama depresija su dideliu nerimu ir motoriniu nenustygimu?", "Ažituota", ["Adinaminė", "Anestezinė", "Hipochondrinė"], "Raptus melancholicus – kraštutinis ažitacijos protrūkis.", 87),
P("Suporuok depresijos variantą su vyraujančiu požymiu.", [["Adinaminė", "Fizinis silpnumas"], ["Anestezinė", "Depersonalizacija ir derealizacija"], ["Disforinė", "Pyktis ir priekabumas"], ["Išsekimo", "Somatinis nusilpimas"]], "Išsekimo depresiją aprašė P. Kielholcas.", 88),
S("Kodėl „besišypsanti“ depresija laikoma ypač pavojinga?", "Išoriškai nematyti sunkios būklės", ["Ji niekada nereaguoja į gydymą", "Ji visada virsta manija", "Ją lydi sąmonės sutrikimas"], "Ligonis didelėmis pastangomis slepia depresiją, todėl nepastebima savižudybės grėsmė.", 89),
M("Kurie veiksniai, anot knygos, didina savižudybės riziką?", ["Vienišumas", "Gyvenimo stereotipo lūžis", "Buvę mėginimai arba atvejai šeimoje"], ["Stiprus pareigos jausmas", "Tvirtos etinės normos"], "Pareigos jausmas ir etinės normos yra psichologinis barjeras, saugantis žmogų.", 89),
T("Jei sunkiai depresiškas ligonis staiga tapo ramesnis, pavojus tikrai praėjo.", false, "Nurimimas gali reikšti, kad ligonis apsisprendė; tokias tendencijas ligoniai linkę slėpti.", 90),
S("Kaip astenijos metu pokalbyje kinta mąstymo tempas?", "Lėtėja ligoniui vargstant", ["Lėtas nuo pat pradžios iki galo", "Vis greitėja iki pokalbio pabaigos", "Visai nesikeičia"], "Depresijos metu mąstymas sulėtėjęs ir pokalbio pradžioje, ir pabaigoje.", 76),
]});
SKYRIAI.push({ id: "valia", pav: "Valios sutrikimai ir katatonija", psl: "90–97", kl: [
S("Kokia valingo veiksmo etapų seka?", "Tikslas → svarstymas → apsisprendimas → vykdymas", ["Svarstymas → tikslas → vykdymas → apsisprendimas", "Apsisprendimas → tikslas → svarstymas → vykdymas", "Tikslas → apsisprendimas → svarstymas → vykdymas"], "Tarp apsisprendimo ir įvykdymo dar svarstomos priemonės tikslui pasiekti.", 91),
P("Suporuok sąvoką su apibūdinimu.", [["Hipobulija", "Valia susilpnėjusi"], ["Abulija", "Bevališkumas"], ["Hiperbulija", "Veikla sustiprėjusi"]], "Hipobulija ir abulija ryškiausios sergant šizofrenija.", 91),
S("Ligonis valandų valandas išlaiko jam suteiktą nepatogią rankos padėtį. Kas tai?", "Vaškinis lankstumas", ["„Oro pagalvės“ simptomas", "Aktyvusis negatyvizmas", "Automatiškas paklusnumas"], "Flexibilitas cerea būdinga katatoniniam stuporui.", 92),
S("Ligonis nereaguoja į įprastą balsą, bet įvykdo tyliai pasakytą nurodymą. Kieno simptomas?", "Pavlovo", ["Lipmano", "Babinskio", "Reicharto"], "Lipmano ir Reicharto mėginiai skirti delyrui, Babinskio – organiniam pažeidimui.", 92),
S("Prašomas paduoti ranką, ligonis ją slepia už nugaros. Koks tai reiškinys?", "Aktyvusis negatyvizmas", ["Pasyvusis negatyvizmas", "Echopraksija", "Ambitendentiškumas"], "Esant pasyviajam negatyvizmui, ligonis tiesiog nevykdo prašymo.", 93),
P("Suporuok reiškinį su apibūdinimu.", [["Echolalija", "Kartojami kito žodžiai"], ["Echopraksija", "Kartojami kito judesiai"], ["Mutizmas", "Ligonis nekalba"], ["Paramimija", "Mimika neatitinka emocijų"]], "Visi šie reiškiniai pasitaiko katatonijos metu.", 94),
S("Kokia kryptimi plinta sustingimas prasidėjus katatoniniam stuporui?", "Iš viršaus žemyn", ["Iš apačios aukštyn", "Iš kairės į dešinę", "Iš karto visame kūne"], "Pirmiausia sustingsta veidas ir kramtomieji raumenys, vėliau kaklas, rankos, kūnas.", 94),
S("Kuri katatoninio stuporo forma sunkiausia?", "Su sustingimu", ["Su vaškiniu lankstumu", "Su negatyvizmu", "Substuporas"], "Ligonis lieka embrioninėje pozoje, nereaguoja, jį tenka maitinti.", 95),
S("Kas yra lucidinė katatonija?", "Katatonija be sąmonės sutrikimo", ["Katatonija su oneiroidu", "Katatonija po epilepsijos priepuolio", "Dalinai pasireiškusi katatonija"], "Lot. lucidus – šviesus, skaidrus. Su oneiroidiniu sąmonės sutrikimu – oneiroidinė katatonija.", 95),
P("Suporuok stuporą su jo požymiu.", [["Psichogeninis", "Kyla dėl grėsmės gyvybei"], ["Depresinis", "Veide – liūdesio kaukė"], ["Haliucinacinis", "Dėmesį užvaldo balsai ar vaizdai"], ["Isterinis", "Stiprėja esant žiūrovų"]], "Depresinis stuporas ne toks gilus kaip katatoninis, todėl siūloma vadinti substuporu.", 95),
S("Kuriam katatoninio sujaudinimo variantui būdinga pakilusi temperatūra, tachikardija ir sąmonės sutrikimas?", "Hipertoksiniam", ["Hebefreniniam", "Nebyliajam", "Maniakiniam"], "Ligonis išoriškai panašus į sergantį sunkia somatine liga.", 97),
S("Kuriam variantui būdinga kvailiojimas, manieringumas ir „šaltas“ juokas?", "Hebefreniniam", ["Nebyliajam", "Hipertoksiniam", "Epilepsiškam"], "Mąstymas padrikas, būna verbigeracijų ir neologizmų.", 97),
T("Po psichogeninio stuporo dažniausiai būna dalinė arba visiška amnezija.", true, "Jis prasideda ir praeina staiga, trunka valandas, rečiau – dienas.", 95),
]});

SKYRIAI.push({ id: "potraukiai", pav: "Potraukių sutrikimai", psl: "98–103", kl: [
P("Suporuok sąvoką su apibūdinimu.", [["Anoreksija", "Apetito nebuvimas"], ["Bulimija", "Nepasotinamas alkis"], ["Kacheksija", "Visiškas išsekimas"]], "Visos trys sąvokos susijusios su mitybos potraukio sutrikimais.", 98),
S("Kuo impulsyvus potraukis skiriasi nuo įkyraus?", "Ligonis su juo nekovoja, o jį realizuoja", ["Ligonis su juo ilgai kovoja", "Jis visada išplaukia iš asmenybės pomėgių", "Jis niekada neįvykdomas"], "Impulsyvus potraukis kyla staiga ir nesusijęs su asmenybe.", 101),
P("Suporuok impulsyvų potraukį su apibūdinimu.", [["Kleptomanija", "Pasisavinti daiktus"], ["Piromanija", "Padegti"], ["Dromomanija", "Išvykti, klajoti"], ["Dipsomanija", "Periodiškai girtauti"]], "Tikrieji impulsyvūs potraukiai pasitaiko retai.", 102),
M("Kas skiria kleptomaniją nuo vagystės?", ["Nėra materialinio intereso", "Paėmus daiktą, dingsta vidinis virpulys"], ["Veiksmas iš anksto suplanuotas", "Daiktas būna labai reikalingas"], "Ligonis daiktą dažnai grąžina ar išmeta.", 102),
S("Kuo dromomanija skiriasi nuo ambulatorinio automatizmo?", "Sąmonė nesutrikusi, įvykiai prisimenami", ["Sąmonė sutrikusi, įvykiai neprisimenami", "Kelionė visada iš anksto apgalvota", "Būna tik naktį"], "Po ambulatorinio automatizmo būna amnezija.", 102),
S("Kas būdinga dipsomanijai?", "Tarp priepuolių galima gerti saikingai ar visai negerti", ["Alkoholis vartojamas kasdien mažomis dozėmis", "Visada yra ilga alkoholizmo anamnezė", "Geriama tik draugijoje"], "Priepuolis trunka dienas ar savaites ir baigiasi pasišlykštėjimu alkoholiu.", 102),
S("Kaip J. Blažis siūlo skirti potraukį nuo instinkto?", "Potraukis – afektinis procesas, instinktas – jo realizavimo kelias", ["Potraukis – įgytas, instinktas – išmoktas", "Potraukis būdingas tik žmogui, instinktas – tik gyvūnui", "Potraukis – sąmoningas, instinktas – valingas"], "Pavyzdžiui, savisaugos potraukis realizuojamas bėgimu nuo pavojaus.", 98),
T("Atsisakymas valgyti visada reiškia sutrikusį mitybos potraukį.", false, "Pavyzdžiui, paaugliai kartais sąmoningai riboja maistą norėdami suliesėti.", 98),
S("Kam pavaldūs žmogaus potraukiai labiau negu gyvulio?", "Sąmoningai valiai", ["Refleksams", "Aplinkos temperatūrai", "Paros ritmui"], "Valiai nusilpus, potraukiai gali „atsipalaiduoti“.", 98),
M("Kurioms būklėms būdingas sustiprėjęs lytinis potraukis?", ["Maniakinis sindromas", "Kai kurie organiniai smegenų pažeidimai"], ["Depresija", "Organizmo išsekimas"], "Depresija ir išsekimas potraukį paprastai silpnina.", 99),
]});

SKYRIAI.push({ id: "demesys", pav: "Dėmesys ir savimonė", psl: "103–106", kl: [
P("Suporuok dėmesio savybę su apibūdinimu.", [["Koncentracija", "Sutelktumas"], ["Apimtis", "Vienu metu aprėpiamų objektų kiekis"], ["Perkėlimas", "Nukreipimas į kitą veiklą"], ["Paskirstymas", "Kelių veiksmų atlikimas vienu metu"]], "Kiekviena savybė gali sutrikti atskirai.", 103),
S("Ligonio dėmesį patraukia vis nauji dirgikliai, ir jis prie nieko neapsistoja. Kaip tai vadinama?", "Hipermetamorfozė", ["Metamorfopsija", "Dėmesio klampumas", "Koncentracijos išsekimas"], "Ji būdinga maniakiniam sindromui ir suglumimui.", 103),
S("Iš 100 atimdamas po 7, ligonis pradeda gerai, o vėliau vis dažniau klysta. Ką tai rodo?", "Koncentracijos išsekimą", ["Dėmesio klampumą", "Hipermetamorfozę", "Susiaurėjusią dėmesio apimtį"], "Tai būdinga asteniniam sindromui.", 103),
S("Kokiai ligai būdingas dėmesio „klampumas“?", "Epilepsijai", ["Neurastenijai", "Manijai", "Isterijai"], "Ligonis sunkiai persijungia nuo vienos minties ar veiklos prie kitos. Klampumas būdingas ir paranojiniam sindromui.", 104),
S("Koks dėmesio sutrikimas dažnas sergant galvos smegenų ateroskleroze?", "Susiaurėjusi apimtis", ["Išsiplėtusi apimtis", "Hipermetamorfozė", "Sustiprėjusi koncentracija"], "Susitelkęs į vieną objektą, ligonis pamiršta kitus.", 104),
M("Kurie sutrikimai priklauso savimonės sutrikimams?", ["Depersonalizacija", "Derealizacija", "Suglumimas"], ["Apkvaitimas", "Agnozija"], "Apkvaitimas – sąmonės, agnozija – suvokimo sutrikimas.", 104),
S("Ligonis sako: „Aplinka kaip dekoracija, viskas sustingę.“ Kas tai?", "Derealizacija", ["Fizinė depersonalizacija", "Psichinė depersonalizacija", "Metamorfopsija"], "Daiktų formos nepakitusios, bet aplinka atrodo nereali.", 105),
S("Naujoje vietoje žmogui atrodo, kad jis čia jau buvęs. Kaip vadinamas šis simptomas?", "Déjà vu", ["Jamais vu", "Déjà entendu", "Kriptomnezija"], "Jamais vu – priešingai, pažįstama aplinka atrodo niekada nematyta.", 105),
S("Kuri depersonalizacija pasireiškia jausmu, kad mintys ir emocijos tapo svetimos?", "Psichinė", ["Fizinė", "Iliuzinė", "Fantastinė"], "Fizinės depersonalizacijos metu pakinta savo kūno jutimas.", 105),
S("Kada dažniausiai atsiranda suglumimas?", "Formuojantis psichozei", ["Psichozei pasibaigus", "Gilaus miego metu", "Lėtinės ligos pabaigoje"], "Ligonis nustebęs, nesupranta, kas darosi su juo ir aplinka.", 106),
T("Derealizacijos pasitaiko ir sveikiems žmonėms.", true, "Pavyzdžiui, labai pervargus ar sapnuojant.", 106),
]});

SKYRIAI.push({ id: "samone", pav: "Sąmonės sutrikimo sindromai", psl: "106–119", kl: [
M("Kurie yra K. Jasperso sąmonės sutrikimo kriterijai?", ["Atitrūkimas nuo realybės", "Dezorientacija", "Mąstymo ir atminties sutrikimai"], ["Kliedesiai", "Psichomotorinis sujaudinimas"], "Sąmonės sutrikimą galima tvirtinti tik tada, kai yra visi kriterijai.", 107),
S("Kaip pakinta pojūčio slenkstis apkvaitimo metu?", "Padidėja", ["Sumažėja", "Nepakinta", "Išnyksta"], "Todėl ligonis reaguoja tik į stiprius dirgiklius.", 107),
S("Kokia sąmonės gesimo seka teisinga?", "Obnubiliacija → apkvaitimas → somnolencija → soporas → koma", ["Somnolencija → obnubiliacija → soporas → apkvaitimas → koma", "Apkvaitimas → soporas → obnubiliacija → somnolencija → koma", "Obnubiliacija → soporas → somnolencija → apkvaitimas → koma"], "Tokia dinamika būdinga, pavyzdžiui, sunkėjančiai intoksikacijai.", 108),
S("Kuo soporas skiriasi nuo komos?", "Išlieka refleksinės reakcijos", ["Išlieka žodinis kontaktas", "Išnyksta ir apsauginiai refleksai", "Ligonis viską prisimena"], "Komos metu į dirgiklius nereaguojama ir išnyksta net apsauginiai refleksai.", 108),
S("Kaip sutrinka orientacija klasikinio delyro metu?", "Sutrinka vietoje ir laike, bet savasis „aš“ išlieka", ["Sutrinka tik savasis „aš“", "Orientacija visai nesutrinka", "Sutrinka vietoje, laike ir savyje"], "Pasak Jasperso, ligonis yra tarsi teatro žiūrovas.", 109),
P("Suporuok delyro stadiją su požymiu.", [["Pirmoji", "Kalbumas, ryškūs prisiminimai"], ["Antroji", "Iliuzijos ir pareidolijos"], ["Trečioji", "Ryškios regos haliucinacijos"], ["Ketvirtoji", "Šnabždėjimas, siūlų rankiojimas"]], "Ketvirtoji (musituojamojo delyro) stadija rodo sunkią somatinę būklę.", 109),
S("Kas yra „lucidiniai langai“?", "Laikini sąmonės pašviesėjimai", ["Ryškios regos haliucinacijos", "Naktiniai sujaudinimo protrūkiai", "Atminties spragos po delyro"], "Jie būdingi delyrui, dažniausiai dieną, o amencijos metu jų nebūna.", 110),
S("Koks mėginys daromas spaudžiant užsimerkusio ligonio akių obuolius?", "Lipmano", ["Reicharto", "Vasermano", "Langės"], "Reicharto mėginys – ligonis „skaito“ tuščią popieriaus lapą.", 111),
S("Kas labiausiai būdinga amencijai?", "Nerišlus mąstymas ir suglumimas", ["Ryškios sceniškos haliucinacijos", "Nuoseklūs automatiški veiksmai", "Fantastiniai sapniški išgyvenimai"], "Amencija trunka savaites, po jos būna gili amnezija.", 111),
S("Kas yra oneiroido vizualizacija?", "Išgyvenimai matomi „vidiniu matymu“", ["Haliucinacijos matomos realioje aplinkoje", "Ligonis piešia savo išgyvenimus", "Vaizdai kyla paspaudus akis"], "Tai tikrojo oneiroido – kulminacinio etapo – bruožas.", 115),
S("Kuo oneiroidas skiriasi nuo delyro?", "Ligonis pats tampa įvykių veikėju", ["Ligonis lieka pašaliniu žiūrovu", "Nebūna jokių kliedesių", "Vėliau neprisimena jokių išgyvenimų"], "Po oneiroido fantastiniai išgyvenimai pasakojami smulkiai, o reali aplinka prisimenama menkai.", 114),
M("Kas būdinga prieblandinei būsenai?", ["Staigi pradžia", "Automatiški veiksmai", "Dažniausiai visiška amnezija"], ["Trunka kelias savaites", "Pašviesėjimai dienos metu"], "Paprastai trunka nuo keliasdešimties minučių iki kelių valandų.", 116),
P("Suporuok prieblandinės būsenos variantą su požymiu.", [["Kliedesinis", "Elgesį lemia kliedesys ir haliucinacijos"], ["Orientacinis", "Žino, kur yra, bet kupinas pykčio"], ["Ambulatorinis automatizmas", "Klaidžioja be kliedesių ir pykčio"]], "Epilepsiško sujaudinimo variantas aplinkiniams ypač pavojingas.", 117),
S("Kaip vadinamas naktį pasireiškiantis ambulatorinis automatizmas?", "Somnambulizmas", ["Somnolencija", "Transas", "Narkolepsija"], "Kitaip – lunatizmas. Jį reikia skirti nuo neurozinio naktinio vaikščiojimo.", 118),
S("Kodėl po prieblandinės būsenos svarbi retarduota amnezija?", "Iš pradžių ligonis gali dar šį tą prisiminti", ["Atmintis po kelių dienų visiškai grįžta", "Ligonis sąmoningai slepia įvykius", "Ji įrodo, kad sąmonė nebuvo sutrikusi"], "Po minučių ar valandų atsiranda visiška amnezija – tai svarbu teismo psichiatrijai.", 117),
T("Profesinio delyro metu ligonis automatiškai atlieka su darbu susijusius judesius.", true, "Tai sunkus delyro variantas, haliucinacijų ir kliedesių būna nedaug.", 110),
]});

SKYRIAI.push({ id: "neuroziniai", pav: "Neuroziniai sindromai", psl: "119–124", kl: [
S("Kuo neurozinis sindromas skiriasi nuo neurozės?", "Jis lydi kitą ligą", ["Jis visada psichogeninis", "Jo simptomai visai kitokie", "Jis būna tik vaikams"], "Todėl jį dar siūloma vadinti pseudoneuroziniu ar paraneuroziniu.", 119),
M("Kurie sindromai priskiriami neuroziniams?", ["Asteninis", "Įkyrumų", "Isterinis", "Hipochondrinis"], ["Paranojinis", "Katatoninis"], "Visi keturi gali pasireikšti ir somatinių, ir psichinių ligų pradžioje.", 119),
S("Kas labiausiai būdinga asteniniam sindromui?", "Dirglumas ir greitas išsekimas", ["Abejingumas ir lėtumas", "Įtarumas ir priešiškumas", "Pakilumas ir plepumas"], "Pojūčio slenkstis sumažėja, todėl įprasti dirgikliai tampa per stiprūs.", 119),
S("Kuo išsiskiria sergančiųjų šizofrenija astenija?", "Nepadeda net ilgas poilsis", ["Greitai praeina pailsėjus", "Ryškus verksmingumas", "Nuolatinis skubėjimas"], "Sunkiausias protinis darbas, o fizinis būseną gali net pagerinti.", 120),
S("Kaip ligonis vertina savo įkyrumus?", "Kritiškai ir su jais kovoja", ["Laiko juos teisingais", "Laiko juos primestais iš šalies", "Jų nepastebi"], "Įkyrios mintys suvokiamos kaip savos, „nepadarytos“, – tuo skiriasi nuo psichinio automatizmo.", 121),
P("Suporuok fobiją su baimės objektu.", [["Agorafobija", "Atviros erdvės"], ["Klaustrofobija", "Uždaros patalpos"], ["Aichmofobija", "Aštrūs daiktai"], ["Batofobija", "Aukštis"]], "Knygoje minima, kad aprašyta per 300 fobijų.", 121),
P("Suporuok retesnę fobiją su baimės objektu.", [["Niktofobija", "Naktis, tamsa"], ["Ereitofobija", "Paraudimas"], ["Peirafobija", "Viešas kalbėjimas"], ["Tanatofobija", "Mirtis"]], "Mizofobija – baimė susitepti, fobofobija – paties baimės priepuolio baimė.", 122),
S("Kaip vadinami įkyrūs veiksmai, kuriais siekiama apsisaugoti nuo nelaimės?", "Ritualai", ["Stereotipijos", "Automatizmai", "Impulsyvūs potraukiai"], "Pavyzdžiui, kelis kartus paliesti tam tikrą pastatą pakeliui į darbą.", 123),
S("Kas yra aritmomanija?", "Įkyrus skaičiavimas", ["Įkyri skaičių baimė", "Potraukis lošti", "Nesugebėjimas skaičiuoti"], "Tai afektiškai indiferentiškas įkyrumas.", 123),
S("Kas dažnai nutinka įkyrumams sergant šizofrenija?", "Tampa monotoniški ir gali virsti kliedesiais", ["Greitai ir visiškai išnyksta", "Tampa vis emocingesni", "Virsta traukuliais"], "Iš pradžių juos lydi išgyvenimai, vėliau jie tampa keisti ir stereotipiški.", 123),
S("Kuo hipochondrinis sindromas skiriasi nuo hipochondrinio kliedesio?", "Ligonį bent trumpam galima įtikinti", ["Ligonio neįmanoma įtikinti", "Ligonis neturi kūno skundų", "Jis niekada nebūna su depresija"], "Mintys remiasi senestopatijomis ir neperžengia pervertinimo idėjų ribų.", 124),
M("Kas rodo, kad isterinis sindromas gali būti organinės ligos ar šizofrenijos išraiška?", ["Atsiranda be priežasties", "Požymiai grubūs ir progresuoja"], ["Kyla po psichinės traumos", "Psichologiškai suprantami"], "Tokiais atvejais būtina ieškoti pagrindinės ligos.", 123),
]});

SKYRIAI.push({ id: "psichopatiniai", pav: "Psichopatiniai sindromai", psl: "124–130", kl: [
S("Kuo psichopatinis sindromas skiriasi nuo psichopatijos?", "Atsiranda po ligos jau susiformavusiai asmenybei", ["Formuojasi per pirmus du gyvenimo dešimtmečius", "Yra savarankiškas nozologinis vienetas", "Visada pasireiškia haliucinacijomis"], "Psichopatija – nuo jaunystės besiformuojanti charakterio anomalija.", 125),
P("Suporuok psichopatijos formą su pagrindiniu bruožu.", [["Psichasteninė", "Neryžtingumas ir abejonės"], ["Paranojinė", "Polinkis į pervertinimo idėjas"], ["Isterinė", "Noras patraukti dėmesį"], ["Šizoidinė", "Uždarumas"]], "Asteninei būdingas dirglumas ir greitas išsekimas, eksplozyviajai – pykčio protrūkiai.", 126),
S("Kaip kitaip vadinami eksplozyvūs psichopatai?", "Epileptoidiniai", ["Cikloidiniai", "Šizoidiniai", "Psichastenikai"], "Juos sieja dirglumas, smulkmeniškumas ir kerštingumas.", 128),
S("Koks epileptoido ir sergančiojo epilepsija skirtumas?", "Epileptoidas visą gyvenimą išlieka toks pat", ["Epileptoido bruožai nuolat gilėja", "Epileptoidui atsiranda silpnaprotystė", "Epileptoidas turi traukulių"], "Sergant epilepsija, charakterio bruožai gilėja, gali prisidėti silpnaprotystė.", 130),
P("Suporuok afektinį tipą su apibūdinimu.", [["Hipotimikas", "Nuolat prislėgtas"], ["Hipertimikas", "Nuolat pakilus"], ["Labilus", "Nuotaika keičiasi dėl smulkmenų"]], "Nuotaikos sutrikimai nepasiekia endogeninio maniakinio ar depresinio sindromo lygio.", 129),
S("Kokia yra hipertimiko silpnoji vieta?", "Paviršutiniškumas", ["Neryžtingumas", "Uždarumas", "Pesimizmas"], "Todėl jis dažnai nebaigia pradėtų didelių darbų.", 129),
S("Ką reiškia posakis, kad isterinė asmenybė „bėga į ligą“?", "Nesulaukus dėmesio atsiranda ligos požymių", ["Ji vengia gydytojų ir slepia ligas", "Ji renkasi mediko profesiją", "Ji nuolat serga sunkiomis somatinėmis ligomis"], "Gali pasireikšti alpulys, priepuoliai, temperatūros svyravimai.", 127),
M("Kurie požymiai psichopatijai nebūdingi?", ["Haliucinacijos", "Kliedesiai", "Silpnaprotystė"], ["Pervertinimo idėjos", "Nepastovi nuotaika"], "Aktyvi psichopatologija verčia ieškoti kitos ligos.", 130),
S("Ko niekada nebūna šizoidinio psichopatinio sindromo metu, bet būna sergant šizofrenija?", "Emocinio šaltumo ir defekto", ["Uždarumo", "Savotiškų interesų", "Vienišumo"], "Šizoidui būdingas didelis jautrumas ir kartu išorinis abejingumas.", 130),
S("Kuo neurastenija skiriasi nuo asteninio psichopatinio sindromo?", "Ji laikina, o ligonis kritiškas ir nori pasveikti", ["Ji pastovi ir tampa asmenybės dalimi", "Ji atsiranda tik po galvos traumos", "Jai nebūdingas joks išsekimas"], "Neurastenija – funkcinė, po psichogenijų kylanti neurozės forma.", 125),
T("Paranojinės psichopatijos žmogus gali gerai dirbti siauroje srityje.", true, "Sunkumai prasideda, kai jis ima kovoti dėl savo idėjų.", 127),
]});

SKYRIAI.push({ id: "organinis", pav: "Organinis psichosindromas", psl: "130–132", kl: [
S("Kokia variantų seka eina nuo lengviausio prie sunkiausio?", "Asteninis → eksplozinis → euforinis → apatinis", ["Apatinis → euforinis → eksplozinis → asteninis", "Asteninis → apatinis → euforinis → eksplozinis", "Eksplozinis → asteninis → apatinis → euforinis"], "Ligai progresuojant, ligonis gali pereiti visus variantus, bet pirmieji kartais praleidžiami.", 130),
P("Suporuok variantą su požymiu.", [["Asteninis", "Greitas išsekimas"], ["Eksplozinis", "Protrūkiai ir skundų rašymas"], ["Euforinis", "Pakilumas be savikritikos"], ["Apatinis", "Pasyvumas ir ryški demencija"]], "Nuo eksplozinio varianto visada ryškėja asmenybės nuskurdimas.", 131),
T("Asteniniam variantui būdingas tikras atminties sutrikimas.", false, "Ligonis skundžiasi atmintimi, bet iš tiesų vyrauja dėmesio sutrikimas.", 131),
S("Kaip dar vadinamas organinis psichosindromas?", "Encefalopatinis sindromas", ["Paraneurozinis sindromas", "Katatoninis sindromas", "Pseudopsichopatinis sindromas"], "Kitas pavadinimas – psichoorganinis sindromas.", 130),
S("Kuriuo paros metu asteninio varianto ligoniams darbas sekasi geriau?", "Rytą", ["Antroje dienos pusėje", "Vakare", "Naktį"], "Vėliau sunkiau sutelkti dėmesį, ryškėja nuovargis.", 131),
M("Kas blogina asteninio varianto simptomus?", ["Alkoholis", "Pervargimas", "Psichogenijos"], ["Trumpas poilsis", "Bendras stiprinantis gydymas"], "Trumpas poilsis tokius ligonius veikia gerai.", 131),
S("Nuo kurio varianto gali prisidėti traukulių priepuoliai ar Korsakovo sindromas?", "Eksplozinio", ["Asteninio", "Tik euforinio", "Tik apatinio"], "Tai priklauso nuo smegenų pažeidimo ypatybių ir vietos.", 132),
S("Kodėl euforinio varianto ligonio mąstymas iš pradžių gali atrodyti normalus?", "Remiasi anksčiau įgytomis žiniomis", ["Atmintis yra pagerėjusi", "Išlieka abstraktus mąstymas", "Ligonis kritiškai save kontroliuoja"], "Greitai paaiškėja, kad mąstymas nekūrybiškas, o atmintis labai silpna.", 132),
T("Organinio psichosindromo variantai yra specifiški konkrečiai ligai.", false, "Jie nespecifiški ir gali pasireikšti įvairių smegenų pažeidimų metu.", 132),
]});

SKYRIAI.push({ id: "silpnaprotyste", pav: "Silpnaprotystės sindromai", psl: "132–142", kl: [
S("Kuri intelekto dalis, anot knygos, svarbiausia?", "Gebėjimas pavartoti žinias", ["Žinių kiekis", "Mechaninė atmintis", "Kalbos sklandumas"], "Ši vadinamoji kūrybinė dalis nukenčia pirmiausia; vien erudicija intelektui neprilygsta.", 133),
S("Iki kokio amžiaus atsiradusi silpnaprotystė vadinama oligofrenija?", "Iki trejų metų", ["Iki vienų metų", "Iki septynerių metų", "Iki pilnametystės"], "Vėliau atsiradusi vadinama demencija.", 133),
S("Su kuo lyginamas dementiškas ligonis?", "Su nusigyvenusiu turtuoliu", ["Su beturčiu nuo mažens", "Su nepatyrusiu keliautoju", "Su miegančiu žmogumi"], "Dementiškas ligonis turėjo žinių ir jas prarado, oligofrenas jų neįgijo.", 138),
M("Kuo oligofrenija skiriasi nuo demencijos?", ["Nuo pat pradžių totalinė", "Paprastai neprogresuoja"], ["Lieka buvusio intelekto pėdsakų", "Atsiranda po ligos suaugus"], "Demencija dažniausiai progresuoja, o jos pradžioje dar matyti buvusios asmenybės bruožų.", 141),
P("Suporuok silpnaprotystę su apibūdinimu.", [["Lakūninė", "Ilgai išlieka kritiškumas"], ["Totalinė", "Visa psichika nukenčia vienodai"], ["Epilepsinė", "Interesai siaurėja koncentriškai"]], "Lakūninė būdinga smegenų aterosklerozei, totalinė – progresuojančiam paralyžiui ir atrofijai.", 138),
S("Kokia sinonimų pora tinka lakūninei silpnaprotystei?", "Parcialinė, dismnestinė", ["Globalinė, paralyžinė", "Koncentrinė, epilepsinė", "Įgimta, totalinė"], "Globalinė ir paralyžinė – totalinės silpnaprotystės pavadinimai.", 138),
S("Kas pasiūlė intelekto koeficientą (IQ)?", "V. Šternas", ["A. Binė", "D. Veksleris", "T. Simonas"], "Binė ir Simonas sudarė pirmuosius testus, Veksleris – suaugusiųjų tyrimo metodą.", 136),
S("Vaiko protinis amžius 8 metai, chronologinis – 10 metų. Koks IQ pagal Šterno formulę?", "80", ["125", "90", "18"], "IQ = protinis amžius ÷ chronologinis amžius × 100 = 8 ÷ 10 × 100.", 136),
S("Kokias IQ ribas knyga nurodo ribiniam intelektui?", "70–90", ["50–70", "90–110", "100–120"], "Žemiau 70 – silpnaprotystė, nuo 90 – normalus intelektas.", 137),
S("Kiek subtestų sudaro knygoje aprašytą Vekslerio metodą?", "11: 6 verbaliniai ir 5 konstrukciniai", ["10: 5 verbaliniai ir 5 konstrukciniai", "11: 5 verbaliniai ir 6 konstrukciniai", "12: 6 verbaliniai ir 6 konstrukciniai"], "Konstrukcinės dalies užduotims nustatytas laikas.", 137),
M("Kurie Vekslerio subtestai yra verbaliniai?", ["Panašumo", "Žodyno", "Aritmetinis"], ["Koso kubelių", "Trūkstamos detalės"], "Konstrukciniai dar yra simbolių šifravimo, paveikslėlių ir figūrų sudėjimo.", 137),
S("Kas sutrinka pirmiausia prasidedant demencijai?", "Etiniai, estetiniai ir humoro jausmai", ["Valgymo ir rengimosi įgūdžiai", "Elementarūs potraukiai", "Vaikystės prisiminimai"], "Iš pradžių blėsta tai, kas subtiliausia ir individualiausia.", 138),
S("Kas būdinga senatvine silpnaprotyste sergančių ligonių miego ritmui?", "Aktyvūs naktį, užmiega paryčiais", ["Miega visą parą", "Anksti užmiega ir vėlai keliasi", "Miego ritmas nepakinta"], "Naktį jie vaikšto, renka daiktus, pyksta raginami gultis.", 140),
M("Kas būdinga epilepsine silpnaprotyste sergančiam ligoniui?", ["Klampus mąstymas", "Mažybinių žodžių vartojimas", "Kerštingumas"], ["Greitas temų kaitaliojimas", "Interesų platėjimas"], "Kartais jis pernelyg saldus, kartais grubus ir piktas.", 141),
T("Vien pagal IQ galima nustatyti, ar vaikas turi intelekto sutrikimą.", false, "Rezultatą veikia aplinka, drovumas, nuovargis, ligos; sprendžia gydytojas, įvertinęs visus duomenis.", 137),
]});

SKYRIAI.push({ id: "traukuliai", pav: "Traukulių sindromai", psl: "142–146", kl: [
S("Kokia didžiojo epilepsinio priepuolio seka?", "Aura → toninė fazė → kloninė fazė → miegas", ["Aura → kloninė fazė → toninė fazė → miegas", "Toninė fazė → aura → miegas → kloninė fazė", "Miegas → aura → kloninė fazė → toninė fazė"], "Aura būna ne visada – priepuolis gali prasidėti iš karto sąmonės netekimu.", 143),
S("Kiek paprastai trunka toninė fazė?", "10–20 sekundžių", ["1–2 sekundes", "1,5–2 minutes", "5–10 minučių"], "Kloninė fazė trunka 1,5–2 minutes, visas priepuolis – apie 2–4 minutes.", 143),
P("Suporuok aurą su požymiu.", [["Vegetacinė", "Pykinimas, širdies smūgiai"], ["Sensorinė", "Šviesos blyksniai, garsai, kvapai"], ["Sensityvinė", "Galūnių tirpimas"], ["Psichinė", "Baimė ar ekstazė"]], "Tam pačiam ligoniui aura visada tokia pat, ji padeda nustatyti židinio vietą.", 142),
S("Kas yra status epilepticus?", "Naujas priepuolis prasideda dar neatgavus sąmonės", ["Vienas priepuolis per metus", "Trumpas sąmonės išsijungimas be traukulių", "Priepuolis tik vienoje kūno pusėje"], "Tai epilepsinė būsena, kai priepuoliai seka vienas po kito.", 144),
P("Suporuok mažojo priepuolio formą su apibūdinimu.", [["Miokloninis", "Staigus krūptelėjimas"], ["Propulsinis", "Palinkimas į priekį"], ["Retropulsinis", "Atsilošimas, akys užsiverčia"], ["Absansas", "Trumpas „išsijungimas“"]], "Propulsiniai būna mažiems vaikams, miokloniniai – dažniausiai paaugliams.", 144),
S("Koks požymis būdingas Džeksono priepuoliams?", "Traukuliai vienoje kūno pusėje ar raumenų grupėje", ["Traukuliai iš karto visame kūne", "Staigus miegas bet kur", "Raumenų atsipalaidavimas be traukulių"], "Sąmonė paprastai nesutrinka, nebent traukuliai išplinta.", 144),
S("Išsigandęs žmogus staiga suglemba ir nuvirsta, bet sąmonės nepraranda. Kas tai?", "Katapleksija", ["Narkolepsija", "Katalepsija", "Absansas"], "Katalepsija – sustingimas, o katapleksija – staigus raumenų atsipalaidavimas.", 145),
S("Kas būdinga narkolepsijai?", "Staigūs miego priepuoliai", ["Naktinis vaikščiojimas", "Traukuliai miegant", "Nemiga prieš priepuolį"], "Ligonis gali užmigti net valgydamas ar eidamas.", 145),
M("Kas būdinga isteriniam priepuoliui?", ["Prasideda po išgyvenimo", "Sąmonė tik susiaurėja", "Vyzdžiai reaguoja į šviesą"], ["Prikandamas liežuvis", "Atsiranda Babinskio simptomas"], "Jam svarbu žiūrovai, trunka ilgiau – keliasdešimt minučių.", 145),
P("Suporuok požymį su priepuolio rūšimi.", [["Cianotiškas veidas", "Epilepsinis"], ["Virstama atsargiai", "Isterinis"], ["Prasideda kaip isterinis, baigiasi kaip epilepsinis", "Isteroepilepsinis"]], "Knygoje išvardyti devyni epilepsinio ir isterinio priepuolio skirtumai.", 146),
S("Kaip po epilepsinio priepuolio grįžta sąmonė?", "Laipsniškai", ["Staiga", "Tik po paros", "Ji nebuvo sutrikusi"], "Eina per komą, soporą ir somnolenciją; po isterinio priepuolio sąmonė prašviesėja staiga.", 146),
T("Priepuolio metu komos būsenoje buvęs ligonis gali prisiminti aurą.", true, "Patį priepuolį ligonis pamiršta, bet apie aurą papasakoti gali.", 143),
]});

/* Papildomi klausimai. Dedami į skyriaus sąrašo galą, kad nesikeistų ankstesnių numeriai. */
const PRIDETI = (id, ...kl) => SKYRIAI.find(s => s.id === id).kl.push(...kl);
PRIDETI("tyrimas",
  S("Kam atliekama reoencefalografija?", "Kraujagyslių sienelių tonusui nustatyti", ["Epilepsijos židiniui nustatyti", "Smegenų skysčio baltymams tirti", "Atminties kreivei nubrėžti"], "Ji ypač vertinga ankstyvose aterosklerozės ar reumatinio vaskulito stadijose.", 17),
  T("Padidėjęs smegenų skysčio spaudimas gali rodyti smegenų pakitimus.", true, "Taip gali būti, pavyzdžiui, po encefalito ar galvos smegenų traumos.", 17));
PRIDETI("anamneze",
  S("Nuo ko pradedama diagnozės ir diferencinės diagnostikos dalis?", "Nuo simptomų ir sindromo", ["Nuo gydymo plano", "Nuo ligos prognozės", "Nuo šeimos anamnezės"], "Toliau apibūdinama ligos eiga ir pagrindžiama diagnozė.", 23),
  M("Kas nurodoma apibūdinant ligos eigą?", ["Paveldimumas", "Pirmieji ligos požymiai", "Tolesnė jos eiga"], ["Gydytojo požiūris į pacientą", "Paciento ateities planai"], "Taip pat apibūdinama asmenybė iki ligos (premorbidas).", 23));
PRIDETI("suvokimas",
  S("Bijantis vaiduoklių žmogus, naktį eidamas pro kapines, krūmo šešėlį palaiko iškilusia figūra. Kokia tai iliuzija?", "Afektogeninė", ["Fizikinė", "Fiziologinė", "Verbalinė"], "Ją lemia emocinė įtampa ar baimė.", 28),
  S("Ligoniui visi daiktai atrodo esantys labai toli. Kaip tai vadinama?", "Poropsija", ["Dismegalopsija", "Pareidolija", "Hipopatija"], "Dismegalopsijos metu daiktai atrodo persisukę apie savo ašį.", 34),
  S("Kuo psichosensorinės sintezės sutrikimai skiriasi nuo iliuzijų?", "Atpažįstamas tikras daiktas, tik pakitusių proporcijų", ["Matomas daiktas, kurio visai nėra", "Vienas daiktas palaikomas visai kitu", "Vaizdas matomas tik savo galvoje"], "Tokie sutrikimai rodo organinę ligą, epilepsiją, rečiau – šizofreniją.", 35));
PRIDETI("paranoja",
  S("Kas prisideda trečiajame sisteminės parafrenijos etape?", "Didybės kliedesys", ["Pirminis įtarumas", "Santykio kliedesys", "Asmenybės defektas"], "Atsiradus didybės kliedesiui, prislėgta nuotaika dažnai pagerėja.", 57),
  T("Patologiškas fantazavimas dažniausiai pasitaiko pradinėje šizofrenijos stadijoje.", true, "Po kelių metų jis gali virsti kliedesiais.", 59));
PRIDETI("atmintis",
  M("Kas sudaro Korsakovo sindromą?", ["Fiksacinė amnezija", "Dezorientacija laike ir vietoje", "Paramnezijos"], ["Persekiojimo kliedesys", "Regos haliucinacijos"], "Atminties spragas ligonis užpildo konfabuliacijomis ir pseudoreminiscencijomis.", 65));
PRIDETI("depresija",
  T("Endogeninę depresiją gali išprovokuoti psichinė trauma.", true, "Tuomet depresijos gilumas neatitinka palyginti nesunkaus išgyvenimo.", 80));
PRIDETI("valia",
  T("Valingas veiksmas visada yra sąmoningas.", true, "Jo pradžia – tikslo įsisąmoninimas. Nevalingi veiksmai yra instinktyvūs.", 91),
  S("Kuris stuporas dažnesnis, kai yra kaktinės smegenų dalies navikas?", "Apatinis", ["Isterinis", "Depresinis", "Haliucinacinis"], "Jam būdingi ne tik užslopinti judesiai, bet ir visiškas abejingumas.", 96),
  S("Kokie judesiai būdingi katatoniniam sujaudinimui?", "Beprasmiški ir netikslingi", ["Tikslingi, bet neužbaigiami", "Nukreipti bėgti nuo pavojaus", "Sulėtėję ir silpni"], "Neužbaigta, bet tikslinga veikla būdinga manijai, bėgimas nuo pavojaus – psichogeniniam sujaudinimui.", 96));
PRIDETI("neuroziniai",
  S("Kuris judėjimo sutrikimas gali būti isterinio sindromo požymis?", "Astazija-abazija", ["Vaškinis lankstumas", "Chorėjinės hiperkinezės", "Katapleksija"], "Taip pat galimas isterinis paralyžius, aklumas, kurtumas, nebylumas.", 123));
PRIDETI("silpnaprotyste",
  P("Suporuok knygoje vartojamą oligofrenijos terminą su laipsniu.", [["Debilumas", "Lengviausias"], ["Imbecilumas", "Vidutinis"], ["Idiotija", "Sunkiausias"]], "Šie terminai istoriniai ir šiandien laikomi žeminančiais; dabar kalbama apie intelekto sutrikimo laipsnius.", 134));
PRIDETI("traukuliai",
  S("Kalbėdamas žmogus staiga nutyla, veidas sustingsta, o po akimirkos jis tęsia sakinį. Kas tai?", "Absansas", ["Retropulsinis priepuolis", "Džeksono priepuolis", "Katapleksija"], "Tai mažojo epilepsinio priepuolio forma – labai trumpas išsijungimas iš aplinkos.", 144),
  T("Katapleksijos priepuolio metu ligonis netenka sąmonės.", false, "Sąmonė nesutrinka, tik staiga atsipalaiduoja raumenys.", 145));

/* Skirsniai: pavadinimas ir klausimų numeriai skyriuje (nuo 0). */
const SKIRSNIAI = {
  ligos: [["Simptomai ir sindromai", 0, 1, 2, 3, 9], ["Nozologinė ir sindromologinė kryptys", 4, 5, 6], ["Ligų priežastys", 7, 8, 10]],
  tyrimas: [["Pokalbis ir stebėjimas", 0, 1, 2, 3, 4], ["Psichologiniai tyrimo metodai", 5, 6, 7, 8, 9, 10, 11], ["Kiti tyrimo metodai", 12, 13, 14]],
  anamneze: [["Subjektyvi ir objektyvi anamnezė", 0, 7, 8], ["Psichikos būsena", 1, 2, 3, 4, 5, 9], ["Diagnozė ir diferencinė diagnostika", 6, 10, 11]],
  suvokimas: [["Pojūčiai ir senestopatijos", 1, 2, 3], ["Iliuzijos", 0, 4, 14], ["Haliucinacijos", 5, 6, 9, 10, 11], ["Pseudohaliucinacijos", 7, 8, 13], ["Psichosensorinė sintezė", 12, 15, 16]],
  mastymas: [["Mąstymo operacijos", 0, 1, 2], ["Mąstymo tempas ir eiga", 3, 4, 5, 9, 11], ["Mąstymo vientisumas ir logika", 6, 7, 8, 10, 12]],
  kliedesys: [["Kliedesio požymiai ir apimtis", 0, 10, 12], ["Interpretavimo ir vaizdinis kliedesys", 1, 2, 3, 4, 11], ["Kliedesių grupės", 5, 6, 7, 8, 9]],
  paranoja: [["Paranojinis sindromas ir sindromų kaita", 0, 1, 2], ["Kandinskio–Klerambo sindromas", 3, 4, 5, 6, 12], ["Kotaro, Kapgro ir Fregolio sindromai", 7, 8, 9], ["Parafreninis sindromas", 10, 11, 15], ["Pervertinimo idėjos ir fantazavimas", 13, 14, 16]],
  atmintis: [["Atmintis ir kiekybiniai sutrikimai", 0, 2, 3, 9, 11, 12], ["Kokybiniai atminties sutrikimai", 4, 5, 6, 7, 8], ["Korsakovo sindromas", 1, 10, 13]],
  emocijos: [["Emocijos ir jų sutrikimai", 0, 1, 2, 3, 4, 5, 6, 7, 9], ["Manija", 8, 10, 11, 12]],
  depresija: [["Endogeninė depresija", 0, 1, 2, 5, 15], ["Egzogeninė depresija ir skirtumai", 3, 4, 16], ["Užmaskuotos depresijos", 6, 7, 8, 9], ["Nerimastinga depresija ir kiti variantai", 10, 11, 12, 13, 14]],
  valia: [["Valia ir jos sutrikimai", 0, 1, 13], ["Katatonija", 2, 3, 4, 5], ["Katatoninis stuporas", 6, 7, 8], ["Kiti stuporai", 9, 12, 14], ["Katatoninis sujaudinimas", 10, 11, 15]],
  potraukiai: [["Potraukiai ir jų pakitimai", 0, 6, 7, 8, 9], ["Impulsyvūs potraukiai", 1, 2, 3, 4, 5]],
  demesys: [["Dėmesio sutrikimai", 0, 1, 2, 3, 4], ["Savimonės sutrikimai", 5, 6, 7, 8, 9, 10]],
  samone: [["Apkvaitimas, soporas, koma", 0, 1, 2, 3], ["Delyras", 4, 5, 6, 7, 15], ["Amencija ir oneiroidas", 8, 9, 10], ["Prieblandinė būsena", 11, 12, 13, 14]],
  neuroziniai: [["Asteninis sindromas", 0, 1, 2, 3], ["Įkyrumų sindromas", 4, 5, 6, 7, 8, 9], ["Isterinis ir hipochondrinis sindromai", 10, 11, 12]],
  psichopatiniai: [["Skirtumai nuo kitų ligų", 0, 3, 7, 8, 9], ["Psichopatijos formos", 1, 2, 4, 5, 6, 10]],
  organinis: [["Bendrieji bruožai", 0, 3, 6, 8], ["Keturi variantai", 1, 2, 4, 5, 7]],
  silpnaprotyste: [["Intelektas ir jo tyrimas", 0, 6, 7, 8, 9, 10, 14], ["Įgimta silpnaprotystė", 1, 3, 15], ["Įgyta silpnaprotystė", 2, 4, 5, 11, 12, 13]],
  traukuliai: [["Didieji epilepsiniai priepuoliai", 0, 1, 2, 3, 11], ["Mažieji ir Džeksono priepuoliai", 4, 5, 12], ["Katapleksija ir narkolepsija", 6, 7, 13], ["Isteriniai traukuliai", 8, 9, 10]],
};
const DALYS = [
  ["Pagrindai", "ligos", "tyrimas", "anamneze"],
  ["Suvokimas ir mąstymas", "suvokimas", "mastymas", "kliedesys", "paranoja"],
  ["Atmintis, emocijos, valia", "atmintis", "emocijos", "depresija", "valia", "potraukiai"],
  ["Dėmesys ir sąmonė", "demesys", "samone"],
  ["Kiti sindromai", "neuroziniai", "psichopatiniai", "organinis", "silpnaprotyste", "traukuliai"],
];
