// =====================================================================
//  DOOMSDAY — la lista di visione Marvel, raggruppata per filone
// =====================================================================
window.DOOMSDAY_RELEASE = '2026-12-16T00:00:00'; // uscita italiana (USA: 18 dicembre)

window.THREADS = [
  { id:'avengers', name:'Gli Avengers originali', color:'#c8a24a', sub:'Steve, Peggy, Thor, Loki e la fine della Saga dell\'Infinito' },
  { id:'tempo', name:'TVA, tempo e multiverso', color:'#d98a2b', sub:'Come le realtà hanno cominciato a ramificarsi e a scontrarsi' },
  { id:'magia', name:'Magia, incursioni e famiglia Maximoff', color:'#a35cff', sub:'Strange, Wanda, Visione e i gemelli' },
  { id:'nuovi', name:'I nuovi difensori della Terra-616', color:'#2fbf71', sub:'Shang-Chi, Sam Wilson, i New Avengers e Spider-Man' },
  { id:'wakanda', name:'Wakanda e Talokan', color:'#7d6bff', sub:'Shuri, M\'Baku, Namor' },
  { id:'mutanti', name:'Mutanti della Terra-10005', color:'#e0b13a', sub:'Gli X-Men originali e l\'universo di Deadpool' },
  { id:'ff', name:'Terra-828: i Fantastici Quattro', color:'#3fa7ff', sub:'La famiglia Richards e la casa di Doom' }
];

