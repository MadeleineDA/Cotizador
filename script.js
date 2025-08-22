// CREAMOS LOS SELECTORES

const form = document.querySelector("#coin-form")
const coin = document.querySelector("#coin")
const crypto = document.querySelector("#crypto")
const amount = document.querySelector("#amount")
const coinInfo = document.querySelector("#coin-info")


 //url de la appi :https://min-api.cryptocompare.com/data/pricemultifull?fsyms=BTC&tsyms=USD
// siempre async va adelante de la funcion, cuando es funcion.
// await va primero 
// ${} plantilla literal  se utiliza dentro de las plantillas literales  para insertar expresiones y variables dentro de la cadena de texto
             


form.addEventListener("submit", async e => {
    e.preventDefault();
    const coinSelected = [...coin.children].find(option => option.selected).value  // [...] esto es un operador de propagacion, es para convertir todos los elementos en un arreglo
    const cryptoSelected = [...crypto.children].find(option => option.selected).value  // [...] esto es un operador de propagacion, es para convertir todos los elementos en un arreglo
    const amountValue = amount.value;
    
    try {
        coinInfo.innerHTML= `<div class="loader"></div>`

        
        // el fetch devuelve una respuesta que viene de la api
        const response = await( await fetch(`https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${cryptoSelected}&tsyms=${coinSelected}`)).json();
        const price = response.DISPLAY[cryptoSelected][coinSelected].PRICE //[corchetes] para acceder a la moneda o a la crypto que seleeccione, NO SE PUEDE UTILIZAR PUNTO(.) PORQUE SON VALORES QUE CAMBIAN
        const princeHigh = response.DISPLAY[cryptoSelected][coinSelected].HIGH24HOUR 
        const priceLow = response.DISPLAY[cryptoSelected][coinSelected].LOW24HOUR
        const variation = response.DISPLAY[cryptoSelected][coinSelected].CHANGEPCT24HOUR
        const priceNumber= (response.RAW[cryptoSelected][coinSelected].PRICE) 
        


        if (amountValue != "") {
            const result =  Number(amountValue)/ priceNumber
            coinInfo.innerHTML =`
         <p class="info"> El precio es: <span class="price">${price}</span></p>
                <p class="info"> El precio más alto es: <span class="price">${princeHigh}</span></p>
                <p class="info"> El precio más bajo es: <span class="price">${priceLow}</span></p>
                <p class="info"> Variación 24 horas: <span class="price">${variation}%</span></p>
                <p class="info"> Puedes comprar: <span class="price">${result.toFixed(4)} ${cryptoSelected}</span></p>`
                    
            
        }  else{
            coinInfo.innerHTML =`
         <p class="info"> El precio es: <span class="price">${price}</span></p>
                <p class="info"> El precio más alto es: <span class="price">${princeHigh}</span></p>
                <p class="info"> El precio más bajo es: <span class="price">${priceLow}</span></p>
                <p class="info"> Variación 24 horas: <span class="price">${variation}%</span></p>
                `

        }


    } catch (error) {
        console.log("error")
    }
    
    
    
});