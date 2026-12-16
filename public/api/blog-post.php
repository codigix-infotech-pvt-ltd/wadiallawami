<?php
// Serves /blog/<slug>/ for a post that bevisibe sent: the exported page template (header, footer, styles)
// with this post's title, description, schema and article filled in. See .htaccess for the rewrite.
declare(strict_types=1);
require __DIR__ . '/bevisibe-lib.php';

function bv_not_found(): void
{
    http_response_code(404);
    $page = dirname(__DIR__) . '/404.html';
    header('Content-Type: text/html; charset=utf-8');
    echo is_file($page) ? file_get_contents($page) : 'Not found';
    exit;
}

$post = bv_load((string) ($_GET['slug'] ?? ''));
if (!$post || !bv_visible($post)) {
    bv_not_found();
}
$shell = dirname(__DIR__) . '/blog/post-template/index.html';
if (!is_file($shell)) {
    http_response_code(500);
    exit('Page template missing: upload the latest build (out/blog/post-template/).');
}

$esc = fn(string $s): string => htmlspecialchars(str_replace('\\', '', $s), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$html = bv_clean_html((string) $post['html']);
$title = (string) $post['title'];
$desc = (string) ($post['description'] ?? '');
$image = bv_first_image($html);
$url = BV_SITE . '/blog/' . $post['slug'] . '/';
$fullTitle = $title . ' | Wadi Al Lawami';

// JSON-LD blocks from the article (one block each, re-encoded so nothing can break out of the script tag)
$ld = '';
preg_match_all('#<script\b[^>]*application/ld\+json[^>]*>([\s\S]*?)</script>#i', (string) $post['html'], $m);
foreach (($m[1] ?: [(string) ($post['jsonld'] ?? '')]) as $block) {
    $j = json_decode(trim($block), true);
    if (is_array($j)) {
        $ld .= '<script type="application/ld+json">' . json_encode($j, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) . '</script>';
    }
}

$out = (string) file_get_contents($shell);
$out = str_replace(
    ['BEVISIBE_TITLE', 'BEVISIBE_DESC', 'BEVISIBE_SLUG', 'BEVISIBE_IMAGE', 'BEVISIBE_ROBOTS', '<!--BEVISIBE_POST-->'],
    [$esc($fullTitle), $esc($desc), $esc((string) $post['slug']), $esc(str_starts_with($image, 'http') ? $image : BV_SITE . $image), 'index, follow', $html],
    $out
);
$out = str_replace('</head>', $ld . '</head>', $out);
// React puts the generic title back when the page loads; keep this post's title
$out = str_replace('</body>', '<script>addEventListener("load",function(){document.title=' . json_encode($fullTitle, JSON_HEX_TAG | JSON_UNESCAPED_UNICODE) . '})</script></body>', $out);

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');
echo $out;