// order = ordine di visione consigliato da Marvel
window.DOOMSDAY = [
  { id:'xmen', order:1, thread:'mutanti',
    why:"Presenta gli X-Men che vedrai in Doomsday, interpretati dagli stessi attori: Xavier, Magneto, Ciclope, Mystica.",
    long:[
      "Siamo in un mondo dove i mutanti, persone nate con poteri, sono temuti e schedati dal governo. Logan, un solitario con artigli di metallo e un passato che non ricorda, salva la giovane Rogue, capace di assorbire la forza vitale di chi tocca. Entrambi vengono portati alla scuola per giovani dotati del professor Charles Xavier, il telepate più potente del mondo.",
      "Il suo vecchio amico Erik Lehnsherr, Magneto, sopravvissuto ai campi di concentramento, è convinto che gli umani non accetteranno mai i mutanti. Con la Confraternita (Mystica, Sabretooth, Rospo) costruisce una macchina che trasforma gli umani in mutanti e la vuole alimentare con il potere di Rogue, anche se questo la ucciderà.",
      "Ciclope, Jean Grey, Tempesta e Wolverine lo fermano in cima alla Statua della Libertà. Magneto finisce in una prigione di plastica, ma la partita a scacchi tra lui e Charles continua."
    ],
    scenes:[['scene/xmen-1','La scuola di Xavier: la casa degli X-Men'],['scene/xmen-2','Rogue assorbe i poteri di Wolverine'],['scene/xmen-3','Le piastrine di Logan e l\'elmo di Magneto']],
    chars:['xavier','magneto','cyclops','wolverine-fox','mystique','jean-fox','storm'] },
  { id:'x2', order:2, thread:'mutanti',
    why:"Introduce Nightcrawler (in Doomsday con Alan Cumming) e mostra l'unica volta in cui Xavier e Magneto combattono dalla stessa parte.",
    long:[
      "Un mutante teletrasportatore, Nightcrawler, attacca il Presidente sotto controllo mentale. Dietro c'è William Stryker, colonnello e scienziato che anni prima ha trasformato Logan in un'arma, e che ora vuole sterminare tutti i mutanti.",
      "Stryker assalta di notte la scuola, rapisce Xavier e lo costringe, tramite suo figlio Jason, a usare una copia di Cerebro per uccidere ogni mutante sulla Terra. Magneto, evaso con l'aiuto di Mystica, si allea con gli X-Men… ma all'ultimo inverte il piano per colpire gli umani.",
      "Gli X-Men salvano Xavier; mentre la diga del lago Alkali crolla, Jean Grey si sacrifica per salvare la squadra. Sotto l'acqua appare la sagoma di una fenice."
    ],
    scenes:[['scene/x2-1','L\'assalto notturno alla scuola'],['scene/x2-2','Logan al lago Alkali, dove è nato Arma X'],['scene/x2-3','L\'elmo di Magneto: l\'unica difesa contro la telepatia']],
    chars:['nightcrawler','xavier','magneto','mystique','wolverine-fox','cyclops','jean-fox'] },
  { id:'first-avenger', order:3, thread:'avengers',
    why:"Steve e Peggy: in Doomsday tornano entrambi, e il loro figlio è nel cast.",
    long:[
      "1942. Steve Rogers è gracile e malato ma non smette di arruolarsi. Il dottor Erskine lo sceglie per il siero del supersoldato: Steve diventa forte, veloce e resistente, ma all'inizio è usato solo come mascotte per vendere titoli di guerra.",
      "Quando scopre che il reparto di Bucky è stato catturato, Steve parte da solo e li libera. Nascono gli Howling Commandos e la sintonia con l'agente Peggy Carter. Bucky precipita da un treno e viene creduto morto.",
      "Teschio Rosso, capo dell'HYDRA, usa il Tesseract per armi devastanti. Steve lo ferma, ma per evitare che l'aereo colpisca New York lo fa precipitare nell'Artico. Via radio promette a Peggy un ballo. Si risveglia nel 2011, settant'anni dopo."
    ],
    scenes:[['scene/first-avenger-1','Steve e Peggy'],['scene/first-avenger-2','Steve e Bucky prima della guerra'],['scene/first-avenger-3','Teschio Rosso e il Tesseract']],
    chars:['steve','peggy','bucky'] },
  { id:'avengers', order:4, thread:'avengers',
    why:"Nascita della squadra e del Loki del 2012: la variante che diventerà il protagonista della serie e il custode del tempo.",
    long:[
      "Loki arriva sulla Terra attraverso il Tesseract, controlla la mente di Clint Barton e del dottor Selvig e promette la Terra a un misterioso alleato in cambio di un esercito alieno.",
      "Nick Fury attiva l'Iniziativa Avengers: Tony Stark, Steve Rogers, Thor, Bruce Banner, Natasha Romanoff e Clint. Loki si fa catturare apposta per dividerli, e ci riesce quasi. La morte dell'agente Coulson li unisce.",
      "Il portale si apre su New York e i Chitauri invadono la città. La squadra combatte insieme per la prima volta; Tony porta una bomba nucleare oltre il portale. Loki viene sconfitto e riportato ad Asgard con il Tesseract. Dopo i titoli scopriamo chi era il suo mandante: Thanos."
    ],
    scenes:[['scene/avengers-1','Gli Avengers riuniti per la prima volta'],['scene/avengers-2','Loki a Stoccarda: «Inginocchiatevi»'],['scene/avengers-3','Thor, Iron Man e Captain America']],
    chars:['loki','steve','thor','tony','banner','natasha','clint','fury'] },
  { id:'infinity-war', order:5, thread:'avengers',
    why:"Morte di Loki (l'originale) e di Visione, lo schiocco: il trauma da cui parte tutto il MCU di oggi.",
    long:[
      "Thanos vuole dimezzare la vita nell'universo per «salvarlo». Distrugge la nave degli asgardiani, uccide Heimdall e Loki e prende la Gemma dello Spazio. Sacrifica Gamora per avere quella dell'Anima.",
      "Gli Avengers sono divisi dai tempi di Civil War. Tony, Strange e Spider-Man combattono su Titano con i Guardiani; Steve, Natasha e Bruce portano Visione in Wakanda per estrargli la Gemma della Mente. Thor forgia Stormbreaker.",
      "Wanda distrugge la Gemma della Mente uccidendo Visione, ma Thanos torna indietro nel tempo con la Gemma del Tempo, lo uccide di nuovo e completa il Guanto. Schiocca le dita: metà della vita svanisce, compresi Spider-Man, Strange, Bucky, Sam e Wanda."
    ],
    scenes:[['scene/infinity-war-1','Lo schiocco'],['scene/infinity-war-2','Wanda e Visione'],['scene/infinity-war-3','La difesa del Wakanda']],
    chars:['thanos','thor','loki','vision','wanda','steve','tony','strange'], pcs:['pc-iw'] },
  { id:'endgame', order:6, thread:'avengers',
    why:"Il ritorno di Steve nel passato con Peggy e la fuga del Loki del 2012: l'edizione Encore riparte esattamente da qui.",
    long:[
      "Cinque anni dopo lo schiocco, Scott Lang esce dal Regno Quantico e propone un'idea: viaggiare nel tempo. Tony costruisce la macchina e gli Avengers superstiti si dividono tra New York 2012, Asgard 2013 e lo spazio del 2014.",
      "Natasha si sacrifica su Vormir per la Gemma dell'Anima. A New York il piano salta e il Loki del 2012 scappa con il Tesseract: una ramificazione che la TVA dovrà gestire. Bruce schiocca le dita e riporta in vita tutti.",
      "Il Thanos del 2014 attacca: nella battaglia finale arrivano tutti gli eroi tornati in vita. Tony ruba le Gemme e si sacrifica. Steve riporta le Gemme nelle loro epoche, resta nel passato a vivere con Peggy e, anziano, consegna lo scudo a Sam."
    ],
    scenes:[['scene/endgame-1','La «rapina nel tempo»'],['scene/endgame-2','Steve impugna Mjolnir'],['scene/endgame-3','Lo scudo passa a Sam'],['scene/endgame-4','L\'ultimo saluto a Tony']],
    chars:['steve','peggy','tony','thor','banner','natasha','sam','loki'] },
  { id:'loki', order:7, thread:'tempo',
    why:"Spiega TVA, varianti, rami temporali e la Fine del Tempo, dove oggi Loki regge l'intero multiverso.",
    long:[
      "Il Loki fuggito nel 2012 viene arrestato dalla TVA, la Time Variance Authority, che «pota» ogni linea temporale fuori dalla Sacra Linea. L'agente Mobius lo usa per dare la caccia a una variante pericolosa: Sylvie, un'altra versione di Loki.",
      "Insieme scoprono che gli agenti TVA sono varianti con la memoria cancellata e arrivano alla Cittadella alla Fine del Tempo, dove Colui che Rimane controlla tutto per evitare una guerra tra sue versioni (Kang). Sylvie lo uccide: il tempo si ramifica senza controllo.",
      "Nella seconda stagione Loki inizia a «scivolare» nel tempo. Con O.B. e Mobius prova a salvare il Telaio Temporale, ma capisce che nessuna macchina può reggere infinite linee. Distrugge il Telaio e prende il suo posto: siede su un trono alla Fine del Tempo e tiene insieme con la sua magia le linee temporali, ormai simili a un albero, Yggdrasil."
    ],
    scenes:[['scene/loki-1','Colui che Rimane si rivela'],['scene/loki-2','Loki e Sylvie alla Cittadella'],['scene/loki-3','Le linee temporali si ramificano'],['scene/loki-4','La TVA e la variante di Loki']],
    chars:['loki','mobius','ob'] },
  { id:'shang-chi', order:8, thread:'nuovi',
    why:"Shang-Chi è nel cast di Doomsday e i Dieci Anelli emettono un segnale ancora misterioso.",
    long:[
      "Shaun lavora come parcheggiatore a San Francisco con l'amica Katy. In realtà è Shang-Chi, figlio di Xu Wenwu, guerriero millenario reso immortale dai Dieci Anelli e capo dell'omonima organizzazione. Dopo un'aggressione su un autobus deve tornare dalla sua famiglia e dalla sorella Xialing.",
      "Wenwu sente la voce della moglie morta, Ying Li, che lo chiama dal villaggio nascosto di Ta Lo. In realtà è il Divoratore di Anime, una creatura imprigionata che vuole liberarsi. Shang-Chi e Xialing si schierano con Ta Lo.",
      "Nella battaglia Wenwu capisce l'inganno e, morendo, passa gli anelli al figlio. Shang-Chi distrugge il Divoratore. Dopo i titoli, Wong lo porta da Bruce Banner e Carol Danvers: gli anelli emettono un segnale verso qualcosa di sconosciuto."
    ],
    scenes:[['scene/shang-chi-1','Shang-Chi in combattimento'],['scene/shang-chi-2','Padre contro figlio'],['scene/shang-chi-pc','Wong accoglie Shang-Chi a Kamar-Taj']],
    chars:['shangchi','wong','banner','carol'], pcs:['pc-shangchi'] },
  { id:'no-way-home', order:9, thread:'tempo',
    why:"Il primo grande «strappo» nel multiverso, causato da Strange; Peter resta solo, ed è da qui che riparte Brand New Day.",
    long:[
      "Dopo che Mysterio ha rivelato la sua identità, la vita di Peter, di MJ, di Ned e di zia May è stravolta. Peter chiede a Doctor Strange un incantesimo per far dimenticare a tutti chi è Spider-Man, ma lo interrompe più volte: l'incantesimo si rompe.",
      "Arrivano da altri universi i nemici di altri Spider-Man: Goblin, Dottor Octopus, Electro, Sandman e Lizard. Peter vuole curarli invece di rispedirli a morire. Goblin uccide zia May: «Da grandi poteri derivano grandi responsabilità».",
      "Ned e MJ trovano gli Spider-Man di Tobey Maguire e Andrew Garfield. Insieme curano i cattivi alla Statua della Libertà, ma il multiverso si sta squarciando. Peter chiede a Strange l'unica soluzione: che tutto il mondo dimentichi Peter Parker. Resta solo, in un monolocale, a cucirsi un costume nuovo."
    ],
    scenes:[['scene/no-way-home-1','I tre Spider-Man'],['scene/no-way-home-2','Peter e Strange'],['scene/no-way-home-3','Spider-Man contro la magia']],
    chars:['spidey','strange','wong'] },
  { id:'wakanda-forever', order:10, thread:'wakanda',
    why:"Presenta Namor, Namora e Attuma, tutti nel cast di Doomsday, e la nuova Black Panther.",
    long:[
      "Il re T'Challa muore di malattia. Un anno dopo il Wakanda, guidato dalla regina Ramonda, rifiuta di condividere il vibranio con il mondo, ma una macchina americana trova il vibranio anche in fondo all'oceano.",
      "Lo scopre Namor, il dio-serpente piumato di Talokan, regno sottomarino nato da un popolo maya. Chiede al Wakanda di consegnargli la scienziata che ha creato il rilevatore, o farà guerra. Shuri e Okoye non obbediscono: Talokan attacca e Ramonda muore.",
      "Shuri ricrea l'erba a forma di cuore e diventa la nuova Black Panther. Batte Namor ma sceglie di risparmiarlo: i due regni diventano alleati, con il rischio che Namor un giorno si rivolti contro la superficie. Dopo i titoli scopriamo che T'Challa ha un figlio con Nakia."
    ],
    scenes:[['scene/wakanda-forever-1','Shuri, la nuova Black Panther'],['scene/wakanda-forever-2','Namor e i guerrieri di Talokan'],['scene/wakanda-forever-3','Attuma all\'attacco']],
    chars:['shuri','namor','mbaku','namora','attuma','tchalla'] },
  { id:'brave-new-world', order:11, thread:'nuovi',
    why:"Sam è definitivamente Captain America; Joaquin Torres è il nuovo Falcon, ed entrambi sono in Doomsday.",
    long:[
      "Thaddeus Ross, il generale che dava la caccia a Hulk, è diventato Presidente degli Stati Uniti e chiede a Sam di ricostituire gli Avengers. Al centro della politica mondiale c'è l'adamantio estratto dal corpo pietrificato di Tiamut, nell'Oceano Indiano.",
      "Un attentato alla Casa Bianca, compiuto da un soldato sotto controllo mentale, fa arrestare Isaiah Bradley. Sam e Joaquin scoprono che dietro tutto c'è Samuel Sterns, il Leader, scienziato contaminato anni prima e imprigionato da Ross.",
      "Sterns ha dato a Ross pillole gamma: durante un discorso il Presidente si trasforma in Red Hulk. Sam lo ferma senza ucciderlo e Ross accetta di andare al Raft, la prigione per superumani."
    ],
    scenes:[['scene/brave-new-world-1','Red Hulk'],['scene/brave-new-world-2','Il nuovo Falcon e il nuovo Captain America'],['scene/brave-new-world-3','L\'adamantio di Tiamut']],
    chars:['sam','torres','ross','leader'], pcs:['pc-bnw'] },
  { id:'deadpool-wolverine', order:12, thread:'mutanti',
    why:"La TVA, il Vuoto e la Terra-10005: è l'universo degli X-Men originali che arriveranno in Doomsday, e Gambit è nel cast.",
    long:[
      "Wade Wilson ha appeso il costume. La TVA, guidata da Mr. Paradox, gli rivela che la sua Terra-10005 sta morendo lentamente perché il suo «essere ancora», Logan, è morto (Logan, 2017).",
      "Wade recluta il «peggior Wolverine» di tutte le realtà, un Logan che ha deluso i suoi X-Men. Paradox li esilia nel Vuoto, la discarica della TVA, dove regna Cassandra Nova, la gemella mai nata di Xavier. Lì incontrano la Resistenza: Elektra, Blade, X-23 e Gambit.",
      "Paradox vuole accelerare la distruzione della Terra-10005. Wade e Logan, collaborando con X-23 e la Resistenza, fermano Cassandra e la sua macchina. La Terra-10005 è salva, e Logan trova una nuova casa con Wade."
    ],
    scenes:[['scene/deadpool-wolverine-1','Deadpool & Wolverine'],['scene/deadpool-wolverine-2','La Resistenza del Vuoto'],['scene/deadpool-wolverine-3','Cassandra Nova e i suoi'],['scene/deadpool-wolverine-4','Wade alla TVA con Mr. Paradox']],
    chars:['deadpool','wolverine','gambit','x23'] },
  { id:'mom', order:13, thread:'magia',
    why:"Incursioni, Illuminati, Wanda sotto le macerie e Clea: quasi tutti i filoni magici di Doomsday partono da qui.",
    long:[
      "Strange salva America Chavez, ragazzina capace di aprire portali tra universi che non sa controllare. Cerca aiuto da Wanda, che però si rivela la sua cacciatrice: corrotta dal Darkhold, vuole i poteri di America per raggiungere un universo dove Billy e Tommy esistono.",
      "Strange e America fuggono sulla Terra-838 e vengono catturati dagli Illuminati: Mordo, Captain Carter (una Peggy con il siero), Captain Marvel Maria Rambeau, Black Bolt, Mister Fantastic (John Krasinski) e un Xavier di Patrick Stewart. Wanda li stermina.",
      "Strange usa il Dreamwalking dentro il proprio cadavere di un'altra realtà e America mostra a Wanda che i figli hanno paura di lei. Wanda distrugge ogni copia del Darkhold facendo crollare su di sé il Monte Wundagore. A Strange spunta un terzo occhio. Dopo i titoli Clea lo porta nella Dimensione Oscura: ha causato un'incursione."
    ],
    scenes:[['scene/mom-1','Strange e Wanda'],['scene/mom-2','Gli Illuminati della Terra-838'],['scene/mom-pc','Clea e Strange']],
    chars:['strange','wanda','wong','clea'], pcs:['pc-mom'] },
  { id:'thunderbolts', order:14, thread:'nuovi',
    why:"Nascono i New Avengers, quasi tutti in Doomsday; la scena finale annuncia l'arrivo dei Fantastici Quattro.",
    long:[
      "Yelena, svuotata dalla morte di Natasha, fa lavori sporchi per Valentina, ora sotto indagine al Congresso. Valentina manda lei, U.S. Agent, Ghost e Taskmaster nello stesso caveau per eliminarsi a vicenda. Taskmaster muore; gli altri trovano un uomo confuso, Bob.",
      "Con Red Guardian e Bucky, ora deputato, il gruppo fugge. Valentina rivela il Progetto Sentry: Bob ha poteri quasi divini ma anche un lato oscuro, il Void, che inghiotte New York trasformando le persone in ombre.",
      "Yelena entra nell'oscurità di Bob e il gruppo lo salva mostrando che non è solo. Valentina, per salvarsi, li presenta al mondo come i New Avengers. Dopo i titoli, 14 mesi dopo, scopriamo che Sam contesta il nome e una nave dei Fantastici Quattro entra nella nostra realtà."
    ],
    scenes:[['scene/thunderbolts-1','I Thunderbolts*'],['scene/thunderbolts-2','Yelena dentro il Void'],['scene/thunderbolts-3','«I New Avengers»']],
    chars:['yelena','bucky','walker','ghost','redguardian','sentry','valentina'], pcs:['pc-thunderbolts'] },
  { id:'ff-2025', order:15, thread:'ff',
    why:"La famiglia Richards, Franklin e la casa di Doom: la Terra-828 è il secondo universo di Doomsday.",
    long:[
      "Sulla Terra-828, una Terra retrofuturistica anni '60, i Fantastici Quattro sono eroi da quattro anni: Reed, Sue, il fratello Johnny e l'amico Ben. Sue scopre di essere incinta.",
      "Arriva Shalla-Bal, la Silver Surfer, ad annunciare Galactus, il divoratore di mondi. Galactus offre di risparmiare la Terra in cambio del bambino non ancora nato, perché percepisce un potere cosmico in lui. Reed e Sue rifiutano e il mondo si arrabbia con loro.",
      "Franklin nasce; Reed studia un piano dopo l'altro e alla fine usa il bambino come esca per teletrasportare Galactus lontano. Sue lo spinge nel portale ma muore per lo sforzo; Franklin la riporta in vita. Durante i titoli, quattro anni dopo, Sue trova accanto al figlio un uomo con il mantello verde e una maschera di metallo in mano: Doom."
    ],
    scenes:[['scene/ff-2025-1','La famiglia Richards'],['scene/ff-2025-2','I Fantastici Quattro davanti a Galactus'],['scene/ff-2025-3','Sue e Franklin']],
    chars:['reed','sue','johnny','ben','franklin','herbie','galactus','doom'], pcs:['pc-ff'] },
  { id:'visionquest', order:16, thread:'magia',
    why:"Ricompone la famiglia di Visione e Billy e Tommy, e rivela che Wanda è viva… nelle mani di Doom.",
    long:[
      "Intorno al 2028 White Vision ha recuperato i ricordi ma non le emozioni. Si nasconde come un umano, «Sherwood Ellis», lavorando in un pub di Edimburgo. Nella sua mente, una villa bianca, ospita le IA di Stark (J.A.R.V.I.S., F.R.I.D.A.Y., E.D.I.T.H.) e tiene Ultron chiuso in soffitta dietro un firewall.",
      "Ultron fa trapelare la sua posizione: il cacciatore di taglie Paladin lo trova e cattura Thomas Shepherd, un ragazzo che dice di essere Tommy Maximoff. Visione lo salva e fuggono insieme, braccati anche da Jocasta, un'IA assassina creata da un misterioso Cliente.",
      "Il Cliente è Virgil Horton, che voleva trasferire la propria coscienza in Visione. Ultron ottiene un corpo, uccide Virgil, ma dopo un confronto sul lutto con Visione si ritira. Billy arriva e aiuta Tommy a riparare il padre. Dopo i titoli: Ultron ha tenuto i dati di Jocasta e una figura incappucciata risveglia Wanda sotto il Monte Wundagore. È Doom."
    ],
    scenes:[['scene/visionquest-1','Tommy e Billy abbracciano Visione'],['scene/visionquest-2','Visione e Ultron'],['scene/visionquest-pc','«Bentornata, Wanda»']],
    chars:['vision','tommy','billy','ultron','wanda','doom'], pcs:['pc-vq-ultron','pc-vq'] },
  { id:'brand-new-day', order:17, thread:'nuovi',
    why:"Dove lasciamo Peter, Hulk e Jean Grey; la riedizione rivela cosa sta facendo Doom a Strange, Banner e Captain Marvel.",
    long:[
      "Quattro anni dopo No Way Home nessuno ricorda Peter Parker; MJ e Ned ricordano Spider-Man ma non chi sia. Peter protegge New York da anonimo, ferma lo Scorpione e la Mano e collabora con la detective Jean DeWolff. Inizia a mutare: sensi potenziati e ragnatele organiche che non controlla.",
      "Una telepate che salta da un corpo all'altro attacca le prigioni del Department of Damage Control. Yelena lo avvisa che qualcuno cerca «V-Max». Bruce Banner, che tiene Hulk a bada con un inibitore, aiuta Peter a costruirne uno. La telepate è Jean Grey: cerca la verità sulla sorella Sara, morta prigioniera del DODC di Bill Metzger.",
      "Jean possiede Banner e lo fa tornare Hulk selvaggio, poi blocca mezza città con un campo psichico. Peter entra nella sua mente, le mostra il ricordo di May e la convince a fermarsi; si prende un proiettile di Punisher per salvarla. Jean lascia New York, Metzger sparisce, e Peter si ripresenta a Ned con la loro vecchia stretta di mano."
    ],
    scenes:[['scene/brand-new-day-1','Spider-Man e Punisher'],['scene/brand-new-day-2','Jean Grey'],['scene/brand-new-day-3','Le nuove ragnatele organiche']],
    chars:['spidey','jean','banner','punisher','yelena','metzger'], pcs:['pc-bnd','pc-bnd-metzger','pc-bnd-strange'] }
];

