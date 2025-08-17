//Hexadecimal Array
let hexCode = ['0', '1', '2', '3', '4', '5', '6', '7', '8','9', 'A', 'B', 'C', 'D', 'E', 'F'];

//Function to generate Hexadecimal
function genHEXD(){
    var v1 = hexCode[Math.floor(Math.random()*hexCode.length)];
    var v2 = hexCode[Math.floor(Math.random()*hexCode.length)];
    var v3 = hexCode[Math.floor(Math.random()*hexCode.length)];
    var v4 = hexCode[Math.floor(Math.random()*hexCode.length)];
    var v5 = hexCode[Math.floor(Math.random()*hexCode.length)];
    var v6 = hexCode[Math.floor(Math.random()*hexCode.length)];
    var color = document.getElementById("colorCode");
    colorMode = "hexa";
    color.innerHTML = "#"+v1+v2+v3+v4+v5+v6;
    return "#"+v1+v2+v3+v4+v5+v6;
}

//Function to generate RGB value
function genRGB(){
    var v1 = Math.floor(Math.random()*255);
    var v2 = Math.floor(Math.random()*255);
    var v3 = Math.floor(Math.random()*255);
    var color = document.getElementById("colorCode");
    colorMode = "rgb";
    color.innerHTML = "rgb(" + v1 + "," + v2 + "," + v3 + ")";
    return "rgb(" + v1 + "," + v2 + "," + v3 + ")";
}


let colorMode = ""; //Flag to check color type 

function applyColor(){
    var subject = document.getElementById("subject");
    var color = document.getElementById("colorCode");
    if (colorMode === "rgb"){
        subject.style.backgroundColor = genRGB();
        color.innerHTML = "";
        colorMode = "";
    } else if (colorMode === "hexa"){
        subject.style.backgroundColor = genHEXD();
        color.innerHTML = "";
        colorMode = "";
    } else {
        alert("Damn! Generate the color first");
    }
    
}