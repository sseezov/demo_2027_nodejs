export default (item) => {
    const quantity = Number(item.quantity) || 0;

    const quantityLabel = quantity > 5 ? 'Много' : 'Мало';

    const quantityClass = quantity <= 0
    ? 'out-of-stock'
    : quantity <= 3
        ? 'low-stock'
        : '';

    const stockStatus = quantity <= 0
        ? 'Нет в наличии'
        : quantity <= 3
            ? 'Осталось мало'
            : 'В наличии';

    const stockClass = quantity <= 0
        ? 'out-of-stock'
        : quantity <= 3
            ? 'low-stock'
            : 'in-stock';

    return `
        <div class="tableItem ${quantityClass}">
            <img class="image" src="/src/assets/picture.png"></img>
            <div class="info">
                <div class="title">${item.manufacturer} | ${item.name}</div>
                <div class="meta-category">${item.category}</div>
                <div class="meta-quantity">${quantityLabel}</div>
                <div class="meta-stock ${stockClass}">${stockStatus}</div>
                <div class="meta-composition">${item.composition}</div>
            </div>
            <div class="price">${item.price}</div>
        </div>
    `;
}
