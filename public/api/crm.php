<?php
// Handle CORS preflight for the frontend if needed
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Authorization, Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$default_token = 'rf_webhook_hOk5M02RLb0GuYePJV_VNQR7mdXu0vbg_DWi7WlfuJ1XTsFQ68bTBt8ySEuRTXsf';

// Get token from $_GET, or Authorization header, or fallback to $default_token
$token = isset($_GET['token']) && !empty($_GET['token']) ? $_GET['token'] : '';

if (!$token && isset($_SERVER['HTTP_AUTHORIZATION'])) {
    $token = trim(str_replace('Bearer', '', $_SERVER['HTTP_AUTHORIZATION']));
}
if (!$token && isset($_SERVER['REDIRECT_HTTP_AUTHORIZATION'])) {
    $token = trim(str_replace('Bearer', '', $_SERVER['REDIRECT_HTTP_AUTHORIZATION']));
}
if (!$token) {
    $token = $default_token;
}

$crm_url = 'https://crm.coreunitysolutions.com/api/webhooks/leads?token=' . urlencode($token);

// Get raw POST body
$body = file_get_contents('php://input');

// Initialize cURL to the real CRM
$ch = curl_init($crm_url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $body);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json',
    'Authorization: Bearer ' . $token
]);
curl_setopt($ch, CURLOPT_SSL_VERIFYPEER, false); // Prevent SSL cert issues on server

$response = curl_exec($ch);
$http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$error = curl_error($ch);
curl_close($ch);

http_response_code($http_code ?: 500);
header('Content-Type: application/json');

if ($response === false) {
    echo json_encode(['error' => 'Proxy cURL Error: ' . $error]);
} else {
    echo $response;
}
