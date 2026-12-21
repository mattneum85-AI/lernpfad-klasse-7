// Vokabeltrainer Englisch (Seite #vokabeln). Läuft nur am Bildschirm, nicht auf Arbeitsblättern.
// Wortlisten: eigene Auswahl des Grundwortschatzes, keine Buchlisten. Wörter aus dem Schulbuch kann man auf der Seite
// als „Eigene Wörter“ einfügen; sie bleiben nur im Browser (localStorage) und kommen nie in diese Datei.
// Zeilenformat: englisch | deutsch. „ / “ trennt englische Varianten, „;“ deutsche Bedeutungen,
// (…) ist ein Wortteil, der fehlen darf, […] ein Hinweis, der nur angezeigt wird.
// Beispielsätze zu den Wörtern stehen in vokbsp.js (LP.VOKBSP), eigene Wörter bringen ihren Satz als dritte Spalte mit.
{
const L = LP;
const VOK = {
  gs: [
    ['Farben', `red | rot
blue | blau
green | grün
yellow | gelb
black | schwarz
white | weiß
brown | braun
pink | rosa; pink
purple | lila; violett
grey / gray | grau`],
    ['Zahlen', `one | eins
two | zwei
three | drei
four | vier
five | fünf
six | sechs
seven | sieben
eight | acht
nine | neun
ten | zehn
eleven | elf
twelve | zwölf
twenty | zwanzig
hundred | hundert`],
    ['Familie', `mother / mum | die Mutter; die Mama
father / dad | der Vater; der Papa
sister | die Schwester
brother | der Bruder
grandmother / grandma | die Großmutter; die Oma
grandfather / grandpa | der Großvater; der Opa
family | die Familie
aunt | die Tante
uncle | der Onkel
friend | der Freund; die Freundin
baby | das Baby`],
    ['Tiere', `dog | der Hund
cat | die Katze
horse | das Pferd
cow | die Kuh
pig | das Schwein
sheep | das Schaf
bird | der Vogel
fish | der Fisch
mouse | die Maus
rabbit | das Kaninchen; der Hase
duck | die Ente
hen | die Henne; das Huhn
lion | der Löwe
elephant | der Elefant
monkey | der Affe
frog | der Frosch
snake | die Schlange`],
    ['Körper', `head | der Kopf
eye | das Auge
ear | das Ohr
nose | die Nase
mouth | der Mund
hand | die Hand
arm | der Arm
leg | das Bein
foot | der Fuß
hair | die Haare; das Haar
tooth | der Zahn
face | das Gesicht
knee | das Knie`],
    ['Kleidung', `trousers | die Hose
skirt | der Rock
dress | das Kleid
shoes | die Schuhe
socks | die Socken
jacket | die Jacke
hat | der Hut
cap | die Mütze; die Kappe
jumper / pullover | der Pullover; der Pulli
shirt | das Hemd
scarf | der Schal`],
    ['Essen und Trinken', `apple | der Apfel
banana | die Banane
bread | das Brot
milk | die Milch
water | das Wasser
egg | das Ei
cheese | der Käse
cake | der Kuchen
juice | der Saft
tea | der Tee
pear | die Birne
strawberry | die Erdbeere
potato | die Kartoffel
carrot | die Möhre; die Karotte
chocolate | die Schokolade
ice cream | das Eis [zum Essen]`],
    ['Schule', `school | die Schule
teacher | der Lehrer; die Lehrerin
pencil | der Bleistift
pen | der Stift; der Füller; der Kuli
rubber / eraser | der Radiergummi
ruler | das Lineal
book | das Buch
schoolbag | die Schultasche
chair | der Stuhl
board | die Tafel
classroom | das Klassenzimmer
glue | der Kleber`],
    ['Haus', `house | das Haus
door | die Tür
window | das Fenster
kitchen | die Küche
bathroom | das Badezimmer; das Bad
bedroom | das Schlafzimmer
living room | das Wohnzimmer
bed | das Bett
table | der Tisch
garden | der Garten
room | das Zimmer; der Raum
lamp | die Lampe`],
    ['Wetter und Jahreszeiten', `sun | die Sonne
rain | der Regen
snow | der Schnee
wind | der Wind
cloud | die Wolke
hot | heiß
cold | kalt
warm | warm
spring | der Frühling
summer | der Sommer
autumn | der Herbst
winter | der Winter
day | der Tag
night | die Nacht
morning | der Morgen; der Vormittag
evening | der Abend`],
    ['Tätigkeiten', `(to) run | rennen; laufen
(to) jump | springen
(to) swim | schwimmen
(to) sing | singen
(to) dance | tanzen
(to) play | spielen
(to) read | lesen
(to) write | schreiben
(to) eat | essen
(to) drink | trinken
(to) sleep | schlafen
(to) see | sehen
(to) like | mögen
(to) open | öffnen; aufmachen
(to) close | schließen; zumachen
(to) listen | zuhören`],
  ],
  5: [
    ['Ich und andere', `name | der Name
age | das Alter
birthday | der Geburtstag
boy | der Junge
girl | das Mädchen
pet | das Haustier
parents | die Eltern
child | das Kind
children | die Kinder
twin | der Zwilling
neighbour | der Nachbar; die Nachbarin
address | die Adresse
(to) live | wohnen; leben
best friend | der beste Freund; die beste Freundin`],
    ['Schulalltag', `lesson | die Unterrichtsstunde; die Stunde
break | die Pause
homework | die Hausaufgaben; die Hausaufgabe
timetable | der Stundenplan
subject | das Schulfach; das Fach
maths | Mathe; die Mathematik
art | Kunst [Schulfach]
PE | Sport [Schulfach]
exercise book | das Heft
dictionary | das Wörterbuch
word | das Wort
sentence | der Satz
page | die Seite
mistake | der Fehler
(to) learn | lernen
(to) explain | erklären
(to) ask | fragen
(to) answer | antworten; beantworten
(to) understand | verstehen
(to) forget | vergessen
(to) start / (to) begin | anfangen; beginnen`],
    ['Tagesablauf', `(to) get up | aufstehen
(to) wake up | aufwachen
(to) have breakfast | frühstücken
breakfast | das Frühstück
lunch | das Mittagessen
dinner | das Abendessen
(to) get dressed | (sich) anziehen
(to) go to bed | ins Bett gehen
(to) watch TV | fernsehen
(to) tidy up | aufräumen
always | immer
usually | normalerweise; gewöhnlich
often | oft
sometimes | manchmal
never | nie; niemals
early | früh
late | spät
half | halb; die Hälfte`],
    ['Tage und Monate', `Monday | Montag
Tuesday | Dienstag
Wednesday | Mittwoch
Thursday | Donnerstag
Friday | Freitag
Saturday | Samstag; Sonnabend
Sunday | Sonntag
January | Januar
February | Februar
March | März
April | April
June | Juni
July | Juli
August | August
September | September
October | Oktober
December | Dezember
week | die Woche
month | der Monat
year | das Jahr
weekend | das Wochenende
today | heute
tomorrow | morgen
yesterday | gestern`],
    ['In der Stadt', `town | die Stadt [klein]; die Kleinstadt
city | die Großstadt; die Stadt [groß]
street | die Straße
shop | das Geschäft; der Laden
station | der Bahnhof
bus stop | die Bushaltestelle
church | die Kirche
library | die Bibliothek; die Bücherei
hospital | das Krankenhaus
post office | die Post; das Postamt
swimming pool | das Schwimmbad
cinema | das Kino
market | der Markt
bridge | die Brücke
left | links
right | rechts; richtig
straight on | geradeaus
(to) turn | abbiegen; (sich) drehen`],
    ['Einkaufen und Essen', `money | das Geld
price | der Preis
(to) buy | kaufen
(to) sell | verkaufen
(to) pay | bezahlen; zahlen
(to) cost | kosten
cheap | billig; günstig
expensive | teuer
bottle | die Flasche
glass | das Glas
cup | die Tasse
plate | der Teller
knife | das Messer
fork | die Gabel
spoon | der Löffel
meat | das Fleisch
vegetables | das Gemüse
fruit | das Obst; die Frucht
rice | der Reis
sugar | der Zucker
hungry | hungrig
thirsty | durstig
delicious | lecker; köstlich`],
    ['Freizeit', `free time | die Freizeit
football | der Fußball
team | die Mannschaft; das Team
bike | das Fahrrad
(to) ride a bike | Fahrrad fahren
(to) ride | reiten; fahren
(to) paint | malen; anstreichen
(to) draw | zeichnen
(to) collect | sammeln
(to) meet | (sich) treffen; kennenlernen
(to) visit | besuchen
(to) phone / (to) call | anrufen
club | der Verein; der Klub
game | das Spiel
song | das Lied; der Song
piano | das Klavier
(to) practise | üben
(to) win | gewinnen
(to) lose | verlieren`],
    ['Eigenschaften', `big | groß
small / little | klein
tall | groß [Person]
short | kurz; klein [Person]
long | lang
new | neu
old | alt
young | jung
happy | glücklich; froh
sad | traurig
nice | nett; schön
funny | lustig; witzig
boring | langweilig
interesting | interessant
easy | leicht; einfach
difficult | schwierig; schwer [nicht leicht]
fast | schnell
slow | langsam
loud | laut
quiet | leise; ruhig
clean | sauber
dirty | schmutzig
tired | müde
angry | wütend; verärgert
great | toll; großartig
terrible | schrecklich`],
    ['Kleine Wörter', `who | wer
what | was
where | wo; wohin
when | wann
why | warum
how | wie
how much | wie viel
how many | wie viele
because | weil
but | aber
or | oder
with | mit
without | ohne
together | zusammen
again | wieder; noch einmal
here | hier
there | dort; da
now | jetzt
then | dann
also / too | auch
very | sehr
only | nur
please | bitte
thank you / thanks | danke`],
  ],
  6: [
    ['Reisen und Ferien', `holidays | die Ferien; der Urlaub
trip | der Ausflug; die Reise
journey | die Reise [Fahrt]
(to) travel | reisen
suitcase | der Koffer
ticket | die Fahrkarte; die Eintrittskarte; das Ticket
passport | der Reisepass; der Pass
map | die Landkarte; der Stadtplan; die Karte
plane | das Flugzeug
airport | der Flughafen
train | der Zug
ship | das Schiff
ferry | die Fähre
(to) fly | fliegen
(to) arrive | ankommen
(to) leave | abfahren; verlassen
(to) stay | bleiben; übernachten
campsite | der Campingplatz
tent | das Zelt
beach | der Strand
sea | das Meer; die See
coast | die Küste
island | die Insel
abroad | im Ausland; ins Ausland
luggage | das Gepäck
(to) pack | packen`],
    ['Sport und Gesundheit', `(to) train | trainieren
coach | der Trainer; die Trainerin
player | der Spieler; die Spielerin
goal | das Tor; das Ziel
(to) score a goal | ein Tor schießen
race | das Rennen; der Wettlauf
competition | der Wettbewerb
(to) climb | klettern
fit | fit
healthy | gesund
ill / sick | krank
pain | der Schmerz
headache | die Kopfschmerzen
(to) have a cold | erkältet sein
(to) hurt | wehtun; verletzen
doctor | der Arzt; die Ärztin
medicine | das Medikament; die Medizin
(to) feel | (sich) fühlen
blood | das Blut
(to) break | brechen; kaputtmachen
accident | der Unfall`],
    ['Wetter und Natur', `weather | das Wetter
sunny | sonnig
rainy | regnerisch
cloudy | bewölkt; wolkig
windy | windig
foggy | neblig
storm | der Sturm; das Unwetter
temperature | die Temperatur
sky | der Himmel
forest / wood | der Wald
tree | der Baum
flower | die Blume
grass | das Gras
river | der Fluss
lake | der See
mountain | der Berg
hill | der Hügel
field | das Feld
farm | der Bauernhof
village | das Dorf
country | das Land [Staat]
countryside | das Land [nicht Stadt]; die ländliche Gegend`],
    ['Tiere draußen', `fox | der Fuchs
deer | der Hirsch; das Reh
owl | die Eule
bee | die Biene
butterfly | der Schmetterling
spider | die Spinne
squirrel | das Eichhörnchen
hedgehog | der Igel
wolf | der Wolf
bear | der Bär
dolphin | der Delfin
whale | der Wal
(to) feed | füttern
cage | der Käfig`],
    ['Feste und Feiern', `party | die Party; die Feier
(to) celebrate | feiern
present / gift | das Geschenk
(to) invite | einladen
invitation | die Einladung
guest | der Gast
Christmas | Weihnachten
Easter | Ostern
New Year's Eve | Silvester
candle | die Kerze
(to) wish | wünschen
costume | das Kostüm; die Verkleidung
festival | das Fest; das Festival
(to) decorate | schmücken; dekorieren
surprise | die Überraschung`],
    ['Berufe', `job | der Beruf; die Arbeitsstelle; der Job
(to) work | arbeiten
police officer | der Polizist; die Polizistin
nurse | die Pflegekraft; der Krankenpfleger; die Krankenschwester
farmer | der Bauer; die Bäuerin; der Landwirt; die Landwirtin
cook | der Koch; die Köchin
shop assistant | der Verkäufer; die Verkäuferin
engineer | der Ingenieur; die Ingenieurin
firefighter | der Feuerwehrmann; die Feuerwehrfrau
office | das Büro
factory | die Fabrik
(to) earn | verdienen
scientist | der Wissenschaftler; die Wissenschaftlerin
vet | der Tierarzt; die Tierärztin`],
    ['Wichtige Verben', `(to) bring | bringen; mitbringen
(to) carry | tragen
(to) wear | tragen [Kleidung]; anhaben
(to) find | finden
(to) look for | suchen
(to) show | zeigen
(to) tell | erzählen; sagen
(to) say | sagen
(to) think | denken; glauben; meinen
(to) know | wissen; kennen
(to) hope | hoffen
(to) try | versuchen; probieren
(to) help | helfen
(to) need | brauchen
(to) want | wollen
(to) hear | hören
(to) send | schicken; senden
(to) catch | fangen; erwischen
(to) throw | werfen
(to) fall | fallen; stürzen
(to) build | bauen
(to) hide | (sich) verstecken
(to) laugh | lachen
(to) cry | weinen
(to) shout | rufen; schreien
(to) wait | warten
(to) choose | wählen; aussuchen
(to) decide | (sich) entscheiden
(to) remember | (sich) erinnern; sich merken`],
    ['Eigenschaften und Adverbien', `dangerous | gefährlich
safe | sicher [ohne Gefahr]
sure | sicher [gewiss]
famous | berühmt
strange | seltsam; merkwürdig
strong | stark
weak | schwach
rich | reich
poor | arm
empty | leer
full | voll
heavy | schwer [Gewicht]
dark | dunkel
beautiful | schön
ugly | hässlich
careful | vorsichtig; sorgfältig
brave | mutig
proud | stolz
friendly | freundlich
polite | höflich
rude | unhöflich; frech
important | wichtig
different | verschieden; anders
ready | fertig; bereit
suddenly | plötzlich
finally | schließlich; endlich
almost | fast; beinahe
already | schon; bereits
still | immer noch; noch
soon | bald
later | später`],
    ['Ausdrücke', `once | einmal
twice | zweimal
every day | jeden Tag
at the weekend | am Wochenende
in the afternoon | am Nachmittag
last week | letzte Woche; vorige Woche
next year | nächstes Jahr
at first | zuerst; anfangs
in the end | am Ende; schließlich
by the way | übrigens
of course | natürlich; selbstverständlich
at home | zu Hause
on time | pünktlich
What's the matter? | Was ist los?`],
  ],
  7: [
    ['Hobbys und Workshops', `workshop | der Workshop
course | der Kurs
(to) take part (in) | teilnehmen (an)
(to) join | beitreten; mitmachen
member | das Mitglied
(to) organise / (to) organize | organisieren
event | die Veranstaltung; das Ereignis
skill | die Fähigkeit; das Können
talent | das Talent
(to) improve | verbessern
(to) create | erschaffen; gestalten; erstellen
(to) design | entwerfen; gestalten
photography | die Fotografie
stage | die Bühne
audience | das Publikum
(to) perform | auftreten; aufführen
performance | die Aufführung; die Vorstellung
(to) rehearse | proben
instrument | das Instrument
(to) record | aufnehmen [Ton, Video]
volunteer | der Freiwillige; die Freiwillige
experience | die Erfahrung; das Erlebnis
(to) be interested in | sich interessieren für
(to) be good at | gut sein in`],
    ['Landschaft und Umwelt', `landscape | die Landschaft
valley | das Tal
cliff | die Klippe
castle | die Burg; das Schloss
waterfall | der Wasserfall
path | der Pfad; der Weg
(to) hike | wandern
national park | der Nationalpark
peak | der Gipfel
rock | der Felsen; der Stein
cave | die Höhle
stream | der Bach
wildlife | die Tierwelt; die wild lebenden Tiere
environment | die Umwelt
(to) protect | schützen
(to) pollute | verschmutzen
pollution | die Umweltverschmutzung; die Verschmutzung
rubbish | der Müll; der Abfall
(to) recycle | recyceln; wiederverwerten
nature | die Natur
view | die Aussicht; der Blick
coal | die Kohle
mine | das Bergwerk; die Mine
dragon | der Drache
flag | die Flagge; die Fahne
language | die Sprache
bilingual | zweisprachig
sign | das Schild; das Zeichen
local | örtlich; einheimisch`],
    ['Geschichte und Reisen', `century | das Jahrhundert
past | die Vergangenheit
future | die Zukunft
king | der König
queen | die Königin
war | der Krieg
peace | der Frieden
(to) fight | kämpfen
soldier | der Soldat; die Soldatin
(to) emigrate | auswandern
famine | die Hungersnot
poverty | die Armut
legend | die Legende; die Sage
saint | der Heilige; die Heilige
monk | der Mönch
ruin | die Ruine
(to) explore | erkunden; erforschen
sight | die Sehenswürdigkeit
guided tour | die Führung
harbour | der Hafen
border | die Grenze
capital | die Hauptstadt
population | die Bevölkerung; die Einwohnerzahl
independent | unabhängig
tradition | die Tradition
traditional | traditionell
luck | das Glück [Zufall]`],
    ['Großbritannien und Irland', `the United Kingdom | das Vereinigte Königreich
Great Britain | Großbritannien
Scotland | Schottland
Northern Ireland | Nordirland
Ireland | Irland
Welsh | walisisch; Walisisch
Scottish | schottisch
Irish | irisch; Irisch
British | britisch
society | die Gesellschaft
culture | die Kultur
community | die Gemeinschaft; die Gemeinde
government | die Regierung
parliament | das Parlament
(to) vote | wählen; abstimmen
election | die Wahl
law | das Gesetz
(to) respect | respektieren; achten
(to) accept | akzeptieren; annehmen
prejudice | das Vorurteil
religion | die Religion
(to) be proud of | stolz sein auf
background | der Hintergrund; die Herkunft
immigrant | der Einwanderer; die Einwanderin
(to) belong (to) | gehören (zu)`],
    ['Medien und Bilder', `picture | das Bild
(to) take a photo | ein Foto machen
screen | der Bildschirm
advert / advertisement | die Werbung; die Anzeige
poster | das Plakat; das Poster
headline | die Schlagzeile
article | der Artikel [Zeitung]
news | die Nachrichten
newspaper | die Zeitung
magazine | die Zeitschrift
(to) post | posten; veröffentlichen
(to) share | teilen
(to) download | herunterladen
message | die Nachricht
(to) influence | beeinflussen
(to) describe | beschreiben
foreground | der Vordergrund
in the background | im Hintergrund
fake | gefälscht; falsch
true | wahr
(to) believe | glauben
opinion | die Meinung`],
    ['Gastfamilie und Alltag', `host family | die Gastfamilie
exchange | der Austausch
exchange student | der Austauschschüler; die Austauschschülerin
(to) get on (well) with | (gut) auskommen mit
(to) introduce | vorstellen
(to) miss | vermissen; verpassen
(to) be homesick | Heimweh haben
rule | die Regel
(to) be allowed to | dürfen
(to) have to | müssen
housework | die Hausarbeit
(to) do the washing-up | abwaschen; abspülen
(to) do the shopping | einkaufen; die Einkäufe erledigen
(to) borrow | (sich) ausleihen; (sich) leihen
(to) lend | (ver)leihen [an jemanden]
(to) offer | anbieten
(to) apologise / (to) apologize | sich entschuldigen
(to) thank | danken; sich bedanken
misunderstanding | das Missverständnis
manners | die Manieren; das Benehmen
custom | der Brauch
meal | die Mahlzeit; das Essen
(to) taste | schmecken; probieren`],
    ['Meinungen und Gespräche', `in my opinion | meiner Meinung nach
I agree | ich stimme zu
I disagree | ich stimme nicht zu; ich bin anderer Meinung
on the one hand | einerseits
on the other hand | andererseits
(to) argue | argumentieren; (sich) streiten
reason | der Grund
advantage | der Vorteil
disadvantage | der Nachteil
(to) suggest | vorschlagen
suggestion | der Vorschlag
(to) compare | vergleichen
(to) prefer | bevorzugen; lieber mögen
What do you mean? | Was meinst du?
(to) recommend | empfehlen
(to) complain | (sich) beschweren`],
    ['Wichtige Verben 7', `(to) achieve | erreichen; schaffen
(to) avoid | vermeiden
(to) depend on | abhängen von
(to) develop | entwickeln
(to) discover | entdecken
(to) disappear | verschwinden
(to) happen | passieren; geschehen
(to) invent | erfinden
(to) notice | bemerken
(to) realise / (to) realize | erkennen; begreifen; bemerken
(to) refuse | ablehnen; (sich) weigern
(to) solve | lösen
(to) succeed | Erfolg haben
(to) surprise | überraschen
(to) warn | warnen
(to) worry | (sich) Sorgen machen
(to) manage | schaffen; leiten`],
    ['Eigenschaften 7', `ancient | uralt; antik
awful | furchtbar; schrecklich
brilliant | großartig; genial
confident | selbstbewusst; zuversichtlich
disappointed | enttäuscht
embarrassed | verlegen; peinlich berührt
excited | aufgeregt; begeistert
exhausted | erschöpft
nervous | nervös
relaxed | entspannt
unfair | ungerecht; unfair
unusual | ungewöhnlich
wonderful | wunderbar
probably | wahrscheinlich
especially | besonders
at least | mindestens; wenigstens
instead | stattdessen`],
  ],
};
// Unregelmäßige Verben: Grundform | simple past | past participle | deutsch
const IRR = {
  5: `be | was / were | been | sein
have | had | had | haben
go | went | gone | gehen
do | did | done | tun; machen
see | saw | seen | sehen
come | came | come | kommen
get | got | got | bekommen
eat | ate | eaten | essen
drink | drank | drunk | trinken
run | ran | run | rennen
swim | swam | swum | schwimmen
sing | sang | sung | singen
write | wrote | written | schreiben
read | read | read | lesen
buy | bought | bought | kaufen
make | made | made | machen; herstellen
give | gave | given | geben
take | took | taken | nehmen
sit | sat | sat | sitzen
sleep | slept | slept | schlafen`,
  6: `begin | began | begun | beginnen
bring | brought | brought | bringen
catch | caught | caught | fangen
choose | chose | chosen | wählen
fall | fell | fallen | fallen
feel | felt | felt | fühlen
find | found | found | finden
fly | flew | flown | fliegen
forget | forgot | forgotten | vergessen
hear | heard | heard | hören
keep | kept | kept | behalten
know | knew | known | wissen; kennen
leave | left | left | verlassen; abfahren
lose | lost | lost | verlieren
meet | met | met | treffen
pay | paid | paid | bezahlen
ride | rode | ridden | reiten; fahren [Rad]
say | said | said | sagen
sell | sold | sold | verkaufen
send | sent | sent | schicken
speak | spoke | spoken | sprechen
stand | stood | stood | stehen
tell | told | told | erzählen
think | thought | thought | denken
throw | threw | thrown | werfen
wear | wore | worn | tragen [Kleidung]
win | won | won | gewinnen
break | broke | broken | brechen
drive | drove | driven | fahren [Auto]
teach | taught | taught | unterrichten; lehren
cost | cost | cost | kosten
cut | cut | cut | schneiden
show | showed | shown | zeigen
ring | rang | rung | klingeln; läuten
feed | fed | fed | füttern
fight | fought | fought | kämpfen; (sich) streiten
dream | dreamt / dreamed | dreamt / dreamed | träumen`,
  7: `become | became | become | werden
bite | bit | bitten | beißen
blow | blew | blown | blasen; wehen
build | built | built | bauen
burn | burnt / burned | burnt / burned | brennen; verbrennen
dig | dug | dug | graben
draw | drew | drawn | zeichnen
grow | grew | grown | wachsen
hang | hung | hung | hängen
hide | hid | hidden | verstecken
hit | hit | hit | schlagen; treffen
hold | held | held | halten
hurt | hurt | hurt | verletzen; wehtun
lead | led | led | führen
learn | learnt / learned | learnt / learned | lernen
lend | lent | lent | leihen
let | let | let | lassen
lie | lay | lain | liegen
mean | meant | meant | bedeuten; meinen
put | put | put | legen; stellen
rise | rose | risen | steigen; aufgehen [Sonne]
shake | shook | shaken | schütteln
shine | shone | shone | scheinen
shoot | shot | shot | schießen
shut | shut | shut | schließen
sink | sank | sunk | sinken
spend | spent | spent | ausgeben; verbringen
steal | stole | stolen | stehlen
understand | understood | understood | verstehen
wake | woke | woken | aufwachen; wecken
forgive | forgave | forgiven | vergeben; verzeihen
freeze | froze | frozen | frieren; gefrieren
beat | beat | beaten | schlagen; besiegen
bet | bet | bet | wetten
deal | dealt | dealt | sich befassen (mit); umgehen (mit) [deal with]
fit | fit / fitted | fit / fitted | passen
smell | smelt / smelled | smelt / smelled | riechen; duften
spell | spelt / spelled | spelt / spelled | buchstabieren`,
};
const GR = [['gs', 'Klasse 3/4'], ['5', 'Klasse 5'], ['6', 'Klasse 6'], ['7', 'Klasse 7'], ['own', 'Eigene Wörter']];
const GN = Object.fromEntries(GR);
const LVS = [
  { n: 'Leicht', d: 'Englisch → Deutsch. Der Anfangsbuchstabe steht dabei, kleine Tippfehler zählen als richtig.', dirs: { ed: 1 }, tries: 2, auto: true, typoOk: true },
  { n: 'Mittel', d: 'Beide Richtungen. Hilfe auf Knopfdruck, zwei Versuche.', dirs: { ed: .55, de: .45 }, tries: 2, help: true },
  { n: 'Schwer', d: 'Meist Deutsch → Englisch, dazu unregelmäßige Verben. Ein Versuch, nur bei Tippfehlern ein zweiter.', dirs: { ed: .3, de: .5, v: .2 }, tries: 1, help: true },
  { n: 'Profi', d: 'Deutsch → Englisch und alle drei Verbformen. Keine Hilfe, Tippfehler zählen als Fehler.', dirs: { de: .7, v: .3 }, tries: 1, strict: true },
];
// Abstand bis zur nächsten Abfrage, gezählt in Karten, je Fach des Karteikastens (1–5)
const GAP = [2, 5, 12, 30, 80];

/* ---------- Speicher ---------- */
const KEY = 'englisch-vokabeln.v1';
let V = {};
try { V = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { V = {}; }
V.days = V.days || {}; V.lv = V.lv || 2; V.gr = V.gr || { gs: 1, 5: 1, 6: 1, 7: 1, own: 1 }; V.it = V.it || {}; V.step = V.step || 0; V.own = V.own || []; V.tot = V.tot || { c: 0, a: 0 }; V.only = !!V.only;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(V)); localStorage.setItem('lernpfad7.sum.vokabeln', JSON.stringify(vsum())); window.LPSich && LPSich.geaendert(); } catch (e) { /* ohne Speicher weiter */ } };
const dayKey = (t = new Date()) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
// Stand je Klassenstufe: Wörter gesehen, sitzen (Fach 4 oder 5), Fehlerwörter
function vstat() {
  if (!W.length) build();
  const by = {};
  for (const w of W) {
    const g = by[w.g] = by[w.g] || { n: 0, seen: 0, sitzt: 0, bad: 0 };
    const rs = (w.kind === 'v' ? ['v'] : ['ed', 'de']).map(d => V.it[w.id + '>' + d]).filter(Boolean);
    g.n++; if (rs.length) g.seen++; if (rs.some(r => r.b >= 3)) g.sitzt++; if (rs.some(r => r.bad)) g.bad++;
  }
  return by;
}
const vsum = () => ({ at: Date.now(), tot: V.tot, days: V.days, gr: vstat() });

