const API_URL = "http://localhost:5272/items";
let sneakers = [];

const container = document.getElementById('productsContainer');
const searchInput = document.getElementById('searchInput');
const sortBtn = document.getElementById('sortBtn');
const totalPriceEl = document.getElementById('totalPrice');
const createForm = document.getElementById('createForm');

const modal = document.getElementById('errorModal');
const errorMessage = document.getElementById('errorMessage');
const closeModalBtn = document.getElementById('closeModalBtn');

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

async function loadSneakers() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Не вдалося завантажити дані з сервера");

        sneakers = await response.json();
        renderSneakers(sneakers);
    } catch (error) {
        showModal(error.message);
    }
}

loadSneakers();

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

createForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nameVal = document.getElementById('nameInput').value.trim();
    const priceVal = document.getElementById('priceInput').value;
    const imageVal = document.getElementById('imageInput').value.trim();

    if (nameVal.length < 3) {
        showModal("Назва кросівок має містити щонайменше 3 символи!");
        return;
    }

    if (priceVal <= 0) {
        showModal("Ціна не може бути нульовою або від'ємною!");
        return;
    }

    const newItem = {
        name: nameVal,
        price: Number(priceVal),
        image: imageVal
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newItem)
        });

        if (!response.ok) throw new Error("Помилка при створенні елемента");

        const createdItem = await response.json();
        sneakers.push(createdItem);

        renderSneakers(sneakers);
        createForm.reset();
    } catch (error) {
        showModal(error.message);
    }
});

function showModal(message) {
    errorMessage.textContent = message;
    modal.classList.remove('hidden');
}
