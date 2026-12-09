export default (item) => {
  return `
    <div class="tableItem">
      <img class="image" src='/src/assets/picture.png'></img>
      <div class="info">
        <div class="title">${item.manufacturer} | ${item.name} </div>
        <div class="meta-category">${item.category}</div>
        <div class="meta-quantity">${item.quantity}</div>
        <div class="meta-composition">${item.composition}</div>
      </div>
      <div class="price">${item.price}</div>
    </div>
  `
}