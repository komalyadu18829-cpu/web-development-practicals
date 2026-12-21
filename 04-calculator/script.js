function calculate(op) {
  const x = document.getElementById("a").value;
  const y = document.getElementById("b").value;
  const out = document.getElementById("result");
  if (x === "" || y === "") { out.textContent = "Enter both numbers."; return; }
  const a = Number(x), b = Number(y);
  if (op === "/" && b === 0) { out.textContent = "Cannot divide by zero."; return; }
  let result;
  switch (op) {
    case "+": result = a + b; break;
    case "-": result = a - b; break;
    case "*": result = a * b; break;
    case "/": result = a / b; break;
  }
  out.textContent = "Result: " + result;
}
