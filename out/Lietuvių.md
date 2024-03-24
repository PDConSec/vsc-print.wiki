1. [Bendras naudojimas] (#1)
2. [Sąrankos tinkinimas] (#2)
3. [Žymėjimas] (#3)
4. [Kitų formatų generavimo spausdinimas] (#4)
5. [Trikčių šalinimas] (#5)


<a name="1"></a>

# Bendras naudojimas

Yra keletas būdų, kaip galite spausdinti.

* Aktyvų dokumentą galite spausdinti pagal piktogramą arba kontekstinį meniu.
* Galite spausdinti pasirinkimą iš aktyvaus dokumento, pagal piktogramą arba kontekstinį meniu.
* Galite spausdinti vieną ar daugiau filse tiesiai iš failų naršyklės skydelio, pagal kontekstinį meniu aplanke, faile arba keliuose failų pasirinkimuose.
* Failai gali būti pavadinti naudojant jų failų kelią. Pavadinimas nerodomas dokumente, tačiau kai kurios naršyklės gali jį naudoti antraštėse.
  - Galite rinktis iš šių formatų. 
      - Nėra kelio
      - Sutrumpintas (pvz., "D:\...\containing-folder\file.ext")
      - Darbo vietos santykinis 
* Failų failas gali būti rodomas kaip antraštė dokumento pradžioje.
  - Parametras nustato, ar naudoti santykinius, ar absoliučius failo kelius.
  - Ne darbo srities failai visada naudoja absoliutų.
  - Absoliutūs keliai konvertuojami į tilde kelius, kai jie yra vartotojo namų kataloge.
* Parametras nustato, ar failo maršruto antraštė bus rodoma atskirai išspausdintų failų pradžioje.
* Išimčių sąrašai taikomi tiek aplankų, tiek failų pasirinkimams. Jų tikslas yra ignoruoti nespausdinamus dvejetainius failus.


Markdown dokumentus galima atvaizduoti ir nustatyti jų stilių. Tai išsamiai aprašyta skyriuje "Markdown".

## Aktyvaus dokumento spausdinimas

Norėdami spausdinti aktyvų dokumentą, tiesiog spustelėkite spausdintuvo piktogramą, esančią dokumento skirtukų dešinėje. Įsitikinkite, kad nepažymėtos kelios teksto eilutės. Kitu atveju išspausdinsite pasirinkimą, o ne visą dokumentą. **Popieriaus dydžio, paraščių ir puslapio padėties valdymas yra spausdinimo dialogo lange.**

## Aktyviame dokumente pažymėtos srities spausdinimas

Aktyviame dokumente pažymėkite kelių eilučių teksto bloką. Tada spustelėkite spausdintuvo piktogramą, esančią dokumento skirtukų dešinėje, arba dešiniuoju pelės mygtuku spustelėkite pasirinkimą ir pasirinkite `Atspausti` iš kontekstinio meniu. Kai pasirodys kontekstinis meniu, `Atspausti` rodomas viršuje (arba šalia), apačioje arba niekur, atsižvelgiant į nustatymą `Spausdinti: redaktorius Kontekstinio meniu elemento padėtis` .

Eilučių numeriai spaudinyje yra sulygiuoti su eilučių numeriais redaktoriuje, nesvarbu, ar jie matomi, ar ne. Taigi, jei kodo peržiūroje aptariate kodo eilutę, sunumeruotą 1145, ir atidarote failą, kad jį pakeistumėte, įveskite `Ctrl + G` ir tada 1145 m `[Įvesti]` užveskite žymeklį tiesiai ant atitinkamos kodo eilutės.

## Failo spausdinimas jo neatidarius

Norėdami spausdinti failą, išskyrus aktyvų dokumentą, raskite jį EXPLORER srityje ir spustelėkite jį dešiniuoju pelės mygtuku. Failo kontekstiniame meniu `Atspausti` visada rodomas meniu viršuje arba šalia jo. Taip išspausdinamas visas failas.

## Visų aplanke esančių failų spausdinimas

Jei paspausite `F1` ir tipas `Spausdinti aplanką` Pamatysite, kad galite spausdinti visus spausdinamus failus aplanke, kuriame yra aktyvus dokumentas. Sukuriama viena spausdinimo užduotis, kai visi failai atskiriami antraštėmis, rodančiomis jų pavadinimus.

<a name="2"></a>

# Sąrankos tinkinimas

Dauguma šių nustatymų pritaiko vartotojo patirtį (piktogramą, meniu vietą ir kt.). Norėdami rasti šiuos nustatymus, atidarykite VS Code nustatymų sritį ir eikite į Plėtiniai / spausdinimas arba tiesiog ieškokite &quot;spausdinimas&quot;.

Čia yra galimų nustatymų pavadinimų, rodomų konfigūracijos faile, sąrašas.

* "print.alternateBrowser" : įjungti / išjungti alternatyvią naršyklę
* "print.browserPath" : kelias į žiniatinklio naršyklę
* "print.colourScheme" : stiliaus lentelė, naudojama sintaksei spalvinti.
* "print.editorContextMenuItemPosition" : "Spausdinti" padėtis redaktoriaus kontekstiniame meniu
* "print.editorTitleMenuButton": rodyti spausdinimo mygtuką redaktoriaus pavadinimo meniu
* "print.fontSize" : šrifto dydis (parinktys nuo 6 iki 13 pt)
* "print.formatMarkdown" : spausdindami pateikite Markdown kaip stiliaus HTML
* 'print.lineNumbers' : įjungta, išjungta arba paveldėta (iš redaktoriaus)
* "print.lineSpacing" : viengubas, pusantros eilutės arba dvigubas tarpas
* "print.printAndClose" : po spausdinimo uždarykite naršyklę
* "print.folder.include": failų, kuriuos reikia įtraukti, modelis. Tuščias atitinka viską.
* "print.folder.exclude": modeliai, kuriuos reikia išskirti
* "print.folder.maxFiles": didžiausias failų, kurių turinys pateikiamas spausdinant aplanką, skaičius
* "print.folder.maxLines": failų, kuriuose yra daugiau eilučių nei šis slenkstis, bus nepaisoma
* "print.logLevel": valdo žurnalo failo išsamumo lygį
* "print.filepathAsDocumentHeading": valdo failo kelio kaip antraštės naudojimą dokumento pradžioje
* "print.filepathAsDocumentTitle": valdo failo kelio naudojimą kaip dokumento pavadinimą (kai kurios naršyklės naudoja puslapio antraštėje)
* "print.filepathHeadingForIndividuallyPrintedDocuments": valdo, ar failo kelio antraštė rodoma atskirai išspausdintų dokumentų pradžioje


## Vartotojo sąsajos tinkinimas

Galite valdyti, ar spausdinimo piktograma bus rodoma įrankių juostoje, kai sufokusuosite redaktoriaus sritį. Šis nustatymas pažymėtas `Redaktoriaus pavadinimo meniu mygtukas`.

Galite valdyti, ar meniu elementas &quot;Spausdinti&quot; rodomas kontekstiniuose meniu viršuje, apačioje ar niekur, naudodami `Redaktoriaus kontekstinio meniu elemento padėtis` parametras.

Kai `Spausdinimas ir uždarymas` nustatymas pažymėtas, ką nors išspausdinus bus automatiškai atidarytas naršyklės dialogo langas Spausdinimas ir automatiškai uždarius naršyklę po to, kai atspausdinsite arba atšauksite. Išjungus tai bus atidaryta naršyklė su pateiktu dokumentu, paruoštu patikrinimui. Jei tada rankiniu būdu atidarysite spausdinimo dialogo langą, jį išspausdinus arba atšaukus, naršyklė nebus uždaryta.

## Tam tikros naršyklės naudojimas spausdinimui

**Šio leidimo metu dėl komandų maršruto parinkimo problemų spausdinimas iš nuotolinių darbo sričių vėl buvo naudojamas naudojant numatytąjį spausdintuvą. Visas aptarnavimas bus atkurtas kuo greičiau.**

Pagal numatytuosius nustatymus spausdinant bus naudojama numatytoji naršyklė. Tačiau spausdinimas geriausiai veikia naudojant "Chromium" išvestą naršyklę, todėl gali būti neįmanoma arba nepageidautina pakeisti numatytąją naršyklę. 

Norėdami leisti spausdinti naudodami naršyklę, kuri nėra jūsų numatytoji naršyklė, galite nurodyti kelią į alternatyvią naršyklę, taip pat yra žymimasis laukelis, leidžiantis tai įjungti ir išjungti neprarandant kelio.

Šie nustatymai yra pažymėti `Naršyklės kelias` ir `Alternatyvi naršyklė` Atitinkamai.

Kelias į alternatyvią naršyklę automatiškai cituojamas sistemoje "Windows", o "Unix" pagrindu veikiančiose platformose tarpai išvengiami. Deja, tai nesuderinama su komandų eilutės parinkčių teikimu.

Jei jums reikia pateikti komandų eilutės parinktis, sukurkite paketinį failą (arba bash scenarijaus failą), kuriame nurodomos parinktys, ir nurodykite bash scenarijaus failą alternatyviame naršyklės kelyje.

## Šaltinio kodo spausdinimas

Naudojant `Spalvų gama` Nustatymas Galite nurodyti spalvų schemą, naudojamą sintaksės spalvinimui. Pasirinkimai apsiriboja šviesiomis temomis, nes spausdintuvai naudoja baltą popierių. 

Jei spausdinate aktyvų dokumentą ir yra pažymėtos kelios eilutės, spausdinama tik pažymėta sritis.

### Įveskite veidą ir dydį

Šriftą lemia VS kodo rengyklės nustatymai. Jei ekrane pamatysite "Fira Code", tai bus atspausdinta. 

Nutarė _dydis_ spausdinto teksto yra spausdinimo parametras, nes ekrane geriausiai veikiantis dydis gali būti ne toks, koks geriausiai tinka popieriui. 

Jei jums įdomu, kodėl mes tai vadiname šriftu, o ne šriftu, taip yra todėl, kad šriftas yra tam tikro dydžio ir apdorojimo šriftas. &quot;12pt Times italic&quot; yra šriftas. &quot;Laikai&quot; yra šriftas. Nepadeda tai, kad "Windows" šriftų parinkiklis (kuris _daro_ pasirinkite šriftą, turite nurodyti šrifto išvaizdą, dydį ir apdorojimą) neteisingai pažymi šriftą kaip &quot;Šriftas&quot;.

## Spausdinimo žymėjimas

Tikriausiai norite, kad Markdown spausdinimo užduotys būtų generuojamos ir kuriamos pagal stilių, ir tai yra numatytoji elgsena. Jei norite spausdinti Markdown kaip šaltinio kodą, galite panaikinti nustatymo žymėjimą `Spausdinti: atvaizduoti žymėjimą` .

### Spalvų gama

Spausdinant šaltinio kodą, stiliaus lapai yra sugrupuoti ir gali būti pasirinkti pagal pavadinimą iš sąrašo. Galima rinktis tik šviesius stiliaus lapus, nes spausdintuvo popierius yra baltas, o spausdintuvo rašalai ir dažai skirti baltam popieriui. 

<a name="3"></a>

# Žymėjimas

## Formuokite savo žymėjimą

### CSS failų taikymas Markdown dokumentui

* Galite įterpti stiliaus lapo nuorodos žymą tiesiai į Markdown. Tai būdinga dokumentui.  
* Yra nustatymas, vadinamas "markdown.styles". Tai URL sąrašas. Tiek integruota Markdown peržiūra, tiek Print atitiks šį sąrašą. Galite naudoti absoliučiuosius URL, darbo srities santykinius URL arba dokumentų santykinius URL, kaip parodyta toliau pateiktame pavyzdyje.


```json
"markdown.styles": [
    "https://cdn.jsdelivr.net/npm/katex@0.15.1/dist/katex.min.css",
    "path/to/document/relative/custom.css",
    "workspace.resource/path/to/stylesheet.css"
]
```

Darbo srities santykiniai URL yra geriausias būdas bendrinti išteklius tarp dokumentų. Jie yra darbo srityje, todėl juos galima valdyti kartu su dokumentais, o kadangi URL yra susijęs su darbo sritimi, o ne su dokumentu, galite tvarkyti (ir pertvarkyti) dokumentus aplankuose nepažeisdami URL. Atminkite, kad tai taikoma ne tik stiliaus lapams, bet ir vaizdo failų ištekliams.

### Stiliaus susiejimas su Markdown

Susiejimas nuo Markdown iki sugeneruoto HTML yra akivaizdus. Lentelės tampa `stalas`, `Th` ir `Td` Elementai. Antraštės yra `H1` į `H9`. Pastraipos yra `P` elementai, ženkleliai ir numeriai yra `Ul` ir `Olis` Elementai. 


Nepamirškite, kad galite įterpti HTML į Markdown, todėl niekas netrukdo jums naudoti `Div` arba `Span` , kad pritaikytumėte CSS klasę Markdown blokui arba paleidimui.

## Žiniatinklio serveris

Įterptasis žiniatinklio serveris susieja tik su atgalinio ryšio adresu ir priima tik nurodytus ryšius.

## Katex Markdown plėtiniai

Katex priklauso nuo CSS ir šriftų iš žiniatinklio. Norėdami, kad spausdinimas veiktų, prie parametrų turite pridėti reikiamą stiliaus lapą. Jei peržiūroje pastebite, kad vienas ar du dalykai veikia, bet nespausdinami, nustatykite dabartinę versiją iš KaTeX svetainės ir atnaujinkite URL. 

```json
"markdown.styles": [
    "https://cdn.jsdelivr.net/npm/katex@0.15.1/dist/katex.min.css"
]
```
Jei norite iškirpti laidą, importuokite Katex išteklius į savo projektą, kaip aprašyta ankstesniame skyriuje, ir naudokite su darbo sritimi susijusią nuorodą. 

Štai keletas pavyzdžių, kurie padės patikrinti konfigūraciją.```
$$
\begin{alignedat}{2}
   10&x+ &3&y = 2 \\
   3&x+&13&y = 4
\end{alignedat}
$$
and thus

$$
x = \begin{cases}
   a &\text{if } b \\
   c &\text{if } d
\end{cases}
$$
```

## Sugeneruotas žymėjimas ir nuotolinės darbo sritys

Norint dirbti su nuotolinėmis darbo sritimis, nuotoliniame pagrindiniame kompiuteryje turi veikti Markdown plėtinys, nes čia veikia Markdown atvaizdavimo srautas. Tokie plėtiniai kaip "Print", skirti naudoti su nuotolinėmis darbo sritimis, gali būti įdiegti nuotoliniame pagrindiniame kompiuteryje vienu spustelėjimu. Dauguma Markdown plėtinių gali veikti taip, tačiau jie nėra tam nustatyti.

Deja, Markdown plėtiniai paprastai nėra sukonfigūruoti nuotoliniam naudojimui; dizaineriai tikėjosi, kad jie veiks vietoje. 

### "Pasidaryk pats" Markdown plėtinių pataisymas

Jei jūsų poreikis yra skubus, galite pataisyti plėtinius patys. 

1. Raskite plėtinius, kuriuose jie įdiegti jūsų darbo vietoje, skiltyje "~/.vscode/extensions" (sistemoje "Windows" pakeiskite "%userprofile%" į "~")
2. Redaguokite "package.json" failus, skirtus Markdown plėtiniams, kuriuos norite naudoti nuotoliniuose pagrindiniuose kompiuteriuose. Pridėkite "extensionKind" kaip šakninio lygio atributą. 
3. Kai redagavote visus Markdown plėtinius, iš naujo paleiskite VS kodą.
4. Įdiekite plėtinį nuotoliniame pagrindiniame kompiuteryje ir tuo pačiu būdu pataisykite plėtinį nuotoliniame pagrindiniame kompiuteryje.


```json
...
"extensionKind": [
  "workspace"
],
...
```

Tokie pataisymai bus prarasti kito plėtinio atnaujinimo metu, taigi, jei jūsų pataisa buvo sėkminga, galbūt norėsite pateikti leidėjui PR.

<a name="4"></a>

# Kitų formatų generavimo spausdinimas

Buvo užregistruotos problemos, susijusios su pateiktu kitų formatų nei Markdown spausdinimu. Pavyzdžiui, natų iš ABC muzikos žymėjimo ir "Jupyter Notebooks". Norėdami tai palaikyti neprisiimdami nevaldomos naštos neatsilikti nuo kiekvieno tekstinio dokumento formato, naudojamo su VS kodu, atskleidėme API ir paskelbėme SDK, leidžiantį prižiūrėtojams įtraukti spausdinimą į savo peržiūros galimybes.

Todėl, jei norite, kad būtų spausdinamas tam tikras formatas, kurio plėtinys jau turi peržiūrą teikiantį plėtinį, iškelkite problemą su to plėtinio leidėju. Paaiškinkite savo norą spausdinti ir nukreipkite juos spausdinti bei nukreipkite į 

<a name="5"></a>

# Trikčių šalinimo

## Būtinosios sąlygos

* Pirmiausia įsitikinkite, kad galite spausdinti tinklalapį iš savo naršyklės.
* Vartotojas, kaip veikia VS kodas, turi sugebėti sukurti klausymosi lizdą.


## Pirmojo paleidimo rūpesčiai

* Atrodo, kad nieko neįvyksta - iš naujo paleiskite "VS Code".
* Naršyklė paleidžiama, bet puslapis neįkeliamas – patikrinkite tinklo leidimus.
* Naršyklė rodo klaidos pranešimą apie CSS failo neradimą - įdiegėte iš VSIX, kurio mes neparuošėme. Gaukite [oficialų paketą] (https://marketplace.visualstudio.com/items?itemName=pdconsec.vscode-print) ir bandykite dar kartą.


Jei kažkas negerai arba turite patobulinimo idėją, kviečiame užregistruoti problemą "GitHub" saugykloje.

## Naršyklės pasirinkimas

Naudojama naršyklė turės įtakos jūsų patirčiai.  

### Rekomenduojama spausdinti

Norėdami gauti geriausius spausdinimo rezultatus, įdiekite "Chromium" pagrįstą naršyklę arba "Firefox". Jei nenorite, kad tai būtų numatytoji naršyklė, pasinaudokite alternatyvios naršyklės nustatymais. **Šio leidimo metu dėl komandų maršruto parinkimo problemų spausdinimas iš nuotolinių darbo sričių vėl buvo naudojamas naudojant numatytąjį spausdintuvą. Visas aptarnavimas bus atkurtas kuo greičiau.**

Žinoma, kad šie dalykai veikia gerai.* Drąsus
* Chromas
* Chromas
* Kraštas
* "Firefox"


### NEREKOMENDUOJAMA spausdinti

* "Edge Classic" nebepalaikoma.
* "Internet Explorer" nepalaikoma.


## Markdown plėtiniai ir pakartojimas

Norėdami naudoti "Print" su nuotoliniu pagrindiniu kompiuteriu, turite jį įdiegti **nuotoliniame pagrindiniame kompiuteryje**. 

Norint pasinaudoti Markdown plėtinio pranašumais spausdinant dokumentą iš nuotolinio pagrindinio kompiuterio, Markdown plėtinys turi būti sukurtas naudojant `pratęsimasKind` eurų. `Darbo srities` _ir_ Jis turi būti įdiegtas nuotoliniame pagrindiniame kompiuteryje. 

Dauguma tokių plėtinių nėra sukurti `Darbo srities`. Jie gali būti trivialiai nustatyti modifikuojant jų `package.json`. Deja, ši rankinė pataisa greičiausiai bus prarasta, kai plėtinys bus atnaujintas, todėl turėtumėte iškelti problemą su pataisomų plėtinių autoriumi.

## Alternatyvi naršyklė

**Šio leidimo metu dėl komandų maršruto parinkimo problemų spausdinimas iš nuotolinių darbo sričių vėl buvo naudojamas naudojant numatytąjį spausdintuvą. Visas aptarnavimas bus atkurtas kuo greičiau.**

Negalite pateikti komandų eilutės parinkčių alternatyviame naršyklės kelyje. Sistemoje "Windows" mes automatiškai pateikiame citatas aplink jūsų kelią, jei failų ar aplankų pavadinimuose yra tarpų. Kitose platformose tarpai automatiškai pabėga.

Tiek automatinis citavimas, tiek tarpų pabėgimas yra nesuderinami su komandinės eilutės parinkčių naudojimu. Sprendimas yra sukurti paketinį failą (arba apvalkalo scenarijų), kuris paleidžia naršyklę su komandinės eilutės parinktimis, ir pateikti kelią į paketinį failą (arba apvalkalo scenarijų).

### "Chrome" ir papildiniai

"Chrome" gali išsaugoti spausdintuvą, popieriaus dydį ir paraščių pasirinkimus tarp spausdinimo užduočių. Dėl kai kurių "Chrome" komandų eilutės parinkčių pranešama apie klaidas, net jei spausdinti pavyksta. 

Kai kurie "Chrome" papildiniai trukdo spausdinimo užduočių stiliui. Nors galima slopinti papildinius naudojant `--išjungti papildinius` tai neveikia, kai jau veikia "Chrome" egzempliorius. Nutarė `--Inkognito` Jungiklis slopina papildinius, kai yra veikiantis egzempliorius, tačiau turi savo problemų.

## Pranešimas apie problemą

Jei jūs _dar_ nepavyksta priversti spausdinimo veikti, [Iškelkite problemą dėl saugyklos](https://github.com/PDConSec/vsc-print/issues). Mes stengsimės jums padėti.

Mes galime paprašyti jūsų padidinti registravimo lygį, atkurti problemą ir atsiųsti mums žurnalą.

### Registravimo

Nustatykite registravimo lygį naudodami `Spausdinti: žurnalo lygis` parametras. Pagal numatytuosius nustatymus `klaida` (minimalus registravimas), bet galite jį paversti iki galo `Derinimo` kuris yra labai išsamus ar net `Kvailas` kuris netgi registruos skambučius į šiukšlių surinkėją.