
function test() {

  const type = document.getElementById("type");
  const input = document.getElementById("inputbox")
  const box1 = document.getElementById("box1");
  const box2 = document.getElementById("box2");
  const output = document.getElementById("outputbox");
  const weightUnits = ["kg", "g", "lb"];
  const lengthUnits = ["m", "cm", "feet", "inch"];
  const temperatureUnits = ["C", "F", "K"];
  const liquidUnits = ["L", "ml", "gal"];



  type.addEventListener("change", () => {

    console.log("aaaaa")
    const key = type.value;
    box1.innerHTML = "";
    box2.innerHTML = "";

    // ***********************************************************WEIGHT**********************************************************

    if (key == "Weight") {
      for (i = 0; i < weightUnits.length; i++) {
        const options = document.createElement("option");
        options.value = weightUnits[i];
        options.textContent = weightUnits[i];
        box1.appendChild(options);
      }

      box1.addEventListener("change", () => {
        box2.innerHTML = "";
        const box2Units = weightUnits.filter(unit => unit !== box1.value);
        for (j = 0; j < box2Units.length; j++) {
          const options2 = document.createElement("option")
          options2.value = box2Units[j];
          options2.textContent = box2Units[j];
          box2.appendChild(options2);
        }
      })

      weightConvert();
    }

    // ***********************************************************LENGTH**********************************************************

    else if (key == "Length") {
      for (i = 0; i < lengthUnits.length; i++) {
        const options = document.createElement("option");
        options.value = lengthUnits[i];
        options.textContent = lengthUnits[i];
        box1.appendChild(options);
      }

      box1.addEventListener("change", () => {
        box2.innerHTML = "";
        const box2Units = lengthUnits.filter(unit => unit !== box1.value);
        for (j = 0; j < box2Units.length; j++) {
          const options2 = document.createElement("option")
          options2.value = box2Units[j];
          options2.textContent = box2Units[j];
          box2.appendChild(options2);
        }
      })
    }

    // ***********************************************************TEMPERATURES**********************************************************

    else if (key == "Temperatures") {
      for (i = 0; i < temperatureUnits.length; i++) {
        const options = document.createElement("option");
        options.value = temperatureUnits[i];
        options.textContent = temperatureUnits[i];
        box1.appendChild(options);

      }

      box1.addEventListener("change", () => {
        box2.innerHTML = "";
        const box2Units = temperatureUnits.filter(unit => unit !== box1.value);
        for (j = 0; j < box2Units.length; j++) {
          const options2 = document.createElement("option")
          options2.value = box2Units[j];
          options2.textContent = box2Units[j];
          box2.appendChild(options2);
        }
      })
    }

    // ***********************************************************LIQUIDS**********************************************************

    else if (key == "Liquids") {
      for (i = 0; i < liquidUnits.length; i++) {
        const options = document.createElement("option");
        options.value = liquidUnits[i];
        options.textContent = liquidUnits[i];
        box1.appendChild(options);

      }
      box1.addEventListener("change", () => {
        box2.innerHTML = "";
        const box2Units = liquidUnits.filter(unit => unit !== box1.value);
        for (j = 0; j < box2Units.length; j++) {
          const options2 = document.createElement("option")
          options2.value = box2Units[j];
          options2.textContent = box2Units[j];
          box2.appendChild(options2);
        }
      })
    }
  })
}

// ***********************************************************INPUT CONTROL**********************************************************

function validateInput(num, type, inputUnit) {
  if (Number.isNaN(num)) {
    alert("Please enter a value")
    return false;
  }

  else if (type != "Temperature" && num < 0) {
    alert("Physical Quantities can't take negative values");
    return false;
  }

  else if (type == "Temperature") {
    const x = toCelcius(num, inputUnit);

    if (x < -273.15) {
      alert("Temperature can't be below the absolute zero point.");
      return false;
    }
  }

  return true;
}


// *********************************************************** WEIGHT CONVERTION **********************************************************
function weightConvert() {

  console.log("xxxx");


  const numElement = document.getElementById("inputbox");
  const num = parseFloat(numElement.value);
  const inputUnitElement = document.getElementById("box1");
  const inputUnit = inputUnitElement.value;
  const outputUnitElement = document.getElementById("box2");
  const outputUnit = outputUnitElement.value;
  const output = document.getElementById("outputbox");

  if (!validateInput(num, "Weight", inputUnit)) return;

  const gram = toGram(num, inputUnit);
  console.log(gram, "gramreturn")
  const result = fromGram(gram, outputUnit);
  console.log(result, "result donus")

  output.value = result;

}

function toGram(value, unit) {
  console.log("kerem")
  switch (unit) {
    case "kg": return value * 1000;
    case "g": return value;
    case "lb": return value * 453.59237;
  }
}

function fromGram(gram, unit) {
  switch (unit) {
    case "kg": return gram / 1000;
    case "g": return gram;
    case "lb": return gram / 453.59237
  }

  console.log(gram, "test1234")
}

