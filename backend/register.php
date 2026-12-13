<?php
// Validate input and store a password hash.
require 'db.php';
$d=input();
// Normalize the submitted account details.
$name=trim($d['full_name']??'');
$email=strtolower(trim($d['email']??''));
$password=$d['password']??'';
// Validate all fields on the server before inserting the account.
if (
    !$name || strlen($name) > 100 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254 ||
    strlen($password) < 8 || strlen($password) > 72 ||
    $password !== ($d['confirm'] ?? '')
) {
    reply(['error'=>'Check your name, email and passwords (8–72 bytes).'],400);
}
// Use a prepared statement and hash the password before storage.
try {
    $s=$pdo->prepare('INSERT INTO users(full_name,email,password_hash) VALUES(?,?,?)');
    $s->execute([$name,$email,password_hash($password,PASSWORD_DEFAULT)]);
}
// Report duplicate email addresses without exposing SQL errors.
catch (PDOException $e) {
    if ($e->getCode()==='23000') {
        reply(['error'=>'Email already registered'],409);
    }
    throw $e;
}
reply(['success'=>true],201);
