<?php
// Receives blog posts from bevisibe (signed webhook). Set this file's URL as the webhook endpoint:
//   https://www.wadiallawami.om/api/bevisibe.php
// The signing secret is the one in growzen-config.php (server-side only, never in git).
declare(strict_types=1);
require __DIR__ . '/bevisibe-lib.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    bv_json(405, ['error' => 'POST only']);
}

$config = require __DIR__ . '/growzen-config.php';
$secret = (string) ($config['secret'] ?? '');
$raw = (string) file_get_contents('php://input');   // the signature is computed on the raw body
$sent = (string) ($_SERVER['HTTP_X_GROWZEN_SIGNATURE'] ?? '');
$expected = 'sha256=' . hash_hmac('sha256', $raw, $secret);
if ($secret === '' || !hash_equals($expected, $sent)) {
    bv_json(401, ['error' => 'bad signature']);
}

$data = json_decode($raw, true);
if (!is_array($data)) {
    bv_json(400, ['error' => 'invalid JSON']);
}
if (($data['event'] ?? '') === 'ping') {
    bv_json(200, ['ok' => true]);
}
if (($data['event'] ?? '') === 'article.delete') {
    // Remove a post that bevisibe sent. A post this website does not have counts as already gone.
    $gone = bv_slug((string) (($data['article']['slug'] ?? '')));
    if ($gone === '' || is_dir(dirname(__DIR__) . '/blog/' . $gone)) {
        bv_json(409, ['error' => 'Only posts sent by bevisibe can be deleted here.']);   // never a page made by hand
    }
    $file = bv_dir() . '/' . $gone . '.json';
    if (!is_file($file)) {
        bv_json(200, ['ok' => true, 'deleted' => false]);
    }
    if (!@unlink($file)) {
        bv_json(500, ['error' => 'could not delete the post (is api/bevisibe-posts writable?)']);
    }
    bv_json(200, ['ok' => true, 'deleted' => true]);
}
if (($data['event'] ?? '') !== 'article.publish') {
    bv_json(200, ['ok' => true, 'ignored' => true]);
}

$a = $data['article'] ?? [];
$slug = bv_slug((string) ($a['slug'] ?? ''));
$title = trim((string) ($a['title'] ?? ''));
$html = (string) ($a['html'] ?? '');
if ($slug === '' || $title === '' || $html === '') {
    bv_json(400, ['error' => 'slug, title and html are required']);
}
// A post made by hand in the Next.js project owns its address.
if (is_dir(dirname(__DIR__) . '/blog/' . $slug)) {
    bv_json(409, ['error' => "The address /blog/$slug/ already belongs to another page on the website."]);
}

$mode = (string) ($data['mode'] ?? 'draft');
$status = ['draft' => 'draft', 'publish' => 'publish', 'schedule' => 'future'][$mode] ?? 'draft';
$publishAt = $status === 'future' ? (string) ($data['publish_at'] ?? '') : '';
if ($status === 'future' && strtotime($publishAt) === false) {
    bv_json(400, ['error' => 'publish_at is required to schedule a post']);
}

$old = bv_load($slug);
$post = [
    'id'          => (string) ($a['id'] ?? ''),
    'slug'        => $slug,
    'title'       => $title,
    'description' => trim((string) ($a['meta_description'] ?? '')),
    'html'        => $html,
    'jsonld'      => (string) ($a['schema_jsonld'] ?? ''),
    'keyword'     => (string) ($a['keyword'] ?? ''),
    'status'      => $status,
    'publish_at'  => $publishAt,
    // the date shown on the post: when it goes live (kept when the post is updated)
    'date'        => $status === 'future' ? gmdate('Y-m-d', (int) strtotime($publishAt)) : ($old['date'] ?? gmdate('Y-m-d')),
    'updated_at'  => gmdate('c'),
];
$ok = file_put_contents(bv_dir() . '/' . $slug . '.json', json_encode($post, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE), LOCK_EX);
if ($ok === false) {
    bv_json(500, ['error' => 'could not save the post (is api/bevisibe-posts writable?)']);
}

bv_json(200, ['id' => $post['id'], 'url' => BV_SITE . '/blog/' . $slug . '/', 'status' => $status]);
