// webhook.php
$event = json_decode(file_get_contents('php://input'), true);
if ($event['event'] === 'payment.succeeded') {
    $orderId = $event['object']['id'];
    $product = $event['object']['metadata']['product_id'];
    $key     = bin2hex(random_bytes(16)); // уникальный ключ

    // сохраняем в базу, отправляем клиенту письмо
    mail($event['object']['recipient']['email'],
         "Ваш ключ к продукту",
         "Ключ активации: $key\nСкачать: https://yourstore.ru/download.php?id=$product&key=$key");
}