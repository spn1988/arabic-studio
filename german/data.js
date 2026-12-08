/* Content for Deutsch B1.
   UNITS: path from an A1 refresh to B1, following the Goethe/telc topic list.
   WORDS: "## n" starts unit n; each line is  type|German|plural or Perfekt|Spanish|example|tip
   type: m/f/n = der/die/das noun, p = plural-only noun, v = verb, a = anything else.
   plural: "=" same as singular, "-" no plural. For verbs the Perfekt. */
const UNITS=[
 {n:"Saludos y personas",l:"A1"},{n:"Familia",l:"A1"},{n:"Comida y bebida",l:"A1"},{n:"La casa",l:"A1"},{n:"El tiempo y los días",l:"A1"},{n:"Ciudad y transporte",l:"A1"},
 {n:"Compras y ropa",l:"A2"},{n:"Salud y cuerpo",l:"A2"},{n:"Trabajo",l:"A2"},{n:"Tiempo libre y viajes",l:"A2"},{n:"Buscar vivienda",l:"A2"},{n:"Trámites y servicios",l:"A2"},
 {n:"Trabajo y formación",l:"B1"},{n:"Medios y comunicación",l:"B1"},{n:"Medio ambiente",l:"B1"},{n:"Sociedad y relaciones",l:"B1"},{n:"Opinar y conectar ideas",l:"B1"},{n:"Burocracia y vida en Alemania",l:"B1"}
];
const WRAW=`
## 0
a|Guten Morgen||buenos días|Guten Morgen, Frau Müller!
a|Tschüss||adiós (informal)|Tschüss, bis morgen!
a|Entschuldigung||perdón, disculpe|Entschuldigung, wo ist der Bahnhof?
a|bitte||por favor / de nada|Ein Wasser, bitte.
a|danke||gracias|Danke für die Hilfe!
m|Name|Namen|el nombre|Mein Name ist Carlos.
v|heißen|hat geheißen|llamarse|Wie heißt du?
v|kommen|ist gekommen|venir|Ich komme aus Mexiko.
v|wohnen|hat gewohnt|vivir (residir)|Wir wohnen in Hamburg.|Para decir dónde vives se usa wohnen. leben es vivir en sentido general: Ich lebe gern.
v|sprechen|hat gesprochen|hablar|Ich spreche Spanisch und Englisch.
f|Sprache|Sprachen|el idioma|Deutsch ist eine schwere Sprache.
n|Land|Länder|el país|Mexiko ist ein großes Land.
f|Stadt|Städte|la ciudad|Die Stadt ist sehr schön.
m|Beruf|Berufe|la profesión|Was sind Sie von Beruf?
f|Adresse|Adressen|la dirección|Wie ist Ihre Adresse?
f|Telefonnummer|Telefonnummern|el número de teléfono|Haben Sie eine Telefonnummer?
m|Freund|Freunde|el amigo / el novio|Das ist mein Freund Jonas.|„Mein Freund“ puede sonar a „mi novio“. Para un amigo a secas: „ein Freund von mir“.
a|verheiratet||casado|Ich bin verheiratet.
m|Mann|Männer|el hombre / el esposo|Mein Mann kommt aus Mexiko.
f|Frau|Frauen|la mujer / la esposa / señora|Meine Frau arbeitet in Berlin.
## 1
f|Familie|Familien|la familia|Meine Familie ist groß.
p|Eltern||los padres|Meine Eltern wohnen in Puebla.|Eltern = papá y mamá. Los „parientes“ son die Verwandten.
m|Vater|Väter|el padre|Mein Vater ist 70 Jahre alt.
f|Mutter|Mütter|la madre|Meine Mutter kocht sehr gut.
m|Bruder|Brüder|el hermano|Ich habe zwei Brüder.
f|Schwester|Schwestern|la hermana|Meine Schwester heißt Ana.
p|Geschwister||los hermanos (hermanos y hermanas)|Hast du Geschwister?
m|Sohn|Söhne|el hijo|Unser Sohn geht in die Schule.
f|Tochter|Töchter|la hija|Ihre Tochter studiert Medizin.
n|Kind|Kinder|el niño, la niña / el hijo|Die Kinder spielen im Garten.|Kind es neutro: das Kind, sea niño o niña.
m|Opa|Opas|el abuelo|Mein Opa erzählt gern Geschichten.
f|Oma|Omas|la abuela|Am Sonntag besuchen wir Oma.
m|Onkel|=|el tío|Mein Onkel wohnt in Monterrey.
f|Tante|Tanten|la tía|Meine Tante hat drei Hunde.
f|Hochzeit|Hochzeiten|la boda|Die Hochzeit war im Mai.|Hochzeit no tiene nada que ver con „hora“: es la boda.
m|Geburtstag|Geburtstage|el cumpleaños|Wann hast du Geburtstag?
a|ledig||soltero|Mein Bruder ist noch ledig.
v|heiraten|hat geheiratet|casarse|Wir haben 2015 geheiratet.
a|jung||joven|Meine Schwester ist noch jung.
a|alt||viejo / mayor|Wie alt bist du?
## 2
n|Brot|Brote|el pan|Das Brot ist frisch.
n|Brötchen|=|el bolillo, el panecito|Zum Frühstück esse ich Brötchen.
f|Milch|-|la leche|Ich trinke Kaffee mit Milch.
n|Wasser|-|el agua|Ein Glas Wasser, bitte.
m|Kaffee|Kaffees|el café|Der Kaffee ist zu heiß.
n|Fleisch|-|la carne|Ich esse wenig Fleisch.|la carne → das Fleisch: aquí el género no coincide.
m|Fisch|Fische|el pescado / el pez|Freitags gibt es Fisch.
n|Gemüse|-|las verduras|Gemüse ist gesund.|Gemüse es singular: das Gemüse = las verduras.
n|Obst|-|la fruta|Ich kaufe Obst auf dem Markt.
m|Apfel|Äpfel|la manzana|Der Apfel ist rot.|la manzana → der Apfel (masculino).
f|Kartoffel|Kartoffeln|la papa|Wir essen Kartoffeln mit Salat.
m|Käse|-|el queso|Der Käse kommt aus der Schweiz.
n|Ei|Eier|el huevo|Ich möchte zwei Eier.
n|Frühstück|Frühstücke|el desayuno|Das Frühstück ist um acht Uhr.
n|Mittagessen|=|la comida (del mediodía)|Was gibt es zum Mittagessen?
n|Abendessen|=|la cena|Das Abendessen ist fertig.
v|essen|hat gegessen|comer|Wir essen um sieben.
v|trinken|hat getrunken|beber, tomar|Was möchtest du trinken?
v|kochen|hat gekocht|cocinar|Mein Mann kocht heute.
f|Rechnung|Rechnungen|la cuenta / la factura|Die Rechnung, bitte!
a|lecker||rico, sabroso|Die Suppe ist lecker!
## 3
f|Wohnung|Wohnungen|el departamento|Unsere Wohnung hat drei Zimmer.
n|Haus|Häuser|la casa|Das Haus hat einen Garten.|la casa → das Haus (neutro).
n|Zimmer|=|el cuarto, la habitación|Das Zimmer ist hell.
f|Küche|Küchen|la cocina|Die Küche ist klein.
n|Bad|Bäder|el baño|Das Bad ist neu.
n|Schlafzimmer|=|la recámara|Das Schlafzimmer ist ruhig.
m|Tisch|Tische|la mesa|Der Tisch ist aus Holz.|la mesa → der Tisch (masculino).
m|Stuhl|Stühle|la silla|Wir brauchen noch zwei Stühle.|la silla → der Stuhl (masculino).
n|Bett|Betten|la cama|Das Bett ist zu kurz.
n|Fenster|=|la ventana|Mach bitte das Fenster zu.|la ventana → das Fenster (neutro).
f|Tür|Türen|la puerta|Die Tür ist offen.
m|Schlüssel|=|la llave|Wo ist mein Schlüssel?|la llave → der Schlüssel (masculino).
f|Miete|Mieten|la renta (alquiler)|Die Miete ist sehr hoch.
m|Garten|Gärten|el jardín|Im Garten blühen Blumen.
m|Nachbar|Nachbarn|el vecino|Unser Nachbar ist sehr nett.
a|groß||grande / alto|Die Wohnung ist groß.
a|klein||pequeño|Das Bad ist klein.
a|billig||barato|Das Zimmer ist billig.
a|teuer||caro|Berlin ist teuer geworden.
v|putzen|hat geputzt|limpiar|Am Samstag putzen wir die Wohnung.
## 4
m|Tag|Tage|el día|Einen schönen Tag!
f|Woche|Wochen|la semana|Ich arbeite fünf Tage pro Woche.
m|Monat|Monate|el mes|Der Kurs dauert einen Monat.
n|Jahr|Jahre|el año|Ich lerne seit einem Jahr Deutsch.
f|Uhr|Uhren|el reloj / la hora (en punto)|Es ist drei Uhr.
f|Stunde|Stunden|la hora (de duración)|Der Film dauert zwei Stunden.|Uhr es la hora del reloj (um 3 Uhr). Stunde es una hora de duración (zwei Stunden).
m|Abend|Abende|la noche (temprano), la tarde-noche|Am Abend sehe ich fern.
f|Nacht|Nächte|la noche|Gute Nacht!
n|Wochenende|Wochenenden|el fin de semana|Was machst du am Wochenende?
a|heute||hoy|Heute ist Montag.
a|morgen||mañana (el día siguiente)|Morgen habe ich frei.|morgen = mañana (día). der Morgen = la mañana (parte del día): am Morgen.
a|gestern||ayer|Gestern war ich müde.
a|immer||siempre|Er kommt immer zu spät.
a|oft||a menudo|Ich gehe oft spazieren.
a|manchmal||a veces|Manchmal koche ich Tacos.
a|nie||nunca|Ich trinke nie Alkohol.
m|Termin|Termine|la cita (médico, oficina)|Ich habe morgen einen Termin beim Arzt.|Termin no es „término“: es una cita formal.
v|anfangen|hat angefangen|empezar|Der Kurs fängt um neun Uhr an.
v|dauern|hat gedauert|durar|Wie lange dauert das?
a|spät||tarde|Es ist schon spät.
## 5
m|Bahnhof|Bahnhöfe|la estación de tren|Der Bahnhof ist in der Nähe.
m|Zug|Züge|el tren|Der Zug hat Verspätung.
m|Bus|Busse|el autobús|Ich fahre mit dem Bus.
f|U-Bahn|U-Bahnen|el metro|Die U-Bahn ist schneller.
n|Auto|Autos|el coche|Wir haben kein Auto.
n|Fahrrad|Fahrräder|la bicicleta|Ich fahre mit dem Fahrrad zur Arbeit.
f|Fahrkarte|Fahrkarten|el boleto|Wo kann ich eine Fahrkarte kaufen?
f|Haltestelle|Haltestellen|la parada|Die Haltestelle ist dort drüben.
f|Straße|Straßen|la calle|In welcher Straße wohnst du?
m|Platz|Plätze|la plaza / el lugar, el asiento|Ist dieser Platz frei?
f|Apotheke|Apotheken|la farmacia|Die Apotheke ist geschlossen.|Apotheke = farmacia. La „bodega“ (almacén) es das Lager.
n|Krankenhaus|Krankenhäuser|el hospital|Er liegt im Krankenhaus.
f|Bank|Banken|el banco|Ich gehe zur Bank.
a|links||a la izquierda|Gehen Sie hier links.
a|rechts||a la derecha|Das Museum ist rechts.
a|geradeaus||todo derecho|Gehen Sie immer geradeaus.
v|fahren|ist gefahren|ir (en vehículo), manejar|Wir fahren nach München.
v|gehen|ist gegangen|ir (a pie)|Ich gehe zu Fuß.|gehen = ir caminando. En coche, tren o bici se usa fahren.
v|umsteigen|ist umgestiegen|transbordar|In Köln müssen Sie umsteigen.
f|Verspätung|Verspätungen|el retraso|Der Zug hat zehn Minuten Verspätung.
a|weit||lejos|Ist es weit von hier?
## 6
n|Geschäft|Geschäfte|la tienda / el negocio|Das Geschäft öffnet um neun.
m|Supermarkt|Supermärkte|el supermercado|Ich gehe schnell in den Supermarkt.
n|Geld|-|el dinero|Ich habe kein Geld dabei.
m|Preis|Preise|el precio|Der Preis ist gut.
n|Angebot|Angebote|la oferta|Heute ist Kaffee im Angebot.
f|Kasse|Kassen|la caja|Bitte zahlen Sie an der Kasse.
f|Kleidung|-|la ropa|Ich brauche neue Kleidung.
f|Hose|Hosen|el pantalón|Die Hose ist zu lang.|el pantalón → die Hose: femenino y en singular.
n|Hemd|Hemden|la camisa|Er trägt ein weißes Hemd.
m|Schuh|Schuhe|el zapato|Diese Schuhe sind bequem.
f|Jacke|Jacken|la chamarra|Nimm eine Jacke mit!
f|Größe|Größen|la talla / el tamaño|Haben Sie die Hose in Größe 32?
v|anprobieren|hat anprobiert|probarse (ropa)|Kann ich das anprobieren?
v|bezahlen|hat bezahlt|pagar|Kann ich mit Karte bezahlen?
v|kosten|hat gekostet|costar|Was kostet das?
v|tragen|hat getragen|llevar puesto / cargar|Sie trägt eine Brille.
v|umtauschen|hat umgetauscht|cambiar (un producto)|Kann ich die Schuhe umtauschen?
a|bequem||cómodo|Die Schuhe sind sehr bequem.
a|günstig||económico, barato|Das Angebot ist günstig.
m|Kassenbon|Kassenbons|el ticket de compra|Haben Sie den Kassenbon noch?
a|eng||apretado, estrecho|Die Jacke ist zu eng.
## 7
m|Arzt|Ärzte|el médico|Ich muss zum Arzt.
f|Ärztin|Ärztinnen|la médica|Die Ärztin ist sehr freundlich.
m|Kopf|Köpfe|la cabeza|Mir tut der Kopf weh.
m|Bauch|Bäuche|el estómago, la panza|Ich habe Bauchschmerzen.
m|Rücken|=|la espalda|Mein Rücken tut weh.
f|Hand|Hände|la mano|Wasch dir die Hände!
n|Bein|Beine|la pierna|Er hat sich das Bein gebrochen.
p|Schmerzen||los dolores|Haben Sie Schmerzen?
n|Fieber|-|la fiebre|Das Kind hat hohes Fieber.
f|Erkältung|Erkältungen|el resfriado|Ich habe eine Erkältung.
n|Medikament|Medikamente|el medicamento|Nehmen Sie das Medikament dreimal täglich.
n|Rezept|Rezepte|la receta|Der Arzt gibt mir ein Rezept.
f|Praxis|Praxen|el consultorio|Die Praxis ist im ersten Stock.
f|Sprechstunde|Sprechstunden|el horario de consulta|Die Sprechstunde ist von 8 bis 12 Uhr.
f|Krankenversicherung|Krankenversicherungen|el seguro médico|In Deutschland braucht man eine Krankenversicherung.
f|Krankmeldung|Krankmeldungen|la incapacidad (justificante médico)|Ich schicke meinem Chef die Krankmeldung.
a|krank||enfermo|Ich bin seit gestern krank.
a|gesund||sano|Obst ist gesund.
a|müde||cansado|Ich bin heute sehr müde.
v|wehtun|hat wehgetan|doler|Mein Zahn tut weh.
v|sich fühlen|hat sich gefühlt|sentirse|Ich fühle mich nicht gut.
v|sich erholen|hat sich erholt|recuperarse, descansar|Im Urlaub habe ich mich gut erholt.
## 8
f|Arbeit|Arbeiten|el trabajo|Ich fahre mit der U-Bahn zur Arbeit.
v|arbeiten|hat gearbeitet|trabajar|Er arbeitet als Ingenieur.
m|Chef|Chefs|el jefe|Mein Chef ist sehr nett.
m|Kollege|Kollegen|el compañero de trabajo|Meine Kollegen kommen aus vielen Ländern.|Kollege = compañero de trabajo, no tiene que ver con „colegio“ (die Schule).
f|Firma|Firmen|la empresa|Die Firma hat 200 Mitarbeiter.|Firma = empresa. La firma en un papel es die Unterschrift.
n|Büro|Büros|la oficina|Das Büro ist im dritten Stock.
f|Besprechung|Besprechungen|la junta, la reunión|Die Besprechung beginnt um zehn.
f|Pause|Pausen|el descanso|Wir machen eine kurze Pause.
m|Feierabend|Feierabende|el fin de la jornada|Endlich Feierabend!
m|Urlaub|Urlaube|las vacaciones|Im August habe ich Urlaub.
n|Gehalt|Gehälter|el sueldo|Das Gehalt kommt am Monatsende.
f|Stelle|Stellen|el puesto, la vacante|Ich suche eine neue Stelle.
f|Bewerbung|Bewerbungen|la solicitud de empleo|Ich schreibe eine Bewerbung.
v|sich bewerben|hat sich beworben|postularse|Er bewirbt sich bei einer großen Firma.
m|Lebenslauf|Lebensläufe|el currículum|Schicken Sie uns Ihren Lebenslauf.
n|Vorstellungsgespräch|Vorstellungsgespräche|la entrevista de trabajo|Morgen habe ich ein Vorstellungsgespräch.
a|selbstständig||independiente, por cuenta propia|Sie ist seit drei Jahren selbstständig.
v|verdienen|hat verdient|ganar (dinero)|Er verdient gut.
a|pünktlich||puntual|In Deutschland ist man pünktlich.
f|Erfahrung|Erfahrungen|la experiencia|Haben Sie Erfahrung in diesem Bereich?
## 9
f|Freizeit|-|el tiempo libre|In meiner Freizeit lese ich gern.
n|Hobby|Hobbys|el pasatiempo|Mein Hobby ist Kochen.
v|reisen|ist gereist|viajar|Wir reisen gern.
f|Reise|Reisen|el viaje|Gute Reise!
m|Ausflug|Ausflüge|la excursión, el paseo|Am Sonntag machen wir einen Ausflug.
n|Meer|Meere|el mar|Ich möchte ans Meer fahren.
m|Berg|Berge|la montaña|Wir wandern in den Bergen.
v|wandern|ist gewandert|hacer senderismo|Am Wochenende wandern wir.
m|Koffer|=|la maleta|Mein Koffer ist zu schwer.
m|Flughafen|Flughäfen|el aeropuerto|Wir sind um sechs am Flughafen.
v|buchen|hat gebucht|reservar (un viaje)|Ich habe einen Flug gebucht.
v|reservieren|hat reserviert|reservar (mesa, cuarto)|Ich möchte einen Tisch reservieren.
n|Wetter|-|el clima (de hoy), el tiempo|Wie ist das Wetter in Mexiko?
v|regnen|hat geregnet|llover|Es regnet schon wieder.
a|sonnig||soleado|Morgen wird es sonnig.
n|Konzert|Konzerte|el concierto|Gehen wir zusammen ins Konzert?
f|Mannschaft|Mannschaften|el equipo|Welche Mannschaft gewinnt?
v|sich treffen|hat sich getroffen|quedar, verse con alguien|Wir treffen uns um acht vor dem Kino.
v|einladen|hat eingeladen|invitar|Ich lade dich zum Essen ein.
f|Sehenswürdigkeit|Sehenswürdigkeiten|el lugar turístico|Berlin hat viele Sehenswürdigkeiten.
## 10
m|Vermieter|=|el casero, el arrendador|Der Vermieter wohnt im Erdgeschoss.
m|Mieter|=|el inquilino|Die Mieter haben sich beschwert.
m|Mietvertrag|Mietverträge|el contrato de renta|Lesen Sie den Mietvertrag genau.
f|Kaution|Kautionen|el depósito|Die Kaution beträgt drei Monatsmieten.
p|Nebenkosten||los gastos adicionales (agua, calefacción…)|Die Nebenkosten sind nicht in der Miete enthalten.
f|Heizung|Heizungen|la calefacción|Die Heizung funktioniert nicht.
n|Erdgeschoss|Erdgeschosse|la planta baja|Die Wohnung liegt im Erdgeschoss.
m|Aufzug|Aufzüge|el elevador|Gibt es einen Aufzug?
m|Balkon|Balkone|el balcón|Wir frühstücken auf dem Balkon.
m|Keller|=|el sótano|Die Fahrräder stehen im Keller.
v|einziehen|ist eingezogen|mudarse (a un lugar)|Wir ziehen am 1. März ein.
v|umziehen|ist umgezogen|mudarse (cambiar de casa)|Wir sind nach Leipzig umgezogen.
m|Umzug|Umzüge|la mudanza|Der Umzug war anstrengend.
f|Anzeige|Anzeigen|el anuncio|Ich habe die Anzeige im Internet gesehen.
a|möbliert||amueblado|Das Zimmer ist möbliert.
a|ruhig||tranquilo|Die Wohnung liegt sehr ruhig.
f|Hausordnung|Hausordnungen|el reglamento del edificio|Laut Hausordnung ist ab 22 Uhr Ruhe.
m|Müll|-|la basura|Den Müll muss man trennen.
v|kündigen|hat gekündigt|cancelar un contrato / renunciar|Ich habe die Wohnung gekündigt.
m|Hausmeister|=|el conserje|Rufen Sie den Hausmeister an.
## 11
n|Amt|Ämter|la oficina pública|Ich muss morgen aufs Amt.
f|Behörde|Behörden|la autoridad, la dependencia de gobierno|Die Behörde schickt einen Brief.
n|Formular|Formulare|el formulario|Füllen Sie bitte das Formular aus.
v|ausfüllen|hat ausgefüllt|llenar (un formulario)|Ich habe das Formular schon ausgefüllt.
f|Unterschrift|Unterschriften|la firma|Hier fehlt noch Ihre Unterschrift.
v|unterschreiben|hat unterschrieben|firmar|Bitte unterschreiben Sie hier.
m|Ausweis|Ausweise|la identificación|Zeigen Sie bitte Ihren Ausweis.
m|Reisepass|Reisepässe|el pasaporte|Mein Reisepass ist abgelaufen.
n|Konto|Konten|la cuenta bancaria|Ich möchte ein Konto eröffnen.
f|Post|-|el correo|Ich bringe das Paket zur Post.
n|Paket|Pakete|el paquete|Das Paket kommt morgen.
m|Brief|Briefe|la carta|Ich habe einen Brief vom Finanzamt bekommen.
v|bekommen|hat bekommen|recibir, obtener|Ich habe eine Antwort bekommen.|¡Trampa! bekommen no es „become“: significa recibir. „Convertirse“ es werden.
p|Unterlagen||los documentos, los papeles|Bringen Sie alle Unterlagen mit.
f|Anmeldung|Anmeldungen|el registro de domicilio / la inscripción|Nach dem Umzug brauchen Sie eine Anmeldung.
v|sich anmelden|hat sich angemeldet|registrarse, inscribirse|Ich melde mich für den Kurs an.
f|Gebühr|Gebühren|la tarifa, la cuota|Die Gebühr beträgt 30 Euro.
f|Frist|Fristen|el plazo|Die Frist endet am Freitag.
f|Wartenummer|Wartenummern|el turno, el número de espera|Ziehen Sie bitte eine Wartenummer.
v|beantragen|hat beantragt|solicitar (un trámite)|Ich möchte ein Visum beantragen.
## 12
f|Ausbildung|Ausbildungen|la formación profesional|Sie macht eine Ausbildung als Krankenpflegerin.
n|Studium|Studien|los estudios universitarios|Nach dem Studium hat er in Mexiko gearbeitet.
m|Abschluss|Abschlüsse|el título|Mein Abschluss wird in Deutschland anerkannt.
v|anerkennen|hat anerkannt|reconocer, homologar|Wurde Ihr Abschluss anerkannt?
f|Weiterbildung|Weiterbildungen|la capacitación|Die Firma bezahlt die Weiterbildung.
p|Kenntnisse||los conocimientos|Gute Deutschkenntnisse sind wichtig.
f|Fähigkeit|Fähigkeiten|la habilidad|Welche Fähigkeiten haben Sie?
f|Aufgabe|Aufgaben|la tarea, la función|Zu meinen Aufgaben gehört die Planung.
f|Verantwortung|-|la responsabilidad|Er trägt viel Verantwortung.
m|Arbeitgeber|=|el empleador|Mein Arbeitgeber ist sehr flexibel.
m|Arbeitnehmer|=|el trabajador, el empleado|Arbeitnehmer haben Anspruch auf Urlaub.
f|Teilzeit|-|medio tiempo|Sie arbeitet in Teilzeit.
f|Vollzeit|-|tiempo completo|Ich suche eine Stelle in Vollzeit.
f|Schicht|Schichten|el turno (de trabajo)|Nächste Woche habe ich Nachtschicht.
f|Überstunde|Überstunden|la hora extra|Letzten Monat habe ich viele Überstunden gemacht.
m|Vertrag|Verträge|el contrato|Der Vertrag ist befristet.
a|befristet||temporal (contrato)|Ich habe einen befristeten Vertrag.
v|sich kümmern um|hat sich gekümmert|ocuparse de|Ich kümmere mich um die Kunden.
m|Kunde|Kunden|el cliente|Der Kunde ist König.
f|Rente|Renten|la pensión, la jubilación|Mit 67 geht man in Rente.|¡Trampa! Rente no es „renta“: es la pensión. La renta de un depa es die Miete.
a|zuständig||responsable, encargado|Wer ist dafür zuständig?
## 13
f|Nachricht|Nachrichten|la noticia / el mensaje|Hast du meine Nachricht gelesen?
f|Zeitung|Zeitungen|el periódico|Ich lese die Zeitung online.
f|Sendung|Sendungen|el programa (de TV, radio)|Die Sendung läuft um 20 Uhr.
n|Handy|Handys|el celular|Mein Handy ist kaputt.|Handy suena a inglés, pero solo se usa así en alemán: es el celular.
f|Werbung|-|la publicidad|Im Fernsehen gibt es zu viel Werbung.
m|Bildschirm|Bildschirme|la pantalla|Ich sitze zu viel vor dem Bildschirm.
v|herunterladen|hat heruntergeladen|descargar|Kann man die App kostenlos herunterladen?
v|sich informieren|hat sich informiert|informarse|Ich informiere mich im Internet.
f|Meinung|Meinungen|la opinión|Was ist deine Meinung?
m|Vorteil|Vorteile|la ventaja|Ein Vorteil ist, dass es schnell geht.
m|Nachteil|Nachteile|la desventaja|Der Nachteil ist der hohe Preis.
f|Gefahr|Gefahren|el peligro|Das Internet hat auch Gefahren.
a|aktuell||actual, reciente|Das ist eine aktuelle Nachricht.|aktuell = de actualidad, reciente. „Actualmente“ se dice zurzeit o momentan.
a|eventuell||posiblemente, a lo mejor|Ich komme eventuell später.|¡Trampa! eventuell = quizá, a lo mejor. „Finalmente“ es schließlich.
v|erreichen|hat erreicht|localizar (a alguien) / alcanzar|Ich kann ihn telefonisch nicht erreichen.
v|benutzen|hat benutzt|usar|Benutzt du oft soziale Medien?
v|veröffentlichen|hat veröffentlicht|publicar|Der Artikel wurde gestern veröffentlicht.
f|Umfrage|Umfragen|la encuesta|Laut einer Umfrage lesen junge Leute weniger.
m|Datenschutz|-|la protección de datos|Datenschutz ist in Deutschland sehr wichtig.
n|Gerät|Geräte|el aparato|Das Gerät ist leicht zu bedienen.
## 14
f|Umwelt|-|el medio ambiente|Wir müssen die Umwelt schützen.
v|schützen|hat geschützt|proteger|Bäume schützen vor Lärm.
n|Klima|-|el clima (a largo plazo)|Das Klima verändert sich.|El clima de hoy es das Wetter. El clima de una región o del planeta es das Klima.
v|trennen|hat getrennt|separar|In Deutschland trennt man den Müll.
f|Energie|Energien|la energía|Wir müssen Energie sparen.
v|sparen|hat gespart|ahorrar|Mit dem Fahrrad spart man Geld.
m|Strom|-|la electricidad, la luz|Der Strom ist teurer geworden.
n|Gift|Gifte|el veneno|Dieses Mittel ist Gift für Pflanzen.|¡Trampa! Gift = veneno, no „gift“ (regalo). El regalo es das Geschenk.
f|Verpackung|Verpackungen|el empaque|Zu viel Verpackung aus Plastik!
m|Verkehr|-|el tráfico|Der Verkehr in der Stadt ist laut.
f|Luft|-|el aire|Die Luft ist hier sauber.
a|umweltfreundlich||ecológico|Die Bahn ist umweltfreundlicher als das Auto.
v|verbrauchen|hat verbraucht|consumir, gastar|Das Auto verbraucht wenig Benzin.
v|vermeiden|hat vermieden|evitar|Man sollte Plastik vermeiden.
f|Natur|-|la naturaleza|Am Wochenende sind wir gern in der Natur.
n|Pfand|-|el depósito (de botellas)|Auf Flaschen gibt es Pfand.
v|wegwerfen|hat weggeworfen|tirar (a la basura)|Wirf das nicht weg!
a|nachhaltig||sostenible|Nachhaltig leben ist nicht immer einfach.
f|Lösung|Lösungen|la solución|Wir suchen eine Lösung.
v|zunehmen|hat zugenommen|aumentar|Der Verkehr hat stark zugenommen.
## 15
f|Gesellschaft|Gesellschaften|la sociedad|Die Gesellschaft wird älter.
f|Beziehung|Beziehungen|la relación|Sie haben eine gute Beziehung.
v|sich verlieben|hat sich verliebt|enamorarse|Ich habe mich in Mexiko verliebt.
v|sich streiten|hat sich gestritten|pelearse, discutir|Die Kinder streiten sich oft.
v|sich verstehen|hat sich verstanden|llevarse bien|Wir verstehen uns sehr gut.
n|Vertrauen|-|la confianza|Vertrauen ist wichtig.
f|Rolle|Rollen|el papel, el rol|Die Familie spielt eine große Rolle.
f|Heimat|-|la tierra natal, el hogar|Mexiko ist meine Heimat.
v|vermissen|hat vermisst|extrañar|Ich vermisse das mexikanische Essen.
a|fremd||extraño, ajeno|Am Anfang war alles fremd.
v|sich gewöhnen an|hat sich gewöhnt|acostumbrarse a|Ich habe mich an das Wetter gewöhnt.
f|Gewohnheit|Gewohnheiten|la costumbre|Das ist eine alte Gewohnheit.
m|Unterschied|Unterschiede|la diferencia|Der Unterschied ist groß.
v|unterstützen|hat unterstützt|apoyar|Meine Familie unterstützt mich.
f|Erziehung|-|la crianza, la educación (en casa)|Erziehung ist Aufgabe der Eltern.|Erziehung = cómo se educa a los hijos (modales, valores). La educación escolar es die Bildung.
f|Bildung|-|la educación, la formación|Bildung ist sehr wichtig.
m|Verein|Vereine|el club, la asociación|Er ist im Fußballverein.
a|ehrlich||honesto, sincero|Sei ehrlich zu mir.
a|höflich||educado, cortés|Die Leute hier sind sehr höflich.
v|sich entschuldigen|hat sich entschuldigt|disculparse|Er hat sich bei mir entschuldigt.
## 16
a|meiner Meinung nach||en mi opinión|Meiner Meinung nach ist das zu teuer.
a|einerseits … andererseits||por un lado … por otro|Einerseits ist es praktisch, andererseits teuer.
a|deshalb||por eso|Es regnet, deshalb bleibe ich zu Hause.
a|trotzdem||aun así|Ich bin müde. Trotzdem gehe ich zum Kurs.
a|obwohl||aunque|Obwohl es regnet, gehe ich spazieren.
a|außerdem||además|Außerdem ist die Wohnung zu klein.
a|zum Beispiel||por ejemplo|Ich koche gern, zum Beispiel Mole.
a|vielleicht||quizás|Vielleicht hast du recht.
a|wahrscheinlich||probablemente|Er kommt wahrscheinlich später.
a|leider||desafortunadamente|Leider kann ich nicht kommen.
a|jedoch||sin embargo|Das Hotel war schön, jedoch sehr teuer.
a|im Gegenteil||al contrario|Im Gegenteil, ich finde das gut.
a|sowohl … als auch||tanto … como|Ich spreche sowohl Spanisch als auch Englisch.
v|zustimmen|hat zugestimmt|estar de acuerdo|Da stimme ich dir zu.
v|vorschlagen|hat vorgeschlagen|proponer|Ich schlage vor, dass wir uns um acht treffen.
m|Vorschlag|Vorschläge|la propuesta|Das ist ein guter Vorschlag.
v|sich freuen auf|hat sich gefreut|tener ganas de (algo que viene)|Ich freue mich auf den Urlaub.|freuen auf = algo que todavía viene. freuen über = algo que ya pasó o ya tienes.
v|sich freuen über|hat sich gefreut|alegrarse de|Ich habe mich über dein Geschenk gefreut.
n|Geschenk|Geschenke|el regalo|Danke für das Geschenk!
v|recht haben|hat recht gehabt|tener razón|Da hast du recht.
## 17
m|Aufenthaltstitel|=|el permiso de residencia|Mein Aufenthaltstitel muss verlängert werden.
v|verlängern|hat verlängert|renovar, prolongar|Ich muss meinen Pass verlängern.
f|Staatsangehörigkeit|Staatsangehörigkeiten|la nacionalidad|Welche Staatsangehörigkeit haben Sie?
f|Steuer|Steuern|el impuesto|Jeder muss Steuern bezahlen.
f|Steuererklärung|Steuererklärungen|la declaración de impuestos|Hast du die Steuererklärung schon gemacht?
m|Antrag|Anträge|la solicitud|Ihr Antrag wurde genehmigt.
v|genehmigen|hat genehmigt|aprobar, autorizar|Der Urlaub wurde genehmigt.
f|Bescheinigung|Bescheinigungen|la constancia, el certificado|Ich brauche eine Bescheinigung vom Arbeitgeber.
m|Nachweis|Nachweise|el comprobante|Bringen Sie einen Nachweis über Ihr Einkommen mit.
n|Einkommen|=|el ingreso|Mein Einkommen reicht zum Leben.
f|Versicherung|Versicherungen|el seguro|Die Versicherung zahlt den Schaden.
m|Schaden|Schäden|el daño|Der Schaden ist nicht groß.
f|Beschwerde|Beschwerden|la queja|Ich möchte mich beschweren: Hier ist meine Beschwerde.
v|sich beschweren|hat sich beschwert|quejarse|Er beschwert sich über den Lärm.
a|gültig||vigente, válido|Der Ausweis ist noch zwei Jahre gültig.
a|abgelaufen||vencido|Mein Visum ist abgelaufen.
f|Voraussetzung|Voraussetzungen|el requisito|Deutschkenntnisse sind eine Voraussetzung.
v|erfüllen|hat erfüllt|cumplir (requisitos)|Sie erfüllen alle Voraussetzungen.
f|Einbürgerung|Einbürgerungen|la naturalización|Für die Einbürgerung braucht man B1.
f|Prüfung|Prüfungen|el examen|Ich habe die Prüfung bestanden!
v|bestehen|hat bestanden|aprobar (un examen)|Er hat die B1-Prüfung bestanden.|Un examen se „besteht“ (aprobar). Reprobar es durchfallen: Ich bin durchgefallen.
`;

