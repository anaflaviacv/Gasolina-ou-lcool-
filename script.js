function calcularMelhorPreco() {
  let precoAlcool = parseFloat(document.getElementById("alcool").value);
  let precoGasolina = parseFloat(document.getElementById("gasolina").value);

  if (!precoAlcool) {
    alert("Por favor, preencha o preço do álcool!");
    return;
  }

  if (!precoGasolina) {
    alert("Por favor, preencha o preço da gasolina!");
    return;
  }

  let resultado = precoAlcool / precoGasolina;

  if (resultado >= 0.7) {
    document.getElementById("resultado").innerHTML =
      "É melhor utilizar Gasolina!";
  } else {
    document.getElementById("resultado").innerHTML =
      "É melhor utilizar Álcool!";
  }
}
