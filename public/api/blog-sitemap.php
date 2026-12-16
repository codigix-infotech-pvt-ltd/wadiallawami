<?php
// /blog-sitemap.xml: the posts that bevisibe sent (the built-in sitemap.xml lists the rest).
declare(strict_types=1);
require __DIR__ . '/bevisibe-lib.php';

header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: no-cache');
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' . "\n";
foreach (bv_all_visible() as $p) {
    echo '  <url><loc>' . htmlspecialchars(BV_SITE . '/blog/' . $p['slug'] . '/', ENT_XML1) . '</loc><lastmod>'
        . htmlspecialchars(substr((string) ($p['updated_at'] ?? $p['date'] ?? ''), 0, 10), ENT_XML1)
        . "</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>\n";
}
echo '</urlset>' . "\n";
