<?php
session_start();
if (!isset($_SESSION['admin_logged_in'])) {
    http_response_code(403);
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
$filename = isset($data['file']) ? basename($data['file']) : '';

if (!$filename) { echo json_encode(['error' => 'No file specified']); exit; }

$metaFile = 'works/meta.json';
$meta = json_decode(file_get_contents($metaFile) ?: '[]', true);
$meta = array_values(array_filter($meta, fn($m) => $m['file'] !== $filename));
file_put_contents($metaFile, json_encode($meta));

$path = 'works/' . $filename;
if (file_exists($path)) unlink($path);

echo json_encode(['success' => true]);
