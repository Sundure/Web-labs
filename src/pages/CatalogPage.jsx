import React, { useState, useEffect, useCallback } from 'react';
import { getSneakers, createSneaker } from '../api/sneakersApi';
import { PrimaryButton, Select } from '../components/UI';
import { ProductCard } from '../components/ProductCard';
import { Loader } from '../components/Loader';

export const CatalogPage = () => {
    const [sneakers, setSneakers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [apiError, setApiError] = useState('');

    const [availableBrands, setAvailableBrands] = useState([]);
    const [availableColors, setAvailableColors] = useState([]);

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
    const [submitting, setSubmitting] = useState(false);

    const [modalTitle, setModalTitle] = useState('Помилка валідації');
    const [modalMessage, setModalMessage] = useState('');

    const fetchSneakers = useCallback(async () => {
        setLoading(true);
        setApiError('');
        try {
            const data = await getSneakers({
                brand: brandFilter,
                color: colorFilter,
                sort: sortOrder,
            });
            setSneakers(data);

            // Preserve all filter options when viewing the unfiltered catalog
            if (brandFilter === 'ALL' && colorFilter === 'ALL') {
                setAvailableBrands(Array.from(new Set(data.map((s) => s.brand).filter(Boolean))));
                setAvailableColors(Array.from(new Set(data.map((s) => s.color).filter(Boolean))));
            }
        } catch {
            setApiError('Не вдалося завантажити дані з сервера. Переконайтеся, що бекенд запущено.');
        } finally {
            setLoading(false);
        }
    }, [brandFilter, colorFilter, sortOrder]);

    useEffect(() => {
        fetchSneakers();
    }, [fetchSneakers]);

    const brandOptions = [
        { value: 'ALL', label: 'Усі бренди' },
        ...availableBrands.map((b) => ({ value: b, label: b })),
    ];

    const colorOptions = [
        { value: 'ALL', label: 'Усі кольори' },
        ...availableColors.map((c) => ({ value: c, label: c })),
    ];

    const filteredSneakers = sneakers.filter((item) => {
        const q = searchQuery.toLowerCase().trim();
        if (!q) return true;
        return (
            (item.name || '').toLowerCase().includes(q) ||
            (item.brand || '').toLowerCase().includes(q) ||
            (item.color || '').toLowerCase().includes(q) ||
            (item.description || '').toLowerCase().includes(q)
        );
    });

    const totalPrice = filteredSneakers.reduce((sum, item) => sum + Number(item.price), 0);

    const toggleSort = () => {
        setSortOrder((prev) => (prev === 'ASC' ? 'DESC' : 'ASC'));
    };

    const showModal = (message, title = 'Помилка валідації') => {
        setModalTitle(title);
        setModalMessage(message);
    };

    const handleCreateSubmit = async (e) => {
        e.preventDefault();

        if (nameInput.trim().length < 3) {
            showModal('Назва кросівок має містити щонайменше 3 символи!');
            return;
        }

        if (Number(priceInput) <= 0) {
            showModal("Ціна не може бути нульовою або від'ємною!");
            return;
        }

        const newItem = {
            name: nameInput.trim(),
            brand: brandInput.trim() || 'Інший',
            color: colorInput.trim() || 'Різнокольоровий',
            size: '42',
            price: Number(priceInput),
            image: imageInput.trim(),
            description:
                descInput.trim() || 'Стильні та зручні кросівки для щоденного використання.',
        };

        setSubmitting(true);
        try {
            const created = await createSneaker(newItem);

            if (created.brand && !availableBrands.includes(created.brand)) {
                setAvailableBrands((prev) => [...prev, created.brand]);
            }
            if (created.color && !availableColors.includes(created.color)) {
                setAvailableColors((prev) => [...prev, created.color]);
            }

            setNameInput('');
            setPriceInput('');
            setImageInput('');
            setDescInput('');

            await fetchSneakers();
        } catch (err) {
            const serverMsg = err?.response?.data?.message;
            showModal(serverMsg || 'Помилка при створенні елемента на сервері.', 'Помилка запиту');
        } finally {
            setSubmitting(false);
        }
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

            {loading ? (
                <Loader text="Завантаження каталогу кросівок..." />
            ) : apiError ? (
                <div className="error-state">
                    <p>{apiError}</p>
                    <PrimaryButton onClick={fetchSneakers}>Спробувати ще раз</PrimaryButton>
                </div>
            ) : filteredSneakers.length === 0 ? (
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
                        <label>Зображення (файл або посилання):</label>
                        <input
                            type="text"
                            value={imageInput}
                            onChange={(e) => setImageInput(e.target.value)}
                            placeholder="sneakers1.jpg або https://..."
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

                    <button type="submit" className="btn-submit" disabled={submitting}>
                        {submitting ? 'Додавання...' : 'Додати в магазин'}
                    </button>
                </form>
            </section>

            {modalMessage && (
                <div className="modal">
                    <div className="modal-content">
                        <h3>{modalTitle}</h3>
                        <p>{modalMessage}</p>
                        <button onClick={() => setModalMessage('')}>Зрозуміло</button>
                    </div>
                </div>
            )}
        </main>
    );
};
