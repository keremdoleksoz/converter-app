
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

function validateInput(num, type, inputUnit){
  if(Number.isNaN(num)){
    alert("Please enter a value")
    return false;
  }

  else if( type != "Temperature" && num < 0){
    alert("Physical Quantities can't take negative values");
    return false;
  }

  else if(type == "Temperature"){
    const x = toCelcius(num, inputUnit);

    if(x < -273.15){
      alert("Temperature can't be below the absolute zero point.");
      return false;
    }
  }

  return true;
}


// *********************************************************** WEIGHT CONVERTION **********************************************************
function weightConvert() {

  const num = Number(test.input.value);
  const inputUnit = test.box1.value;
  const outputUnit = test.box2.value;

  if(!validateInput(num, "Weight" , inputUnit)) return;

  const gram = toGram(num, inputUnit);
  const result = fromGram(gram, outputUnit);

  test.output.value = result;

}

function toGram(value, unit) {
  switch (unit) {
    case "Kg": return value * 1000;
    case "g": return value;
    case "lb": return value * 453.59237;
  }
}

function fromGram(gram, unit) {
  switch (unit) {
    case "Kg": return gram / 1000;
    case "g": return gram;
    case "lb": return gram / 453.59237
  }
}

// *********************************************************** LENGTH CONVERTION **********************************************************
function lengthConvert() {

  const num = Number(test.input.value);
  const inputUnit = test.box1.value;
  const outputUnit = test.box2.value;

  const centimeter = toCentimeter(num, inputUnit);
  const result = fromCentimeter(centimeter, outputUnit);

  test.output.value = result;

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

  const num = Number(test.input.value);
  const inputUnit = test.box1.value;
  const outputUnit = test.box2.value;

  const celcius = toCelcius(num, inputUnit);
  const result = fromCelcius(celcius, outputUnit);

  test.output.value = result;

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

  const num = Number(test.input.value);
  const inputUnit = test.box1.value;
  const outputUnit = test.box2.value;

  const milileter = toMilileter(num, inputUnit);
  const result = fromMilileter(milileter, outputUnit);

  test.output.value = result;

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

