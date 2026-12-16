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
// Leftovers from the article generator: **bold** written as markdown, and list items that still hold a
// [Placeholder Link] (e.g. "Book Appointment: [Appointment Link]") are fixed or dropped instead of shown.
$html = preg_replace('/\*\*(?=\S)([^*\n<]+?)(?<=\S)\*\*/', '<strong>$1</strong>', $html) ?? $html;
$html = preg_replace('#<li\b[^>]*>(?:(?!</li>).)*?\[[A-Za-z][^\]\n]{1,40}\](?!\()(?:(?!</li>).)*?</li>#is', '', $html) ?? $html;
$title = (string) $post['title'];
$desc = (string) ($post['description'] ?? '');
$url = BV_SITE . '/blog/' . $post['slug'] . '/';
$fullTitle = $title . ' | Wadi Al Lawami';
$slugify = fn(string $s): string => trim((string) preg_replace('/[^a-z0-9]+/', '-', strtolower($s)), '-');

// ---- Lay the article out like the built-in posts: hero image, lead paragraph, one section per heading, "In this article" list
$html = preg_replace('#<h1\b[^>]*>[\s\S]*?</h1>#i', '', $html, 1) ?? $html;     // the title is shown by the page
$parts = preg_split('/(?=<h2\b)/i', $html, -1, PREG_SPLIT_NO_EMPTY) ?: [$html];
$pre = (stripos($parts[0], '<h2') === 0) ? '' : array_shift($parts);

$hero = ['src' => '', 'alt' => $title];
if (preg_match('#(<figure\b[^>]*>\s*)?<img\b[^>]*>(\s*</figure>)?#i', $pre, $im) && preg_match('/\bsrc\s*=\s*["\']([^"\']+)["\']/i', $im[0], $sm)) {
    $hero['src'] = $sm[1];
    if (preg_match('/\balt\s*=\s*["\']([^"\']*)["\']/i', $im[0], $am) && $am[1] !== '') {
        $hero['alt'] = html_entity_decode($am[1]);
    }
    $pre = str_replace($im[0], '', $pre);
}
if ($hero['src'] === '') {
    $hero['src'] = bv_first_image($html);   // no picture in the article: same photo the list card uses, so the page is not bare
}
$image = $hero['src'];

$lead = '';
if (preg_match('#<p\b[^>]*>([\s\S]*?)</p>#i', $pre, $pm)) {
    $lead = '<p class="mt-8 text-[17px] leading-relaxed text-forest-900/85">' . $pm[1] . '</p>';
    $pre = preg_replace('#<p\b[^>]*>[\s\S]*?</p>#i', '', $pre, 1) ?? $pre;
}
if (trim(strip_tags($pre, '<ul><ol><table><img><blockquote>')) !== '') {
    $lead .= '<div class="bevisibe-post mt-4 space-y-3 text-[15.5px] leading-relaxed text-forest-900/80">' . $pre . '</div>';
}

$sections = '';
$faqs = [];
$toc = '';
$used = [];
foreach ($parts as $chunk) {
    if (!preg_match('#^<h2\b[^>]*>([\s\S]*?)</h2>#i', $chunk, $hm)) {
        $sections .= '<div class="space-y-3 text-[15.5px] leading-relaxed text-forest-900/80">' . $chunk . '</div>';
        continue;
    }
    $heading = trim(html_entity_decode(strip_tags($hm[1])));
    $id = $slugify($heading) ?: 'section';
    for ($n = 2; isset($used[$id]); $n++) {
        $id = $slugify($heading) . '-' . $n;
    }
    $used[$id] = true;
    $body = substr($chunk, strlen($hm[0]));
    $extra = '';
    if (preg_match('/^(frequently asked questions|faqs?)\b/i', $heading)) {
        // "Frequently Asked Questions": each <h3> question + its answer becomes an accordion item (and FAQ schema below)
        $items = preg_split('/(?=<h3\b)/i', $body, -1, PREG_SPLIT_NO_EMPTY) ?: [];
        $acc = '';
        foreach ($items as $item) {
            if (!preg_match('#^<h3\b[^>]*>([\s\S]*?)</h3>#i', $item, $qm)) {
                continue;
            }
            $q = trim(html_entity_decode(strip_tags($qm[1])));
            $a = trim(substr($item, strlen($qm[0])));
            if ($q === '' || trim(strip_tags($a)) === '') {
                continue;
            }
            $faqs[] = ['q' => $q, 'a' => trim(html_entity_decode(strip_tags($a)))];
            $acc .= '<details class="bv-faq-item"><summary><span>' . htmlspecialchars($q, ENT_QUOTES | ENT_SUBSTITUTE) . '</span><span class="bv-faq-plus" aria-hidden="true">+</span></summary><div class="bv-faq-answer">' . $a . '</div></details>';
        }
        if ($acc !== '') {
            $body = '<div class="bv-faq">' . $acc . '</div>';
        }
    } elseif (preg_match('/^contact\b/i', $heading) && $chunk === end($parts)) {
        $extra = ' bv-contact-card';   // closing "Contact ..." block becomes a call-out card
    }
    $sections .= '<section id="' . htmlspecialchars($id, ENT_QUOTES) . '" class="scroll-mt-28' . $extra . '"><h2 class="font-display text-2xl font-medium text-forest-950">'
        . htmlspecialchars($heading, ENT_QUOTES | ENT_SUBSTITUTE) . '</h2><div class="mt-3 space-y-3 text-[15.5px] leading-relaxed text-forest-900/80">' . $body . '</div></section>';
    $toc .= '<li><a href="#' . htmlspecialchars($id, ENT_QUOTES) . '" class="text-forest-900/75 transition-colors hover:text-emerald-700">'
        . htmlspecialchars($heading, ENT_QUOTES | ENT_SUBSTITUTE) . '</a></li>';
}
$tocCard = $toc === '' ? '' : '<div class="rounded-2xl bg-white p-5 ring-1 ring-forest-900/10"><h2 class="font-display text-lg font-medium text-forest-950">In this article</h2><ul class="mt-3 space-y-2 text-[14px]">' . $toc . '</ul></div>';
$heroHtml = $hero['src'] === '' ? '' : '<img src="' . htmlspecialchars($hero['src'], ENT_QUOTES) . '" alt="' . htmlspecialchars($hero['alt'], ENT_QUOTES | ENT_SUBSTITUTE) . '" class="mt-8 aspect-[16/9] w-full rounded-2xl object-cover" />';

