
function test() {
  console.log('çağırldım');


  const type = document.getElementById("type");
  const box1 = document.getElementById("box1");
  const box2= document.getElementById("box2");
  const output = document.getElementById("outputbox");
  const weightUnits = ["kg", "g", "lb"];
  const lengthUnits = ["m", "cm", "feet", "inch"];
  const temperatureUnits = ["C", "F", "K"];
  const liquidUnits = ["L", "ml", "gal"];



  type.addEventListener("change", () => {
    const key = type.value;
    box1.innerHTML = "";
    box2.innerHTML = "";
    if (key == "Weight") {
      for(i=0; i<weightUnits.length; i++){
        const options = document.createElement("option");
        options.value=weightUnits[i];
        options.textContent=weightUnits[i];
        box1.appendChild(options);

        const options2=document.createElement("option");
          options2.value=weightUnits[i];
          options2.textContent=weightUnits[i];
          box2.appendChild(options2);
      }
    }

    else if(key == "Length") {
      for(i=0; i<lengthUnits.length; i++){
        const options = document.createElement("option");
        options.value=lengthUnits[i];
        options.textContent=lengthUnits[i];
        box1.appendChild(options);

        const options2=document.createElement("option");
          options2.value=lengthUnits[i];
          options2.textContent=lengthUnits[i];
          box2.appendChild(options2);
      }
    }

    else if(key == "Temperatures"){
        for(i=0; i<temperatureUnits.length; i++){
          const options = document.createElement("option");
          options.value= temperatureUnits[i];
          options.textContent=temperatureUnits[i];
          box1.appendChild(options);

          const options2=document.createElement("option");
          options2.value=temperatureUnits[i];
          options2.textContent=temperatureUnits[i];
          box2.appendChild(options2);
        }
      }

     else if(key == "Liquids"){
        for(i=0; i<liquidUnits.length; i++){
          const options = document.createElement("option");
          options.value= liquidUnits[i];
          options.textContent= liquidUnits[i];
          box1.appendChild(options);

          const options2=document.createElement("option");
          options2.value=liquidUnits[i];
          options2.textContent=liquidUnits[i];
          box2.appendChild(options2);
         
        }
      }
  })
}

