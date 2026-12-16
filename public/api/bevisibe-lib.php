<?php
// Shared helpers for the bevisibe blog endpoints. Posts are stored as JSON files in api/bevisibe-posts/
// (created on first use, not served directly). This file is included by the other endpoints, never called by URL.
declare(strict_types=1);

const BV_SITE = 'https://www.wadiallawami.om';

function bv_dir(): string
{
    $dir = __DIR__ . '/bevisibe-posts';
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
        @file_put_contents($dir . '/.htaccess', "Require all denied\n<IfModule !mod_authz_core.c>\nDeny from all\n</IfModule>\n");
    }
    return $dir;
}

function bv_slug(string $s): string
{
    $s = strtolower(trim($s));
    $s = preg_replace('/[^a-z0-9]+/', '-', $s) ?? '';
    return substr(trim($s, '-'), 0, 80);
}

function bv_load(string $slug): ?array
{
    $slug = bv_slug($slug);
    $file = bv_dir() . '/' . $slug . '.json';
    if ($slug === '' || !is_file($file)) {
        return null;
    }
    $post = json_decode((string) file_get_contents($file), true);
    return is_array($post) ? $post : null;
}

/** Live on the website: published, or scheduled and its time has come. */
function bv_visible(array $p): bool
{
    $status = $p['status'] ?? '';
    if ($status === 'publish') {
        return true;
    }
    if ($status === 'future' && !empty($p['publish_at'])) {
        $t = strtotime((string) $p['publish_at']);
        return $t !== false && $t <= time();
    }
    return false;
}

/** All live posts, newest first. */
function bv_all_visible(): array
{
    $out = [];
    foreach (glob(bv_dir() . '/*.json') ?: [] as $file) {
        $p = json_decode((string) file_get_contents($file), true);
        if (is_array($p) && bv_visible($p)) {
            $out[] = $p;
        }
    }
    usort($out, fn($a, $b) => strcmp((string) ($b['date'] ?? ''), (string) ($a['date'] ?? '')));
    return $out;
}

/** Remove scripts, iframes, inline event handlers and javascript: links from the article HTML. */
function bv_clean_html(string $html): string
{
    $html = preg_replace('#<(script|style|iframe|object|embed|form)\b[\s\S]*?</\1\s*>#i', '', $html) ?? '';
    $html = preg_replace('#<(script|iframe|object|embed)\b[^>]*>#i', '', $html) ?? '';
    $html = preg_replace('/\son[a-z]+\s*=\s*("[^"]*"|\'[^\']*\'|[^\s>]+)/i', '', $html) ?? '';
    $html = preg_replace('/(href|src)\s*=\s*("|\')\s*javascript:[^"\']*\2/i', '$1=$2#$2', $html) ?? '';
    return $html;
}

/** The first image in the article, for list cards and social previews. */
function bv_first_image(string $html): string
{
    if (preg_match('/<img\b[^>]*\bsrc\s*=\s*["\']([^"\']+)["\']/i', $html, $m)) {
        return $m[1];
    }
    return '/images/hero_oman_garden.webp';
}

function bv_json(int $code, array $data): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}
