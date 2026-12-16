<?php
// Public list of the live posts that bevisibe sent (read by the /blog/ page).
declare(strict_types=1);
require __DIR__ . '/bevisibe-lib.php';

$out = [];
foreach (bv_all_visible() as $p) {
    $out[] = [
        'slug'    => $p['slug'],
        'title'   => $p['title'],
        'excerpt' => $p['description'] ?? '',
        'date'    => $p['date'] ?? '',
        'image'   => bv_first_image((string) ($p['html'] ?? '')),
    ];
}
header('Cache-Control: no-cache');
header('Content-Type: application/json; charset=utf-8');
echo json_encode($out, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
