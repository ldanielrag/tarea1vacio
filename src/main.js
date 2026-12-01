export function addTwoNumbers(number1, number2) {
  console.log(number1 + number2);
}


function subtractTwoNumbers(number1, number2) {
  console.log(number1 - number2);
}

function divideTwoNumbers(number1, number2) {
  if (number2 === 0) {
    console.log("no se puede dividir entre cero");
    return;
  }
  console.log(number1 / number2);
}

function addThreeNumbers(number1, number2, number3) {
  console.log(number1 + number2 + number3);
}

function funcion(number1, number2, number3) {
  const resultado = number1 + number2 - number3;
  console.log(resultado);
}

function main() {
  addTwoNumbers(2, 3);
}

main();