
// Unsere Geschichte – 24 kleine Liebesbotschaften
const surprises = [
  // Tag 1
  {
    message: "Hallo mein Schatz, ich freue mich sehr das endlich der 1. Dezember ist und wir unsere Adventskalender öffnen können.\n\nWeil es sooo viel gibt und ich gar nie fertig werden würde dir alles zusagen, dachte ich nutze den Adventskalender, um dir jeden Tag eine kleine Nachricht geben zu können :)\n\nIch erinnere mich oft zurück an unser erstes wirkliches kennenlernen am Tälesfest. Damals hätte ich nie gedacht, dass sich daraus so eine tolle Geschichte – unsere tolle Geschichte – entwickeln wird.\n\nIch bin einfach nur froh, dankbar und unfassbar stolz, dass ich dein Freund sein darf.\n\nIch liebe dich sooo sehr mein Schatz und hoffe du hast einen tollen Tag :)"
  },
  // Tag 2
  {
    message: "Schon nach unserem ersten treffen bist du mir mit deiner positiven Ausstrahlung und deiner wunderschönen offenen Art im Kopf geblieben.\n\nNatürlich ist mir auch im Kopf geblieben, wie wunderschön du bist :)\n\nDanach haben wir uns immer mal wieder gesehen, bei unserem Meisterschaftsspiel, beim Elfmeterturnier oder auch beim Relegationsspiel. Und bei jedem mal gingen mir die gleichen Gedanken durch den Kopf und es hat mich jedes mal gefreut dich zu sehen."
  },
  // Tag 3
  {
    message: "Als wir uns dann wieder gesehen haben beim Lauf in Stuttgart musste ich dir einfach schreiben :)\n\nDu bist mir wirklich wieder so im Kopf geblieben mit deiner unfassbaren Ausstrahlung und ich wollte dich einfach nur kennenlernen.\n\nDas sich das, was wir beide jetzt haben zusammen haben daraus entwickeln würde, hätte ich mir damals niemals erträumen können.\n\nUm so glücklicher bin ich jetzt, jeden Tag deine Unterstützung, deine Rückendeckung und deine riesige Liebe und liebevolle Art zu bekommen.\n\nIch will mich bei dir bedanken, für all das, was du mir jeden Tag gibst. Ich weiß das wirklich wertzuschätzen mein Schatz, ich liebe dich ❤️. \n\nUND ICH FREUE MICH SCHON UNENDLICH DICH HEUTE ABEND ABZUHOLEN UND BEI DIR ZU SCHLAFEN!!!"
  },
  // Tag 4
  {
    message: "Und nach dem zufälligen Treffen in Stuttgart habe ich die mit ganz großem Abstand beste Entscheidung getroffen die ich hätte treffen können, dich anzuschreiben :) \nMit dir zuschreiben hat sich sehr schnell unfassbar gut angefühlt und es war direkt eine ungezwungenes tolles Gespräch. \nDeine offene Art hat mir von Anfang an sehr gefallen. \nEigentlich jede Nachricht die ich von dir auf meinem Handy gesehen habe hat mich zum Grinsen gebracht und ich war mir direkt sicher das ich dich besser kennenlernen möchte :) \n\nUnd jetzt zurückblickend bin ich mehr als nur froh, du bist einfach die aller beste Freundin ❤️. \n\nIch liebe es jedes mal mit dir zu schreiben, zu telefonieren und natürlich zu reden wenn wir uns sehen :) \n\nIch liebe dich Mein Schatz :) !!"
  },
  // Tag 5
  {
    message: "Als dann unser erstes treffen am Schönbuchturm folgte, war es wirklich ein unfassbar schöner Abend. \nAuch wenn ich sehr sehr aufgeregt war, habe ich mich direkt sehr wohl bei dir gefühlt und ich war mir sehr sicher das ich dich noch viellll besser kennenlernen möchte. \nNatürlich habe ich auch da mal wieder bewundert wie wunderschön du bist :) \nAm liebsten hätte ich an dem Abend noch etwas mehr nähe zu dir gesucht, aber das hätte ich mich niemals getraut…. \n\nLeider ist an dem Abend die Zeit super schnell vergangen, aber zum Glück haben wir uns ja kurz darauf schon wieder getroffen…. \n\nUnd jetzt feiern wir erstmal deinen Geburtstag, das wird ganz sicher ein toller Tag heute❤️ \n\nIch liebe dich mein Engel❤️"
  },
  // Tag 6
  {
    message: "Hallo mein wunderschöner Schatz, \n\nunser zweites Treffen bei mir im Weinberg war einfach auch wunderschön!! \nDie Gespräche mit dir war wie immer einfach schön und sie fühlen sich so leicht an. \nIch wollte mal wieder alles über perfekt machen und hatte vielleicht etwas zu viele Getränke und Snacks gekauft. Und jedes mal hat es sich aber gelohnt, weil es dir ein soooo unfassbar süßes lächeln ins Gesicht gezaubert hat, was ich einfach liebe :). \nUnd das aller schönste an diesem Abend war natürlich unser erster Kuss!❤️ \nEs war wunderschön und hat sich unfassbar richtig und gut angefühlt :) \nVielen Dank Schatz, das du den ersten Schritt gemacht hast, sonst hätte ich mich das nicht getraut🤭 \n\nIch habe mich nach dem Abend sehr oft an den Kuss erinnert und habe ich jedes mal unfassbar gefreut. \nIch habe mich schon sehr auf unser nächstes Treffen gefreut und hatte bei den Gedanken an dich immer ein Kribbeln im Körper :) \n\nIch liebe dich einfach nur mein Schatz❤️ \n\nIch freue mich auch sehr, dass wir gestern deinen Geburtstag zusammen feiern konnten und darauf, mit dir heute einen tollen Tag zu verbringen!!!"
  },
  // Tag 7
  {
    message: "Als drittes Date sind wir gemeinsam nach Nagold ein Kaffee trinken gegangen. \nEs war wieder ein wunderschönes treffen und es hat schnell gezeigt, dass auch alltägliche Situationen mit dir etwas ganz besonderes sind :)!! \n\nWeil ich mein Training leider nicht absagen durfte war es ein nicht all zu langes treffen. Aber es hatte mich sooooo gefreut dich zu sehen!! \n\nIch liebe dich mein Schatz, ich hoffe du hast einen tollen Tag!❤️"
  },
  // Tag 8
  {
    message: "Danach haben wir einen Tagesausflug zusammen geplant. Wir sind an den Titisee gefahren. Bei einer Runde Minigolf habe ich natürlich gewonnen :) \nDanach sind wir um den Titisee gelaufen und waren noch etwas essen. Bis dahin war es wirklich schon ein wunderschöner Tag! \nAber der Abend in der Therme war dann wirklich einfach nur ein Traum! Es war soooo schön und hat den Tag perfekt ausklingen lassen! \n Der Tag sich wieder so unbeschwert angefühlt und ich habe es einfach nur genossen ihn gemeinsam mit dir zu verbringen :) \nEs hat mich auch sehr glücklich gemacht das du dich so über die Getränke und das Bananenbrot gefreut hast. \nUnd zum Abschluss war die Fahrt nach Hause auch einfach nur toll, ich bin soooo dankbar für diesen Tag gewesen! Ich war wieder sehr froh das du die ersten Schritte gemacht hast, ich hätte mich das sonst wirklich nicht getraut. \nAn dem Abend ist es mir sehr schwer gefallen dich zu Hause gehen zu lassen, es war einfach so schön und ich habe mich soooo gut gefühlt! \n\nBei jedem Date habe ich deine Art, deine Einstellungen und natürlich auch dein Aussehen bewundert und bin jetzt umso froher, dass du meine Freundin bist!❤️ \n\nIch liebe dich mein wunderschöner Schatz❤️ \n\nIch freue mich auf viele weitere von genau diesen Ausflügen :)"
  },
  // Tag 9
  {
    message: "Bei unserem nächsten treffen bist du mit Leonie und Flo zu meinem Spiel zuschauen gekommen. Mich hat es mega gefreut, dass du zusammen mit den beiden gekommen bist, damit ich auch die ersten aus deiner Familie kennenlernen kann :) \nDas anschließende Essen bei Leonie und Flo war auch sehr sehr schön und es war sehrrrr lustig. Leider habe ich unglücklich in den beiden Spielen verloren… \nDanach sind wir zur mir nach Hause gefahren und du hast zu meine Eltern kennengelernt! Es hat mich unfassbar gefreut das ihr euch so gut verstanden habt und direkt so offen ihnen gegenüber warst. Und dann wurde der sowieso schon perfekte Abend noch besser und du hast bei mir geschlafen:) \nIch hätte mir den Tag wirklich nicht schöner vorstellen können und ich war einfach nur froh dich bei mir zu haben!! \n\nAuch den nächsten Tag haben wir komplett zusammen verbracht und haben noch einen kleinen Spaziergang gemacht, bis du ins Training musstest. \n\nIch war sooo dankbar für den Tag und einfach nur überglücklich, dich wunderschöne Maus so lange und über nacht um mich herum zu haben❤️ \n\nIch liebe dich sooooo sehr mein Schatz❤️ Ich liebe einfach alles an dir genauso wie du bist :) \n\nIch bin stolz jetzt dein Freund sein zu dürfen und noch viel stolzer auf dich mit deinem Weg bei RTL in Köln :)"
  },
  // Tag 10
  {
    message: "Wir hatten direkt auch wieder eine zweite Übernachtung am nächsten Tag ausgemacht :) \nIch habe meine Maus in Stuttgart abgeholt, was mich sehr gefreut hat, weil ich dich dann schneller wieder sehen konnte! \nIch fand es wunderschön zwei Nächte am Stück mit dir zu verbringen. Am nächsten Tag waren wir zusammen einkaufen und du hast uns Karottengemüse gemacht. Auch hier aber ich wieder gemerkt, wie gerne ich mir die zusammen alltägliche Aufgaben erledige und wie sehr es mich erfüllt. \n\nIch liebe dich einfach nur Schatz, das waren zwei wunderschöne Tage❤️"
  },
  // Tag 11
  {
    message: "Hallo meine süße Maus, \njetzt muss ich dir erst nochmal sagen wie wunderschön du bist!!! Du hast gestern - wie immer - mal wieder soooo unfassbar gut ausgesehen, einfach nur wow wow wow. :)❤️ \n\nBevor ich in den Urlaub bin hatten wir beide uns nochmal getroffen und wir haben einen Spaziergang gemacht. Es hat mir unfassbar gut getan dich vor dem Urlaub nochmal zu sehen. Ich war sehr froh, dass wir gemeinsam dieses Gespräch geführt haben und die Stimmung in den Tagen davor geklärt haben. \nAb diesem Zeitpunkt hatte sich nochmal etwas verändert in unserem Kennenlernen. Irgendwie hat es sich noch verbundener angefühlt, als es ohne hin schon war. \n\nIn den Tagen vor unserem Treffen und auch an diesem Tag habe ich gemerkt, wie wichtig du mir schon geworden bist und wir sehr ich dieses Gefühl liebe, immer von dir umgeben zu sein! \n\n Ich liebe dich mein Schatz und bin sehr froh, dass wir auch schon bevor wir überhaupt eine Beziehung hatten, solche Gespräche führen konnten :)❤️"
  },
  // Tag 12
  {
    message: "Während ich im Urlaub war, hatten wir natürlich auch jeden Tag Kontakt und wir haben uns immer von unseren Tagen erzählt. Es hat mir sehr gut getan immer jemanden zum Reden zu haben, gerade auch wenn mich Dinge genervt haben oder wenn mich mein Diabetes aufgeregt hat. In dieser Woche haben wir auch das erste mal telefoniert und haben gemeinsam über den Einbruch gelacht :) In dieser Zeit habe ich auch wieder gemerkt, wie wichtig du mir schon geworden bist und das du schon ein fester Bestandteil in meinem Tag bist !! :) \n\nIch habe jede Nachricht und jeden Kontakt zu dir einfach nur genossen. Und jetzt liebe ich einfach alles was ich von dir höre oder was ich mit dir Unternehmen kann! \n\nIch liebe dich Mausi!!"
  },
  // Tag 13
  {
    message: "Nach meinem Urlaub hatten weitere wunderschöne Treffen. \nIch war bei deinem Pokalspiel mit deiner Family zuschauen und durfte dich danach nach Hause fahren. Es hatte mich sehr gefreut jetzt auch deine Mama, Emi, und Lea kennenlernen zu dürfen. Am nächsten Tag warst du an meinem Pokalspiel zuschauen. Es macht mich unfassbar glücklich das wir beide uns gegenseitig bei unseren Hobbys unterstützen und es grundsätzlich immer bei allem supporten! :) \n\nIch liebe einfach die Art wie mir mit einander umgehen und ich fühle mich einfach nur wohl! \n\nIch bin sehr froh dich zu haben!❤️"
  },
  // Tag 14
  {
    message: "Hallo mein Schatz, \n\nund dann kam der mit ganz weitem Abstand schönste Tag in diesem Jahr. Wir haben uns mal wieder bei mir zu Hause zum Übernachten getroffen :) \nZu diesem Zeitpunkt hatten wir schon witzige Gemeinsamkeiten erlebt, weil wir erschreckend oft sehr gleich denken. Zum Beispiel haben wir uns gegenseitig ein Bananenbrot zur Überraschung gebacken und mittlerweile gab es noch viel mehr von diesen Zufällen….24. Adventskalender Türchen, Jahresbuch, …. \n\nAuf jeden Fall war ich zu diesem Zeitpunkt schon mehr als verliebt in dich und das hatte ich dir auch schon das ein oder andere mal angedeutet :) \nIch hatte mich einfach nur verliebt in deinen wunderschönen Charakter, deinen Humor, dein Lachen, natürlich auch dein wunderschönes Aussehen, unsere gemeinsame Zeit, unsere Aktivitäten, wie wir miteinander Umgehen und diese Liste könnte ich unfassbar lange weiterschreiben.❤️ \n\nNachdem wir dann gemeinsam bei mir im Bett lagen hätte ich mir den Abend nicht schöner vorstellen können wie er dann gekommen ist. Du hast mich gefragt was du als meine Freundin zur Hochzeit anziehen sollst :) \n\nNachdem ich kurz gebraucht habe zu realisieren, was du mich gefragt hattest, wusste ich gar nicht wo ich mit meiner Freude hin soll…. Ich kann dir das Gefühl gar nicht beschreiben, das mir in diesem Moment durch den Körper ging. Es war wirklich ein unbeschreibliches Gefühl und ich war in diesem Moment einfach nur der glücklichste Mensch, weil ab diesem Moment, am 27.09.2026, warst du meine Freundin❤️. Und es hätte mir in meinem Leben nichts Besseres passieren können, wie das du meine Freundin wirst!!! Ich bin soooo unfassbar glücklich und einfach nur Stolz dein Freund zu sein ❤️ \n\nIch liebe dich einfach nur mein Engel❤️ Ich liebe dich genauso wie du bist und bin sehr sehr stolz auf dich :)"
  },
  // Tag 15
  {
    message: "Hier muss noch die Hochzeit und das Standesamt dazu.Danach folgten so viele weitere schöne Erlebnisse. Dein Fußballspiel, der Geburtstag deines Bruders und das weitere Kennenlernen deiner Familie. Ich liebe es, dich in deinem Umfeld zu erleben und die Menschen kennenzulernen, die dir wichtig sind. Es macht mich glücklich, immer mehr Teil deines Lebens zu werden. Und ich hoffe, dass wir noch ganz viele solcher gemeinsamen Erinnerungen sammeln."
  },
  // Tag 16
  {
    message: "Auch Halloween und die Kürbisausstellung dürfen natürlich nicht fehlen. Ich finde es so schön, dass wir gemeinsam immer wieder etwas unternehmen und auch aus ganz normalen Tagen etwas Besonderes machen können. Ehrlicherweise ist mir dabei ziemlich egal, was wir machen. Hauptsache, ich darf diese Zeit mit dir verbringen. Denn ich liebe einfach alles daran, dich an meiner Seite zu haben."
  },
  // Tag 17
  {
    message: "Und dann kam dieser schwere Tag, an dem du nach Köln gefahren bist. Ich glaube, keiner von uns beiden fand diesen Abschied wirklich leicht. Dich nicht mehr einfach so sehen zu können und dich nicht mehr im Alltag um mich zu haben, war und ist eine große Umstellung. Gleichzeitig bin ich unglaublich stolz auf dich und darauf, dass du diesen Weg gehst. Ich möchte dich bei allem unterstützen, was du dir vornimmst. Auch wenn ich dich natürlich am liebsten ganz oft bei mir hätte. Ich liebe dich und stehe immer hinter dir."
  },
  // Tag 18
  {
    message: "Schon eine Woche später durfte ich dir beim Umzug helfen. Rückblickend war diese Woche für uns beide bestimmt ziemlich intensiv. Aber ich finde, wir haben uns dadurch noch einmal ganz anders kennengelernt. Wir haben besser verstanden, was der andere braucht, wie wir Dinge wahrnehmen und wie unterschiedlich wir manchmal fühlen. Und sogar eine gemeinsame Krankheit haben wir zusammen durchgestanden. Ich finde es schön, dass wir auch solche Situationen gemeinsam meistern. Für mich zeigt das, wie wertvoll wir füreinander sind. ♡"
  },
  // Tag 19
  {
    message: "Nach dieser ganzen aufregenden Zeit durfte ich endlich wieder etwas erleben, worauf ich mich so sehr gefreut hatte: deinen Geburtstag gemeinsam mit dir feiern. Ich weiß noch, wie sehr wir uns beide auf dieses Wochenende gefreut haben. Für mich gibt es kaum etwas Schöneres, als dich glücklich zu sehen. Und ich wollte dir einfach zeigen, wie unglaublich besonders du für mich bist."
  },
  // Tag 20
  {
    message: "Dieses Geburtstagswochenende war einfach perfekt. Deine strahlenden Augen, sowohl bei den Geschenken als auch bei unseren gemeinsamen Aktivitäten, haben mich wirklich zum glücklichsten Menschen gemacht. Ich habe dich die ganze Zeit angeschaut und mich einfach gefreut, dich so glücklich zu sehen. Genau solche Momente sind es, die mir zeigen, dass ich mit dir die richtige Person an meiner Seite habe. Ich liebe dich so unfassbar und würde dieses Wochenende jederzeit wiederholen."
  },
  // Tag 21
  {
    message: "Und jetzt sitze ich hier und darf diesen Adventskalender für dich gestalten. Du kannst dir gar nicht vorstellen, wie viel Freude mir das macht. Bei jedem Türchen denke ich an unsere gemeinsame Zeit und daran, wie viel Glück ich eigentlich mit dir habe. Ich möchte dir damit jeden Tag eine kleine Freude machen und dir zeigen, wie besonders du für mich bist. Auch wenn ich dir das hoffentlich oft genug sage: Ich liebe dich wirklich von ganzem Herzen."
  },
  // Tag 22
  {
    message: "Dich nicht jeden Tag um mich herum zu haben, ist wirklich nicht leicht. Ich vermisse die kleinen Dinge, die gemeinsame Zeit und einfach deine Nähe. Aber gleichzeitig merke ich jeden Tag, wie sehr du für mich da bist. Durch deine Nachrichten, deine Worte und deine Liebe fühle ich mich nie alleine. Du gibst mir so viel und ich bin unglaublich dankbar dafür. Ich bin wahnsinnig stolz auf den Weg, den du gerade in Köln gehst, auch wenn ich weiß, dass nicht jeder Tag einfach ist. Ich glaube an dich und möchte immer der Mensch sein, auf den du dich verlassen kannst."
  },
  // Tag 23
  {
    message: "Wenn ich an unser gemeinsames Zusammenleben denke, wird mir wirklich warm ums Herz. Diese Zeit mit dir war einfach wunderschön. Die alltäglichen Dinge, das gemeinsame Aufstehen, Essen, Lachen und einfach zusammen sein. Ehrlicherweise möchte und kann ich mir mein Leben gar nicht mehr anders vorstellen. Ich freue mich unglaublich auf alles, was noch vor uns liegt, und auf den Tag, an dem wir wieder viel mehr von diesem Alltag miteinander teilen können. Denn genau das wünsche ich mir: ein Leben mit dir."
  },
  // Tag 24
  {
    message: "Hallo meine wunderschöne Maus, \nzu aller erst wünsche ich dir frohe Weihnachten :)! \nUnd jetzt zu deinem letzten Türchen.❤️\n\nWenn ich auf dieses Jahr zurückblicke, kann ich manchmal selbst kaum glauben, was alles passiert ist. Ich hätte niemals gedacht, dass ich in diesem Jahr einen so unglaublich wertvollen Menschen kennenlernen darf und dass ausgerechnet dieser Mensch meine Traumfrau fürs Leben wird.\n\nDu bist wirklich das Beste, was mir passieren konnte. Ich bin so unfassbar glücklich und stolz, dich an meiner Seite zu haben. Du machst mein Leben schöner, gibst mir so viel Liebe und schaffst es, dass ich mich selbst über die kleinsten Dinge freue. Ich liebe deine Art, dein Lachen, deinen Humor, dein Aussehen und einfach alles, was dich ausmacht.\n\nAuch wenn wir gerade an getrennten Orten leben, weiß ich eines ganz sicher: Ich möchte dich an meiner Seite haben. Ich möchte mit dir lachen, reisen, neue Dinge erleben, Herausforderungen meistern und irgendwann auf all das zurückblicken, was wir gemeinsam geschaffen haben.\n\nDanke, dass es dich gibt. Danke, dass du mich so glücklich machst. Und danke, dass ich dich meine Freundin nennen darf.\n\nIch liebe dich so unfassbar, mein Schatz. Ich bin stolz auf uns beide, dass wir so eine tolle und wertvolle Beziehung führen! \n\nFrohe Weihnachten. ♡"
  }
];