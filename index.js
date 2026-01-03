 let masterContainer = document.querySelector('.master-container');
    let container = document.querySelector('.container');
    let cardContainer = document.querySelector('.card-container');
    let button = document.querySelector('.btn-timmy');
    const press = document.querySelector('.press');
async function getKrypto(){
    press.style.display = 'none';
    const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=3&page=1&sparkline=false');
    const data = await response.json();
    console.log(data);
    
    data.forEach(coin => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
        <h2>${coin.name} </h2>
        <p>Price: ${coin.current_price} </p>
        <p> ${coin.symbol} </p>
        `
        
        cardContainer.append(card)
        
    });
}
button.addEventListener('click', getKrypto)