/* ---------- Wörter aufbereiten ---------- */
const expand = s => { const m = s.match(/\(([^()]*)\)/); if (!m) return [s]; const a = s.slice(0, m.index), b = s.slice(m.index + m[0].length); return [...expand(a + m[1] + b), ...expand(a + b)]; };
const clean = s => String(s).replace(/\[[^\]]*\]/g, ' ');
const nEn = s => L.normE(clean(s).replace(/[-/]/g, ' ')).replace(/\b(sb|sth)\b/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(to|a|an|the) /, '');
const nDe = s => clean(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[.,!?;:"“”„'’()\-]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^(der|die|das|ein|eine|einen) /, '');
const uniq = a => [...new Set(a.filter(Boolean))];
const enAlt = w => w.en.split(/\s+\/\s+/);
const deAlt = w => w.de.split(';').map(s => s.trim()).filter(Boolean);
const enV = w => w._en || (w._en = uniq(enAlt(w).flatMap(expand).map(nEn)));
const deV = w => w._de || (w._de = uniq(deAlt(w).flatMap(expand).map(nDe)));
const lev = (a, b) => { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; };
const near = (x, ts) => { const xs = x.replace(/ /g, ''); return ts.some(t => { const s = t.replace(/ /g, ''); return s.length >= 4 && lev(xs, s) <= (s.length >= 10 ? 2 : 1); }); };

// Beispielsätze: englisches Wort → Satz
const BSP = new Map();
for (const l of String(LP.VOKBSP || '').split('\n')) { const i = l.indexOf(' | '); if (i > 0) BSP.set(l.slice(0, i).trim(), l.slice(i + 3).trim()); }

let W = [], enIdx, deIdx;
function build() {
  W = [];
  for (const [g, topics] of Object.entries(VOK)) for (const [topic, txt] of topics) for (const line of txt.split('\n')) {
    const p = line.split('|').map(s => s.trim());
    if (p.length >= 2 && p[0] && p[1]) W.push({ id: g + ':' + p[0] + '=' + p[1].split(';')[0], g, topic, en: p[0], de: p[1], ex: BSP.get(p[0]) || p[2] || '', kind: 'w' });
  }
  for (const [g, txt] of Object.entries(IRR)) for (const line of txt.split('\n')) {
    const p = line.split('|').map(s => s.trim());
    if (p.length === 4) W.push({ id: 'v:' + p[0], g, topic: 'Unregelmäßige Verben', en: p.slice(0, 3).join(' – '), de: p[3], kind: 'v', slots: p.slice(0, 3).map(s => s.split(/\s*\/\s*/).map(t => t.toLowerCase())) });
  }
  V.own.forEach(o => W.push({ id: 'o:' + o.en + '=' + o.de, g: 'own', topic: o.topic || 'Eigene Wörter', en: o.en, de: o.de, ex: o.ex || '', kind: 'w' }));
  // Gleichbedeutende Wörter gelten auch (groß → big oder tall)
  enIdx = new Map(); deIdx = new Map();
  const add = (m, k, v) => { if (!m.has(k)) m.set(k, new Set()); m.get(k).add(v); };
  for (const w of W) if (w.kind === 'w') for (const e of enV(w)) for (const d of deV(w)) { add(enIdx, e, d); add(deIdx, d, e); }
  poolC = null;
}

/* ---------- Prüfen ---------- */
const artOf = s => (clean(s).trim().match(/^(der|die|das) /i) || [])[1];
function judge(it, raw) {
  const w = it.w, lv = LVS[V.lv - 1];
  if (it.dir === 'v') {
    let t = raw.toLowerCase().replace(/[’‘]/g, "'").replace(/[,;–—-]/g, ' ').replace(/\s*\/\s*/g, '/').trim().split(/\s+/).filter(Boolean);
    if (t[0] === 'to') t = t.slice(1);
    if (!t.length) return { empty: true };
    if (t.length !== 3) return { msg: 'Schreib alle drei Formen nacheinander, z. B. go – went – gone.' };
    const bad = w.slots.map((alts, i) => !t[i].split('/').every(x => alts.includes(x)));
    if (!bad.some(Boolean)) return { ok: true };
    if (w.slots.every((alts, i) => !bad[i] || near(t[i], alts))) return { almost: true };
    const nm = ['Grundform', 'simple past', 'past participle'];
    return { ok: false, note: 'Nicht richtig: ' + nm.filter((_, i) => bad[i]).join(', ') + '.' };
  }
  const isDe = it.dir === 'ed', x = isDe ? nDe(raw) : nEn(raw);
  if (!x) return { empty: true };
  const tg = isDe ? deV(w) : enV(w);
  if (tg.includes(x)) {
    if (!isDe) return { ok: true };
    const m = deAlt(w).find(d => expand(d).map(nDe).includes(x)) || '', a = artOf(m), ra = artOf(raw);
    if (a && ra && a.toLowerCase() !== ra.toLowerCase()) return { ok: true, note: `Das Wort stimmt, der Artikel heißt aber „${a}“.` };
    if (a && !ra && V.lv > 1) return { ok: true, note: `Mit Artikel: ${clean(m).trim()}` };
    return { ok: true };
  }
  const syn = isDe ? enV(w).some(e => (enIdx.get(e) || new Set()).has(x)) : deV(w).some(d => (deIdx.get(d) || new Set()).has(x));
  if (syn) return { ok: true, note: `Auch richtig. Gesucht war hier: ${isDe ? clean(w.de).trim() : clean(w.en).trim()}` };
  if (near(x, tg)) return lv.typoOk ? { ok: true, typo: true } : { almost: true };
  return { ok: false };
}

/* ---------- Auswahl der nächsten Karte (Karteikasten) ---------- */
let poolC = null, hist = [];
function pool() {
  if (poolC) return poolC;
  const dirs = LVS[V.lv - 1].dirs, out = [];
  for (const w of W) {
    if (!V.gr[w.g]) continue;
    if (w.kind === 'v') { if (dirs.v) out.push({ k: w.id + '>v', w, dir: 'v' }); continue; }
    for (const d of ['ed', 'de']) if (dirs[d]) out.push({ k: w.id + '>' + d, w, dir: d });
  }
  return (poolC = out);
}
const R = k => V.it[k];
const isBad = it => R(it.k) && R(it.k).bad;
const over = it => (V.step - R(it.k).t) / GAP[R(it.k).b];
const maxBy = (a, f) => a.reduce((b, x) => (f(x) > f(b) ? x : b));
function fresh(P, okR) {
  const dirs = LVS[V.lv - 1].dirs, nu = P.filter(it => !R(it.k) && okR(it));
  if (!nu.length) return null;
  const ds = Object.keys(dirs).filter(d => nu.some(it => it.dir === d));
  let r = Math.random() * ds.reduce((s, d) => s + dirs[d], 0), dir = ds[0];
  for (const d of ds) { r -= dirs[d]; if (r <= 0) { dir = d; break; } }
  const nd = nu.filter(it => it.dir === dir);
  // Klasse 7 und eigene Wörter etwas häufiger, frühere Klassen laufend dazwischen
  const gw = { gs: 1, 5: 1, 6: 1, 7: 2, own: 3 }, gs = [...new Set(nd.map(it => it.w.g))];
  let q = Math.random() * gs.reduce((s, g) => s + gw[g], 0), g = gs[0];
  for (const x of gs) { q -= gw[x]; if (q <= 0) { g = x; break; } }
  return L.pick(nd.filter(it => it.w.g === g));
}
function pickNext() {
  const P = pool();
  if (!P.length) return null;
  const recent = hist.slice(-3), okR = it => !recent.includes(it.w.id) && !recent.includes(it.w.en);
  if (V.only) {
    const B = P.filter(isBad); if (!B.length) return null;
    const c = B.filter(okR);
    return maxBy(c.length ? c : B, over);
  }
  // Etwa 4 von 10 Karten sind Fehlerwörter, 3 von 10 fällige Wiederholungen, der Rest neue Wörter. Bei 8 und mehr offenen Fehlern kommen kaum neue Wörter dazu.
  const seen = P.filter(it => R(it.k) && okR(it)), bad = P.filter(isBad), due = seen.filter(it => over(it) >= 1);
  const badDue = due.filter(isBad), oldDue = due.filter(it => !isBad(it)), r = Math.random(), many = bad.length >= 8;
  if (badDue.length && r < (many ? .55 : .4)) return maxBy(badDue, over);
  if (oldDue.length && r < (many ? .9 : .7)) return maxBy(oldDue, it => (5 - R(it.k).b) * 3 + over(it));
  return fresh(P, okR) || (due.length ? maxBy(due, over) : seen.length ? maxBy(seen, it => V.step - R(it.k).t) : L.pick(P));
}
function record(it, res) {
  const r = V.it[it.k] = V.it[it.k] || { b: 0, t: 0, n: 0, w: 0, s: 0 };
  r.n++; r.t = V.step;
  if (res === 'bad') { r.b = 0; r.w++; r.s = 0; r.bad = 1; }
  else if (res === 'ok') { r.b = Math.min(4, r.b + 1); r.s++; if (r.s >= 2) delete r.bad; }
  V.tot.a++; if (res !== 'bad') V.tot.c++;
  const dk = dayKey(), dd = V.days[dk] = V.days[dk] || { a: 0, c: 0 }; dd.a++; if (res !== 'bad') dd.c++;
  const old = dayKey(new Date(Date.now() - 90 * 864e5)); for (const k of Object.keys(V.days)) if (k < old) delete V.days[k];
  save();
}

/* ---------- Ansicht ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const show = s => esc(s).replace(/\[([^\]]+)\]/g, '<small class="vk-ctx">($1)</small>');
const enSay = w => (w.kind === 'v' ? w.slots.map(a => a[0]).join(', ') : clean(enAlt(w)[0]).replace(/[()]/g, ''));
const solTxt = it => (it.dir === 'ed' ? it.w.de : it.w.en);
const firstOf = it => (it.dir === 'v' ? it.w.slots.map(a => a[0]) : [it.dir === 'ed' ? clean(deAlt(it.w)[0]).trim().replace(/^(der|die|das) /i, '') : expand(enAlt(it.w)[0]).pop().trim().replace(/^to /, '')]);
const helpTxt = it => firstOf(it).map(s => s.split(' ').map(p => p[0] + ' _'.repeat(Math.max(0, p.length - 1))).join('   ')).join('  –  ');
// Beispielsatz mit hervorgehobenem Wort (gap: Wort durch Lücke ersetzen; null, wenn das Wort im Satz nicht zu finden ist)
const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// Suchmuster je Wort: Formen von be, unregelmäßige Formen aus IRR, sonst Wortstamm mit Endung; * steht für eingeschobene Wörter (sb, sth, …)
let IRRF = null;
const irrForms = t => {
  if (!IRRF) { IRRF = new Map(); for (const txt of Object.values(IRR)) for (const l of txt.split('\n')) { const p = l.split('|').map(x => x.trim()); if (p.length === 4) { const f = uniq(p.slice(0, 3).flatMap(x => x.split(/\s*\/\s*/)).map(x => x.toLowerCase())); IRRF.set(f[0], f); } } }
  return IRRF.get(t.toLowerCase()) || [];
};
const wordRe = t => {
  const tl = t.toLowerCase();
  if (tl === 'be') return "(?:\\b(?:be|am|is|are|was|were|been|being|isn't|aren't|wasn't|weren't)\\b|'(?:m|s|re)\\b)";
  if (tl === 'not') return "(?:\\bnot\\b|\\b\\w*n't\\b)";
  const stem = t.length > 3 ? t.replace(/(e|y)$/, '') : t;
  return '\\b(?:' + [...irrForms(t).map(reEsc), reEsc(stem) + '[a-z]*'].join('|') + ')\\b';
};
const FILL = n => `((?:\\s+[\\w'’,]+){0,${n}}?\\s+)`;
function exMark(w, gap) {
  const s = w.ex; if (!s) return null;
  const heads = uniq(enAlt(w).flatMap(expand).map(x => clean(x).replace(/\b(sb|sth|oneself|one's)\b|\.\.\.|…/g, ' * ').replace(/[\/?!.,]/g, ' ').replace(/^\s*to\s+/, '').replace(/\s+/g, ' ').replace(/^(\* )+|( \*)+$/g, '').trim())).flatMap(h => (/^be \S/.test(h) ? [h, h.slice(3)] : [h])).filter(h => h && h !== '*').sort((a, b) => b.length - a.length);
  for (const h of heads) {
    const tk = h.split(' ').reduce((a, t) => (t === '*' && a[a.length - 1] === '*' ? a : [...a, t]), []);
    const kinds = []; let re = '', nw = 0;
    tk.forEach((t, i) => {
      if (t === '*') return;
      if (nw++) { re += tk[i - 1] === '*' ? FILL(8) : nw === 2 ? FILL(3) : '(\\s+)'; kinds.push(0); }
      re += '(' + wordRe(t) + ')'; kinds.push(1);
    });
    const m = s.match(new RegExp(re, 'i')); if (!m) continue;
    // Abschnitte: 1 = Wort der Vokabel, 0 = Zwischenraum oder eingeschobene Wörter; reine Leerzeichen zwischen zwei Vokabelwörtern gehören zur Vokabel
    const seg = kinds.map((k, i) => ({ k, t: m[i + 1] || '' }));
    seg.forEach((x, i) => { if (!x.k && /^\s+$/.test(x.t) && seg[i - 1] && seg[i - 1].k && seg[i + 1] && seg[i + 1].k) x.k = 1; });
    let html = '', run = '';
    const flush = () => { if (run) html += gap ? '<span class="gap">______</span>' : '<b>' + esc(run) + '</b>'; run = ''; };
    for (const x of seg) { if (x.k) run += x.t; else { flush(); html += esc(x.t); } }
    flush();
    return esc(s.slice(0, m.index)) + html + esc(s.slice(m.index + m[0].length));
  }
  return gap ? null : esc(s);
}
let ses = { c: 0, a: 0, run: 0, best: 0 }, cur = null, st = {};

function viewVok(main) {
  build();
  main.innerHTML = `<section class="band mhead"><div class="wrap"><p class="crumb"><a href="#start">Lernpfad</a></p><h1>Vokabeltrainer</h1>
    <p class="ks">Englisch ↔ Deutsch, so lange du willst. Wörter aus Klasse 3/4 bis 7 laufen gemischt; was du nicht weißt, kommt nach wenigen Karten wieder, bis es zweimal hintereinander sitzt.</p></div></section>
    <div class="wrap narrow">
      <div class="vk-set">
        <div class="seg vk-seg" role="group" aria-label="Schwierigkeit">${LVS.map((l, i) => `<button data-lv="${i + 1}" class="${V.lv === i + 1 ? 'on' : ''}">${'★'.repeat(i + 1)} ${l.n}</button>`).join('')}</div>
        <p class="note vk-lvd">${LVS[V.lv - 1].d}</p>
        <div class="vk-gr">${GR.map(([g, t]) => `<label class="chk"><input type="checkbox" data-g="${g}" ${V.gr[g] ? 'checked' : ''}> ${t}</label>`).join('')}</div>
      </div>
      <div id="vk-card"></div>
      <div id="vk-stat"></div>
      <details class="vk-own"${V.own.length ? '' : ' open'}><summary><b>Eigene Wörter</b> (z. B. aus dem Schulbuch): <span id="vk-on">${V.own.length}</span></summary>
        <p class="note">Eine Zeile je Wort: <code>englisch = deutsch</code> (auch mit Tabulator oder | getrennt, also direkt aus einer Tabelle kopierbar). Mehrere deutsche Bedeutungen mit „;“ trennen. Ein Beispielsatz kommt dahinter: <code>englisch = deutsch | Beispielsatz</code>. Eine Zeile <code># Unit 1</code> setzt eine Überschrift für die folgenden Wörter. Die Wörter bleiben nur in diesem Browser und werden nirgends hochgeladen.</p>
        <textarea id="vk-ta" rows="6" spellcheck="false" placeholder="# Unit 1&#10;workshop = der Workshop | We had a great workshop.&#10;(to) rehearse = proben"></textarea>
        <div class="btns"><button class="b pri" id="vk-add">Wörter übernehmen</button><label class="b vk-file">Textdatei laden<input type="file" id="vk-fi" accept=".txt,.csv,.tsv,text/plain" hidden></label><button class="b" id="vk-del">Eigene Wörter löschen</button></div>
        <p class="note" id="vk-om"></p>
      </details>
      <p class="note">Der Fortschritt wird nur in diesem Browser gespeichert. <button class="lnk" id="vk-reset">Fortschritt im Vokabeltrainer zurücksetzen</button></p>
    </div>`;
  const set = () => { poolC = null; save(); hist = []; next(); };
  main.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { V.lv = +b.dataset.lv; main.querySelectorAll('[data-lv]').forEach(x => x.classList.toggle('on', x === b)); main.querySelector('.vk-lvd').textContent = LVS[V.lv - 1].d; set(); });
  main.querySelectorAll('[data-g]').forEach(c => c.onchange = () => { V.gr[c.dataset.g] = c.checked ? 1 : 0; set(); });
  const om = main.querySelector('#vk-om');
  const addTxt = txt => {
    let topic = '', n = 0, nx = 0, skip = 0;
    for (let line of String(txt).replace(/^﻿/, '').split(/\r?\n/)) {
      line = line.trim(); if (!line) continue;
      if (line[0] === '#') { topic = line.replace(/^#+\s*/, ''); continue; }
      const m = line.match(/^(.+?)\s*(?:\t|=|\|)\s*(.+)$/);
      if (!m) { skip++; continue; }
      const en = m[1].trim(), rest = m[2].split(/\t|\s*\|\s*/), de = rest[0].trim(), ex = (rest[1] || '').trim();
      const o0 = V.own.find(o => o.en === en && o.de === de);
      if (o0) { if (ex && o0.ex !== ex) { o0.ex = ex; nx++; } continue; }
      V.own.push(ex ? { en, de, topic: topic || 'Eigene Wörter', ex } : { en, de, topic: topic || 'Eigene Wörter' }); n++;
    }
    V.gr.own = 1; save(); build(); main.querySelector('[data-g=own]').checked = true;
    main.querySelector('#vk-on').textContent = V.own.length;
    om.textContent = `${n} Wörter übernommen.${nx ? ` Bei ${nx} vorhandenen Wörtern den Beispielsatz ergänzt.` : ''}${skip ? ` ${skip} ${skip === 1 ? 'Zeile' : 'Zeilen'} ohne „=“ oder Tabulator übersprungen.` : ''}`;
    hist = []; next();
  };
  main.querySelector('#vk-add').onclick = () => { const ta = main.querySelector('#vk-ta'); addTxt(ta.value); ta.value = ''; };
  main.querySelector('#vk-fi').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => addTxt(r.result); r.readAsText(f, 'utf-8'); e.target.value = ''; };
  main.querySelector('#vk-del').onclick = () => {
    if (!V.own.length || !confirm(`Alle ${V.own.length} eigenen Wörter löschen?`)) return;
    V.own = []; Object.keys(V.it).forEach(k => { if (k.startsWith('o:')) delete V.it[k]; }); save(); build();
    main.querySelector('#vk-on').textContent = 0; om.textContent = 'Eigene Wörter gelöscht.'; hist = []; next();
  };
  main.querySelector('#vk-reset').onclick = () => { if (!confirm('Karteikasten und Fehlerwörter im Vokabeltrainer zurücksetzen? Eigene Wörter bleiben.')) return; V.it = {}; V.step = 0; V.tot = { c: 0, a: 0 }; V.only = false; save(); ses = { c: 0, a: 0, run: 0, best: 0 }; hist = []; next(); };
  next();
}

function next() {
  cur = pickNext();
  if (cur) { V.step++; hist.push(cur.w.id, cur.w.en); hist = hist.slice(-8); save(); }
  st = { tries: 0, help: LVS[V.lv - 1].auto, used: false, done: false, copy: false };
  drawCard(); drawStat();
}
const DIRL = { ed: 'Englisch → Deutsch', de: 'Deutsch → Englisch', v: 'Unregelmäßiges Verb' };
const ASK = { ed: 'Was heißt das auf Deutsch?', de: 'Was heißt das auf Englisch?', v: 'Schreib die drei Formen: Grundform, simple past, past participle.' };
function drawCard() {
  const host = document.getElementById('vk-card'); if (!host) return;
  if (!cur) {
    host.innerHTML = `<div class="paper done"><p class="big">${V.only ? 'Keine Fehlerwörter' : 'Keine Wörter ausgewählt'}</p><p>${V.only ? 'Alle Fehlerwörter sitzen gerade. Weiter mit allen Wörtern?' : 'Wähle oben mindestens eine Klassenstufe aus.'}</p>${V.only ? '<div class="btns"><button class="b pri" id="vk-all">Alle Wörter üben</button></div>' : ''}</div>`;
    const a = host.querySelector('#vk-all'); if (a) a.onclick = () => { V.only = false; save(); next(); };
    return;
  }
  const it = cur, w = it.w, lv = LVS[V.lv - 1], r = R(it.k), enQ = it.dir === 'ed';
  const exGap = w.kind === 'w' ? exMark(w, true) : null, spkEx = L.CAN_SPEAK ? ' <button class="b vk-spk vk-exspk" title="Satz anhören" aria-label="Satz anhören">🔊</button>' : '';
  host.innerHTML = `<div class="paper vk">
    <div class="tmeta"><span>${DIRL[it.dir]}</span><span class="tag">${GN[w.g]} · ${esc(w.topic)}</span>${r && r.bad ? '<span class="tag vk-bad">Fehlerwort</span>' : ''}<span class="lv" title="Fach im Karteikasten">${r ? 'Fach ' + (r.b + 1) : 'neu'}</span></div>
    <p class="vk-ask">${ASK[it.dir]}</p>
    <p class="vk-word" lang="${enQ ? 'en' : 'de'}">${show(enQ ? w.en : w.de)}${enQ && L.CAN_SPEAK ? ' <button class="b vk-spk" id="vk-ear" title="Anhören" aria-label="Anhören">🔊</button>' : ''}</p>
    ${enQ && w.ex ? `<p class="vk-ex" lang="en"><span>${exMark(w)}</span>${spkEx}</p>` : ''}
    <p class="hint vk-help"${st.help ? '' : ' hidden'}>${esc(helpTxt(it))}</p>
    ${it.dir === 'de' && exGap ? `<p class="vk-ex vk-help" lang="en"${st.help ? '' : ' hidden'}><span>${exGap}</span></p>` : ''}
    <div class="fields"><label class="fld wide"><span class="fl">${it.dir === 'ed' ? 'Deutsch' : 'Englisch'}</span><span class="iw"><input id="vk-in" lang="${enQ ? 'de' : 'en'}" autocomplete="off" autocapitalize="off" spellcheck="false"${it.dir === 'v' ? ' placeholder="Grundform – simple past – past participle"' : ''}></span></label></div>
    <div class="fb" aria-live="polite"></div>
    <div class="sol vk-sol" hidden><b>Richtig ist:</b> <span class="vk-solt">${show(solTxt(it))}</span>
      <label class="fld wide vk-cpl"><span class="fl">Schreib es einmal richtig ab (Enter):</span><span class="iw"><input id="vk-cp" autocomplete="off" autocapitalize="off" spellcheck="false"></span></label></div>
    ${it.dir === 'de' && w.ex ? `<p class="vk-ex vk-exsol" lang="en" hidden><span>${exMark(w)}</span>${spkEx}</p>` : ''}
    <div class="btns"><button class="b pri" id="vk-go">Prüfen</button>${lv.help ? '<button class="b" id="vk-hlp">Hilfe</button>' : ''}<button class="b" id="vk-skip">Weiß ich nicht</button>${L.CAN_SPEAK ? '<button class="b" id="vk-say" hidden>Anhören</button>' : ''}</div>
  </div>`;
  const $ = s => host.querySelector(s), inp = $('#vk-in');
  const fb = (t, c) => { const e = $('.fb'); e.className = 'fb ' + c; e.innerHTML = LP.fbHtml(t); };
  const finish = res => {
    st.done = true; record(it, res);
    ses.a++; if (res !== 'bad') { ses.c++; ses.run++; ses.best = Math.max(ses.best, ses.run); } else ses.run = 0;
    inp.readOnly = true; $('#vk-go').textContent = 'Weiter'; const s = $('#vk-say'); if (s) s.hidden = false;
    const h = $('#vk-hlp'); if (h) h.hidden = true; $('#vk-skip').hidden = true;
    const xs = $('.vk-exsol'); if (xs) xs.hidden = false;
    if (res === 'bad') { st.copy = true; $('.vk-sol').hidden = false; $('#vk-go').textContent = 'Abschrift prüfen'; $('#vk-cp').focus(); }
    drawStat();
  };
  const check = () => {
    if (st.done) { if (st.copy) return copyCheck(); return next(); }
    const j = judge(it, inp.value);
    if (j.empty) { fb('Bitte schreib eine Antwort hin.', 'neu'); return; }
    if (j.msg) { fb(j.msg, 'neu'); return; }
    st.tries++;
    if (j.ok) {
      inp.classList.add('good'); inp.classList.remove('bad');
      const clean1 = st.tries === 1 && !st.used && !j.typo;
      fb((st.tries === 1 ? '✓ Richtig!' : '✓ Richtig, im 2. Versuch.') + (j.typo ? ` Achte auf die Schreibweise: <b>${show(solTxt(it))}</b>` : '') + (j.note ? ` <span class="vk-note">${show(j.note)}</span>` : ''), 'ok');
      finish(clean1 ? 'ok' : 'help'); return;
    }
    inp.classList.add('bad');
    const left = j.almost ? !lv.strict && st.tries < 2 : st.tries < lv.tries;
    if (left) { fb(j.almost ? 'Fast richtig – prüfe die Schreibweise.' : ['✗ Noch nicht.', j.note && esc(j.note), 'Versuch es noch einmal.'].filter(Boolean).join(' '), 'bad'); inp.select(); return; }
    fb(j.almost ? '✗ Fast – aber die Schreibweise stimmt nicht.' : ['✗ Leider nicht.', j.note && esc(j.note)].filter(Boolean).join(' '), 'bad');
    finish('bad');
  };
  // Nach einem Fehler: die richtige Lösung einmal abschreiben (Schreiben mit der Hand im Kopf verankern)
  const copyCheck = () => {
    const cp = $('#vk-cp'), j = judge(it, cp.value);
    if (j.ok && !j.typo) { cp.classList.add('good'); st.copy = false; $('#vk-go').textContent = 'Weiter'; fb('✓ Gut abgeschrieben. Das Wort kommt bald wieder.', 'ok'); $('#vk-go').focus(); return; }
    cp.classList.add('bad'); fb('Schau noch einmal genau hin und schreib es ab.', 'bad'); cp.select();
  };
  $('#vk-go').onclick = check;
  inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } };
  $('#vk-cp').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); if (st.copy) copyCheck(); else next(); } };
  const h = $('#vk-hlp'); if (h) h.onclick = () => { st.used = true; host.querySelectorAll('.vk-help').forEach(e => e.hidden = false); inp.focus(); };
  $('#vk-skip').onclick = () => { if (st.done) return; fb('Kein Problem – schau es dir an.', 'neu'); finish('bad'); };
  const say = () => L.speak && L.speak(enSay(w));
  const s = $('#vk-say'); if (s) s.onclick = say;
  const ear = $('#vk-ear'); if (ear) ear.onclick = say;
  host.querySelectorAll('.vk-exspk').forEach(b => b.onclick = () => L.speak && L.speak(w.ex));
  inp.focus({ preventScroll: true });
}
function drawStat() {
  const host = document.getElementById('vk-stat'); if (!host) return;
  const P = pool(), box = [0, 0, 0, 0, 0]; let nu = 0;
  P.forEach(it => { const r = R(it.k); if (r) box[r.b]++; else nu++; });
  const bad = [...new Map(P.filter(isBad).map(it => [it.w.id, it])).values()].sort((a, b) => R(b.k).w - R(a.k).w);
  const mx = Math.max(1, nu, ...box);
  host.innerHTML = `<div class="vk-stat">
    <p class="cnt">Heute: ${ses.c} von ${ses.a} richtig · Serie ${ses.run} (beste ${ses.best}) · insgesamt ${V.tot.c} von ${V.tot.a}</p>
    <h3>Karteikasten <small class="note">(${P.length} Karten in der Auswahl)</small></h3>
    <div class="vk-box">${[['neu', nu], ...box.map((n, i) => ['Fach ' + (i + 1), n])].map(([t, n]) => `<div><span class="vk-bar"><i style="height:${Math.round(n / mx * 100)}%"></i></span><b>${n}</b><small>${t}</small></div>`).join('')}</div>
    <p class="note">Richtig im ersten Versuch ohne Hilfe: ein Fach weiter, die Karte kommt später wieder. Falsch: zurück in Fach 1, sie kommt nach wenigen Karten wieder. Fach 5 heißt: sitzt.</p>
    <h3>Fehlerwörter: ${bad.length}</h3>
    ${bad.length ? `<ul class="vk-list">${bad.slice(0, 20).map(it => `<li><span lang="en">${show(it.w.en)}</span><span>${show(it.w.de)}</span><small>${R(it.k).w}× falsch</small></li>`).join('')}</ul>${bad.length > 20 ? `<p class="note">… und ${bad.length - 20} weitere.</p>` : ''}` : '<p class="note">Noch keine. Wörter, die nicht klappen, landen hier und werden öfter abgefragt.</p>'}
    <div class="btns"><button class="b${V.only ? ' pri' : ''}" id="vk-only">${V.only ? 'Wieder alle Wörter üben' : `Nur Fehlerwörter üben (${bad.length})`}</button></div>
  </div>`;
  host.querySelector('#vk-only').onclick = () => { V.only = !V.only; save(); hist = []; next(); };
}

