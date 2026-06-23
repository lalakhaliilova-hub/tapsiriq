
let n = 3; 

for (let i = 1; i <= n; i++) {
    console.log(`--- ${i} üçün vurma cədvəli ---`);
    
    for (let j = 1; j <= 10; j++) {
        let hasil = i * j;

        console.log(i + " x " + j + " = " + hasil);
    }
}
let i = 20;

while (i >= 1) {
    
    if (i % 2 === 0 && i % 5 === 0) {
        console.log(i);
    }
    i--;
}