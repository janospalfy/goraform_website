<?php
declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;

ini_set('display_errors', '0');
ini_set('log_errors', '1');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

function readText(mixed $value, int $minLength, int $maxLength, bool $multiline = false): ?string
{
    if (!is_string($value)) {
        return null;
    }

    // Match JavaScript trim() and String.length, including supplementary characters.
    $text = preg_replace('/^[\s\x{FEFF}]+|[\s\x{FEFF}]+$/u', '', $value);
    if ($text === null) {
        return null;
    }
    $length = preg_match_all('/./us', $text) + preg_match_all('/[\x{10000}-\x{10FFFF}]/u', $text);
    if ($length < $minLength || $length > $maxLength ||
        preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $text) ||
        (!$multiline && preg_match('/[\r\n]/', $text))) {
        return null;
    }

    return $text;
}

function contactRateLimit(string $privateDir, string $address): int
{
    $packedAddress = inet_pton($address);
    if ($packedAddress === false) {
        throw new RuntimeException('Invalid client address.');
    }
    $address = inet_ntop($packedAddress);
    if ($address === false) {
        throw new RuntimeException('Invalid client address.');
    }

    $lock = fopen($privateDir . '/contact-rate-limit.lock', 'c');
    if ($lock === false) {
        throw new RuntimeException('Rate limit lock is unavailable.');
    }

    $tempPath = false;
    try {
        if (!flock($lock, LOCK_EX)) {
            throw new RuntimeException('Rate limit lock failed.');
        }

        $path = $privateDir . '/contact-rate-limit.json';
        $entries = [];
        clearstatcache(true, $path);
        if (file_exists($path)) {
            $data = file_get_contents($path, false, null, 0, 1048577);
            if ($data === false || strlen($data) > 1048576) {
                throw new RuntimeException('Rate limit data is unavailable.');
            }
            $decoded = json_decode($data, false, 512, JSON_THROW_ON_ERROR);
            if (!is_object($decoded)) {
                throw new RuntimeException('Rate limit data is invalid.');
            }
            $entries = (array) $decoded;
        }

        $now = time();
        $removedLegacyEntries = false;
        foreach ($entries as $key => $timestamps) {
            if (!is_string($key) || !is_array($timestamps)) {
                throw new RuntimeException('Rate limit data is invalid.');
            }
            foreach ($timestamps as $timestamp) {
                if (!is_int($timestamp)) {
                    throw new RuntimeException('Rate limit data is invalid.');
                }
            }
            if (preg_match('/\A[a-f0-9]{64}\z/', $key)) {
                unset($entries[$key]);
                $removedLegacyEntries = true;
                continue;
            }
            if (filter_var($key, FILTER_VALIDATE_IP) === false) {
                throw new RuntimeException('Rate limit data is invalid.');
            }
            $entries[$key] = array_values(array_filter(
                $timestamps,
                static fn(int $timestamp): bool => $timestamp > $now - 600
            ));
            if ($entries[$key] === []) {
                unset($entries[$key]);
            }
        }
        if ($removedLegacyEntries) {
            error_log('Previous contact rate limit entries were reset during migration.');
        }

        $timestamps = $entries[$address] ?? [];
        $retryAfter = 0;
        if (count($timestamps) >= 5) {
            $retryAfter = max(1, min($timestamps) + 600 - $now);
        } else {
            $timestamps[] = $now;
            $entries[$address] = $timestamps;
        }

        $encoded = json_encode((object) $entries, JSON_THROW_ON_ERROR);
        if (strlen($encoded) > 1048576) {
            throw new RuntimeException('Rate limit data is too large.');
        }
        $tempPath = tempnam($privateDir, '.contact-rate-');
        if ($tempPath === false || realpath(dirname($tempPath)) !== $privateDir ||
            file_put_contents($tempPath, $encoded) !== strlen($encoded) ||
            !rename($tempPath, $path)) {
            throw new RuntimeException('Rate limit data could not be saved.');
        }
        $tempPath = false;
        return $retryAfter;
    } finally {
        if ($tempPath !== false && file_exists($tempPath) && !unlink($tempPath)) {
            error_log('Contact rate limit temporary file could not be removed.');
        }
        flock($lock, LOCK_UN);
        fclose($lock);
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['error' => 'method_not_allowed']);
}

$documentRoot = realpath($_SERVER['DOCUMENT_ROOT'] ?? '');
$privatePath = getenv('GORAFORM_PRIVATE_DIR');
if (!is_string($privatePath) || $privatePath === '') {
    $privatePath = $documentRoot === false ? '' : $documentRoot . '/goraform-private';
}
$privateDir = $privatePath !== '' ? realpath($privatePath) : false;
$insideDocumentRoot = $privateDir !== false && $documentRoot !== false &&
    str_starts_with($privateDir, $documentRoot . DIRECTORY_SEPARATOR);
$guardPath = $privateDir === false ? '' : $privateDir . '/.htaccess';
$guard = $insideDocumentRoot && is_file($guardPath) ? (string) file_get_contents($guardPath) : '';
if ($privateDir === false || $documentRoot === false || $privateDir === $documentRoot ||
    ($insideDocumentRoot && preg_match('/^\s*(Require\s+all\s+denied|Deny\s+from\s+all)\s*$/mi', $guard) !== 1)) {
    error_log('Contact private directory is missing or is publicly accessible.');
    respond(503, ['error' => 'email_not_configured']);
}

