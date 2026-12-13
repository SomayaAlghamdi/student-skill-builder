<?php
// Return the current authenticated user, if any.
require 'db.php';
// Return null when there is no authenticated account.
reply(['user'=>currentUser($pdo)]);