// *********************************************************** LENGTH CONVERTION **********************************************************
function lengthConvert() {

  const num = document.getElementById("inputbox");
  const inputUnit = document.getElementById("box1");
  const outputUnit = document.getElementById("box2");
  const output = document.getElementById("outputbox");

  if (!validateInput(num, "Length", inputUnit)) return;

  const centimeter = toCentimeter(num, inputUnit);
  const result = fromCentimeter(centimeter, outputUnit);

  output.value = result;

}

function toCentimeter(value, unit) {
  switch (unit) {
    case "m": return value * 100;
    case "cm": return value;
    case "feet": return value * 30.48;
    case "inch": return value * 2.54;
  }

}

function fromCentimeter(centimeter, unit) {
  switch (unit) {
    case "m": return centimeter / 100;
    case "cm": return centimeter;
    case "feet": return centimeter / 30.48;
    case "inch": return centimeter / 2.54;
  }
}


// *********************************************************** TEMPERATURE CONVERTION **********************************************************

function temperatureConvert() {

  const num = document.getElementById("inputbox");
  const inputUnit = document.getElementById("box1");
  const outputUnit = document.getElementById("box2");
  const output = document.getElementById("outputbox");

  if (!validateInput(num, "Temperature", inputUnit)) return;

  const celcius = toCelcius(num, inputUnit);
  const result = fromCelcius(celcius, outputUnit);

  output.value = result;

}

function toCelcius(value, unit) {
  switch (unit) {
    case "C": return value;
    case "F": return (value - 32) / 1.8;
    case "K": return value - 273.15;
  }

}

function fromCelcius(celcius, unit) {
  switch (unit) {
    case "C": return celcius;
    case "F": return (celcius * 1.8) + 32;
    case "K": return celcius + 273.15;
  }

}

// *********************************************************** LIQUID CONVERTION **********************************************************

function liquidConvert() {

  const num = document.getElementById("inputbox");
  const inputUnit = document.getElementById("box1");
  const outputUnit = document.getElementById("box2");
  const output = document.getElementById("outputbox");

  if (!validateInput(num, "Liquid", inputUnit)) return;

  const milileter = toMilileter(num, inputUnit);
  const result = fromMilileter(milileter, outputUnit);

  output.value = result;

}

function toMilileter(value, unit) {
  switch (unit) {
    case "L": return value * 1000;
    case "ml": return value;
    case "gal": return value * 3785.41;
  }
}

function fromMilileter(milileter, unit) {
  switch (unit) {
    case "L": return milileter / 1000;
    case "ml": return milileter;
    case "gal": return milileter / 3785.41;
  }
}

// *********************************************************** BOX FILLING MECHANISMS **********************************************************

function fillBox1() {

  const weightUnits = ["kg", "g", "lb"];
  const lengthUnits = ["m", "cm", "feet", "inch"];
  const temperatureUnits = ["C", "F", "K"];
  const liquidUnits = ["L", "ml", "gal"];
  const type = document.getElementById("type");
  const key = type.value;
  const box1 = document.getElementById("box1");

  box1.innerHTML = "";

  if (key == "Weight") {
    for (let i = 0; i < weightUnits.length; i++) {
      const options = document.createElement("option");
      options.value = weightUnits[i];
      options.textContent = weightUnits[i];
      box1.appendChild(options);
    }
  }

  else if (key == "Length") {
    for (let i = 0; i < lengthUnits.length; i++) {
      const options = document.createElement("option");
      options.value = lengthUnits[i];
      options.textContent = lengthUnits[i];
      box1.appendChild(options);
    }
  }

  else if (key == "Temperatures") {
    for (let i = 0; i < temperatureUnits.length; i++) {
      const options = document.createElement("option");
      options.value = temperatureUnits[i];
      options.textContent = temperatureUnits[i];
      box1.appendChild(options);

    }
  }

  else if (key == "Liquids") {
    for (let i = 0; i < liquidUnits.length; i++) {
      const options = document.createElement("option");
      options.value = liquidUnits[i];
      options.textContent = liquidUnits[i];
      box1.appendChild(options);

    }
  }
}

function fillBox2() {
  const weightUnits = ["kg", "g", "lb"];
  const lengthUnits = ["m", "cm", "feet", "inch"];
  const temperatureUnits = ["C", "F", "K"];
  const liquidUnits = ["L", "ml", "gal"];

  const key = document.getElementById("type").value;
  const box1 = document.getElementById("box1");
  const box2 = document.getElementById("box2");

  box2.innerHTML = "";

  let units = [];

  if(key == "Weight") units = weightUnits;
  else if(key == "Length") units = lengthUnits;
  else if(key == "Temperatures") units = temperatureUnits;
  else if(key == "Liquids") units = liquidUnits;

  const box2Units = units.filter(unit => unit !== box1.value);

  for(let i=0; i<box2Units.length; i++){
    const options = document.createElement("option");
    options.value = box2Units[i];
    options.textContent = box2Units[i];
    box2.appendChild(options);
  }
}

