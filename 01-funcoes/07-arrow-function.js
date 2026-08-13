function multiplicar(a , b){
    return a * b;
}
// Anonima
const multiplicarAnonima = function (a,b){
    return a * b;
}
// arrow function
const multiplicarArrow = (a,b) => {
    return a * b;
}

console.log(multiplicar(5,7));
console.log(multiplicarAnonima(5,7));
console.log(multiplicarArrow(5,7));