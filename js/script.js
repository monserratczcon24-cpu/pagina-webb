document.getElementById("aguinaldoForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let nombre = document.getElementById("nombre").value.trim();
  let sueldo = parseFloat(document.getElementById("sueldo").value);
  let meses = parseInt(document.getElementById("meses").value);


  let anios = Math.floor(meses / 12);
  let sobrantes = meses % 12;

  let aguinaldoAnios = anios * 2000;
  if (aguinaldoAnios > 10000) aguinaldoAnios = 10000;

  let aguinaldoMeses = sobrantes * 100;

  let aguinaldo = aguinaldoAnios + aguinaldoMeses;
  let total = sueldo + aguinaldo;


  document.getElementById("resultado").innerHTML = `
    <strong>Empleado:</strong> ${nombre} <br>
    <strong>Aguinaldo calculado:</strong> $${aguinaldo.toLocaleString()} <br>
    <strong>Total en diciembre:</strong> $${total.toLocaleString()}
  `;
});
