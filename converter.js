function toBinary(num, precision = 10) {
  let intPart = Math.floor(num);
  let fracPart = num - intPart;

  let intStr = intPart.toString(2);
  if (fracPart === 0) return intStr;

  let fracStr = "";
  while (fracPart > 0 && fracStr.length < precision) {
    fracPart *= 2;
    if (fracPart >= 1) {
      fracStr += "1";
      fracPart -= 1;
    } else {
      fracStr += "0";
    }
  }
  return intStr + "." + fracStr;
}

function toOctal(num, precision = 10) {
  let intPart = Math.floor(num);
  let fracPart = num - intPart;

  let intStr = intPart.toString(8);
  if (fracPart === 0) return intStr;

  let fracStr = "";
  while (fracPart > 0 && fracStr.length < precision) {
    fracPart *= 8;
    let digit = Math.floor(fracPart);
    fracStr += digit.toString(8);
    fracPart -= digit;
  }
  return intStr + "." + fracStr;
}

function toHex(num, precision = 10) {
  let intPart = Math.floor(num);
  let fracPart = num - intPart;

  let intStr = intPart.toString(16).toUpperCase();
  if (fracPart === 0) return intStr;

  let fracStr = "";
  while (fracPart > 0 && fracStr.length < precision) {
    fracPart *= 16;
    let digit = Math.floor(fracPart);
    fracStr += digit.toString(16).toUpperCase();
    fracPart -= digit;
  }
  return intStr + "." + fracStr;
}

function convert() {
  const input = document.getElementById("decimal").value.trim();
  if (input === "") {
    alert("Please enter a number.");
    return;
  }

  let num = Number(input);
  if (isNaN(num)) {
    alert("Invalid number.");
    return;
  }

  let binary = toBinary(num);
  let octal = toOctal(num);
  let hex = toHex(num);

  const resultsDiv = document.getElementById("results");
  resultsDiv.style.display = "block";
  resultsDiv.innerHTML = `
    <strong>Decimal:</strong> ${num}<br>
    <strong>Binary:</strong> ${binary}<br>
    <strong>Octal:</strong> ${octal}<br>
    <strong>Hexadecimal:</strong> ${hex}
  `;

  let history = JSON.parse(localStorage.getItem("conversions")) || [];
  history.push({ decimal: num, binary, octal, hex });
  localStorage.setItem("conversions", JSON.stringify(history));
}
