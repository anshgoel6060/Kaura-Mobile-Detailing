<?php
header('Content-Type: application/json');
header('Cache-Control: no-cache');

$metaFile = 'works/meta.json';
if (!file_exists($metaFile)) { echo '[]'; exit; }

$meta = json_decode(file_get_contents($metaFile), true) ?: [];

// Add full URL path to each item
foreach ($meta as &$item) {
    $item['url'] = 'works/' . $item['file'];
}

echo json_encode(array_reverse($meta)); // newest first
