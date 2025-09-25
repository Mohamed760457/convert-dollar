function convertDollar() {

var dollar = document.getElementById('dollar').value;
var result = document.getElementById('result');

result.innerHTML = dollar * 50;

if (dollar == ("")){
    result.innerHTML = "please write an Amount of dollar!"
}
else if(isNaN(dollar)){
    result.innerHTML = "please write an correct Number!"
}
else {
    var le = dollar * 50;
    result.innerHTML = le + " Egyption pound";
}
return false;

}