<?php
require_once 'vendor/autoload.php'; // composer require yoomoney/yookassa-sdk-php

use YooKassa\Client;

$client = new Client();
$client->setAuth('shopId', 'secretKey'); // берём из личного кабинета ЮKassa

$data = json_decode(file_get_contents('php://input'), true);

$id    = $data['id'];
$price = (int)$data['price'];

$response = $client->createPayment([
  'amount' => [
    'value'    => $price . '.00',
    'currency' => 'RUB'
  ],
  'confirmation' => [
    'type'       => 'redirect',
    'return_url' => 'https://yourstore.ru/account.html'
  ],
  'description' => 'Покупка ' . $id,
  'metadata'    => ['product_id'=>$id]
], uniqid('', true));

header('Content-Type: application/json');
echo json_encode(['confirmation_url'=>$response->getConfirmation()->getConfirmationUrl()]);