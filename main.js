let sneakers = [
    { id: 1, name: "Nike Air Max 90", price: 130, image: "sneakers1.jpg" },
    { id: 2, name: "Adidas Ultraboost", price: 180, image: "sneakers2.jpg" },
    { id: 3, name: "Puma RS-X", price: 110, image: "sneakers3.jpg" },
    { id: 4, name: "New Balance 574", price: 95, image: "sneakers4.jpg" }
];

const container = document.getElementById('productsContainer');
const searchInput = document.getElementById('searchInput');
const sortBtn = document.getElementById('sortBtn');
const totalPriceEl = document.getElementById('totalPrice');

function renderSneakers(dataList) {
    container.innerHTML = "";

    const htmlString = dataList.map(item => `
        <div class="card">
            <img src="${item.image}" alt="${item.name}">
            <div class="card-info">
                <h3>${item.name}</h3>
                <p>$${item.price}</p>
            </div>
        </div>
    `).join('');

    container.insertAdjacentHTML('beforeend', htmlString);

    const total = dataList.reduce((sum, item) => sum + Number(item.price), 0);
    totalPriceEl.textContent = total;
}

renderSneakers(sneakers);

// Search func
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = sneakers.filter(item => item.name.toLowerCase().includes(query));
    renderSneakers(filtered);
});

// Sort func
let isSortedAsc = true;
sortBtn.addEventListener('click', () => {
    let sorted = [...sneakers].sort((a, b) => {
        return isSortedAsc ? a.price - b.price : b.price - a.price;
    });

    isSortedAsc = !isSortedAsc;
    sortBtn.textContent = isSortedAsc ? "Сортувати за спаданням ціни" : "Сортувати за зростанням ціни";

    if (searchInput.value) {
        sorted = sorted.filter(item => item.name.toLowerCase().includes(searchInput.value.toLowerCase()));
    }

    renderSneakers(sorted);
});
