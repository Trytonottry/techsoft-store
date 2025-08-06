fetch('/api/orders.php?email=user@mail.ru')
  .then(r=>r.json())
  .then(orders=>{
    document.getElementById('orders-list').innerHTML =
      orders.map(o=>`<li>${o.product} – ключ: ${o.key} <a href="${o.download}">Скачать</a></li>`).join('');
  });