/* Grammar: u = unit from which the topic opens. Each item: sentence with ___ | right answer | wrong | wrong */
const G=[
{u:0,l:"A1",t:"Presente: las terminaciones",x:"El verbo cambia según la persona: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. Ejemplo: wohnen → ich wohne, du wohnst, er wohnt, wir wohnen. Algunos verbos cambian la vocal con du y er: sprechen → du sprichst, er spricht.",it:[
"Ich ___ in Berlin.|wohne|wohnst|wohnt","Du ___ sehr gut Deutsch.|sprichst|sprecht|spreche","Wir ___ aus Mexiko.|kommen|kommt|kommst","Er ___ Carlos.|heißt|heiße|heißen","Was ___ ihr am Wochenende?|macht|machen|machst","Sie (ella) ___ in einer Bank.|arbeitet|arbeite|arbeiten","Woher ___ Sie?|kommen|kommt|kommst"]},
{u:0,l:"A1",t:"sein y haben",x:"sein (ser/estar): ich bin, du bist, er ist, wir sind, ihr seid, sie sind. haben (tener): ich habe, du hast, er hat, wir haben, ihr habt, sie haben. Ojo: el hambre y la sed se „tienen“ como en español: Ich habe Hunger.",it:[
"Ich ___ verheiratet.|bin|habe|ist","Wir ___ zwei Kinder.|haben|sind|hat","___ du müde?|Bist|Hast|Ist","Er ___ keine Zeit.|hat|ist|habt","Ihr ___ sehr nett.|seid|sind|habt","Meine Eltern ___ in Puebla.|sind|seid|haben","Ich ___ Hunger.|habe|bin|hat"]},
{u:1,l:"A1",t:"El verbo va en segundo lugar",x:"En una frase afirmativa, el verbo conjugado va SIEMPRE en la posición 2. Si empiezas con otra cosa (Heute, Am Sonntag, In Mexiko…), el sujeto pasa detrás del verbo: Heute gehe ich ins Kino. ¡Nunca „Heute ich gehe“!",it:[
"Heute ___.|gehe ich ins Kino|ich gehe ins Kino|ins Kino ich gehe","Am Sonntag ___.|besuchen wir Oma|wir besuchen Oma|Oma wir besuchen","Morgen ___ keine Zeit.|habe ich|ich habe|ich","In Mexiko ___.|ist es warm|es ist warm|warm es ist","Jetzt ___.|lerne ich Deutsch|ich lerne Deutsch|Deutsch ich lerne","Um acht Uhr ___.|fängt der Kurs an|der Kurs fängt an|fängt an der Kurs"]},
{u:2,l:"A1",t:"Acusativo: den, einen, keinen",x:"El complemento directo va en acusativo. Solo cambia el masculino: der → den, ein → einen, kein → keinen. Femenino, neutro y plural se quedan igual. Verbos típicos: haben, brauchen, kaufen, möchten, essen, es gibt.",it:[
"Ich kaufe ___ Apfel.|einen|ein|einem","Hast du ___ Schlüssel?|den|der|dem","Wir brauchen ___ Tisch.|einen|ein|eine","Ich möchte ___ Kaffee.|einen|ein|eine","Hier gibt es ___ Supermarkt.|keinen|kein|keine","Ich esse ___ Brötchen.|ein|einen|eine","Siehst du ___ Frau dort?|die|den|der"]},
{u:3,l:"A1",t:"Verbos modales",x:"können (poder), müssen (tener que), wollen (querer), möchten (quisiera), dürfen (tener permiso), sollen (deber). El modal va en posición 2 y el otro verbo en infinitivo AL FINAL: Ich muss heute arbeiten. Con ich y er/sie la forma es igual y sin -t: ich kann, er kann.",it:[
"Ich ___ heute arbeiten.|muss|müssen|musst","Er ___ gut kochen.|kann|kannst|können","Ich muss morgen früh ___.|aufstehen|aufstehe|stehe auf","___ du mir helfen?|Kannst|Kann|Können","Hier ___ man nicht rauchen.|darf|dürfen|darfst","Wir ___ ein Haus kaufen.|wollen|will|willst","Was ___ Sie trinken?|möchten|möchte|möchtest"]},
{u:4,l:"A1",t:"Negar: nicht o kein",x:"kein niega sustantivos que llevarían ein o ningún artículo: Ich habe kein Auto. Wir haben keine Zeit. nicht niega todo lo demás: verbos, adjetivos y sustantivos con der/die/das: Ich komme nicht. Das ist nicht teuer.",it:[
"Ich habe ___ Auto.|kein|nicht|keine","Das ist ___ teuer.|nicht|kein|keine","Wir haben ___ Zeit.|keine|nicht|kein","Er kommt heute ___.|nicht|kein|keinen","Ich trinke ___ Kaffee.|keinen|nicht|kein","Das Hotel ist ___ weit.|nicht|kein|keine","Sie hat ___ Kinder.|keine|kein|nicht"]},
{u:5,l:"A1",t:"Dativo tras mit, bei, zu, von, aus, nach, seit",x:"Después de aus, bei, mit, nach, seit, von, zu siempre va dativo: der/das → dem, die → der, plural → den. Contracciones: zu dem = zum, zu der = zur, bei dem = beim, von dem = vom.",it:[
"Ich fahre mit ___ Bus.|dem|den|der","Ich gehe zu ___ Ärztin.|der|die|dem","Wir fahren mit ___ Fahrrad.|dem|das|den","Er wohnt bei ___ Eltern.|seinen|seine|seiner","Ich muss ___ Arzt.|zum|zur|zu den","Sie geht ___ Bank.|zur|zum|zu","Seit ___ Jahr lerne ich Deutsch.|einem|ein|einen"]},
{u:6,l:"A2",t:"Perfekt con haben",x:"Para hablar del pasado se usa el Perfekt: haben en posición 2 + participio AL FINAL. Ich habe Brot gekauft. Regulares: ge + raíz + t (kaufen → gekauft). Irregulares: ge + … + en (essen → gegessen). Verbos en -ieren y con be-/ver- no llevan ge-: telefoniert, bezahlt.",it:[
"Ich habe gestern Brot ___.|gekauft|gekaufen|kaufen","Wir haben Pizza ___.|gegessen|geesst|essen","Hast du die Rechnung ___?|bezahlt|gebezahlt|bezahlen","Er hat lange ___.|telefoniert|getelefoniert|telefonieren","Sie hat mir einen Brief ___.|geschrieben|geschreibt|schreiben","Was hast du am Wochenende ___?|gemacht|gemachen|machen","Ich habe die Schuhe ___.|anprobiert|angeprobiert|geanprobiert"]},
{u:7,l:"A2",t:"Perfekt con sein",x:"Usan sein los verbos de movimiento de un lugar a otro (gehen, fahren, fliegen, kommen) y de cambio de estado (aufstehen, einschlafen, werden). También: sein → ist gewesen, bleiben → ist geblieben, passieren → ist passiert. Todo lo demás va con haben.",it:[
"Ich ___ nach Berlin gefahren.|bin|habe|ist","Wir ___ zu Hause geblieben.|sind|haben|hat","Er ___ um sechs aufgestanden.|ist|hat|bin","___ du schon in Wien gewesen?|Bist|Hast|Ist","Ich ___ gut geschlafen.|habe|bin|hat","Was ___ passiert?|ist|hat|sind","Sie ___ einen Kaffee getrunken.|hat|ist|sind"]},
{u:8,l:"A2",t:"Verbos separables",x:"Muchos verbos tienen un prefijo que se separa (an-, auf-, aus-, ein-, mit-, um-, zu-…). En presente el prefijo se va AL FINAL de la frase: aufstehen → Ich stehe um 7 Uhr auf. En el Perfekt, el ge- va en medio: aufgestanden, eingeladen.",it:[
"Ich ___ um sieben Uhr auf.|stehe|aufstehe|stehen","Der Film fängt um acht ___.|an|auf|ein","Ich rufe dich morgen ___.|an|auf|aus","Kannst du bitte das Fenster ___?|zumachen|machen zu|zumachst","Wir sind letztes Jahr ___.|umgezogen|geumzogen|umgeziehen","Er hat mich zum Essen ___.|eingeladen|geeinladen|einladen","In Köln steigen Sie bitte ___.|um|ab|zu"]},
{u:9,l:"A2",t:"weil, dass, wenn: el verbo al final",x:"Después de weil (porque), dass (que), wenn (si, cuando) y ob (si) el verbo conjugado se va AL FINAL de la frase: Ich lerne Deutsch, weil ich in Deutschland arbeiten will.",it:[
"Ich bleibe zu Hause, weil ___.|ich krank bin|ich bin krank|bin ich krank","Ich glaube, dass ___.|er recht hat|er hat recht|hat er recht","Er sagt, dass ___.|der Zug Verspätung hat|der Zug hat Verspätung|hat der Zug Verspätung","Ich lerne Deutsch, weil ___.|ich die Prüfung machen will|ich will die Prüfung machen|will ich die Prüfung machen","Weißt du, ob ___?|der Laden heute offen ist|ist der Laden heute offen|der Laden ist heute offen","Ich komme nicht, weil ___.|ich arbeiten muss|ich muss arbeiten|muss ich arbeiten","Wenn ___, gehen wir spazieren.|das Wetter gut ist|das Wetter ist gut|ist das Wetter gut"]},
{u:10,l:"A2",t:"¿Wo? dativo · ¿Wohin? acusativo",x:"in, an, auf, über, unter, vor, hinter, neben, zwischen: si algo ESTÁ en un lugar (¿Wo?) → dativo: Das Buch liegt auf dem Tisch. Si algo VA hacia un lugar (¿Wohin?) → acusativo: Ich lege das Buch auf den Tisch.",it:[
"Das Buch liegt auf ___ Tisch.|dem|den|der","Ich lege das Buch auf ___ Tisch.|den|dem|der","Wir gehen in ___ Park.|den|dem|der","Die Kinder spielen in ___ Garten.|dem|den|der","Ich hänge das Bild an ___ Wand.|die|der|den","Das Bild hängt an ___ Wand.|der|die|den","Die Fahrräder stehen in ___ Keller.|dem|den|der"]},
{u:11,l:"A2",t:"Dativo: mir, dir, ihm…",x:"Algunos verbos llevan dativo: helfen, danken, gefallen, gehören, schmecken, passen, wehtun. Pronombres en dativo: mir, dir, ihm, ihr, uns, euch, ihnen / Ihnen. Das gefällt mir = me gusta. Mir tut der Kopf weh = me duele la cabeza.",it:[
"Kannst du ___ helfen?|mir|mich|ich","Die Jacke gefällt ___ (a él).|ihm|ihn|er","Das Essen schmeckt ___ (a nosotros).|uns|wir|unser","Ich danke ___ (a usted).|Ihnen|Sie|Ihr","Das Auto gehört ___ (a ella).|ihr|sie|ihm","Mir tut ___ weh.|der Kopf|den Kopf|dem Kopf","Passt ___ der Termin am Montag?|dir|dich|du"]},
{u:11,l:"A2",t:"Comparar: größer als, am größten",x:"Comparativo: adjetivo + er + als: Berlin ist größer als Köln. Igualdad: so … wie: Er ist so alt wie ich. Superlativo: am + adjetivo + sten: Das ist am billigsten. Irregulares: gut – besser – am besten; viel – mehr – am meisten; gern – lieber – am liebsten.",it:[
"Der Zug ist schneller ___ der Bus.|als|wie|dann","Mexiko-Stadt ist ___ als Berlin.|größer|großer|mehr groß","Ich trinke ___ Tee als Kaffee.|lieber|gerner|mehr gern","Das Essen hier ist ___ als dort.|besser|guter|mehr gut","Er ist so alt ___ ich.|wie|als|dass","Wer verdient ___?|am meisten|am mehrsten|meisten","Im August ist es ___.|am wärmsten|am wärmer|wärmsten"]},
{u:12,l:"B1",t:"Präteritum: war, hatte, musste…",x:"Al hablar, el pasado normal es el Perfekt, pero con sein, haben y los modales se usa el Präteritum: ich war, ich hatte, ich konnte, ich musste, ich wollte. En textos escritos (como la parte de lectura del examen) verás muchos más: ging, kam, sagte, fuhr.",it:[
"Gestern ___ ich krank.|war|bin|hatte","Wir ___ keine Zeit.|hatten|waren|hattet","Ich ___ früh aufstehen.|musste|muss|müsste","Als Kind ___ er gut schwimmen.|konnte|kann|könnte","Sie ___ nach Hause und schlief sofort ein.|ging|geht|gang","Wo ___ ihr im Urlaub?|wart|waren|wurdet","Er ___: „Ich komme morgen.“|sagte|sagt|sagtet"]},
{u:13,l:"B1",t:"Oraciones de relativo",x:"El pronombre relativo toma el género del sustantivo y el caso de su función dentro de la oración relativa. El verbo va al final. Der Mann, der dort steht (sujeto). Der Mann, den ich kenne (acusativo). Die Frau, der ich helfe (dativo).",it:[
"Das ist der Mann, ___ neben mir wohnt.|der|den|dem","Das ist die Wohnung, ___ ich gemietet habe.|die|der|das","Das Buch, ___ ich gerade lese, ist spannend.|das|der|den","Der Kollege, ___ ich geholfen habe, ist neu.|dem|den|der","Die Leute, ___ hier wohnen, sind nett.|die|der|denen","Die Freundin, mit ___ ich reise, heißt Ana.|der|die|dem","Das ist der Film, von ___ ich dir erzählt habe.|dem|den|der"]},
{u:14,l:"B1",t:"Konjunktiv II: deseos y cortesía",x:"Para deseos, consejos y peticiones amables: würde + infinitivo (Ich würde gern reisen). Formas propias muy usadas: wäre, hätte, könnte, müsste, sollte. Condición irreal: Wenn ich Zeit hätte, würde ich mehr lesen.",it:[
"Ich ___ gern mehr reisen.|würde|wurde|werde","___ Sie mir bitte helfen?|Könnten|Konnten|Kannst","Wenn ich Zeit ___, würde ich kommen.|hätte|hatte|habe","Wenn ich reich ___, würde ich ein Haus kaufen.|wäre|war|bin","An deiner Stelle ___ ich zum Arzt gehen.|würde|werde|wurde","Du ___ mehr schlafen.|solltest|sollen|gesollt","Ich ___ gern ein Bier, bitte.|hätte|hatte|habe"]},
{u:15,l:"B1",t:"deshalb, trotzdem, obwohl",x:"deshalb (por eso) y trotzdem (aun así) ocupan la posición 1, así que el verbo va justo después: Deshalb bleibe ich zu Hause. obwohl (aunque) y weil (porque) abren una oración subordinada: el verbo va al final: Obwohl ich müde bin, …",it:[
"Es regnet, deshalb ___ zu Hause.|bleibe ich|ich bleibe|bleiben ich","Ich bin müde. Trotzdem ___ ins Fitnessstudio.|gehe ich|ich gehe|ich gehen","___ ich müde bin, gehe ich ins Fitnessstudio.|Obwohl|Trotzdem|Deshalb","Er hat viel gelernt, ___ hat er die Prüfung bestanden.|deshalb|obwohl|weil","___ es kalt war, sind wir schwimmen gegangen.|Obwohl|Weil|Deshalb","Ich habe wenig Geld. ___ kaufe ich das Handy.|Trotzdem|Obwohl|Weil","Sie lernt Deutsch, ___ sie in Wien arbeiten möchte.|weil|deshalb|trotzdem"]},
{u:16,l:"B1",t:"Infinitivo con zu y um … zu",x:"Después de muchas expresiones el infinitivo lleva zu al final: Ich habe keine Lust, heute zu kochen. Es ist wichtig, pünktlich zu sein. Con verbos separables, zu va en medio: anzurufen. um … zu = para: Ich lerne Deutsch, um in Deutschland zu arbeiten. Después de un modal NUNCA va zu.",it:[
"Ich habe keine Zeit, ___.|einzukaufen|zu einkaufen|einkaufen","Es ist wichtig, pünktlich ___.|zu sein|sein|zu ist","Ich lerne Deutsch, ___ in Deutschland zu arbeiten.|um|für|damit","Vergiss nicht, mich ___!|anzurufen|zu anrufen|anrufen","Er hat vor, nach Mexiko ___ fliegen.|zu|um|für","Ich muss heute ___.|arbeiten|zu arbeiten|arbeiten zu","Ich versuche, jeden Tag ein bisschen ___.|zu lernen|lernen|um lernen"]},
{u:16,l:"B1",t:"wenn o als",x:"als = cuando, para algo que pasó UNA vez en el pasado: Als ich nach Berlin kam, … wenn = cuando en presente o futuro, o algo que se repetía en el pasado: Immer wenn ich Zeit hatte, … wenn también es „si“ condicional. wann solo para preguntas: Wann kommst du?",it:[
"___ ich ein Kind war, wohnte ich in Puebla.|Als|Wenn|Wann","___ ich Zeit habe, rufe ich dich an.|Wenn|Als|Wann","Immer ___ es regnete, blieben wir zu Hause.|wenn|als|wann","___ kommst du nach Hause?|Wann|Wenn|Als","___ wir in Deutschland ankamen, war es kalt.|Als|Wenn|Wann","___ du willst, können wir ins Kino gehen.|Wenn|Als|Wann"]},
{u:17,l:"B1",t:"La voz pasiva",x:"Pasiva = werden + participio al final. Presente: Das Formular wird ausgefüllt. Pasado: Das Formular wurde ausgefüllt. Con modal: Der Antrag muss unterschrieben werden. Aparece muchísimo en cartas oficiales y avisos.",it:[
"Der Müll ___ jeden Montag abgeholt.|wird|ist|hat","Der Antrag ___ gestern genehmigt.|wurde|wurdet|hat","Das Formular muss bis Freitag ___ werden.|ausgefüllt|ausfüllen|ausfüllt","Hier ___ Deutsch gesprochen.|wird|werden|ist","Die Briefe ___ morgen verschickt.|werden|wird|wurdet","Das Haus wurde 1900 ___.|gebaut|bauen|gebaute","Die Wohnung wird gerade ___.|renoviert|renovieren|renovierte"]},
{u:17,l:"B1",t:"Verbos con preposición fija",x:"Muchos verbos llevan una preposición que hay que aprender con ellos: warten auf, sich interessieren für, denken an, sich kümmern um, sich ärgern über (todos + acusativo); Angst haben vor, teilnehmen an (+ dativo). Pregunta: Worauf wartest du? Respuesta: Darauf.",it:[
"Ich warte ___ den Bus.|auf|für|an","Ich interessiere mich ___ Politik.|für|an|über","Er denkt oft ___ seine Familie.|an|auf|von","Wir kümmern uns ___ die Kinder.|um|für|über","Sie hat Angst ___ dem Hund.|vor|von|für","Ich nehme ___ dem Kurs teil.|an|auf|in","Er ärgert sich ___ den Lärm.|über|auf|von"]}
];

