/******************************************************************************
Funksjoner og metoder oppgave

Les oppgaveteksten NØYE. Vis noen eksempler i koden din som tester
funksjonene og metodene dine. Bruk en variasjon av pilfunksjoner (arrow functions)
og funksjoner laget med nøkkelordet `function`.

Legg til kommentarer i koden din som kort forklarer hva den gjør.

******************************************************************************/

/******************************************************************************
1.

Lag følgende funksjon:

Funksjonen skal ta inn et tall som parameter og returnere
"Oddetall" hvis tallet er et oddetall og "Partall" hvis tallet er et partall.
(PS: Funksjonen skal bruke return, du skal ikke bruke console log inni
funksjonen)

******************************************************************************/

// Skriv koden for oppgave 1 her

const jsWrite = document.getElementById("js");
console.log(jsWrite);
jsWrite.textContent = "Hello";

function checkOddOrEven(numberToCheck) {
  if (numberToCheck % 2 === 0) {
    return "Partall";
  } else if (numberToCheck % 2 !== 0 && typeof numberToCheck === "number") {
    return "Oddetall";
  } else if (isNaN(numberToCheck)) {
    return "Ingen av delene";
  }
}

// testing
jsWrite.textContent += " - " + checkOddOrEven(1);
jsWrite.textContent += " - " + checkOddOrEven(2);
jsWrite.textContent += " - " + checkOddOrEven(3);
jsWrite.textContent += " - " + checkOddOrEven(501);
jsWrite.textContent += " - " + checkOddOrEven("string");

/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter og returnere stringen
i STORE BOKSTAVER med et utropstegn på slutten.

Eksempel: "Dette er kult" skal returnere "DETTE ER KULT!"

******************************************************************************/

// Skriv koden for oppgave 2 her

function returnAllCaps(stringToConvert) {
  const convertThis = stringToConvert;
  const toThis = convertThis.toUpperCase();
  return toThis + "!";
}

jsWrite.textContent += " - " + returnAllCaps("Dette er kult");

/******************************************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere:

 - Et navn (string)
 - En time på døgnet (nummer)

Funksjonen skal returnere:
"Ugyldig tid" hvis timeverdien er mindre enn 0.
"God natt (mottatt navn)" hvis timeverdien er mellom 0 og 5.
"God morgen (mottatt navn)" hvis timeverdien er mellom 6 og 11.
"God dag (mottatt navn)" hvis timeverdien er mellom 12 og 17.
"God kveld (mottatt navn)" hvis timeverdien er mellom 18 og 23.
"Ugyldig tid" hvis timeverdien er større enn 23.

Hvis ingen timeverdi mottas, skal funksjonen returnere en feilmelding.

******************************************************************************/

// Skriv koden for oppgave 3 her

function timeOfDay(navn, time) {
  if (time < 0 || time > 23) {
    // kan også bruke Math.sign(time) === -1
    return "Ugyldig tid";
  }
  switch (time) {
    case 0:
    case 1:
    case 2:
    case 3:
    case 4:
    case 5: {
      return "God natt " + navn;
    }
    case 6:
    case 7:
    case 8:
    case 9:
    case 10:
    case 11: {
      return "Gold morgen " + navn;
    }
    case 12:
    case 13:
    case 14:
    case 15:
    case 16:
    case 17: {
      return "God dag " + navn;
    }
    case 18:
    case 19:
    case 20:
    case 21:
    case 22:
    case 23: {
      return "God kveld " + navn;
    }
    default: {
      return "Noe gikk galt";
    }
  }
}

jsWrite.textContent += " - " + timeOfDay("Eivind", 23);

/******************************************************************************
4.

Lag følgende funksjon:

Funksjonen skal ta inn en array som parameter og returnere arrayen
med første og siste indeks fjernet.

Eksempel 1: ["Rød", "Grønn", "Blå", "Gul"] skal returnere ["Grønn", "Blå"].

Eksempel 2: ["En", "To", "Tre", "Fire", "Fem", "Seks"] skal returnere
["To", "Tre", "Fire", "Fem"].

******************************************************************************/

// Skriv koden for oppgave 4 her

function arrayPopper(arr) {
  let newArray = arr;
  newArray.pop();
  newArray.shift();
  return newArray;
}

const array = ["Rød", "Grønn", "Blå", "Gul"];
const array2 = ["En", "To", "Tre", "Fire", "Fem", "Seks"];
jsWrite.textContent += " - " + arrayPopper(array);
jsWrite.textContent += " - " + arrayPopper(array2);

