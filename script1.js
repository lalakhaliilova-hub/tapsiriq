console.log("TAPŞIRIQ 1");

let soz = "Proqramlasdirma";
let saygac = 0; 

for (let i = 0; i < soz.length; i++) {
    if (soz[i] === "r") {
        saygac++;
    }
}
console.log("Sözdəki 'r' hərflərinin sayı: " + saygac);

console.log("TAPŞIRIQ 2");

let cumle = "Bu gun hava cox gozeldir";
let yeniCumle = ""; 

for (let i = 0; i < cumle.length; i++) {
    if (cumle[i] !== " ") {
        yeniCumle = yeniCumle + cumle[i]; 
    }
}


console.log("Boşluqsuz variant: " + yeniCumle);

console.log("TAPŞIRIQ 3");

let eded = 17;
let sadeEdeddir = true; 

for (let i = 2; i < eded; i++) {
    if (eded % i === 0) {
        sadeEdeddir = false;
        break;
    }
}

if (sadeEdeddir === true) {
    console.log(eded + " sadə ədəddir.");
} else {
    console.log(eded + " mürəkkəb ədəddir.");
}