function cal(op) {
  var a = +document.getElementById("a").value;
  var b = +document.getElementById("b").value;
  var r;

  switch(op) {
    case '+': r = a + b; break;
    case '-': r = a - b; break;
    case '*': r = a * b; break;
    case '/': r = b == 0 ? "Cannot divide by zero" : a / b; break;
    case '%': r = b == 0 ? "Cannot divide by zero" : a % b; break;
    case '**': r = a ** b; break;
    case 'sqrt': r = a < 0 ? "Invalid input" : Math.sqrt(a); break;
    case 'square': r = a * a; break;
  }
  document.getElementById("result").innerHTML = "Result: " + r;
}