$configPath = $privateDir . '/config.php';
$autoloadPath = $privateDir . '/vendor/autoload.php';
if (!is_file($configPath) || !is_readable($configPath) ||
    !is_file($autoloadPath) || !is_readable($autoloadPath)) {
    error_log('Contact configuration or PHPMailer dependencies are unavailable.');
    respond(503, ['error' => 'email_not_configured']);
}

try {
    $config = require $configPath;
    if (!is_array($config)) {
        throw new RuntimeException('Invalid contact configuration.');
    }
    foreach (['smtp_host', 'smtp_security', 'smtp_user', 'smtp_password', 'email_from', 'email_to'] as $key) {
        if (!isset($config[$key]) || !is_string($config[$key]) || trim($config[$key]) === '') {
            throw new RuntimeException('Invalid contact configuration.');
        }
    }
    if (!isset($config['smtp_port']) || !is_int($config['smtp_port']) ||
        $config['smtp_port'] < 1 || $config['smtp_port'] > 65535 ||
        !in_array($config['smtp_security'], ['ssl', 'tls'], true)) {
        throw new RuntimeException('Invalid contact configuration.');
    }
    require $autoloadPath;
} catch (Throwable $error) {
    error_log('Contact email configuration is invalid.');
    respond(500, ['error' => 'email_configuration_invalid']);
}

try {
    $retryAfter = contactRateLimit($privateDir, $_SERVER['REMOTE_ADDR'] ?? '');
} catch (RuntimeException | JsonException $error) {
    error_log('Contact rate limit is unavailable.');
    respond(503, ['error' => 'rate_limit_unavailable']);
}
if ($retryAfter > 0) {
    header('Retry-After: ' . $retryAfter);
    respond(429, ['error' => 'rate_limit_exceeded']);
}

$contentType = trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0]);
if ($contentType !== 'application/json') {
    respond(415, ['error' => 'json_required']);
}

$maxBodyBytes = 40 * 1024;
if (isset($_SERVER['CONTENT_LENGTH']) && (int) $_SERVER['CONTENT_LENGTH'] > $maxBodyBytes) {
    respond(413, ['error' => 'payload_too_large']);
}
$rawBody = file_get_contents('php://input', false, null, 0, $maxBodyBytes + 1);
if ($rawBody === false) {
    error_log('Contact request body could not be read.');
    respond(400, ['error' => 'invalid_json']);
}
if (strlen($rawBody) > $maxBodyBytes) {
    respond(413, ['error' => 'payload_too_large']);
}
try {
    $body = json_decode($rawBody, false, 512, JSON_THROW_ON_ERROR);
} catch (JsonException $error) {
    respond(400, ['error' => 'invalid_json']);
}

if (is_object($body) && property_exists($body, 'website') &&
    (!is_string($body->website) || $body->website !== '')) {
    error_log('Contact request rejected by the spam filter.');
    respond(400, ['error' => 'spam_detected']);
}

if (!is_object($body)) {
    respond(400, ['error' => 'invalid_input', 'fieldErrors' => ['name' => 'invalid_payload']]);
}

$name = readText($body->name ?? null, 2, 120);
$company = readText($body->company ?? null, 2, 160);
$email = readText($body->email ?? null, 5, 254);
$message = readText($body->message ?? null, 10, 5000, true);
$errors = [];
if ($name === null) $errors['name'] = 'invalid_name';
if ($company === null) $errors['company'] = 'invalid_company';
if ($email === null || !preg_match('/^[^\s@]+@[^\s@]+\.[^\s@]+$/u', $email)) $errors['email'] = 'invalid_email';
if ($message === null) $errors['message'] = 'invalid_message';
if (($body->consent ?? null) !== true) $errors['consent'] = 'consent_required';
if ($errors !== []) {
    respond(400, ['error' => 'invalid_input', 'fieldErrors' => $errors]);
}

try {
    $escape = static fn(string $value): string => htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $config['smtp_host'];
    $mail->Port = $config['smtp_port'];
    $mail->SMTPSecure = $config['smtp_security'];
    $mail->SMTPAuth = true;
    $mail->Username = $config['smtp_user'];
    $mail->Password = $config['smtp_password'];
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($config['email_from']);
    $mail->addAddress($config['email_to']);
    $mail->addReplyTo($email);
    $mail->Subject = 'Új Goraform kapcsolatfelvétel';
    $mail->isHTML(true);
    $mail->Body = '<div style="font-family:Arial,sans-serif;color:#0e4243;line-height:1.5">' .
        '<h1 style="font-size:20px">Új kapcsolatfelvétel</h1>' .
        '<p>Üzenet érkezett a Goraform weboldaláról.</p><p>' .
        '<strong>Név:</strong> ' . $escape($name) . '<br>' .
        '<strong>Cégnév:</strong> ' . $escape($company) . '<br>' .
        '<strong>E-mail:</strong> ' . $escape($email) . '</p>' .
        '<p><strong>Üzenet:</strong><br>' . nl2br($escape($message), false) . '</p>' .
        '<p>Az adatkezelési hozzájárulást a beküldő megadta.</p></div>';
    $mail->AltBody = "Új kapcsolatfelvétel a Goraform weboldaláról\n\n" .
        "Név: $name\nCégnév: $company\nE-mail: $email\n\nÜzenet:\n$message\n\n" .
        'Az adatkezelési hozzájárulást a beküldő megadta.';
    $mail->send();
} catch (Throwable $error) {
    error_log('Contact email delivery failed.');
    respond(502, ['error' => 'email_delivery_failed']);
}

respond(200, ['ok' => true]);
