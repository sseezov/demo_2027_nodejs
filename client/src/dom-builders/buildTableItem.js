export default (item) => {
  return `
    <div class="tableItem">
      <img class="image" src='/src/assets/picture.png'></img>
      <div class="info">
        <div>${item.manufacturer} | ${item.name} </div>
        <div>${item.category}</div>
        <div>${item.quantity}</div>
        <div>${item.composition}</div>
      </div>
      <div class="price">${item.price}</div>
    </div>
  `
}