

const dropdown = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for(let select of dropdown){
    for(currCode in countryList){
        let newoption = document.createElement("option");
        newoption.innerText = currCode;
        newoption.value = currCode;
        if(select.name === "from" && currCode === "USD"){
            newoption.selected = "selected";
        }
          if(select.name === "to" && currCode === "INR"){
            newoption.selected = "selected";
        }
        select.append(newoption);
    }
    select.addEventListener("change", (e)=>{
        updateFlag(e.target);
    });
}



const updateFlag = (element)=>{
        let currCode = element.value;
        let code = countryList[currCode];
        let newsrc = `https://flagsapi.com/${code}/flat/32.png`;
        let img = element.parentElement.querySelector("img");
        img.src = newsrc;
}


btn.addEventListener("click", (e)=>{

    e.preventDefault();
    updateExchangeRate();

});

const updateExchangeRate = async ()=>{
     let amount = document.querySelector(".amount input");
    let amtvalue = amount.value;
    if(amtvalue === "" || amtvalue <1){
        amount.value = "1";
        amtvalue = 1;
    }
    let response= await fetch(`https://api.frankfurter.app/latest?amount=${amtvalue}&from=${fromcurr.value}&to=${tocurr.value}`)
    let data = await response.json();
    let rate = data.rates[tocurr.value];
    console.log(rate);
    let finalAmount = rate;
    msg.innerText = ` ${amtvalue} ${fromcurr.value} = ${finalAmount} ${tocurr.value}`;
}

window.addEventListener("load", ()=>{
    updateExchangeRate();
});