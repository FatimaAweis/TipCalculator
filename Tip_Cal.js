
const button = document.getElementById("calculate");
const billAmount = document.getElementById("bill"); 
const tipAmount = document.getElementById("tip"); 
const total = document.getElementById("total"); 


function calculateAmount(){
    const billValue = Number(billAmount.value);
    const tipValue = Number(tipAmount.value);
    const tip = billValue * (tipValue / 100 );
    const totalValue = billValue + tip
    total.innerText = totalValue.toFixed(2);
}

button.addEventListener("click", calculateAmount)