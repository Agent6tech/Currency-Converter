const amount =document.querySelector("#amount");
const displayResult=document.querySelector("#converted-amount");
const usdBtn = document.querySelector("#usd");
usdBtn.addEventListener("click",convertToUsd);
const zigBtn = document.querySelector("#zig");
zigBtn.addEventListener("click",convertToZig);
function convertToUsd()
{
    let amountValue=amount.value;
    let usdAmount;
    usdAmount=amountValue/40 +"usd";
    displayResult.innerText=usdAmount;

}
function convertToZig()
{
    let amountValue=amount.value;
    let zigAmount;
    zigAmount=amountValue*40;
    displayResult.innerText=zigAmount+"zig";

}