// Titoli consigliati in aggiunta
window.EXTRA_WATCH = [
  { id:'endgame-encore', why:"Le nuove scene di Loki con Steve e Peggy, Banner prelevato da Doom e la TVA davanti al collasso del multiverso." },
  { id:'wandavision', why:"Origine di Scarlet Witch, White Vision, Billy e Tommy." },
  { id:'agatha', why:"Billy ritrova sé stesso e cerca Tommy." },
  { id:'falcon-ws', why:"Sam diventa Captain America; nascono U.S. Agent e il nuovo Falcon." },
  { id:'hawkeye', why:"Kate Bishop, nel cast di Doomsday." },
  { id:'love-thunder', why:"Origine di Love, la figlia adottiva di Thor, in Doomsday." },
  { id:'quantumania', why:"Cassie Lang adulta (Kathryn Newton) e Kang." },
  { id:'black-widow', why:"Yelena, Red Guardian e Valentina." },
  { id:'the-marvels', why:"Monica bloccata nell'universo degli X-Men." }
];

// =====================================================================
//  SCENE POST-CREDIT — in ordine di uscita
// =====================================================================
window.POSTCREDITS = [
  { id:'pc-ironman', work:'iron-man', era:'Saga dell\'Infinito', img:'scene/iron-man-pc', title:'Nick Fury: «Sono qui per parlarle dell\'Iniziativa Avengers»',
    what:"Dopo la conferenza stampa, Tony trova nel suo salotto Nick Fury, che gli rivela di non essere l'unico supereroe al mondo.",
    why:"Il primo filo che unisce tutti i film: senza questa scena non esisterebbe un universo condiviso." },
  { id:'pc-avengers', work:'avengers', era:'Saga dell\'Infinito', img:'char/thanos', title:'Il volto di Thanos',
    what:"Il capo dei Chitauri riferisce che sfidare gli umani significa «corteggiare la morte». Si gira e sorride: è Thanos.",
    why:"Loki era solo una pedina: inizia la caccia alle Gemme dell'Infinito." },
  { id:'pc-darkworld', work:'dark-world', era:'Saga dell\'Infinito', img:'scene/dark-world-pc', title:'L\'Aether al Collezionista',
    what:"Sif e Volstagg affidano l'Aether (la Gemma della Realtà) al Collezionista: tenere due Gemme ad Asgard è troppo pericoloso.",
    why:"Spiega dove Thanos troverà la Gemma della Realtà." },
  { id:'pc-ultron', work:'age-of-ultron', era:'Saga dell\'Infinito', img:'scene/age-of-ultron-pc', title:'«Faccio da me»',
    what:"Stanco dei fallimenti dei suoi sottoposti, Thanos indossa il Guanto dell'Infinito vuoto.",
    why:"Annuncia Infinity War." },
  { id:'pc-iw', work:'infinity-war', era:'Saga dell\'Infinito', img:'scene/infinity-war-pc', title:'Il cercapersone di Fury',
    what:"Mentre la gente svanisce, Fury attiva un vecchio cercapersone prima di dissolversi. Sullo schermo appare il simbolo di Captain Marvel.",
    why:"Carol Danvers arriva in tempo per Endgame." },
  { id:'pc-gotg2', work:'gotg2', era:'Saga del Multiverso', img:'scene/gotg2-pc', title:'Nasce Adam Warlock',
    what:"Ayesha, umiliata dai Guardiani, mostra il bozzolo dove sta nascendo un essere perfetto: Adam.",
    why:"Adam Warlock arriverà nel Vol. 3, prima nemico poi alleato." },
  { id:'pc-blackwidow', work:'black-widow', era:'Saga del Multiverso', img:'scene/black-widow-pc', title:'Valentina e la tomba di Natasha',
    what:"Davanti alla tomba di Natasha, Valentina indica a Yelena il responsabile della morte della sorella: Clint Barton.",
    why:"Porta Yelena dentro Hawkeye e poi verso Thunderbolts*." },
  { id:'pc-shangchi', work:'shang-chi', era:'Saga del Multiverso', img:'scene/shang-chi-pc', title:'Il segnale dei Dieci Anelli',
    what:"Wong porta Shang-Chi e Katy a Kamar-Taj; in ologramma ci sono Bruce Banner e Carol Danvers. Gli anelli non corrispondono a nessuna tecnologia nota ed emettono un segnale verso qualcosa di sconosciuto.",
    why:"Shang-Chi entra nella cerchia degli Avengers. Il segnale è ancora un mistero." },
  { id:'pc-nwh', work:'no-way-home', era:'Saga del Multiverso', img:'scene/no-way-home-1', title:'Un frammento di simbionte',
    what:"Eddie Brock viene rispedito nel suo universo, ma un piccolo frammento del simbionte resta sul bancone di un bar della Terra-616.",
    why:"Un filo lasciato aperto, non legato direttamente a Doomsday." },
  { id:'pc-mom', work:'mom', era:'Saga del Multiverso', img:'scene/mom-pc', title:'Clea e l\'incursione',
    what:"A New York una donna con un mantello viola raggiunge Strange: è Clea. Gli dice che ha causato un'incursione, cioè lo scontro tra due universi, e che deve aiutarla a sistemare le cose. Strange apre il terzo occhio e la segue nella Dimensione Oscura.",
    why:"Prima volta che si parla di incursioni: è la minaccia centrale di Doomsday." },
  { id:'pc-quantum', work:'quantumania', era:'Saga del Multiverso', img:'scene/quantumania-pc', title:'Il Consiglio dei Kang',
    what:"Migliaia di varianti di Kang si riuniscono: gli Avengers hanno iniziato a interferire nel multiverso. In una seconda scena Loki e Mobius osservano Victor Timely nel 1901.",
    why:"Filone poi abbandonato: Kang non è Doom e non c'entra con Doomsday." },
  { id:'pc-marvels', work:'the-marvels', era:'Saga del Multiverso', img:'scene/the-marvels-pc', title:'Monica incontra la Bestia',
    what:"Monica, rimasta dall'altra parte dello squarcio, si risveglia in un laboratorio. Vede Maria Rambeau che non la riconosce: è Binary, sua madre in un'altra realtà. Entra Hank McCoy, la Bestia di Kelsey Grammer, che vuole avvisare il Professore.",
    why:"Il primo incontro tra un'eroina del MCU e gli X-Men. Kelsey Grammer è nel cast di Doomsday." },
  { id:'pc-bnw', work:'brave-new-world', era:'Saga del Multiverso', img:'scene/brave-new-world-pc', title:'L\'avvertimento del Leader',
    what:"Sam va a trovare Samuel Sterns al Raft. Sterns, che ha una mente capace di calcolare il futuro, lo avverte: il nostro non è l'unico mondo là fuori, e dagli altri qualcuno verrà per noi.",
    why:"Sam sa che sta arrivando una minaccia da altre realtà." },
  { id:'pc-thunderbolts', work:'thunderbolts', era:'Saga del Multiverso', img:'scene/thunderbolts-pc', title:'Arrivano i Fantastici Quattro',
    what:"14 mesi dopo i New Avengers vivono nella ex Torre degli Avengers. Litigano sul nome: Sam Wilson contesta il loro diritto di chiamarsi «Avengers». Un allarme: una navicella entra nell'atmosfera da un'altra realtà. Sul monitor c'è il simbolo dei Fantastici Quattro.",
    why:"Doomsday comincia proprio 14 mesi dopo Thunderbolts*." },
  { id:'pc-ff', work:'ff-2025', era:'Saga del Multiverso', img:'char/doom', title:'Doom e Franklin',
    what:"Quattro anni dopo, Sue legge una storia a Franklin. Si allontana un momento e, quando torna, trova accanto al bambino un uomo con un mantello verde. Tiene in mano una maschera di metallo. Non vediamo il volto.",
    why:"Doom vive sulla Terra-828 ed è interessato al potere di Franklin." },
  { id:'pc-vq-ultron', work:'visionquest', era:'2026 · verso Doomsday', img:'char/ultron', title:'Ultron ha tenuto Jocasta',
    what:"Scopriamo che Ultron, ormai con un corpo, ha conservato il drive con i dati di Jocasta.",
    why:"Ultron è libero e ha un piano tutto suo." },
  { id:'pc-vq', work:'visionquest', era:'2026 · verso Doomsday', img:'scene/visionquest-pc', title:'Doom risveglia Wanda',
    what:"Torniamo al crollo del Monte Wundagore. Una figura incappucciata solleva le macerie con la magia, trova il corpo di Wanda e le ordina di svegliarsi: i suoi poteri saranno suoi. Wanda apre gli occhi. È Doctor Doom.",
    why:"Il produttore della serie conferma che la scena porta direttamente a Doomsday: Wanda è viva e prigioniera di Doom." },
  { id:'pc-encore-loki', work:'endgame-encore', era:'2026 · verso Doomsday', img:'scene/encore-loki', title:'Loki bussa alla porta di Steve e Peggy',
    what:"Nel finale esteso di Endgame, dopo il ballo, Loki (la variante del 2012, quella della serie) si presenta da Steve e Peggy e dice di poter aiutare entrambi.",
    why:"Il «dio delle storie» lascia la Fine del Tempo per riportare Steve in gioco." },
  { id:'pc-encore-banner', work:'endgame-encore', era:'2026 · verso Doomsday', img:'scene/encore-doom', title:'Doom viene a «prendere» Banner',
    what:"Bruce si è isolato in un complesso militare sotterraneo e lavora a un siero per sopprimere i raggi gamma. Doom si teletrasporta nella sua cella: è venuto a «prenderlo».",
    why:"Hulk è il primo «pezzo» della collezione di Doom." },
  { id:'pc-encore-tva', work:'endgame-encore', era:'2026 · verso Doomsday', img:'char/ob', title:'La TVA vede crollare il multiverso',
    what:"O.B., Casey e Mobius rilevano un'incursione tra la Terra-10005 e la Terra-1127: i due universi si sparano addosso per sopravvivere. Poi ne arrivano altre. O.B. capisce che il multiverso sta collassando.",
    why:"La Terra-10005 è l'universo degli X-Men e di Deadpool: è già in pericolo." },
  { id:'pc-encore-mask', work:'endgame-encore', era:'2026 · verso Doomsday', img:'char/doom', title:'Il martello nei titoli di coda',
    what:"Il martellare che chiudeva i titoli di Endgame nel 2019, un omaggio a Tony che costruisce la prima armatura, ora ha un altro significato: è Doom che forgia la sua maschera.",
    why:"Un collegamento simbolico: Robert Downey Jr. passa da Tony a Doom." },
  { id:'pc-bnd', work:'brand-new-day', era:'2026 · verso Doomsday', img:'scene/brand-new-day-3', title:'Lo Spidey Tracker',
    what:"L'app di Ned per localizzare Spider-Man segnala un avvistamento… lontano dalla Terra.",
    why:"Suggerisce che Peter finirà nello spazio, ma non dice quando né perché." },
  { id:'pc-bnd-metzger', work:'brand-new-day', era:'2026 · verso Doomsday', img:'char/metzger', title:'Metzger fugge con l\'inibitore',
    what:"Nell'edizione estesa (4 dicembre 2026) Bill Metzger scappa portando con sé un chip dell'inibitore di poteri creato da Peter.",
    why:"Tecnologia anti-poteri in mani sbagliate. Nei fumetti è uno strumento classico contro i mutanti." },
  { id:'pc-bnd-strange', work:'brand-new-day', era:'2026 · verso Doomsday', img:'char/strange', title:'Strange ritorna da Wong',
    what:"Nel Sanctum uno specchio si rompe e Strange ne esce, braccato. Dice a Wong che il multiverso sta crollando e che Doom sta «collezionando» chi potrebbe fermare le incursioni: ha già preso Bruce Banner e Captain Marvel. Wong sospetta che sia di nuovo colpa sua. Si apre un portale verde e qualcosa li colpisce.",
    why:"Il collegamento più diretto con Doomsday: spiega l'assenza di Strange dal 2022 e il piano di Doom." }
];

