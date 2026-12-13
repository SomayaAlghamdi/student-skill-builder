<?php
// End the current session.
require 'db.php';
// Require a POST request before ending the session.
input();
// Clear session data and destroy the server session.
$_SESSION=[];
session_destroy();
reply(['success'=>true]);