/******************************************************************************
5.

Lag følgende funksjon:

Funksjonen skal ta inn en string som parameter.

Bruk stringmetoder på stringen for å gjøre følgende:
 - Erstatt ordet "vanskelig" med "gøy".
 - Fjern mellomrom fra starten og slutten av stringen.

Returner deretter den oppdaterte stringen.

Eksempel 1: "  Javascript er vanskelig   " skal returnere "Javascript er gøy".
Eksempel 2: " Det er vanskelig å bruke metoder " skal returnere "Det er gøy å bruke metoder".
Eksempel 3: "   vanskelig        " skal returnere "gøy".

******************************************************************************/

// Skriv koden for oppgave 5 her

function stringMethodFun(string) {
  if (string.includes("vanskelig")) {
    return string.replace("vanskelig", "gøy").trim();
  }
}

jsWrite.textContent += " - " + stringMethodFun("  Javascript er vanskelig   ");
jsWrite.textContent +=
  " - " + stringMethodFun(" Det er vanskelig å bruke metoder ");
jsWrite.textContent += " - " + stringMethodFun("   vanskelig        ");

/******************************************************************************
6.

Fullfør følgende steg for å manipulere "items"-arrayet. Hvert steg skal
fullføres ved å bruke passende array-metoder.

*******************************************************************************/

const items = ["Bok", "Penn", "Notatbok", "Viskelær", "Blyant", "Markør"];

/*******************************************************************************
Steg 1: Fjern det første elementet ("Bok") fra arrayen ved hjelp av riktig metode.

Steg 2: Finn og erstatt "Viskelær" med "Linjal" i arrayen.

Steg 3: Bruk splice-metoden til å fjerne både "Penn" og "Notatbok", og legg til "Markeringspenn" i deres plass.

Steg 4: Kombiner alle elementene i arrayen til en enkelt string ved å bruke " | " som separator.

Ekstra utfordring: Lag et nytt array som kun inkluderer elementer som inneholder bokstaven "e".

******************************************************************************/

// Skriv koden for oppgave 6 her

items.shift();

jsWrite.textContent += " - " + items;

jsWrite.textContent += " - " + items.find((item) => item === "Viskelær");

items[2] = "Linjal";

jsWrite.textContent += " - " + items;

items.splice(0, 2, "Markeringspenn");

jsWrite.textContent += " - " + items;

let joinedArray = items.join(" | ");

jsWrite.textContent += " - " + joinedArray;

const newItemsArray = [];

for (let i = 0; i < items.length; i++) {
  if (items[i].includes("e")) {
    newItemsArray.push(items[i]);
  }
}

jsWrite.textContent += " - " + newItemsArray;

/******************************************************************************
7.

EKSTRA UTFORDRING #1:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn 2 parametere, en array og en string.

Sjekk om arrayen inneholder stringen. Hvis den gjør det, fjern elementet
fra arrayet og returner den oppdaterte arrayen.

Hvis arrayet ikke inneholder stringen, legg stringen til på slutten
av arrayet og returner det oppdaterte arrayet.

Eksempel 1: (["Rød", "Grønn"], "Blå") --> ["Rød", "Grønn", "Blå"]
Eksempel 2: (["Rød", "Grønn", "Blå"], "Grønn") --> ["Rød", "Blå"]
Eksempel 3: (["En", "To", "Tre"], "Fire") --> ["En", "To", "Tre", "Fire"]
Eksempel 4: (["En", "To", "Tre"], "To") --> ["En", "Tre"]

******************************************************************************/

// Skriv koden for oppgave 7 her

/******************************************************************************
8.

EKSTRA UTFORDRING #2:

Dette er ikke obligatorisk, kun for de som vil ha en ekstra utfordring.

Lag følgende funksjon:

Funksjonen skal ta inn ett parameter.

Hvis parameteret er en string:
Returner stringen med "😎" lagt til i starten og slutten.

Hvis parameteret er et tall:
Doble verdien, konverter den til en string, og returner den med "😎" lagt til i
starten og slutten.

Hvis parameteret er en boolean:
Returner "😎Ja😎" hvis parameteret er true, eller "😎Slapp av😎" hvis parameteret er false.

Hvis parameteret er en annen datatype:
Returner "😎Kun primitive verdier😎".

******************************************************************************/

// Skriv koden for oppgave 8 her
