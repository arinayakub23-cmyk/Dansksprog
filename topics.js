export const topics = {
  A: {
    icon: "👨‍🍳", label: "A: Arbejde", person: "Nanna er kok",
    cards: [
      { id:"by",     label:"By",            scene:"Nanna arbejder i en by i Danmark.",                    wh:["Hvor","Hvilken"],           hint:["Hvor?","Hvilken by?"],         examples:["Hvor arbejder Nanna?","Arbejder hun i København?","Hvilken by arbejder hun i?"] },
      { id:"tid",    label:"Arbejdstid",    scene:"Nanna møder på arbejde klokken 7.",                   wh:["Hvornår","Hvad tid"],       hint:["Hvornår?","Hvad tid?"],        examples:["Hvornår møder hun på arbejde?","Møder hun klokken 7?","Hvad tid begynder hun?"] },
      { id:"plads",  label:"Arbejdsplads",  scene:"Nanna arbejder på et hotel som kok.",                 wh:["Hvor"],                     hint:["Hvor?","Hvad slags sted?"],   examples:["Hvor arbejder hun?","Arbejder hun på et hotel?","Hvad hedder hotellet?"] },
      { id:"frokost",label:"Frokostpause",  scene:"Nanna har frokostpause midt på dagen.",               wh:["Hvornår","Hvad"],           hint:["Hvornår?","Hvad spiser hun?"],examples:["Hvornår har hun pause?","Hvad spiser hun?","Spiser hun klokken 12?"] },
      { id:"løn",    label:"Løn",           scene:"Nanna tjener penge som kok på hotellet.",             wh:["Hvor meget"],               hint:["Hvor meget?"],                examples:["Hvor meget tjener hun?","Får hun mange penge?","Hvad tjener hun i timen?"] },
      { id:"sprog",  label:"Sprog/kolleger",scene:"Nanna taler dansk og arbejder med kolleger.",         wh:["Hvad","Hvem","Hvor mange"], hint:["Hvad sprog?","Hvem?"],         examples:["Hvad sprog taler hun?","Taler hun dansk?","Hvor mange kolleger har hun?"] },
    ]
  },
  B: {
    icon: "⚽", label: "B: Fritid", person: "Jonas går til fodbold",
    cards: [
      { id:"sted",  label:"Sted/by",    scene:"Jonas spiller fodbold i en by i Danmark.",     wh:["Hvor","Hvilken"],         hint:["Hvor?","Hvilken by?"],    examples:["Hvor spiller han fodbold?","Spiller han i FC København?"] },
      { id:"klub",  label:"Klub",       scene:"Jonas er med i en fodboldklub.",               wh:["Hvilken","Hvad hedder"],  hint:["Hvilken klub?"],          examples:["Hvilken klub spiller han i?","Hvad hedder hans klub?"] },
      { id:"dage",  label:"Dage/tid",   scene:"Jonas går til fodbold på bestemte dage.",      wh:["Hvornår","Hvilken dag"],  hint:["Hvornår?","Hvilken dag?"],examples:["Hvornår spiller han fodbold?","Hvilken dag træner han?"] },
      { id:"sam",   label:"Sammen med", scene:"Jonas spiller fodbold med andre spillere.",    wh:["Hvem"],                   hint:["Hvem?"],                  examples:["Hvem spiller han sammen med?","Spiller han med sine venner?"] },
      { id:"pris",  label:"Pris",       scene:"Det koster penge at spille i klubben.",        wh:["Hvad koster","Hvor meget"],hint:["Hvad koster det?"],      examples:["Hvad koster det?","Hvor meget betaler han?"] },
      { id:"trans", label:"Transport",  scene:"Jonas kommer til træning på en bestemt måde.", wh:["Hvordan"],                hint:["Hvordan?"],               examples:["Hvordan kommer han til fodbold?","Cykler han til træning?"] },
    ]
  },
  C: {
    icon: "🏠", label: "C: Bolig", person: "John og Emma bor i et hus",
    cards: [
      { id:"by",   label:"By",       scene:"John og Emma bor i en by i Danmark.",      wh:["Hvilken","Hvor"],         hint:["Hvilken by?"],          examples:["Hvilken by bor de i?","Bor de i Slagelse?"] },
      { id:"adr",  label:"Adresse",  scene:"Huset har adressen Landevejen 11.",        wh:["Hvad","Hvilken"],         hint:["Hvad er adressen?"],    examples:["Hvad er deres adresse?","Bor de på Landevejen?"] },
      { id:"rum",  label:"Værelser", scene:"Huset har flere rum og måske en kælder.",  wh:["Hvor mange"],             hint:["Hvor mange?"],          examples:["Hvor mange værelser har de?","Har de en kælder?"] },
      { id:"have", label:"Have",     scene:"Huset har en have.",                       wh:["Har de","Hvor stor"],     hint:["Har de en have?"],      examples:["Har de en have?","Hvor stor er haven?"] },
      { id:"nabo", label:"Naboer",   scene:"John og Emma har naboer i nærheden.",      wh:["Hvem","Hvor mange"],      hint:["Hvem?","Hvor mange?"],  examples:["Har de gode naboer?","Hvor mange naboer har de?"] },
      { id:"leje", label:"Husleje",  scene:"De betaler husleje eller ejer huset.",     wh:["Hvor meget","Ejer/lejer"],hint:["Hvor meget?"],          examples:["Hvor meget betaler de?","Ejer eller lejer de huset?"] },
    ]
  },
  D: {
    icon: "📚", label: "D: Skole", person: "Karla går i skole",
    cards: [
      { id:"sted",  label:"Sted/by",  scene:"Karla går i skole i en by.",                   wh:["Hvor","Hvilken"],          hint:["Hvor?"],              examples:["Hvor går Karla i skole?","Hvilken skole går hun på?"] },
      { id:"tid",   label:"Dage/tid", scene:"Karla møder i skole på bestemte tider.",        wh:["Hvornår","Hvad tid"],      hint:["Hvornår?"],           examples:["Hvornår møder hun?","Går hun i skole klokken 8?"] },
      { id:"elev",  label:"Elever",   scene:"Der er elever i Karlas klasse.",                wh:["Hvor mange"],              hint:["Hvor mange?"],        examples:["Hvor mange elever er der?","Er der mange elever?"] },
      { id:"laer",  label:"Lærer",    scene:"Karla har en eller flere lærere.",              wh:["Hvad","Hvem","Hvor gammel"],hint:["Hvad hedder læreren?"],examples:["Hvad hedder læreren?","Hvor gammel er læreren?"] },
      { id:"pause", label:"Pauser",   scene:"Eleverne har pauser i løbet af skoledagen.",    wh:["Hvornår","Hvad","Hvor lang tid"],hint:["Hvornår?","Hvad laver de?"],examples:["Hvornår har de pause?","Hvad laver de i pausen?"] },
      { id:"trans", label:"Transport",scene:"Karla bruger en bestemt transport til skole.",  wh:["Hvordan"],                 hint:["Hvordan?"],           examples:["Hvordan kommer de i skole?","Cykler hun i skole?"] },
    ]
  },
  E: {
    icon: "🌱", label: "E: Praktik", person: "Layla er i praktik",
    cards: [
      { id:"sted", label:"Sted/by",       scene:"Layla er i praktik et sted i Danmark.",           wh:["Hvor"],             hint:["Hvor?"],           examples:["Hvor er hun i praktik?","Har hun praktik i Slagelse?"] },
      { id:"tid",  label:"Arbejdstid",    scene:"Layla arbejder på bestemte tidspunkter.",          wh:["Hvad tid","Hvornår"],hint:["Hvad tid?"],       examples:["Hvad tid går hun i praktik?","Møder hun klokken 6?"] },
      { id:"opgv", label:"Arbejdsopgaver",scene:"Layla laver forskellige opgaver i praktikken.",    wh:["Hvad"],             hint:["Hvad laver hun?"], examples:["Hvad laver hun i praktik?","Passer hun børn?"] },
      { id:"frok", label:"Frokostpause",  scene:"Layla spiser i pausen i praktikken.",              wh:["Hvad","Hvornår"],   hint:["Hvad spiser hun?"],examples:["Hvad spiser hun?","Hvornår har hun pause?"] },
      { id:"tran", label:"Transport",     scene:"Layla bruger en bestemt transport til praktik.",   wh:["Hvordan","Hvilken"],hint:["Hvordan?"],        examples:["Hvilken transport bruger hun?","Cykler hun?"] },
      { id:"lang", label:"Hvor lang tid", scene:"Layla er i praktik i en bestemt periode.",         wh:["Hvor lang tid"],    hint:["Hvor lang tid?"],  examples:["Hvor lang tid er hun i praktik?"] },
    ]
  },
  F: {
    icon: "🦁", label: "F: Fritid (zoo)", person: "Mille er i Zoologisk Have",
    cards: [
      { id:"by",  label:"By",          scene:"Mille besøger en zoologisk have i en by.",         wh:["Hvilken","Hvor"],         hint:["Hvilken by?"],       examples:["Hvilken by er zoo i?","Hvor er den zoologiske have?"] },
      { id:"tid", label:"Dage/tid",    scene:"Mille er i zoo på en bestemt dag og tid.",          wh:["Hvornår"],                hint:["Hvornår?"],          examples:["Hvornår er hun i zoo?","Hvilken dag tager hun til zoo?"] },
      { id:"sam", label:"Sammen med",  scene:"Mille er i zoo med nogen.",                         wh:["Hvem"],                   hint:["Hvem?"],             examples:["Hvem er hun i zoo med?","Er hun der alene?"] },
      { id:"akt", label:"Aktiviteter", scene:"Der er aktiviteter og dyr i den zoologiske have.", wh:["Hvad"],                   hint:["Hvad laver hun?"],   examples:["Hvad laver hun i zoo?","Hvad ser hun?"] },
      { id:"mad", label:"Mad/drikke",  scene:"Mille spiser og drikker noget i zoo.",              wh:["Hvad"],                   hint:["Hvad spiser hun?"],  examples:["Hvad spiser hun?","Køber hun mad?"] },
      { id:"pris",label:"Pris",        scene:"Det koster penge at komme ind i zoo.",              wh:["Hvad koster","Hvor meget"],hint:["Hvad koster det?"], examples:["Hvad koster det?","Hvor meget koster billetten?"] },
    ]
  },
}