// =====================================================================
//  CAST DI DOOMSDAY
//  st: 'c' confermato | 'p' probabile/indizi    team: gruppo
// =====================================================================
window.CAST = [
  { c:'doom', st:'c', actor:'Robert Downey Jr.', team:'Doom' },
  { c:'steve', st:'c', actor:'Chris Evans', team:'Avengers' },
  { c:'thor', st:'c', actor:'Chris Hemsworth', team:'Avengers' },
  { c:'love', st:'c', actor:'India Rose Hemsworth', team:'Avengers' },
  { c:'sam', st:'c', actor:'Anthony Mackie', team:'Avengers' },
  { c:'torres', st:'c', actor:'Danny Ramirez', team:'Avengers' },
  { c:'scott', st:'c', actor:'Paul Rudd', team:'Avengers' },
  { c:'cassie', st:'c', actor:'Kathryn Newton', team:'Avengers' },
  { c:'shangchi', st:'c', actor:'Simu Liu', team:'Avengers' },
  { c:'kate', st:'c', actor:'Hailee Steinfeld', team:'Avengers' },
  { c:'peggy', st:'c', actor:'Hayley Atwell', team:'Avengers' },
  { c:'son', st:'c', actor:'Wesley Holloway', team:'Avengers' },
  { c:'loki', st:'c', actor:'Tom Hiddleston', team:'TVA' },
  { c:'mobius', st:'c', actor:'Owen Wilson', team:'TVA' },
  { c:'yelena', st:'c', actor:'Florence Pugh', team:'New Avengers' },
  { c:'bucky', st:'c', actor:'Sebastian Stan', team:'New Avengers' },
  { c:'walker', st:'c', actor:'Wyatt Russell', team:'New Avengers' },
  { c:'redguardian', st:'c', actor:'David Harbour', team:'New Avengers' },
  { c:'ghost', st:'c', actor:'Hannah John-Kamen', team:'New Avengers' },
  { c:'sentry', st:'c', actor:'Lewis Pullman', team:'New Avengers' },
  { c:'shuri', st:'c', actor:'Letitia Wright', team:'Wakanda e Talokan' },
  { c:'mbaku', st:'c', actor:'Winston Duke', team:'Wakanda e Talokan' },
  { c:'namor', st:'c', actor:'Tenoch Huerta Mejía', team:'Wakanda e Talokan' },
  { c:'namora', st:'c', actor:'Mabel Cadena', team:'Wakanda e Talokan' },
  { c:'attuma', st:'c', actor:'Alex Livinalli', team:'Wakanda e Talokan' },
  { c:'reed', st:'c', actor:'Pedro Pascal', team:'Fantastici Quattro' },
  { c:'sue', st:'c', actor:'Vanessa Kirby', team:'Fantastici Quattro' },
  { c:'johnny', st:'c', actor:'Joseph Quinn', team:'Fantastici Quattro' },
  { c:'ben', st:'c', actor:'Ebon Moss-Bachrach', team:'Fantastici Quattro' },
  { c:'franklin', st:'c', actor:'', team:'Fantastici Quattro' },
  { c:'herbie', st:'c', actor:'', team:'Fantastici Quattro' },
  { c:'xavier', st:'c', actor:'Patrick Stewart', team:'X-Men' },
  { c:'magneto', st:'c', actor:'Ian McKellen', team:'X-Men' },
  { c:'cyclops', st:'c', actor:'James Marsden', team:'X-Men' },
  { c:'beast', st:'c', actor:'Kelsey Grammer', team:'X-Men' },
  { c:'nightcrawler', st:'c', actor:'Alan Cumming', team:'X-Men' },
  { c:'mystique', st:'c', actor:'Rebecca Romijn', team:'X-Men' },
  { c:'gambit', st:'c', actor:'Channing Tatum', team:'X-Men' },
  { c:'witches', st:'c', actor:'', team:'Doom' },
  { c:'huller', st:'c', actor:'Sandra Hüller', team:'Mistero' },
  // probabili / forti indizi
  { c:'banner', st:'p', actor:'Mark Ruffalo', team:'Collezione di Doom', note:'I registi non confermano il ruolo, ma dicono che Banner è «coinvolto nella storia di Doom».' },
  { c:'carol', st:'p', actor:'Brie Larson', team:'Collezione di Doom', note:'Strange dice che Doom l\'ha già presa.' },
  { c:'wanda', st:'p', actor:'Elizabeth Olsen', team:'Collezione di Doom', note:'Risvegliata da Doom nel finale di VisionQuest.' },
  { c:'strange', st:'p', actor:'Benedict Cumberbatch', team:'Collezione di Doom', note:'In fuga da Doom nella scena della riedizione di Brand New Day.' },
  { c:'wong', st:'p', actor:'Benedict Wong', team:'Collezione di Doom', note:'Con Strange nel Sanctum quando arriva l\'attacco.' },
  { c:'spidey', st:'p', actor:'Tom Holland', team:'Avengers', note:'Lo Spidey Tracker lo segnala nello spazio; partecipazione non confermata.' },
  { c:'deadpool', st:'p', actor:'Ryan Reynolds', team:'X-Men', note:'Comparso nella promozione e accreditato per materiale di scrittura, ma non confermato.' },
  { c:'wolverine', st:'p', actor:'Hugh Jackman', team:'X-Men', note:'Stessa situazione di Deadpool.' },
  { c:'clea', st:'p', actor:'Charlize Theron', team:'Collezione di Doom', note:'Partita con Strange; il suo destino è ignoto.' },
  { c:'monica', st:'p', actor:'Teyonah Parris', team:'X-Men', note:'Bloccata in un universo di X-Men dopo The Marvels.' }
];

window.MYSTERIES = [
  { q:"Che cosa vuole Doom?", a:"Distruggere il multiverso, dominarlo o salvarlo a modo suo? I registi lo descrivono come gotico, egocentrico e «profondamente segnato» dalla perdita di un figlio." },
  { q:"Perché «colleziona» persone potentissime?", a:"Hulk, Wanda, Captain Marvel, Strange, forse Franklin: Strange dice che Doom prende chi potrebbe fermare le incursioni." },
  { q:"Che ruolo ha Loki?", a:"Regge le linee temporali alla Fine del Tempo, eppure lo vediamo bussare da Steve e Peggy. Cosa gli ha fatto lasciare il trono?" },
  { q:"Come si incontreranno tre universi?", a:"Terra-616 (Avengers, New Avengers, Wakanda), Terra-828 (Fantastici Quattro e Doom) e Terra-10005 (X-Men originali), già in rotta di collisione secondo la TVA." },
  { q:"Chi guiderà gli eroi?", a:"Sam è Captain America e contesta ai New Avengers il nome; Steve è tornato, forse come Nomad. Riusciranno a lavorare insieme?" }
];
