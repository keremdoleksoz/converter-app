
function test() {

  const type = document.getElementById("type");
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