// Abschnitt auf der Fortschrittsseite
LP.CFG.progExtra = () => {
  const by = vstat(), rows = GR.filter(([g]) => by[g] && by[g].n);
  return `<h2>Vokabeln</h2>
    <p class="note">Aus dem <a href="#vokabeln">Vokabeltrainer</a>: ${V.tot.c} von ${V.tot.a} Karten richtig${V.tot.a ? ` (${Math.round(V.tot.c / V.tot.a * 100)} %)` : ''}. „Sitzt“ heißt: in Fach 4 oder 5 des Karteikastens.</p>
    <div class="scroll"><table class="t pg-t stack"><thead><tr><th>Wortschatz</th><th>Wörter</th><th>schon geübt</th><th>sitzt</th><th>Fehlerwörter</th></tr></thead><tbody>
    ${rows.map(([g, t]) => { const x = by[g]; return `<tr><td data-l="Wortschatz">${t}</td><td data-l="Wörter">${x.n}</td><td data-l="schon geübt"><span class="pg-lvs"><span class="pg-lv" style="width:80px"><i style="width:${Math.round(x.seen / x.n * 100)}%"></i></span></span> ${x.seen}</td><td data-l="sitzt">${x.sitzt}</td><td data-l="Fehlerwörter">${x.bad ? `<span class="pg-k" style="background:color-mix(in srgb,var(--red) 18%,var(--bg))">${x.bad}</span>` : '0'}</td></tr>`; }).join('')}
    </tbody></table></div>`;
};
LP.CFG.views = Object.assign(LP.CFG.views || {}, { vokabeln: viewVok });
LP.CFG.acts = (LP.CFG.acts || '') + '<a class="act" href="#vokabeln"><b>Vokabeltrainer</b><span>Englisch ↔ Deutsch, endlos; Fehlerwörter kommen wieder</span></a>';
LP.VOK = { W: () => W, build, judge, pool, pickNext, record, LVS, V: () => V, exMark };
}
