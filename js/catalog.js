// Пример массива товаров (можно вынести в JSON)
const products = [
  {id:'myapp-pro', name:'MyApp Pro', price:1990, type:'soft', os:['win','mac','linux']},
  {id:'game-z',    name:'Game Z',    price: 899, type:'game', genre:'action', os:['win']}
];

// Фильтры
const filters = {type:'all', os:'all', maxPrice:Infinity};
function renderCatalog() {
  const list = document.querySelector('.catalog-grid');
  list.innerHTML = '';
  products.filter(p=>(
    (filters.type==='all' || p.type===filters.type) &&
    (filters.os==='all'   || p.os.includes(filters.os)) &&
    p.price<=filters.maxPrice
  )).forEach(p=>{
    list.insertAdjacentHTML('beforeend', `
      <div class="card">
        <img src="img/${p.id}.jpg">
        <h3>${p.name}</h3>
        <span class="price">${p.price} ₽</span>
        <a href="product.html?id=${p.id}">Подробнее</a>
      </div>`);
  });
}