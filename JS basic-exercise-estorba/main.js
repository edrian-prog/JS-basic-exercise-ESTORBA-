const num1Txt = document.getElementById("num1");
const num2Txt = document.getElementById("num2");
const resultTxt = document.getElementById("person");
let person = [];

function enterName() {
    if(!(num1Txt.value === "" || num2Txt.value === "")) {
        
        let name = num1Txt.value;
        let email = num2Txt.value;
        person.push({name, email});
        resultTxt.innerHTML = name;
        document.getElementById("email").innerHTML = email;
    }
}

function clearAll() {
    num1Txt.value = "";
    num2Txt.value = ""
    resultTxt.innerHTML = "";
    document.getElementById("email").innerHTML = "";
    person = [];

}