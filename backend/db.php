<?php
// Configure the database, session and shared response helpers.
// Return JSON for every endpoint.
header('Content-Type: application/json');
ini_set('display_errors','0');
// Restrict access to the session cookie from client-side scripts.
session_set_cookie_params(['httponly'=>true,'samesite'=>'Lax','secure'=>!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off']);
session_start();
// Send an HTTP status and stop processing the request.
function reply($data,$status=200) {
    http_response_code($status);
    echo json_encode($data);
    exit;
}
// Accept JSON POST requests and reject malformed input.
function input() {
    if ($_SERVER['REQUEST_METHOD']!=='POST') {
        reply(['error'=>'POST required'],405);
    }
    if (stripos($_SERVER['CONTENT_TYPE']??'','application/json')!==0) {
        reply(['error'=>'JSON required'],415);
    }
    $d=json_decode(file_get_contents('php://input'),true);
    if (!is_array($d)) {
        reply(['error'=>'Invalid JSON'],400);
    }
    return $d;
}
// Require authentication before accessing private records.
function uid() {
    if (empty($_SESSION['uid'])) {
        reply(['error'=>'Please login'],401);
    }
    return $_SESSION['uid'];
}
// Log internal errors without exposing database details.
set_exception_handler(function($e) {
    error_log($e->getMessage()); reply(['error'=>'Server or database unavailable'],500);
}
);
// Connect to the existing MariaDB database using PDO.
// Local defaults are for XAMPP only. Hosting credentials stay outside Git.
$config = [
    'host' => 'localhost',
    'name' => 'skill_builder',
    'user' => 'root',
    'password' => ''
];
if (is_file(__DIR__ . '/db.local.php')) {
    $config = require __DIR__ . '/db.local.php';
}
$dsn = 'mysql:host=' . $config['host'] . ';dbname=' . $config['name'] . ';charset=utf8mb4';
$pdo = new PDO($dsn, $config['user'], $config['password'], [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
]);
// Return public account fields only; never return the password hash.
function currentUser($pdo) {
    if (empty($_SESSION['uid'])) {
        return null;
    }
    $s=$pdo->prepare('SELECT user_id,full_name,email FROM users WHERE user_id=?');
    $s->execute([$_SESSION['uid']]);
    return $s->fetch()?:null;
}
