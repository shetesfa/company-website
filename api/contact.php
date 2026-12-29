<?php
// Optional: PHP hosting only (GitHub Pages cannot run PHP)
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit; }
$f = [];
foreach (['name','phone','topic','msg'] as $k) {
    $f[$k] = trim((string)($_POST[$k] ?? ''));
    if ($f[$k] === '' || strlen($f[$k]) > 4000) { http_response_code(422); exit; }
}
$body = "Name: {$f['name']}\nPhone: {$f['phone']}\nTopic: {$f['topic']}\n\n{$f['msg']}";
$ok = mail('tesfahunbaye6@gmail.com', 'Website inquiry', $body, "Content-Type: text/plain; charset=UTF-8");
http_response_code($ok ? 200 : 500);
