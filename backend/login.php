<?php
// Verify the password and establish a new session.
require 'db.php';
$d=input();
// Find the account using a parameterized query.
$s=$pdo->prepare('SELECT * FROM users WHERE email=?');
$s->execute([strtolower(trim($d['email']??''))]);
$u=$s->fetch();
if (!$u||!password_verify($d['password']??'',$u['password_hash'])) {
    reply(['error'=>'Invalid email or password'],401);
}
// Rotate the session ID after successful authentication.
session_regenerate_id(true);
$_SESSION['uid']=$u['user_id'];
reply(['user'=>currentUser($pdo)]);
