async function convertCurrency(){

    const amount=document.getElementById("amount").value;

    const from=document.getElementById("from").value;

    const to=document.getElementById("to").value;

    if(amount==="" || amount<=0){
        alert("Enter a valid amount");
        return;
    }

    try{

        const response=await fetch(`https://open.er-api.com/v6/latest/${from}`);

        const data=await response.json();

        const rate=data.rates[to];

        const converted=(amount*rate).toFixed(2);

        document.getElementById("result").innerHTML=
        `${amount} ${from} = <b>${converted} ${to}</b>`;

    }catch(error){

        document.getElementById("result").innerHTML=
        "Unable to fetch exchange rates.";

    }

}

function swapCurrency(){

    let from=document.getElementById("from");
    let to=document.getElementById("to");

    let temp=from.value;
    from.value=to.value;
    to.value=temp;

}