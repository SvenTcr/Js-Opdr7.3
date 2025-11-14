let getal = 0;
let getalp = document.getElementById("number");

function optellengetal() {
    if (getal >= 10) {
        getal = 0;
    } else {
        getal++;
    }
    
    getalp.innerHTML = getal;
}

getalp.innerHTML = getal;