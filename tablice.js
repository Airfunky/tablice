
let auta = ["BMW", "Audi", "Opel", "Skoda", "Mercedes"]
let wynik = document.getElementById("wynik")

function PokazTablice(){
    wynik.innerHTML = auta.join(", ");
}

function DodajAuto(){
    let nowe = prompt("Marka samochodu: ");

   if(nowe)
    wynik.innerHTML = auta.push(nowe);
}

function UsunOstatnie(){
    wynik.innerHTML =  "usunięto: " + auta.pop();
}

function DodajPierwsze(){
     let nowe = prompt("Marka samochodu: ");

   if(nowe)
    wynik.innerHTML = auta.unshift(nowe);
}

function UsunPierwsze(){
        wynik.innerHTML = "usunięto: " + auta.shift();
}

function SprawdzSkode(){
    if(auta.includes("Skoda"))
        wynik.innerHTML = "jEST SKODAAAAA SKODA KSKDSOAIOF{O{SKDODA KSODSA SKODA 6676767676676667"
    else
        wynik.innerHTML = "nie ma skody"
}

function Sortuj(){
    auta.sort()
    PokazTablice()
}

function PierwszaPozycja(){
    wynik.innerHTML = auta[0];
}

function LiczbaElementow(){
    wynik.innerHTML = "Liczba elementów: " + auta.length;
}

function PierwszaDruga(){
    wynik.innerHTML = auta[0] + " " + auta[1];
}

function oddzielneLinie(){
    wynik.innerHTML = auta.join("<br>");
}

function NumerowaneOddzielne(){
    let tekst = ""

    for(
        let i = 0;
        i < auta.length;
        i++
    ){
        tekst = tekst + (i + 1)  + ". " + auta[i] + "<br>";
        wynik.innerHTML = tekst
    }
    
}