// other posts that bevisibe sent, for "Recent articles"
$recent = '';
foreach (array_slice(array_values(array_filter(bv_all_visible(), fn($p) => $p['slug'] !== $post['slug'])), 0, 3) as $o) {
    $recent .= '<li><a href="/blog/' . htmlspecialchars($o['slug'], ENT_QUOTES) . '/" class="group flex items-start gap-3"><img src="' . htmlspecialchars(bv_first_image((string) $o['html']), ENT_QUOTES)
        . '" alt="" loading="lazy" class="h-14 w-16 shrink-0 rounded-lg object-cover" /><span><span class="block text-[13.5px] font-medium leading-snug text-forest-950 group-hover:text-emerald-700">'
        . htmlspecialchars((string) $o['title'], ENT_QUOTES | ENT_SUBSTITUTE) . '</span><span class="mt-0.5 block text-[12px] text-forest-900/55">' . date('j F Y', (int) strtotime((string) ($o['date'] ?? 'now')))
        . '</span></span></a></li>';
}

$words = str_word_count(strip_tags((string) $post['html']));
$minutes = max(1, (int) ceil($words / 200));
$dateIso = (string) ($post['date'] ?? gmdate('Y-m-d'));
$dateText = date('j F Y', (int) strtotime($dateIso));

// JSON-LD blocks from the article (one block each, re-encoded so nothing can break out of the script tag)
$ld = '';
preg_match_all('#<script\b[^>]*application/ld\+json[^>]*>([\s\S]*?)</script>#i', (string) $post['html'], $m);
foreach (($m[1] ?: [(string) ($post['jsonld'] ?? '')]) as $block) {
    $j = json_decode(trim($block), true);
    if (is_array($j)) {
        $ld .= '<script type="application/ld+json">' . json_encode($j, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) . '</script>';
    }
}

// FAQPage schema from the FAQ section, unless the article already brings its own
$hasFaqLd = false;
foreach (($m[1] ?: []) as $block) {
    if (stripos($block, 'FAQPage') !== false) {
        $hasFaqLd = true;
    }
}
if ($faqs && !$hasFaqLd) {
    $ld .= '<script type="application/ld+json">' . json_encode([
        '@context' => 'https://schema.org',
        '@type' => 'FAQPage',
        'mainEntity' => array_map(fn($f) => ['@type' => 'Question', 'name' => $f['q'], 'acceptedAnswer' => ['@type' => 'Answer', 'text' => $f['a']]], $faqs),
    ], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) . '</script>';
}

$metaRow = '<div class="flex items-center gap-2 text-[12.5px] text-forest-900/60"><span class="rounded-full bg-emerald-50 px-2.5 py-0.5 font-semibold text-emerald-800">Blog</span><time datetime="'
    . $esc($dateIso) . '">' . $esc($dateText) . '</time><span aria-hidden="true">·</span><span>' . $minutes . ' min read</span></div>';

$out = (string) file_get_contents($shell);
$out = str_replace(
    ['BEVISIBE_TITLE', 'BEVISIBE_DESC', 'BEVISIBE_SLUG', 'BEVISIBE_IMAGE', 'BEVISIBE_ROBOTS', 'BV_ISO', 'BV_DATE', 'BV_MIN'],
    [$esc($fullTitle), $esc($desc), $esc((string) $post['slug']), $esc(str_starts_with($image, 'http') ? $image : BV_SITE . $image), 'index, follow', $esc($dateIso), $esc($dateText), (string) $minutes],
    $out
);
$out = str_replace(
    ['<!--BV_META-->', '<!--BV_H1-->', '<!--BV_HERO-->', '<!--BV_INTRO-->', '<!--BV_SECTIONS-->', '<!--BV_TOC_CARD-->', '<!--BV_RECENT-->'],
    [$metaRow, htmlspecialchars($title, ENT_QUOTES | ENT_SUBSTITUTE), $heroHtml, $lead, $sections, $tocCard, $recent],
    $out
);
$out = str_replace('</head>', $ld . '</head>', $out);
// React puts the generic title back when the page loads; keep this post's title
$out = str_replace('</body>', '<script>addEventListener("load",function(){document.title=' . json_encode($fullTitle, JSON_HEX_TAG | JSON_UNESCAPED_UNICODE) . '})</script></body>', $out);

header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');
echo $out;
