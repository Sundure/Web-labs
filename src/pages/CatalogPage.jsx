import React, { useState, useContext } from 'react';
import { SneakersContext } from '../context/SneakersContext';
import { PrimaryButton, Select } from '../components/UI';
import { ProductCard } from '../components/ProductCard';

export const CatalogPage = () => {
    const { sneakers, addSneaker } = useContext(SneakersContext);

    const [searchQuery, setSearchQuery] = useState('');
    const [brandFilter, setBrandFilter] = useState('ALL');
    const [colorFilter, setColorFilter] = useState('ALL');
    const [sortOrder, setSortOrder] = useState('NONE');

    const [nameInput, setNameInput] = useState('');
    const [brandInput, setBrandInput] = useState('Nike');
    const [colorInput, setColorInput] = useState('Білий');
    const [priceInput, setPriceInput] = useState('');
    const [imageInput, setImageInput] = useState('');
    const [descInput, setDescInput] = useState('');
    const [modalMessage, setModalMessage] = useState('');

    const brandOptions = [
        { value: 'ALL', label: 'Усі бренди' },
        ...Array.from(new Set(sneakers.map((s) => s.brand))).map((b) => ({
            value: b,
            label: b,
        })),
    ];

    const colorOptions = [
        { value: 'ALL', label: 'Усі кольори' },
        ...Array.from(new Set(sneakers.map((s) => s.color))).map((c) => ({
            value: c,
            label: c,
        })),
    ];

    const filteredSneakers = sneakers
        .filter((item) => {
            const q = searchQuery.toLowerCase().trim();
            const matchesSearch =
                !q ||
                item.name.toLowerCase().includes(q) ||
                item.brand.toLowerCase().includes(q) ||
                item.color.toLowerCase().includes(q) ||
                item.description.toLowerCase().includes(q);

            const matchesBrand = brandFilter === 'ALL' || item.brand === brandFilter;
            const matchesColor = colorFilter === 'ALL' || item.color === colorFilter;

            return matchesSearch && matchesBrand && matchesColor;
        })
        .sort((a, b) => {
            if (sortOrder === 'ASC') return a.price - b.price;
            if (sortOrder === 'DESC') return b.price - a.price;
            return 0;
        });

    const totalPrice = filteredSneakers.reduce((sum, item) => sum + Number(item.price), 0);

    const toggleSort = () => {
        setSortOrder((prev) => (prev === 'ASC' ? 'DESC' : 'ASC'));
    };

    const handleCreateSubmit = (e) => {
        e.preventDefault();

        if (nameInput.trim().length < 3) {
            setModalMessage('Назва кросівок має містити щонайменше 3 символи!');
            return;
        }

        if (Number(priceInput) <= 0) {
            setModalMessage("Ціна не може бути нульовою або від'ємною!");
            return;
        }

        addSneaker({
            id: Date.now(),
            name: nameInput.trim(),
            brand: brandInput.trim() || 'Інший',
            color: colorInput.trim() || 'Різнокольоровий',
            size: '42',
            price: Number(priceInput),
            image: imageInput.trim(),
            description:
                descInput.trim() || 'Стильні та зручні кросівки для щоденного використання.',
        });

        setNameInput('');
        setPriceInput('');
        setImageInput('');
        setDescInput('');
    };

    return (
        <main>
            <section className="controls">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Пошук за назвою, брендом, кольором..."
                />

                <Select value={brandFilter} onChange={setBrandFilter} options={brandOptions} />
                <Select value={colorFilter} onChange={setColorFilter} options={colorOptions} />

                <PrimaryButton onClick={toggleSort}>
                    {sortOrder === 'ASC'
                        ? 'Сортувати за спаданням ціни'
                        : 'Сортувати за зростанням ціни'}
                </PrimaryButton>

                <div className="total-price">Загальна вартість: ${totalPrice}</div>
            </section>

            {filteredSneakers.length === 0 ? (
                <p className="empty-state">За вашим запитом товарів не знайдено.</p>
            ) : (
                <section className="grid-container">
                    {filteredSneakers.map((item) => (
                        <ProductCard key={item.id} item={item} />
                    ))}
                </section>
            )}

            <hr />

            <section className="create-section">
                <h2>Додати нові кросівки</h2>
                <form onSubmit={handleCreateSubmit}>
                    <div className="input-group">
                        <label>Назва:</label>
                        <input
                            type="text"
                            value={nameInput}
                            onChange={(e) => setNameInput(e.target.value)}
                            placeholder="Наприклад: Nike Air Force"
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="input-group">
                            <label>Бренд:</label>
                            <input
                                type="text"
                                value={brandInput}
                                onChange={(e) => setBrandInput(e.target.value)}
                                placeholder="Nike"
                                required
                            />
                        </div>

                        <div className="input-group">
                            <label>Колір:</label>
                            <input
                                type="text"
                                value={colorInput}
                                onChange={(e) => setColorInput(e.target.value)}
                                placeholder="Білий"
                                required
                            />
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Ціна ($):</label>
                        <input
                            type="number"
                            value={priceInput}
                            onChange={(e) => setPriceInput(e.target.value)}
                            placeholder="100"
                            min="1"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Посилання на фото:</label>
                        <input
                            type="url"
                            value={imageInput}
                            onChange={(e) => setImageInput(e.target.value)}
                            placeholder="https://..."
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label>Опис:</label>
                        <input
                            type="text"
                            value={descInput}
                            onChange={(e) => setDescInput(e.target.value)}
                            placeholder="Короткий опис моделі..."
                        />
                    </div>

                    <button type="submit" className="btn-submit">
                        Додати в магазин
                    </button>
                </form>
            </section>

            {modalMessage && (
                <div className="modal">
                    <div className="modal-content">
                        <h3>Помилка валідації</h3>
                        <p>{modalMessage}</p>
                        <button onClick={() => setModalMessage('')}>Зрозуміло</button>
                    </div>
                </div>
            )}
        </main>
    );
};
