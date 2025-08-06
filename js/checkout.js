/* 1. Получаем ID товара из data-атрибутов */
document.addEventListener('click', async e => {
  if(!e.target.matches('.buy-btn')) return;
  const {id, price} = e.target.dataset;

  /* 2. Создаём платёж на сервере */
  const res = await fetch('api/create-payment.php', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({id, price})
  });
  const {confirmation_url} = await res.json();

  /* 3. Перенаправляем клиента на страницу ЮKassa */
  location.href = confirmation_url;
});