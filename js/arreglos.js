let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 50];
// todos los que sean pares ponerlos en arrayPares y los impares en otro
let pares = [];
let impares = [];
for(let i=0;i<numeros.length;i++) {
    console.log(`Posición ${i}: ${numeros[i]}`);
    if(numeros[i]%2==0) {
        pares.push(numeros[i]);
    } else {
        impares.push(numeros[i]);
    }
}

//imprimir ambos arrays
console.log(pares);
document.writeln(pares);
console.log(impares);
document.writeln(impares);