/* Readings in the style of the Goethe/telc reading parts. q: "R|statement" (richtig), "F|statement" (falsch), "M|question|right|wrong|wrong" */
const R=[
{u:3,l:"A1",k:"Mensaje",t:"Eine Nachricht von Sabine",x:"Hallo Miguel,\nich bin heute leider erst um 19 Uhr zu Hause. Mein Chef hat noch eine Besprechung gemacht. Kannst du bitte Brot und Milch kaufen? Im Kühlschrank ist noch Käse. Dann können wir zusammen kochen.\nBis später!\nSabine",gl:[["erst","apenas, no antes de"],["der Kühlschrank","el refrigerador"],["zusammen","juntos"]],q:["F|Sabine ist schon zu Hause.","R|Miguel soll Brot kaufen.","M|Warum kommt Sabine spät?|Sie hat eine Besprechung.|Sie kauft ein.|Sie ist krank."]},
{u:5,l:"A2",k:"Aviso",t:"Information für Fahrgäste",x:"Wegen Bauarbeiten fahren vom 3. bis 15. Mai zwischen Hauptbahnhof und Flughafen keine S-Bahnen. Bitte benutzen Sie die Busse der Linie 45. Die Busse fahren alle 10 Minuten. Die Fahrt dauert ca. 20 Minuten länger. Ihre Fahrkarten sind auch im Bus gültig. Wir bitten um Ihr Verständnis.",gl:[["wegen","por, debido a"],["die Bauarbeiten","las obras"],["der Fahrgast","el pasajero"],["das Verständnis","la comprensión"]],q:["R|Anfang Mai fährt die S-Bahn nicht zum Flughafen.","F|Für den Bus braucht man eine neue Fahrkarte.","M|Wie oft fahren die Busse?|alle 10 Minuten|alle 20 Minuten|alle 45 Minuten"]},
{u:7,l:"A2",k:"Aviso",t:"Praxis Dr. Weber",x:"Liebe Patientinnen und Patienten,\nunsere Praxis ist vom 22. Juli bis 9. August wegen Urlaub geschlossen. In dringenden Fällen gehen Sie bitte zu Dr. Klein, Gartenstraße 12. Rezepte können Sie bis zum 19. Juli abholen. Ab dem 12. August sind wir wieder für Sie da. Termine vereinbaren Sie bitte telefonisch oder online.",gl:[["dringend","urgente"],["geschlossen","cerrado"],["abholen","recoger"],["vereinbaren","acordar, agendar"]],q:["R|Ende Juli ist die Praxis geschlossen.","F|Rezepte kann man noch am 25. Juli in der Praxis abholen.","M|Was macht man in einem dringenden Fall?|Man geht zu Dr. Klein.|Man ruft Dr. Weber an.|Man wartet bis zum 12. August."]},
{u:8,l:"A2",k:"Correo",t:"Unser Sommerfest",x:"Liebe Kolleginnen und Kollegen,\nam Freitag, den 14. Juni, feiern wir unser Sommerfest! Wir treffen uns ab 16 Uhr im Garten hinter dem Büro. Für Essen und Getränke sorgt die Firma. Wer möchte, kann einen Salat oder einen Kuchen mitbringen. Bitte sagen Sie bis Mittwoch Frau Kraus Bescheid, ob Sie kommen. Partner und Kinder sind herzlich willkommen.\nViele Grüße\nThomas Bauer, Personalabteilung",gl:[["feiern","celebrar"],["sorgen für","encargarse de"],["Bescheid sagen","avisar"],["die Personalabteilung","recursos humanos"]],q:["R|Die Firma bezahlt das Essen.","F|Jeder muss einen Kuchen mitbringen.","M|Was soll man bis Mittwoch tun?|Frau Kraus sagen, ob man kommt.|Einen Salat kaufen.|Den Garten vorbereiten."]},
{u:10,l:"A2",k:"Anuncio",t:"2-Zimmer-Wohnung in Leipzig",x:"2-Zimmer-Wohnung in Leipzig-Gohlis, 58 m², 2. Stock, mit Balkon und Einbauküche. Ruhige Lage, 5 Minuten zur Straßenbahn. Miete: 520 € kalt, Nebenkosten ca. 150 €. Kaution: zwei Monatsmieten. Frei ab 1. März. Haustiere sind leider nicht erlaubt. Besichtigung am Samstag zwischen 10 und 12 Uhr. Kontakt: Herr Lindner, Tel. 0341 556789 (nur abends).",gl:[["die Einbauküche","la cocina integral"],["kalt","sin gastos adicionales"],["die Lage","la ubicación"],["das Haustier","la mascota"],["die Besichtigung","la visita"]],q:["R|Die Wohnung hat eine Küche mit Möbeln.","F|Man kann mit einem Hund einziehen.","M|Wann kann man Herrn Lindner anrufen?|am Abend|am Samstagvormittag|den ganzen Tag"]},
{u:11,l:"A2",k:"Carta",t:"Post vom Bürgeramt",x:"Sehr geehrter Herr Hernández,\nSie sind am 2. Oktober in unsere Stadt umgezogen. Bitte melden Sie sich innerhalb von zwei Wochen beim Bürgeramt an. Dafür brauchen Sie einen Termin. Diesen können Sie online oder telefonisch vereinbaren. Bringen Sie bitte Ihren Reisepass, die Wohnungsgeberbestätigung und das ausgefüllte Anmeldeformular mit. Die Anmeldung ist kostenlos.\nMit freundlichen Grüßen\nIhr Bürgeramt",gl:[["innerhalb von","dentro de"],["die Wohnungsgeberbestätigung","la constancia del casero"],["kostenlos","gratis"]],q:["F|Für die Anmeldung muss man 30 Euro bezahlen.","R|Man braucht einen Termin.","M|Was muss Herr Hernández NICHT mitbringen?|ein Foto|den Reisepass|das Anmeldeformular"]},
{u:12,l:"B1",k:"Foro",t:"Homeoffice – ja oder nein?",x:"Lukas, 34: Seit zwei Jahren arbeite ich drei Tage pro Woche zu Hause. Ich spare jeden Tag eine Stunde Fahrzeit und kann mich besser konzentrieren. Für mich gibt es nichts Besseres.\n\nMaria, 41: Am Anfang fand ich es toll, aber inzwischen fehlen mir meine Kollegen. Zu Hause arbeite ich oft länger, weil ich nicht weiß, wann Feierabend ist. Ich gehe lieber wieder ins Büro.\n\nAhmet, 28: Einerseits ist es praktisch, andererseits brauche ich klare Regeln. Wenn mein Chef mich selbst entscheiden lässt, ist Homeoffice für mich eine gute Lösung.",gl:[["inzwischen","ahora ya, a estas alturas"],["fehlen","hacer falta"],["die Regel","la regla"],["entscheiden","decidir"]],q:["M|Wer findet Homeoffice ohne Einschränkung gut?|Lukas|Maria|Ahmet","R|Maria arbeitet zu Hause mehr als früher im Büro.","F|Ahmet möchte nie im Homeoffice arbeiten."]},
{u:13,l:"B1",k:"Artículo",t:"Nachrichten auf dem Handy",x:"Immer mehr Menschen in Deutschland lesen Nachrichten nur noch auf dem Handy. Laut einer Umfrage informieren sich 60 Prozent der unter 30-Jährigen vor allem über soziale Medien. Ältere Menschen sehen dagegen lieber die Nachrichten im Fernsehen oder lesen eine Zeitung. Experten sehen das kritisch: In sozialen Medien ist es oft schwer zu erkennen, ob eine Nachricht stimmt. Sie empfehlen deshalb, mehrere Quellen zu benutzen.",gl:[["dagegen","en cambio"],["erkennen","reconocer, distinguir"],["stimmen","ser cierto"],["die Quelle","la fuente"]],q:["R|Viele junge Leute informieren sich über soziale Medien.","F|Ältere Menschen lesen Nachrichten meistens auf dem Handy.","M|Was empfehlen die Experten?|verschiedene Quellen zu nutzen|keine sozialen Medien zu benutzen|mehr fernzusehen"]},
{u:14,l:"B1",k:"Aviso",t:"Bitte Müll richtig trennen!",x:"Liebe Mieterinnen und Mieter,\nleider landen in unseren Mülltonnen immer wieder falsche Dinge. Bitte beachten Sie: Papier und Karton gehören in die blaue Tonne, Verpackungen aus Plastik und Metall in die gelbe Tonne, Essensreste in die braune Tonne. Glas bringen Sie bitte zum Container an der Ecke. Flaschen mit Pfand können Sie im Supermarkt zurückgeben. Wenn der Müll nicht richtig getrennt ist, nimmt die Müllabfuhr die Tonnen nicht mit, und alle Mieter müssen die Extrakosten bezahlen.\nVielen Dank!\nIhre Hausverwaltung",gl:[["die Tonne","el bote (de basura)"],["beachten","tener en cuenta"],["die Müllabfuhr","el camión de la basura"],["die Hausverwaltung","la administración del edificio"]],q:["F|Glas kommt in die gelbe Tonne.","R|Wenn der Müll falsch getrennt ist, kann es für alle teurer werden.","M|Wohin gehören Essensreste?|in die braune Tonne|in die blaue Tonne|zum Container an der Ecke"]},
{u:15,l:"B1",k:"Testimonio",t:"Drei Jahre in Deutschland",x:"Als ich vor drei Jahren nach Deutschland kam, war alles fremd. Ich verstand die Leute kaum, und im Winter wurde es schon um vier Uhr dunkel. Am meisten habe ich meine Familie und das Essen vermisst. Geholfen hat mir ein Fußballverein: Dort habe ich Freunde gefunden und viel Deutsch gelernt, ohne es zu merken. Inzwischen habe ich mich an vieles gewöhnt – nur an das kalte Wetter nicht. Mein Tipp für Neue: Bleibt nicht allein zu Hause, sondern sucht euch ein Hobby mit anderen Menschen.\nDiego, 38",gl:[["kaum","apenas"],["merken","darse cuenta"],["sondern","sino"]],q:["R|Am Anfang verstand Diego wenig.","F|Diego hat sich an das Wetter gewöhnt.","M|Was hat Diego am meisten geholfen?|ein Verein|ein Sprachkurs|seine Familie"]},
{u:17,l:"B1",k:"Carta",t:"Ihr Antrag auf Verlängerung",x:"Sehr geehrte Frau Ramírez,\nvielen Dank für Ihren Antrag auf Verlängerung Ihres Aufenthaltstitels vom 3. November. Leider ist Ihr Antrag noch nicht vollständig. Es fehlen folgende Unterlagen: eine aktuelle Bescheinigung Ihres Arbeitgebers und ein Nachweis über Ihre Krankenversicherung. Bitte reichen Sie diese Unterlagen bis zum 15. Dezember ein. Wenn die Unterlagen nicht rechtzeitig eingereicht werden, kann Ihr Antrag nicht bearbeitet werden. Ihr aktueller Aufenthaltstitel bleibt bis zur Entscheidung gültig.\nMit freundlichen Grüßen\nAusländerbehörde",gl:[["vollständig","completo"],["einreichen","entregar, presentar"],["rechtzeitig","a tiempo"],["bearbeiten","tramitar"],["die Entscheidung","la decisión"]],q:["R|Frau Ramírez muss noch zwei Dokumente schicken.","F|Ihr Aufenthaltstitel ist schon abgelaufen.","M|Was passiert, wenn die Unterlagen zu spät kommen?|Der Antrag wird nicht bearbeitet.|Sie muss eine Gebühr bezahlen.|Sie bekommt einen neuen Termin."]}
];
