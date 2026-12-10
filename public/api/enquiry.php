<?php
// Enquiry mailer for the static site (`out` folder). Uses the server's own mail() — no SMTP
// password needed. Sends (1) the enquiry to the sales mailbox and (2) a thank-you to the customer.

// ---- Settings ---------------------------------------------------------------
const MAIL_TO   = 'Sales@wadiallawami.com';              // receives all enquiries
const MAIL_FROM = 'Sales@wadiallawami.com';              // must be an address on THIS domain
const SITE_NAME = 'Wadi Al Lawami';
const SALES_PHONE = '+968 99330117';
const ADDRESS   = 'Albab street, opposite driving school, Wadi Al Lawami, Al Seeb';
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXT = ['pdf','xls','xlsx','csv','doc','docx','dwg','png','jpg','jpeg','webp'];
// -----------------------------------------------------------------------------

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function out($ok, $error = null, $status = 200) {
    http_response_code($status);
    echo json_encode($error ? ['ok' => $ok, 'error' => $error] : ['ok' => $ok]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 'Method not allowed.', 405);

// Body bigger than post_max_size => PHP drops $_POST entirely.
if (empty($_POST) && (int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    out(false, 'Attachment is too large (max 10 MB).', 413);
}

// Honeypot: bots fill the hidden "website" field. Pretend success, send nothing.
if (trim($_POST['website'] ?? '') !== '') out(true);

// Best-effort rate limit: 5 submissions / 10 min per IP.
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/wal_enq_' . md5($ip);
$now = time();
$hits = [];
if (is_file($rlFile)) {
    $hits = array_filter(array_map('intval', explode(',', (string)@file_get_contents($rlFile))), function ($t) use ($now) {
        return $now - $t < 600;
    });
}
$hits[] = $now;
@file_put_contents($rlFile, implode(',', $hits));
if (count($hits) > 5) out(false, 'Too many requests. Please try again later.', 429);

// Whitelisted fields per form: [key, label, required, maxLen]
$FORMS = [
    'contact' => ['Website Enquiry / BOQ (Contact page)', [
        ['name', 'Full Name', true, 300], ['phone', 'Mobile / WhatsApp', true, 300],
        ['email', 'Email', true, 300], ['category', 'Enquiry Category', true, 300],
        ['facility', 'Preferred Facility', false, 300],
        ['message', 'Message / Plant List / Site Details', true, 5000],
    ]],
    'nursery' => ['Nursery Stock Enquiry', [
        ['name', 'Full Name', true, 300], ['phone', 'Mobile / WhatsApp', true, 300],
        ['email', 'Email', false, 300], ['category', 'Product or Category', true, 300],
        ['location', 'Delivery Location / Region', false, 300],
        ['message', 'What are they looking for', true, 5000],
    ]],
    'wholesale' => ['Project Quotation Request (Wholesale)', [
        ['company', 'Company / Entity', true, 300], ['name', 'Contact Person', true, 300],
        ['email', 'Work Email', true, 300], ['phone', 'Mobile / WhatsApp', true, 300],
        ['projectType', 'Project Type', false, 300], ['scope', 'Estimated Scope / Quantity', false, 300],
        ['timeline', 'Required Timeline', false, 300], ['location', 'Site Delivery Location', false, 300],
        ['message', 'Project Details / Specifications', false, 5000],
    ]],
    'advice' => ['Specific Product Enquiry (Home page)', [
        ['name', 'Name', true, 300], ['phone', 'Mobile / WhatsApp', true, 300],
        ['email', 'Email', false, 300], ['category', 'Product or Category', false, 300],
        ['location', 'Location', false, 300],
        ['message', 'What are they looking for', true, 5000],
    ]],
];

$type = (string)($_POST['formType'] ?? '');
if (!isset($FORMS[$type])) out(false, 'Unknown form.', 400);
list($subjectBase, $defs) = $FORMS[$type];

$values = [];      // [label, value]
$replyTo = '';
$who = '';
foreach ($defs as $d) {
    list($key, $label, $required, $max) = $d;
    $v = trim((string)($_POST[$key] ?? ''));
    $v = function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : substr($v, 0, $max);
    if ($required && $v === '') out(false, 'Please fill in "' . $label . '".', 400);
    if ($key === 'email' && $v !== '') {
        if (!filter_var($v, FILTER_VALIDATE_EMAIL) || preg_match('/[\r\n]/', $v)) {
            out(false, 'Please enter a valid email address.', 400);
        }
        $replyTo = $v;
    }
    if (($key === 'name') && $v !== '') $who = $v;
    if ($v !== '') $values[] = [$label, $v];
}
if ($who === '') $who = 'Website visitor';
$who = preg_replace('/[\r\n]+/', ' ', $who);

// Optional attachment
$attachName = null;
$attachData = null;
if (isset($_FILES['attachment']) && $_FILES['attachment']['error'] !== UPLOAD_ERR_NO_FILE) {
    $f = $_FILES['attachment'];
    if ($f['error'] === UPLOAD_ERR_INI_SIZE || $f['error'] === UPLOAD_ERR_FORM_SIZE) {
        out(false, 'Attachment is too large (max 10 MB).', 413);
    }
    if ($f['error'] !== UPLOAD_ERR_OK) out(false, 'Could not upload the attachment. Please try again.', 400);
    $ext = strtolower(pathinfo($f['name'], PATHINFO_EXTENSION));
    if (!in_array($ext, ALLOWED_EXT, true)) out(false, 'This file type is not supported.', 400);
    if ($f['size'] > MAX_FILE_BYTES) out(false, 'Attachment is too large (max 10 MB).', 413);
    $attachName = preg_replace('/[^\w.\- ()]/', '_', basename($f['name']));
    $attachData = file_get_contents($f['tmp_name']);
}

function h($s) { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }
function encHeader($s) { return '=?UTF-8?B?' . base64_encode($s) . '?='; }

/** Send a multipart (text+html[+attachment]) email with mail(). */
function sendMail($to, $subject, $text, $html, $replyTo, $attName = null, $attData = null) {
    $alt = 'alt_' . md5(uniqid('', true));
    $mix = 'mix_' . md5(uniqid('', true));
    $fromHdr = encHeader(SITE_NAME) . ' <' . MAIL_FROM . '>';

    $headers = "From: $fromHdr\r\nMIME-Version: 1.0\r\n";
    if ($replyTo) $headers .= "Reply-To: $replyTo\r\n";

    $body = '';
    if ($attData !== null) {
        $headers .= "Content-Type: multipart/mixed; boundary=\"$mix\"\r\n";
        $body .= "--$mix\r\nContent-Type: multipart/alternative; boundary=\"$alt\"\r\n\r\n";
    } else {
        $headers .= "Content-Type: multipart/alternative; boundary=\"$alt\"\r\n";
    }
    $body .= "--$alt\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
           . chunk_split(base64_encode($text)) . "\r\n";
    $body .= "--$alt\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
           . chunk_split(base64_encode($html)) . "\r\n--$alt--\r\n";
    if ($attData !== null) {
        $body .= "--$mix\r\nContent-Type: application/octet-stream; name=\"" . $attName . "\"\r\n"
               . "Content-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"" . $attName . "\"\r\n\r\n"
               . chunk_split(base64_encode($attData)) . "\r\n--$mix--\r\n";
    }
    // -f sets the envelope sender so the host's SPF/bounce handling accepts it.
    return @mail($to, encHeader($subject), $body, $headers, '-f' . MAIL_FROM);
}

// 1) Enquiry -> sales mailbox
$text = '';
$rows = '';
foreach ($values as $pair) {
    $text .= $pair[0] . ': ' . $pair[1] . "\n\n";
    $rows .= '<tr><td style="vertical-align:top;font-weight:bold;white-space:nowrap">' . h($pair[0])
           . '</td><td style="white-space:pre-wrap">' . h($pair[1]) . '</td></tr>';
}
$note = $replyTo ? 'Reply to this email to answer the customer.' : 'No email was given - please call or WhatsApp the customer.';
$html = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#111"><h2 style="margin:0 0 12px">' . h($subjectBase)
      . '</h2><table cellpadding="6" style="border-collapse:collapse">' . $rows . '</table>'
      . '<p style="color:#666;font-size:12px;margin-top:16px">Sent from the ' . h(SITE_NAME) . ' website'
      . ($attData !== null ? ' (attachment included)' : '') . '. ' . h($note) . '</p></div>';

$sent = sendMail(MAIL_TO, $subjectBase . ' - ' . $who, $text, $html, $replyTo, $attachName, $attData);
if (!$sent) {
    error_log('[enquiry] mail() failed for form ' . $type);
    out(false, 'We could not send your enquiry. Please try again or WhatsApp us.', 502);
}

// 2) Thank-you -> customer (best effort; the enquiry is already delivered)
if ($replyTo) {
    $first = explode(' ', $who)[0] ?: 'there';
    $ttext = "Dear $first,\n\nThank you for contacting " . SITE_NAME . ". We have received your enquiry and our team will "
           . "get back to you shortly, usually within one working day.\n\nYour enquiry:\n" . str_replace("\n\n", "\n", $text)
           . "\nFor anything urgent, call or WhatsApp us on " . SALES_PHONE . ".\n\nKind regards,\n" . SITE_NAME
           . " International LLC\n" . ADDRESS . "\n" . MAIL_TO . "\n";
    $thtml = '<div style="font-family:Arial,sans-serif;font-size:14px;color:#111;max-width:560px">'
           . '<h2 style="margin:0 0 12px;color:#14532d">Thank you, ' . h($first) . '!</h2>'
           . '<p>We have received your enquiry and our team will get back to you shortly, usually within one working day.</p>'
           . '<p style="margin:16px 0 6px;font-weight:bold">Your enquiry</p>'
           . '<table cellpadding="6" style="border-collapse:collapse;background:#f6f6f2;width:100%">' . $rows . '</table>'
           . '<p style="margin-top:16px">For anything urgent, call or WhatsApp us on <strong>' . h(SALES_PHONE) . '</strong>.</p>'
           . '<p style="margin-top:20px">Kind regards,<br><strong>' . h(SITE_NAME) . ' International LLC</strong><br>'
           . '<span style="color:#666;font-size:12px">' . h(ADDRESS) . '</span></p></div>';
    if (!sendMail($replyTo, 'Thank you for contacting ' . SITE_NAME, $ttext, $thtml, MAIL_TO)) {
        error_log('[enquiry] confirmation mail() failed');
    }
}

out(true);
