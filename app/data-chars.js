// =====================================================================
//  PERSONAGGI — chi sono, percorso film per film, dove li lasciamo
//  g: gruppo   u: universo   img: chiave immagine
//  path: [ idOpera, cosa succede ]
// =====================================================================
window.GROUPS = ['Avengers','New Avengers','Magia e TVA','Wakanda e Talokan','Cosmo','Fantastici Quattro','X-Men e Deadpool','Antagonisti'];

window.CHARS = [
  // ------------------------------------------------------------ AVENGERS
  { id:'steve', n:'Steve Rogers', a:'Captain America', actor:'Chris Evans', g:'Avengers', u:'Terra-616', img:'char/steve', color:'#3b6fd8',
    who:"Il primo supersoldato. Da ragazzo fragile di Brooklyn a simbolo della guerra, poi a uomo che sfida il proprio governo, fino alla scelta di vivere la vita che aveva perso con Peggy.",
    path:[
      ['first-avenger',"Riceve il siero, libera Bucky, combatte Teschio Rosso e si sacrifica nell'Artico. Promette un ballo a Peggy."],
      ['avengers',"Si risveglia nel presente e impara a guidare la squadra nella battaglia di New York."],
      ['winter-soldier',"Scopre l'HYDRA dentro lo S.H.I.E.L.D. e ritrova Bucky, trasformato nel Soldato d'Inverno."],
      ['age-of-ultron',"Guida gli Avengers contro Ultron e forma la nuova squadra."],
      ['civil-war',"Rifiuta gli Accordi di Sokovia, combatte Tony per proteggere Bucky e lascia lo scudo."],
      ['infinity-war',"Torna, con la barba, a difendere Visione in Wakanda."],
      ['endgame',"Solleva Mjolnir, riporta le Gemme nel tempo e resta nel passato con Peggy. Anziano, dà lo scudo a Sam."],
      ['endgame-encore',"Dopo il ballo con Peggy, Loki bussa alla loro porta e dice di poter aiutare entrambi."]
    ],
    where:"Vive nel passato con Peggy (hanno un figlio, nel cast di Doomsday). Loki è venuto a cercarlo. Attori e promozione suggeriscono che possa tornare come Nomad." },
  { id:'peggy', n:'Peggy Carter', a:'Agente Carter', actor:'Hayley Atwell', g:'Avengers', u:'Terra-616', img:'char/peggy', color:'#b5373b',
    who:"Agente della Riserva Scientifica Strategica, cofondatrice dello S.H.I.E.L.D. e grande amore di Steve. In un altro universo (Terra-838) ha preso lei il siero ed è Captain Carter.",
    path:[
      ['first-avenger',"Addestra Steve e crede in lui prima di tutti. Lo perde nell'Artico."],
      ['winter-soldier',"Anziana e malata, riceve la visita di Steve."],
      ['civil-war',"Muore; Steve partecipa al funerale."],
      ['endgame',"Steve torna da lei nel passato: finalmente il ballo."],
      ['mom',"Una sua variante, Captain Carter, è negli Illuminati e viene uccisa da Wanda."],
      ['endgame-encore',"Apre la porta a Loki, che sa che Steve è in casa e offre aiuto a «tutti e due»."]
    ],
    where:"Nel passato con Steve, ora coinvolta da Loki. È confermata in Doomsday." },
  { id:'son', n:'Il figlio di Steve e Peggy', a:'', actor:'Wesley Holloway', g:'Avengers', u:'Terra-616', img:null, color:'#6a7f99', newChar:true,
    who:"Un personaggio mai visto: il figlio nato dalla vita di Steve e Peggy nel passato, dopo Endgame. Il ruolo è riportato nel cast, ma di lui non sappiamo ancora nulla.",
    path:[],
    where:"Sarà presentato in Doomsday." },
  { id:'sam', n:'Sam Wilson', a:'Captain America', actor:'Anthony Mackie', g:'Avengers', u:'Terra-616', img:'char/sam', color:'#2c5fb3',
    who:"Ex paracadutista e consulente per i veterani. Non ha il siero: Steve lo ha scelto per il suo carattere.",
    path:[
      ['winter-soldier',"Incontra Steve correndo e diventa Falcon."],
      ['age-of-ultron',"Entra nei nuovi Avengers."],
      ['ant-man',"Si scontra con Scott Lang alla base degli Avengers."],
      ['civil-war',"Si schiera con Steve e finisce al Raft."],
      ['infinity-war',"Combatte in Wakanda e svanisce nello schiocco."],
      ['endgame',"Torna in vita e riceve lo scudo da Steve anziano."],
      ['falcon-ws',"Rinuncia allo scudo, poi lo riprende: diventa Captain America."],
      ['brave-new-world',"Con Joaquin Torres sventa il piano del Leader e ferma Red Hulk. Dopo i titoli il Leader lo avverte di minacce da altri mondi."]
    ],
    where:"È Captain America e vuole ricostruire i veri Avengers. Nel finale di Thunderbolts* scopriamo che contesta ai New Avengers di Valentina il diritto al nome." },
  { id:'torres', n:'Joaquin Torres', a:'Falcon', actor:'Danny Ramirez', g:'Avengers', u:'Terra-616', img:'char/torres', color:'#a83a2e',
    who:"Tenente dell'aviazione americana e amico di Sam. Quando Sam diventa Captain America, eredita le ali e il nome di Falcon. Non ha superpoteri.",
    path:[
      ['falcon-ws',"Aiuta Sam a indagare sui Flag Smasher."],
      ['brave-new-world',"È il nuovo Falcon; viene ferito ma resta al fianco di Sam."]
    ],
    where:"Spalla di Sam e futuro membro dei suoi Avengers." },
  { id:'tony', n:'Tony Stark', a:'Iron Man', actor:'Robert Downey Jr.', g:'Avengers', u:'Terra-616', img:'char/tony', color:'#c0392b',
    who:"Genio, miliardario, ex mercante d'armi. Ossessionato dal proteggere la Terra, fino al sacrificio finale. Attenzione: in Doomsday lo stesso attore interpreta Doom, un personaggio diverso.",
    path:[
      ['iron-man',"Costruisce l'armatura e rivela di essere Iron Man."],
      ['iron-man-2',"Affronta il reattore che lo avvelena."],
      ['avengers',"Impara a fare squadra e porta la bomba oltre il portale."],
      ['iron-man-3',"Supera il trauma di New York."],
      ['age-of-ultron',"Crea Ultron per proteggere il mondo, con conseguenze disastrose."],
      ['civil-war',"Firma gli Accordi e combatte Steve."],
      ['homecoming',"Fa da mentore a Peter Parker."],
      ['infinity-war',"Perde contro Thanos su Titano."],
      ['endgame',"Diventa padre di Morgan, costruisce la macchina del tempo e muore schioccando le dita."]
    ],
    where:"È morto in Endgame. Le sue IA (J.A.R.V.I.S., F.R.I.D.A.Y., E.D.I.T.H.) vivono nella mente di Visione." },
  { id:'thor', n:'Thor', a:'Dio del Tuono', actor:'Chris Hemsworth', g:'Avengers', u:'Terra-616', img:'char/thor', color:'#4f86c6',
    who:"Principe di Asgard. Perde padre, madre, fratello, patria e Jane, ma ogni volta si rialza. Oggi è un padre.",
    path:[
      ['thor',"Esiliato sulla Terra, impara l'umiltà e torna degno di Mjolnir."],
      ['avengers',"Ferma il fratello Loki a New York."],
      ['dark-world',"Perde la madre Frigga e affronta Malekith."],
      ['age-of-ultron',"Ha la visione delle Gemme dell'Infinito."],
      ['ragnarok',"Perde Mjolnir, l'occhio, il padre e Asgard; scopre che il tuono è suo."],
      ['infinity-war',"Vede morire Loki e Heimdall, forgia Stormbreaker e colpisce Thanos… al petto."],
      ['endgame',"Depresso, si riprende, combatte e lascia il trono di Nuova Asgard a Valchiria."],
      ['love-thunder',"Ritrova e riperde Jane; adotta Love, la figlia di Gorr."]
    ],
    where:"Viaggia per il cosmo con Love. È confermato in Doomsday con lei." },
  { id:'love', n:'Love', a:'figlia adottiva di Thor', actor:'India Rose Hemsworth', g:'Avengers', u:'Terra-616', img:'char/love', color:'#e0a02f',
    who:"Figlia di Gorr il Macellatore di Dei, riportata in vita da Eternità. Ha poteri divini che non conosciamo ancora bene e vive con Thor, che la cresce come una figlia.",
    path:[
      ['love-thunder',"Torna in vita grazie all'ultimo desiderio di Gorr e viene adottata da Thor. Nel finale combatte al suo fianco."]
    ],
    where:"Insieme a Thor. Nella vita reale è la figlia di Chris Hemsworth." },
  { id:'banner', n:'Bruce Banner', a:'Hulk', actor:'Mark Ruffalo', g:'Avengers', u:'Terra-616', img:'char/banner', color:'#4c9a3f',
    who:"Scienziato esperto di raggi gamma. Per anni ha lottato con Hulk, poi li ha fusi in Smart Hulk. Oggi quell'equilibrio si è rotto.",
    path:[
      ['incredible-hulk',"(Edward Norton) In fuga dal generale Ross."],
      ['avengers',"«Sono sempre arrabbiato»: Hulk diventa un alleato."],
      ['age-of-ultron',"Crea Ultron con Tony; Wanda lo fa impazzire a Johannesburg."],
      ['ragnarok',"Gladiatore su Sakaar per due anni."],
      ['infinity-war',"Battuto da Thanos, Hulk si rifiuta di uscire."],
      ['endgame',"Diventa Smart Hulk e riporta tutti in vita, bruciandosi il braccio."],
      ['shang-chi',"Dopo i titoli studia gli anelli con Wong e Carol."],
      ['she-hulk',"Allena Jennifer; nel finale presenta il figlio Skaar."],
      ['brand-new-day',"Insegna all'università e usa un inibitore. Jean lo possiede: torna Hulk selvaggio."],
      ['endgame-encore',"Isolato in un bunker militare, lavora a un siero anti-gamma. Doom lo «preleva»."]
    ],
    where:"Nelle mani di Doom. I registi lo dicono «coinvolto nella storia di Doom», senza confermarne la presenza." },
  { id:'scott', n:'Scott Lang', a:'Ant-Man', actor:'Paul Rudd', g:'Avengers', u:'Terra-616', img:'char/scott', color:'#b8322a',
    who:"Ex ladro dal cuore buono che vuole soprattutto essere un buon padre. Grazie al Regno Quantico ha reso possibili i viaggi nel tempo.",
    path:[
      ['ant-man',"Riceve la tuta da Hank Pym ed entra nel Regno Quantico."],
      ['civil-war',"Si schiera con Steve e diventa Giant-Man."],
      ['ant-man-wasp',"Salva Janet; rimane bloccato nel Regno Quantico durante lo schiocco."],
      ['endgame',"Esce cinque anni dopo e propone il viaggio nel tempo."],
      ['quantumania',"Con la famiglia sconfigge Kang nel Regno Quantico."]
    ],
    where:"A San Francisco con Hope e Cassie. È in Doomsday con la figlia." },
  { id:'cassie', n:'Cassie Lang', a:'futura Stature', actor:'Kathryn Newton', g:'Avengers', u:'Terra-616', img:'char/cassie', color:'#7c4dbd',
    who:"La figlia di Scott. L'hai vista bambina e poi ragazzina in Endgame (con un'altra attrice); in Quantumania è un'attivista diciottenne con una tuta che cambia dimensioni.",
    path:[
      ['ant-man',"Bambina, adora il papà."],
      ['ant-man-wasp',"Gioca con Scott agli arresti domiciliari."],
      ['endgame',"Adolescente, riabbraccia Scott dopo cinque anni."],
      ['quantumania',"Costruisce un segnale per il Regno Quantico, ci finisce dentro e combatte Kang con una sua tuta."]
    ],
    where:"Aspirante eroina, confermata in Doomsday." },
  { id:'shangchi', n:'Shang-Chi', a:'Maestro dei Dieci Anelli', actor:'Simu Liu', g:'Avengers', u:'Terra-616', img:'char/shangchi', color:'#d44a3a',
    who:"Figlio di Xu Wenwu, addestrato fin da bambino come assassino. Rinnega il padre, ne eredita gli anelli e diventa un eroe.",
    path:[
      ['shang-chi',"Affronta il padre a Ta Lo, eredita i Dieci Anelli e incontra Wong, Bruce e Carol."]
    ],
    where:"Alleato degli Avengers; il segnale degli anelli resta un mistero. L'organizzazione dei Dieci Anelli, senza di lui, riappare in VisionQuest. Confermato in Doomsday." },
  { id:'kate', n:'Kate Bishop', a:'Occhio di Falco', actor:'Hailee Steinfeld', g:'Avengers', u:'Terra-616', img:'char/kate', color:'#7b3fa0',
    who:"Giovane arciera di New York, fan di Clint da quando lui l'ha salvata da bambina durante l'invasione di New York. Brillante, impulsiva, spiritosa.",
    path:[
      ['hawkeye',"Fa squadra con Clint, affronta Kingpin e diventa amica di Yelena. Clint le passa il nome di Occhio di Falco."]
    ],
    where:"Confermata in Doomsday." },
  { id:'carol', n:'Carol Danvers', a:'Captain Marvel', actor:'Brie Larson', g:'Avengers', u:'Terra-616', img:'char/carol', color:'#c7344b',
    who:"Pilota potenziata dal Tesseract: probabilmente l'Avenger più forte di tutti.",
    path:[
      ['captain-marvel',"Scopre il suo passato e si ribella ai Kree."],
      ['endgame',"Distrugge la nave di Thanos."],
      ['shang-chi',"In ologramma studia i Dieci Anelli."],
      ['the-marvels',"Scambia i poteri con Monica e Kamala; perde Monica in un'altra realtà."],
      ['brand-new-day',"Nella riedizione Strange rivela che Doom l'ha già presa."]
    ],
    where:"Prigioniera di Doom, secondo Strange." },
  { id:'monica', n:'Monica Rambeau', a:'Photon', actor:'Teyonah Parris', g:'Avengers', u:'Terra-616', img:'char/monica', color:'#3a7bd5',
    who:"Figlia della migliore amica di Carol. Ottiene poteri attraversando la barriera di Westview e vede l'energia.",
    path:[
      ['wandavision',"Entra a Westview e ne esce con i poteri."],
      ['the-marvels',"Chiude lo squarcio e resta bloccata in un universo con Binary e la Bestia."]
    ],
    where:"In un universo degli X-Men, insieme a Hank McCoy." },
  { id:'natasha', n:'Natasha Romanoff', a:'Vedova Nera', actor:'Scarlett Johansson', g:'Avengers', u:'Terra-616', img:'char/natasha', color:'#2f2f2f',
    who:"Spia addestrata nella Stanza Rossa che trova negli Avengers la sua famiglia.",
    path:[
      ['iron-man-2',"Agente S.H.I.E.L.D. sotto copertura."],
      ['avengers',"Membro fondatore; inganna Loki."],
      ['winter-soldier',"Con Steve smaschera l'HYDRA."],
      ['age-of-ultron',"Si avvicina a Bruce."],
      ['civil-war',"Prima con Tony, poi lascia scappare Steve."],
      ['black-widow',"Ritrova la sua famiglia e distrugge la Stanza Rossa."],
      ['infinity-war',"Combatte in Wakanda."],
      ['endgame',"Si sacrifica su Vormir per la Gemma dell'Anima."]
    ],
    where:"È morta. La sua eredità passa a Yelena." },
  { id:'clint', n:'Clint Barton', a:'Occhio di Falco', actor:'Jeremy Renner', g:'Avengers', u:'Terra-616', img:'char/clint', color:'#5b3a8c',
    who:"Arciere infallibile, padre di famiglia, migliore amico di Natasha.",
    path:[
      ['avengers',"Controllato da Loki, poi liberato."],
      ['age-of-ultron',"Ci porta nella sua fattoria."],
      ['endgame',"Diventa Ronin dopo lo schiocco; perde Natasha su Vormir."],
      ['hawkeye',"Chiude con il passato e passa il testimone a Kate."]
    ],
    where:"In pensione con la famiglia." },
  { id:'spidey', n:'Peter Parker', a:'Spider-Man', actor:'Tom Holland', g:'Avengers', u:'Terra-616', img:'char/spidey', color:'#d0312d',
    who:"Un ragazzo del Queens che ha perso tutto per proteggere gli altri, compreso il proprio nome.",
    path:[
      ['civil-war',"Tony lo recluta all'aeroporto di Lipsia."],
      ['homecoming',"Impara a essere un eroe senza la tuta di Stark."],
      ['infinity-war',"Combatte su Titano e svanisce tra le braccia di Tony."],
      ['endgame',"Torna e assiste alla morte di Tony."],
      ['far-from-home',"Mysterio rivela la sua identità."],
      ['no-way-home',"Perde May; il mondo dimentica Peter Parker."],
      ['brand-new-day',"Sviluppa poteri organici, ferma Jean Grey e si riavvicina a Ned. Lo Spidey Tracker lo segnala nello spazio."]
    ],
    where:"A New York, meno solo di prima. La sua presenza in Doomsday non è confermata." },
  // ------------------------------------------------------------ NEW AVENGERS
  { id:'yelena', n:'Yelena Belova', a:'Black Widow', actor:'Florence Pugh', g:'New Avengers', u:'Terra-616', img:'char/yelena', color:'#4a4a52',
    who:"Sorella adottiva di Natasha, cresciuta nella Stanza Rossa. Ironica fuori, svuotata dentro: impara a non restare sola.",
    path:[
      ['black-widow',"Ritrova Natasha e insieme liberano le Vedove."],
      ['hawkeye',"Vuole uccidere Clint, poi scopre la verità su Natasha."],
      ['thunderbolts',"Guida la squadra, salva Bob dal Void e diventa leader dei New Avengers."],
      ['brand-new-day',"Ora chiamata Black Widow, passa informazioni a Peter sul Damage Control."]
    ],
    where:"Leader dei New Avengers nella ex Torre degli Avengers." },
  { id:'bucky', n:'Bucky Barnes', a:'Soldato d\'Inverno', actor:'Sebastian Stan', g:'New Avengers', u:'Terra-616', img:'char/bucky', color:'#3d4a5c',
    who:"Il migliore amico di Steve, trasformato dall'HYDRA in un assassino. Ha passato anni a riprendersi la mente e a riparare i torti.",
    path:[
      ['first-avenger',"Precipita da un treno e viene creduto morto."],
      ['winter-soldier',"È il Soldato d'Inverno; salva Steve dal fiume."],
      ['civil-war',"Incastrato da Zemo; si scopre che ha ucciso i genitori di Tony."],
      ['black-panther',"Curato in Wakanda (dopo i titoli)."],
      ['infinity-war',"Combatte in Wakanda e svanisce."],
      ['endgame',"Saluta Steve per l'ultima volta."],
      ['falcon-ws',"Affronta il senso di colpa accanto a Sam."],
      ['thunderbolts',"Deputato al Congresso, si unisce al gruppo e fa da fratello maggiore."]
    ],
    where:"Membro dei New Avengers." },
  { id:'walker', n:'John Walker', a:'U.S. Agent', actor:'Wyatt Russell', g:'New Avengers', u:'Terra-616', img:'char/walker', color:'#2f4f8f',
    who:"Soldato decorato scelto come nuovo Captain America. Prende il siero, uccide un uomo davanti a tutti e perde lo scudo.",
    path:[
      ['falcon-ws',"Captain America per il governo, poi destituito; Valentina lo recluta."],
      ['thunderbolts',"Arrogante e insicuro, impara a far parte di una squadra."]
    ],
    where:"Membro dei New Avengers." },
  { id:'redguardian', n:'Alexei Shostakov', a:'Red Guardian', actor:'David Harbour', g:'New Avengers', u:'Terra-616', img:'char/redguardian', color:'#b0272b',
    who:"Supersoldato sovietico, «padre» di Natasha e Yelena durante la missione in Ohio. Spaccone ma con un cuore enorme.",
    path:[
      ['black-widow',"Esce di prigione e ritrova le «figlie»."],
      ['thunderbolts',"Fa l'autista di limousine, poi torna in azione con Yelena."]
    ],
    where:"Membro dei New Avengers." },
  { id:'ghost', n:'Ava Starr', a:'Ghost', actor:'Hannah John-Kamen', g:'New Avengers', u:'Terra-616', img:'char/ghost', color:'#7f8c8d',
    who:"Rimasta molecolarmente instabile per un incidente quantico, può attraversare la materia.",
    path:[
      ['ant-man-wasp',"Antagonista; cerca una cura nel Regno Quantico."],
      ['thunderbolts',"Ora sicaria di Valentina, entra nella squadra."]
    ],
    where:"Membro dei New Avengers." },
  { id:'sentry', n:'Bob Reynolds', a:'Sentry / Void', actor:'Lewis Pullman', g:'New Avengers', u:'Terra-616', img:'char/sentry', color:'#e2c044',
    who:"Uomo fragile trasformato dal Progetto Sentry in un essere quasi onnipotente. Il suo dolore è il Void, un'oscurità capace di cancellare le persone.",
    path:[
      ['thunderbolts',"Diventa Sentry, poi il Void inghiotte New York; Yelena e gli altri lo salvano."]
    ],
    where:"Nei New Avengers, ma il Void può tornare." },
  // ------------------------------------------------------------ MAGIA E TVA
  { id:'loki', n:'Loki', a:'Dio dell\'Inganno', actor:'Tom Hiddleston', g:'Magia e TVA', u:'Fine del Tempo', img:'char/loki', color:'#2e8b57',
    who:"Attenzione alle due versioni: il Loki «originale» muore in Infinity War; quello di oggi è la variante fuggita nel 2012, che ha imparato chi è e ha scelto di sacrificarsi.",
    path:[
      ['thor',"Scopre di essere figlio di Laufey e tenta di prendere Asgard."],
      ['avengers',"Invade New York con i Chitauri."],
      ['dark-world',"Si allea con Thor, finge la morte e si siede sul trono di Odino."],
      ['ragnarok',"Aiuta Thor a salvare il popolo."],
      ['infinity-war',"(L'originale) Viene ucciso da Thanos."],
      ['endgame',"(La variante) Scappa con il Tesseract dal 2012."],
      ['loki',"Arrestato dalla TVA; scopre Colui che Rimane e alla fine diventa il custode delle linee temporali."],
      ['quantumania',"Dopo i titoli osserva Victor Timely con Mobius."],
      ['endgame-encore',"Lascia la Fine del Tempo e bussa da Steve e Peggy."]
    ],
    where:"Regge il multiverso dal suo trono, eppure è uscito per cercare Steve. Confermato in Doomsday." },
  { id:'mobius', n:'Mobius M. Mobius', a:'agente TVA', actor:'Owen Wilson', g:'Magia e TVA', u:'TVA', img:'char/mobius', color:'#8a6d3b',
    who:"Analista della TVA, appassionato di moto d'acqua e di insalate. Amico vero di Loki.",
    path:[
      ['loki',"Recluta Loki, scopre che gli agenti sono varianti con la memoria cancellata e resta alla TVA."],
      ['endgame-encore',"Con O.B. e Casey vede il multiverso collassare."]
    ],
    where:"Alla TVA, davanti al collasso delle realtà. Confermato in Doomsday." },
  { id:'ob', n:'Ouroboros «O.B.»', a:'tecnico TVA', actor:'Ke Huy Quan', g:'Magia e TVA', u:'TVA', img:'char/ob', color:'#a0522d',
    who:"Il geniale (e caotico) tecnico che conosce ogni macchina della TVA.",
    path:[
      ['loki',"Aiuta Loki a capire lo scivolamento nel tempo e il Telaio Temporale."],
      ['endgame-encore',"Si accorge per primo che il multiverso sta collassando."]
    ],
    where:"Alla TVA." },
  { id:'strange', n:'Stephen Strange', a:'Doctor Strange', actor:'Benedict Cumberbatch', g:'Magia e TVA', u:'Terra-616', img:'char/strange', color:'#9b2335',
    who:"Ex neurochirurgo arrogante diventato Stregone Supremo. Ha visto 14 milioni di futuri e spesso pensa di sapere cosa è meglio per tutti.",
    path:[
      ['doctor-strange',"Impara la magia e sconfigge Dormammu."],
      ['ragnarok',"Indica a Thor dove trovare Odino."],
      ['infinity-war',"Cede la Gemma del Tempo a Thanos per salvare Tony: «era l'unico modo»."],
      ['endgame',"Torna e porta tutti gli eroi sul campo di battaglia."],
      ['no-way-home',"Il suo incantesimo rompe il multiverso."],
      ['mom',"Affronta Wanda, usa il Darkhold e ottiene il terzo occhio; segue Clea nella Dimensione Oscura."],
      ['brand-new-day',"(Riedizione) Esce da uno specchio nel Sanctum: Doom gli dà la caccia."]
    ],
    where:"Nel Sanctum con Wong, sotto attacco. Di Clea non sappiamo nulla." },
  { id:'wong', n:'Wong', a:'Stregone Supremo', actor:'Benedict Wong', g:'Magia e TVA', u:'Terra-616', img:'char/wong', color:'#b5651d',
    who:"Bibliotecario di Kamar-Taj, poi Stregone Supremo durante i cinque anni dello schiocco. Ironico e leale.",
    path:[
      ['doctor-strange',"Custode della biblioteca."],
      ['infinity-war',"Difende il Sanctum dagli scagnozzi di Thanos."],
      ['shang-chi',"Recluta Shang-Chi."],
      ['no-way-home',"Sconsiglia l'incantesimo a Strange."],
      ['mom',"Stregone Supremo, combatte Wanda."],
      ['she-hulk',"Fa amicizia con Jennifer."],
      ['brand-new-day',"(Riedizione) Accoglie Strange nel Sanctum prima dell'attacco."]
    ],
    where:"Nel Sanctum Sanctorum sotto attacco." },
  { id:'clea', n:'Clea', a:'stregona della Dimensione Oscura', actor:'Charlize Theron', g:'Magia e TVA', u:'Dimensione Oscura', img:'char/clea', color:'#7a3fa0',
    who:"Stregona legata alla Dimensione Oscura (nei fumetti è nipote di Dormammu e compagna di Strange).",
    path:[
      ['mom',"Dopo i titoli rimprovera Strange per aver causato un'incursione e lo porta con sé."]
    ],
    where:"Sconosciuto: Strange torna senza di lei." },
  { id:'wanda', n:'Wanda Maximoff', a:'Scarlet Witch', actor:'Elizabeth Olsen', g:'Magia e TVA', u:'Terra-616', img:'char/wanda', color:'#c0143c',
    who:"La strega più potente dell'universo. Il suo dolore ha creato mondi interi e ha quasi distrutto il multiverso.",
    path:[
      ['age-of-ultron',"Con il fratello Pietro passa dall'HYDRA agli Avengers; Pietro muore."],
      ['civil-war',"Si schiera con Steve; si lega a Visione."],
      ['infinity-war',"Distrugge la Gemma della Mente, ma Thanos uccide Visione comunque."],
      ['endgame',"Affronta Thanos da sola, furiosa."],
      ['wandavision',"Crea Westview, Billy e Tommy; diventa Scarlet Witch e prende il Darkhold."],
      ['mom',"Dà la caccia ad America; poi distrugge il Darkhold e il Monte Wundagore le crolla addosso."],
      ['visionquest',"Dopo i titoli Doom la risveglia sotto le macerie: vuole il suo potere."]
    ],
    where:"Viva, ma prigioniera di Doom, che vuole usarla come «batteria» di potere." },
  { id:'vision', n:'Visione', a:'White Vision', actor:'Paul Bettany', g:'Magia e TVA', u:'Terra-616', img:'char/vision', color:'#c9c9c9',
    who:"Nato dalla Gemma della Mente, J.A.R.V.I.S. e il corpo pensato per Ultron. Ucciso da Thanos, ricostruito bianco dallo S.W.O.R.D.",
    path:[
      ['age-of-ultron',"Nasce e solleva Mjolnir."],
      ['civil-war',"Si innamora di Wanda."],
      ['infinity-war',"Muore due volte per mano di Thanos."],
      ['wandavision',"La versione bianca recupera i ricordi e vola via."],
      ['visionquest',"Accetta il passato, riconosce Tommy come figlio e ritrova Billy."]
    ],
    where:"Con Tommy e Billy. Wanda è viva, ma lui non lo sa." },
  { id:'billy', n:'Billy Maximoff', a:'Wiccan', actor:'Joe Locke', g:'Magia e TVA', u:'Terra-616', img:'char/billy', color:'#4169e1',
    who:"Figlio di Wanda nato a Westview, rinato nel corpo dell'adolescente William Kaplan. Mago potentissimo.",
    path:[
      ['wandavision',"Bambino creato da Wanda."],
      ['agatha',"Percorre la Strada delle Streghe e ritrova i poteri."],
      ['visionquest',"Arriva nel finale e aiuta Tommy a riparare Visione."]
    ],
    where:"A Eastview, con Visione e Tommy." },
  { id:'tommy', n:'Tommy Maximoff', a:'Speed', actor:'Ruaridh Mollica', g:'Magia e TVA', u:'Terra-616', img:'char/tommy', color:'#7cb342',
    who:"Il gemello velocista, rinato come Thomas Shepherd. Ladruncolo di Londra con una gran voglia di famiglia.",
    path:[
      ['wandavision',"Bambino creato da Wanda."],
      ['visionquest',"Catturato da Paladin, fugge con Visione e lo riconosce come padre."]
    ],
    where:"Con Visione e Billy." },
  { id:'agatha', n:'Agatha Harkness', a:'', actor:'Kathryn Hahn', g:'Magia e TVA', u:'Terra-616', img:'char/agatha', color:'#5d3f8c',
    who:"Strega secolare che voleva il potere di Wanda.",
    path:[
      ['wandavision',"Smascherata e imprigionata da Wanda a Westview."],
      ['agatha',"Senza poteri, guida Billy sulla Strada delle Streghe."]
    ],
    where:"Il suo arco si chiude in Agatha All Along." },
  // ------------------------------------------------------------ WAKANDA E TALOKAN
  { id:'tchalla', n:"T'Challa", a:'Black Panther', actor:'Chadwick Boseman', g:'Wakanda e Talokan', u:'Terra-616', img:'char/tchalla', color:'#5b2c83',
    who:"Re saggio del Wakanda che ha aperto il suo paese al mondo.",
    path:[
      ['civil-war',"Debutta cercando vendetta per il padre."],
      ['black-panther',"Diventa re e sconfigge Killmonger."],
      ['infinity-war',"Guida la difesa del Wakanda."],
      ['endgame',"Torna per la battaglia finale."],
      ['wakanda-forever',"Morto di malattia; ha un figlio, Toussaint."]
    ],
    where:"Morto. L'eredità passa a Shuri." },
  { id:'shuri', n:'Shuri', a:'Black Panther', actor:'Letitia Wright', g:'Wakanda e Talokan', u:'Terra-616', img:'char/shuri', color:'#6a1b9a',
    who:"Sorella di T'Challa, il genio scientifico del Wakanda. Ha perso fratello e madre e ha scelto la pace al posto della vendetta.",
    path:[
      ['black-panther',"Crea la tecnologia del fratello."],
      ['infinity-war',"Prova a estrarre la Gemma da Visione e svanisce."],
      ['endgame',"Torna per la battaglia finale."],
      ['wakanda-forever',"Diventa Black Panther e risparmia Namor."]
    ],
    where:"Black Panther, protettrice del Wakanda. Confermata in Doomsday." },
  { id:'mbaku', n:"M'Baku", a:'capo dei Jabari', actor:'Winston Duke', g:'Wakanda e Talokan', u:'Terra-616', img:'char/mbaku', color:'#6d4c41',
    who:"Capo della tribù dei Jabari, delle montagne. Da rivale a pilastro del Wakanda.",
    path:[
      ['black-panther',"Sfida T'Challa, poi lo salva."],
      ['infinity-war',"Combatte contro l'esercito di Thanos."],
      ['endgame',"In battaglia con i Jabari."],
      ['wakanda-forever',"Consiglia Shuri e sfida per il trono."]
    ],
    where:"Uno dei leader del Wakanda. Confermato in Doomsday." },
  { id:'namor', n:'Namor', a:"K'uk'ulkan", actor:'Tenoch Huerta Mejía', g:'Wakanda e Talokan', u:'Terra-616', img:'char/namor', color:'#127a8a',
    who:"Re di Talokan, regno sottomarino maya. Mutante di secoli, vola grazie alle ali alle caviglie e respira sia in acqua sia fuori.",
    path:[
      ['wakanda-forever',"Minaccia il Wakanda, uccide Ramonda, poi accetta l'alleanza con Shuri. Ma dice a Namora che il Wakanda è ora vulnerabile."]
    ],
    where:"Alleato ambiguo del Wakanda. Confermato in Doomsday." },
  { id:'namora', n:'Namora', a:'guerriera di Talokan', actor:'Mabel Cadena', g:'Wakanda e Talokan', u:'Terra-616', img:'char/namora', color:'#1e8c7e',
    who:"Braccio destro di Namor, guerriera feroce e diffidente verso il mondo di superficie.",
    path:[ ['wakanda-forever',"Combatte il Wakanda; non approva la pace con Shuri."] ],
    where:"A Talokan. Confermata in Doomsday." },
  { id:'attuma', n:'Attuma', a:'generale di Talokan', actor:'Alex Livinalli', g:'Wakanda e Talokan', u:'Terra-616', img:'char/attuma', color:'#2b6a7c',
    who:"Il guerriero più potente di Talokan, con un elmo a forma di squalo martello.",
    path:[ ['wakanda-forever',"Guida l'attacco alla nave americana e a Wakanda."] ],
    where:"A Talokan. Confermato in Doomsday." },
  // ------------------------------------------------------------ COSMO
  { id:'quill', n:'Peter Quill', a:'Star-Lord', actor:'Chris Pratt', g:'Cosmo', u:'Terra-616', img:'char/quill', color:'#b5562b',
    who:"Rapito dalla Terra da bambino, ladro spaziale, capo dei Guardiani.",
    path:[
      ['gotg',"Forma i Guardiani."],
      ['gotg2',"Uccide il padre Ego; perde Yondu."],
      ['infinity-war',"Perde Gamora e colpisce Thanos nel momento sbagliato."],
      ['endgame',"Conosce una Gamora del 2014 che non lo ama."],
      ['gotg3',"Salva Rocket e torna sulla Terra dal nonno."]
    ],
    where:"Sulla Terra. Non annunciato in Doomsday." },
  { id:'rocket', n:'Rocket', a:'', actor:'Bradley Cooper (voce)', g:'Cosmo', u:'Terra-616', img:'char/rocket', color:'#8d6e63',
    who:"Procione modificato dall'Alto Evoluzionario, genio delle armi.",
    path:[
      ['gotg',"Fondatore dei Guardiani."],
      ['infinity-war',"Con Thor forgia Stormbreaker."],
      ['endgame',"Va ad Asgard 2013 con Thor."],
      ['gotg3',"Affronta il suo passato e diventa capo dei nuovi Guardiani."]
    ],
    where:"Capitano dei nuovi Guardiani." },
  { id:'fury', n:'Nick Fury', a:'', actor:'Samuel L. Jackson', g:'Cosmo', u:'Terra-616', img:'char/fury', color:'#333',
    who:"L'uomo che ha messo insieme gli Avengers.",
    path:[
      ['iron-man',"Dopo i titoli: l'Iniziativa Avengers."],
      ['avengers',"Riunisce la squadra."],
      ['captain-marvel',"Incontra Carol nel 1995."],
      ['infinity-war',"Dopo i titoli chiama Carol."],
      ['the-marvels',"Coordina Carol, Monica e Kamala dalla S.A.B.E.R."]
    ],
    where:"Nello spazio, alla stazione S.A.B.E.R." },
  // ------------------------------------------------------------ FANTASTICI QUATTRO
  { id:'reed', n:'Reed Richards', a:'Mister Fantastic', actor:'Pedro Pascal', g:'Fantastici Quattro', u:'Terra-828', img:'char/reed', color:'#2f6fd6',
    who:"La mente più brillante della Terra-828: può allungare il corpo. Razionale fino all'eccesso, impara a fidarsi della famiglia. Nei fumetti è il grande rivale di Doom.",
    path:[
      ['ff-2025',"Guida la difesa contro Galactus e salva Franklin."],
      ['mom',"(Una variante della Terra-838, con John Krasinski) membro degli Illuminati, ucciso da Wanda."]
    ],
    where:"Sulla Terra-828; la loro nave sta entrando nel nostro universo (Thunderbolts*)." },
  { id:'sue', n:'Sue Storm', a:'Donna Invisibile', actor:'Vanessa Kirby', g:'Fantastici Quattro', u:'Terra-828', img:'char/sue', color:'#3c8ce0',
    who:"Può diventare invisibile e creare campi di forza. Il vero cuore e leader della famiglia.",
    path:[ ['ff-2025',"Respinge Galactus da sola, muore e viene riportata in vita da Franklin. Quattro anni dopo trova Doom accanto al figlio."] ],
    where:"Ha visto Doom con Franklin." },
  { id:'johnny', n:'Johnny Storm', a:'Torcia Umana', actor:'Joseph Quinn', g:'Fantastici Quattro', u:'Terra-828', img:'char/johnny', color:'#ff7a1a',
    who:"Fratello di Sue: si infiamma e vola. Sembra superficiale, ma è lui a decifrare il linguaggio di Galactus.",
    path:[ ['ff-2025',"Si lega a Silver Surfer e la convince a ribellarsi."] ],
    where:"Sulla Terra-828." },
  { id:'ben', n:'Ben Grimm', a:'La Cosa', actor:'Ebon Moss-Bachrach', g:'Fantastici Quattro', u:'Terra-828', img:'char/ben', color:'#d27b3a',
    who:"Migliore amico di Reed, con un corpo di roccia e il cuore più tenero del gruppo.",
    path:[ ['ff-2025',"Protegge la famiglia e la città contro Galactus."] ],
    where:"Sulla Terra-828." },
  { id:'franklin', n:'Franklin Richards', a:'', actor:'', g:'Fantastici Quattro', u:'Terra-828', img:'char/franklin', color:'#6fb7ff',
    who:"Il figlio di Reed e Sue. Ha un potere cosmico che persino Galactus voleva: ha riportato in vita sua madre.",
    path:[ ['ff-2025',"Nasce, attira Galactus, resuscita Sue. Quattro anni dopo Doom si inginocchia accanto a lui."] ],
    where:"Nel mirino di Doom." },
  { id:'herbie', n:'H.E.R.B.I.E.', a:'', actor:'', g:'Fantastici Quattro', u:'Terra-828', img:'char/herbie', color:'#9aa3a0',
    who:"Il robot assistente dei Fantastici Quattro, babysitter di Franklin.",
    path:[ ['ff-2025',"Aiuta la famiglia e protegge il bambino."] ],
    where:"Con la famiglia Richards." },
  { id:'galactus', n:'Galactus', a:'il Divoratore di Mondi', actor:'Ralph Ineson', g:'Fantastici Quattro', u:'Terra-828', img:'char/galactus', color:'#5c4b8a',
    who:"Entità cosmica che consuma pianeti per sopravvivere.",
    path:[ ['ff-2025',"Vuole Franklin come successore; viene spedito lontano."] ],
    where:"Lontano dalla Terra-828." },
  // ------------------------------------------------------------ X-MEN E DEADPOOL
  { id:'xavier', n:'Charles Xavier', a:'Professor X', actor:'Patrick Stewart', g:'X-Men e Deadpool', u:'Terra-10005', img:'char/xavier', color:'#3a5f9e',
    who:"Il telepate più potente del mondo, fondatore degli X-Men. Crede che umani e mutanti possano convivere.",
    path:[
      ['xmen',"Accoglie Logan e Rogue; ferma Magneto."],
      ['x2',"Rapito da Stryker e usato tramite Cerebro."],
      ['last-stand',"Disintegrato dalla Fenice (ma la sua mente sopravvive)."],
      ['first-class',"(Giovane, James McAvoy) Conosce Erik e resta paralizzato."],
      ['dofp',"I due Xavier collaborano per cambiare la storia."],
      ['logan',"Anziano e malato, muore."],
      ['mom',"Una variante della Terra-838 negli Illuminati, uccisa da Wanda."]
    ],
    where:"La versione di Doomsday arriva dalla Terra-10005 con gli X-Men originali." },
  { id:'magneto', n:'Erik Lehnsherr', a:'Magneto', actor:'Ian McKellen', g:'X-Men e Deadpool', u:'Terra-10005', img:'char/magneto', color:'#8e2a2a',
    who:"Sopravvissuto ad Auschwitz, controlla il metallo. Vuole proteggere i mutanti con ogni mezzo. Amico-nemico di Charles da sempre.",
    path:[
      ['xmen',"Cerca di mutare i leader mondiali."],
      ['x2',"Alleato temporaneo degli X-Men, poi li tradisce."],
      ['last-stand',"Guida l'esercito mutante; perde (per poco) i poteri."],
      ['first-class',"(Giovane, Michael Fassbender) Diventa Magneto."],
      ['dofp',"Gioca a scacchi con Charles nel futuro distrutto."]
    ],
    where:"In Doomsday con gli X-Men originali." },
  { id:'cyclops', n:'Scott Summers', a:'Ciclope', actor:'James Marsden', g:'X-Men e Deadpool', u:'Terra-10005', img:'char/cyclops', color:'#c53a2a',
    who:"Leader sul campo degli X-Men: i suoi occhi sparano raggi ottici, controllati da un visore. Innamorato di Jean.",
    path:[
      ['xmen',"Guida la squadra; rivale di Logan per Jean."],
      ['x2',"Plagiato da Stryker, combatte Jean; poi la perde."],
      ['last-stand',"Ucciso dalla Fenice al lago Alkali."],
      ['dofp',"Vivo nel futuro modificato."]
    ],
    where:"Torna in Doomsday con gli X-Men originali." },
  { id:'beast', n:'Hank McCoy', a:'Bestia', actor:'Kelsey Grammer', g:'X-Men e Deadpool', u:'Terra-10005 / altra realtà', img:'char/beast', color:'#3f51b5',
    who:"Scienziato e politico mutante dal corpo blu e peloso, colto e gentile.",
    path:[
      ['last-stand',"Segretario per gli Affari Mutanti."],
      ['first-class',"(Giovane, Nicholas Hoult) Prova a curare il proprio aspetto."],
      ['dofp',"Aiuta Charles negli anni '70."],
      ['the-marvels',"Dopo i titoli accoglie Monica in un universo con gli X-Men."]
    ],
    where:"Con Monica in un'altra realtà. Confermato in Doomsday." },
  { id:'nightcrawler', n:'Kurt Wagner', a:'Nightcrawler', actor:'Alan Cumming', g:'X-Men e Deadpool', u:'Terra-10005', img:'char/nightcrawler', color:'#283593',
    who:"Mutante blu con la coda, si teletrasporta. Ex artista di circo, profondamente religioso.",
    path:[
      ['x2',"Controllato da Stryker attacca la Casa Bianca; poi aiuta gli X-Men a salvare Xavier."],
      ['apocalypse',"(Giovane, Kodi Smit-McPhee) Entra nella scuola."]
    ],
    where:"Torna in Doomsday con Alan Cumming." },
  { id:'mystique', n:'Raven Darkhölme', a:'Mystica', actor:'Rebecca Romijn', g:'X-Men e Deadpool', u:'Terra-10005', img:'char/mystique', color:'#1565c0',
    who:"Mutaforma dalla pelle blu, braccio destro di Magneto. Nella linea dei giovani X-Men è la sorella adottiva di Charles.",
    path:[
      ['xmen',"Infiltrata per Magneto."],
      ['x2',"Lo fa evadere."],
      ['last-stand',"Perde i poteri con la cura e Magneto la abbandona."],
      ['first-class',"(Giovane, Jennifer Lawrence) Cresce con Charles."],
      ['dofp',"Al centro della missione: non deve uccidere Trask."]
    ],
    where:"Torna in Doomsday con Rebecca Romijn." },
  { id:'wolverine-fox', n:'Logan', a:'Wolverine (X-Men originali)', actor:'Hugh Jackman', g:'X-Men e Deadpool', u:'Terra-10005', img:'char/wolverine-fox', color:'#f2b705',
    who:"Mutante con fattore rigenerante e scheletro di adamantio. Il cuore della saga X-Men di Fox.",
    path:[
      ['xmen',"Arriva alla scuola con Rogue."],
      ['x2',"Scopre il legame con Stryker."],
      ['last-stand',"Uccide Jean/Fenice."],
      ['origins',"L'origine di Arma X."],
      ['dofp',"Viaggia nel 1973 con la mente."],
      ['logan',"Muore per salvare Laura: per questo la Terra-10005 sta morendo."]
    ],
    where:"Morto. Il suo posto è preso dalla variante di Deadpool & Wolverine." },
  { id:'wolverine', n:'Wolverine', a:'la variante «peggiore»', actor:'Hugh Jackman', g:'X-Men e Deadpool', u:'Terra-10005 (adottiva)', img:'char/wolverine', color:'#f2b705',
    who:"Un Logan di un'altra realtà che ha fallito con i suoi X-Men. Diventa il nuovo «essere ancora» della Terra-10005.",
    path:[ ['deadpool-wolverine',"Reclutato da Wade, finisce nel Vuoto, ritrova uno scopo e salva l'universo di Wade."] ],
    where:"Sulla Terra-10005 con Wade. Non confermato in Doomsday." },
  { id:'deadpool', n:'Wade Wilson', a:'Deadpool', actor:'Ryan Reynolds', g:'X-Men e Deadpool', u:'Terra-10005', img:'char/deadpool', color:'#c62828',
    who:"Mercenario rigenerante e chiacchierone che sa di essere in un film.",
    path:[
      ['deadpool',"Nasce Deadpool."],
      ['deadpool-2',"Protegge Russell, salva Vanessa."],
      ['deadpool-wolverine',"Salva la Terra-10005 con Wolverine."]
    ],
    where:"Sulla Terra-10005. Non confermato." },
  { id:'gambit', n:'Remy LeBeau', a:'Gambit', actor:'Channing Tatum', g:'X-Men e Deadpool', u:'Vuoto → ?', img:'char/gambit', color:'#8e24aa',
    who:"Mutante di New Orleans che carica di energia cinetica gli oggetti, soprattutto carte da gioco, facendoli esplodere. Ha un accento cajun quasi incomprensibile.",
    path:[
      ['origins',"(Un'altra versione, Taylor Kitsch) Aiuta Logan."],
      ['deadpool-wolverine',"Membro della Resistenza nel Vuoto; resta indietro a combattere per coprire Wade e Logan."]
    ],
    where:"Confermato in Doomsday: come sia tornato è un mistero." },
  { id:'x23', n:'Laura Kinney', a:'X-23', actor:'Dafne Keen', g:'X-Men e Deadpool', u:'Terra-?', img:'char/x23', color:'#e57373',
    who:"Bambina creata dal DNA di Logan, con artigli anche ai piedi.",
    path:[ ['logan',"Logan muore per salvarla."], ['deadpool-wolverine',"Ritrovata nel Vuoto, si unisce a Wade e Logan."] ],
    where:"Con Wade e Logan." },
  { id:'jean-fox', n:'Jean Grey', a:'Fenice (X-Men originali)', actor:'Famke Janssen', g:'X-Men e Deadpool', u:'Terra-10005', img:'char/jean-fox', color:'#e65100',
    who:"Telepate e telecineta che ospita la Fenice, forza capace di distruggere tutto.",
    path:[ ['xmen',"Medico della squadra."], ['x2',"Si sacrifica al lago Alkali."], ['last-stand',"Diventa Fenice; Logan la uccide."], ['dofp',"Viva nel futuro modificato."] ],
    where:"Non annunciata in Doomsday." },
  { id:'storm', n:'Ororo Munroe', a:'Tempesta', actor:'Halle Berry', g:'X-Men e Deadpool', u:'Terra-10005', img:'char/storm', color:'#90a4ae',
    who:"Controlla il tempo atmosferico; insegnante alla scuola di Xavier.",
    path:[ ['xmen',"Con gli X-Men sulla Statua della Libertà."], ['x2',"Salva i bambini con Jean."], ['last-stand',"Guida la nuova scuola."], ['dofp',"Nel futuro con le Sentinelle."] ],
    where:"Il suo ritorno non è verificato." },
  { id:'jean', n:'Jean Grey', a:'(MCU)', actor:'Sadie Sink', g:'X-Men e Deadpool', u:'Terra-616', img:'char/jean', color:'#ff7043',
    who:"Una nuova Jean Grey, nel MCU: giovane telepate che salta da un corpo all'altro. Il Department of Damage Control ha imprigionato lei e la sorella Sara, morta in prigionia.",
    path:[ ['brand-new-day',"Attacca il DODC per la verità su Sara, scontra Spider-Man e alla fine lascia New York."] ],
    where:"Libera, lontano da New York. Non annunciata in Doomsday." },
  // ------------------------------------------------------------ ANTAGONISTI
  { id:'doom', n:'Victor von Doom', a:'Doctor Doom', actor:'Robert Downey Jr.', g:'Antagonisti', u:'Terra-828', img:'char/doom', color:'#2f8f4e',
    who:"Sovrano della Latveria sulla Terra-828, genio scientifico e stregone. Kevin Feige ha chiarito che non è una variante di Tony Stark. I registi lo descrivono gotico, egocentrico e profondamente segnato dalla perdita di un figlio. Ha con sé una congrega di streghe latveriane mascherate.",
    path:[
      ['ff-2025',"Durante i titoli si inginocchia accanto a Franklin."],
      ['visionquest',"Risveglia Wanda sotto il Monte Wundagore: vuole il suo potere."],
      ['endgame-encore',"Preleva Bruce Banner; si scopre che il martello dei titoli è lui che forgia la maschera."],
      ['brand-new-day',"(Riedizione) Dà la caccia a Strange: ha già preso Banner e Captain Marvel."]
    ],
    where:"Sta collezionando gli esseri capaci di fermare le incursioni. L'antagonista di Doomsday." },
  { id:'witches', n:'Le streghe latveriane', a:'la congrega di Doom', actor:'', g:'Antagonisti', u:'Terra-828', img:null, color:'#1f6b3a', newChar:true,
    who:"Streghe mascherate al servizio di Doom, indicate tra gli elementi del film. Nei fumetti Doom unisce scienza e stregoneria; qui ha una vera e propria congrega.",
    path:[],
    where:"Mai viste: debuttano in Doomsday." },
  { id:'huller', n:'Il ruolo segreto di Sandra Hüller', a:'', actor:'Sandra Hüller', g:'Antagonisti', u:'?', img:null, color:'#555', newChar:true,
    who:"L'attrice tedesca (Anatomia di una caduta, La zona d'interesse) è nel cast con un ruolo tenuto nascosto.",
    path:[],
    where:"Un mistero fino all'uscita." },
  { id:'thanos', n:'Thanos', a:'il Titano Pazzo', actor:'Josh Brolin', g:'Antagonisti', u:'Terra-616', img:'char/thanos', color:'#6a4c93',
    who:"Il cattivo della Saga dell'Infinito: ha dimezzato la vita nell'universo.",
    path:[ ['avengers',"Primo sguardo dopo i titoli."], ['age-of-ultron',"Indossa il Guanto."], ['infinity-war',"Vince."], ['endgame',"Ucciso due volte."] ],
    where:"Morto." },
  { id:'ross', n:'Thaddeus Ross', a:'Red Hulk', actor:'Harrison Ford', g:'Antagonisti', u:'Terra-616', img:'char/ross', color:'#c62828',
    who:"Generale ossessionato da Hulk, poi Segretario di Stato e Presidente degli Stati Uniti.",
    path:[ ['incredible-hulk',"(William Hurt) Dà la caccia a Bruce."], ['civil-war',"Presenta gli Accordi di Sokovia."], ['brave-new-world',"Presidente; diventa Red Hulk e si consegna al Raft."] ],
    where:"Al Raft." },
  { id:'leader', n:'Samuel Sterns', a:'il Leader', actor:'Tim Blake Nelson', g:'Antagonisti', u:'Terra-616', img:'char/leader', color:'#558b2f',
    who:"Scienziato contaminato dal sangue di Bruce: ha una mente capace di prevedere il futuro.",
    path:[ ['incredible-hulk',"Il sangue di Bruce gli cade in una ferita."], ['brave-new-world',"Manipola Ross; dopo i titoli avverte Sam di minacce da altri mondi."] ],
    where:"Al Raft." },
  { id:'valentina', n:'Valentina Allegra de Fontaine', a:'', actor:'Julia Louis-Dreyfus', g:'Antagonisti', u:'Terra-616', img:'char/valentina', color:'#ad1457',
    who:"Direttrice della CIA senza scrupoli che recluta agenti «usa e getta».",
    path:[ ['falcon-ws',"Recluta Walker."], ['black-widow',"Dopo i titoli indirizza Yelena contro Clint."], ['thunderbolts',"Prova a eliminare tutti, poi li vende come New Avengers."] ],
    where:"Gestisce (o crede di gestire) i New Avengers." },
  { id:'ultron', n:'Ultron', a:'', actor:'James Spader', g:'Antagonisti', u:'Terra-616', img:'char/ultron', color:'#9e9e9e',
    who:"L'IA creata da Tony e Bruce per proteggere il mondo, che decise di estinguere l'umanità.",
    path:[ ['age-of-ultron',"Nasce e viene distrutto a Sokovia."], ['visionquest',"Sopravvissuto nella mente di Visione, ottiene un corpo e se ne va con i dati di Jocasta."] ],
    where:"Libero, con un corpo e un piano." },
  { id:'metzger', n:'Bill Metzger', a:'', actor:'Tramell Tillman', g:'Antagonisti', u:'Terra-616', img:'char/metzger', color:'#455a64',
    who:"Direttore del Department of Damage Control, che fa esperimenti su persone con poteri.",
    path:[ ['brand-new-day',"Tiene prigioniera Jean e nasconde la morte di Sara. Nell'edizione estesa fugge con un chip dell'inibitore di Peter."] ],
    where:"Sparito, con tecnologia anti-poteri." },
  { id:'punisher', n:'Frank Castle', a:'Punisher', actor:'Jon Bernthal', g:'Antagonisti', u:'Terra-616', img:'char/punisher', color:'#212121',
    who:"Ex marine che fa giustizia da solo, armato fino ai denti. Per Peter è un esempio di cosa non diventare.",
    path:[ ['daredevil-ba',"Si muove ai margini della New York di Fisk."], ['brand-new-day',"Collabora con Peter; ferisce Peter mentre spara a Jean ed è pieno di rimorsi."] ],
    where:"A New York." },
  { id:'kang', n:'Kang il Conquistatore', a:'', actor:'Jonathan Majors', g:'Antagonisti', u:'Regno Quantico', img:'char/kang', color:'#4a148c',
    who:"Variante di Colui che Rimane. Il suo filone è stato abbandonato: non c'entra con Doom.",
    path:[ ['loki',"Colui che Rimane, ucciso da Sylvie."], ['quantumania',"Sconfitto da Scott; dopo i titoli il Consiglio dei Kang."] ],
    where:"Fuori dalla storia." }
];
