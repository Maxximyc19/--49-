if (!localStorage.getItem('cart_db')) localStorage.setItem('cart_db', JSON.stringify([]));
if (!localStorage.getItem('favorites_db')) localStorage.setItem('favorites_db', JSON.stringify([]));

const products = {
        1: { name: "Фигурка Cypher", price: 1099, img: "../img/2.png" },
        2: { name: "Фигурка Killjoy", price: 1099, img: "../img/3.png" },
        3: { name: "Фигурка Reyna", price: 1099, img: "../img/4.png" },
        4: { name: "Мини фигурка Sage", price: 599, img: "../img/5.png" },
        5: { name: "Игрушка Gekko", price: 800, img: "../img/6.png" },
        6: { name: "Набор маникенов", price: 1500, img: "../img/7.png" }
};



function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem('cart_db'));
    let item = cart.find(i => i.id === id);
    if (item) { item.qty += 1; } else { cart.push({ id: id, qty: 1 }); }
    localStorage.setItem('cart_db', JSON.stringify(cart));
    alert('Вы добавили товар в корзину :> ');
    updateCounter();
}


function toggleFavorite(id, element) {
    let favs = JSON.parse(localStorage.getItem('favorites_db'));
    let index = favs.indexOf(id);
    if (index > -1) {
        favs.splice(index, 1);
        if(element) { element.innerHTML = '♡'; element.style.backgroundColor = 'transparent'; }
    } else {
        favs.push(id);
        if(element) { element.innerHTML = '❤️'; element.style.backgroundColor = '#ffb3b3'; }
    }
    localStorage.setItem('favorites_db', JSON.stringify(favs));
}


function updateCounter() {
    let cart = JSON.parse(localStorage.getItem('cart_db'));
    let total = cart.reduce((sum, item) => sum + item.qty, 0);
    let counter = document.getElementById('cart-counter');
    if (counter) {
        if (total > 0) { counter.innerText = total; counter.style.display = 'inline-block'; }
        else { counter.style.display = 'none'; }
    }
}