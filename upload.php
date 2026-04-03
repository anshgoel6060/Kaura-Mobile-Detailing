<?php
session_start();
if (!isset($_SESSION['admin_logged_in'])) {
    http_response_code(403);
    echo json_encode(['error' => 'Unauthorized']);
    exit;
}

$uploadDir = 'works/';
if (!is_dir($uploadDir)) mkdir($uploadDir, 0755, true);

$allowedTypes = ['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime'];
$maxSize = 100 * 1024 * 1024; // 100MB

if (!isset($_FILES['media']) || $_FILES['media']['error'] !== UPLOAD_ERR_OK) {
    echo json_encode(['error' => 'Upload failed']); exit;
}

$file = $_FILES['media'];
if (!in_array($file['type'], $allowedTypes)) {
    echo json_encode(['error' => 'File type not allowed']); exit;
}
if ($file['size'] > $maxSize) {
    echo json_encode(['error' => 'File too large (max 100MB)']); exit;
}

$ext = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = uniqid('work_', true) . '.' . strtolower($ext);
$caption = isset($_POST['caption']) ? htmlspecialchars(trim($_POST['caption']), ENT_QUOTES) : '';

if (move_uploaded_file($file['tmp_name'], $uploadDir . $filename)) {
    // Save metadata
    $meta = json_decode(file_get_contents('works/meta.json') ?: '[]', true);
    $meta[] = ['file' => $filename, 'caption' => $caption, 'type' => $file['type'], 'date' => date('Y-m-d H:i:s')];
    file_put_contents('works/meta.json', json_encode($meta));
    echo json_encode(['success' => true, 'file' => $filename]);
} else {
    echo json_encode(['error' => 'Could not save file']);
}
