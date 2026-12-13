<?php
// Update only the authenticated user profile.
require 'db.php';
// Use the session identity rather than a client-supplied user ID.
$id=uid();
$d=input();
$name=trim($d['full_name']??'');
if (!$name||strlen($name)>100) {
    reply(['error'=>'Invalid name'],400);
}
// Update only the current account using a prepared statement.
$s=$pdo->prepare('UPDATE users SET full_name=? WHERE user_id=?');
$s->execute([$name,$id]);
reply(['user'=>currentUser($pdo)]);
