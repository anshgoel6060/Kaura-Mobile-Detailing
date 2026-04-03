<?php
session_start();

// Password (hashed for security)
define('ADMIN_PASS_HASH', password_hash('kaura2026', PASSWORD_DEFAULT));

// To change password later, replace the string 'kaura2026' above with your new password.
// NOTE: password_hash generates a new hash each run — store a fixed hash below after first setup.
// For production, replace the define line with:
// define('ADMIN_PASS_HASH', '$2y$10$YOUR_STORED_HASH_HERE');

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['password'])) {
    if (password_verify($_POST['password'], ADMIN_PASS_HASH)) {
        $_SESSION['admin_logged_in'] = true;
    } else {
        $error = 'Incorrect password. Try again.';
    }
}

if (isset($_POST['logout'])) {
    session_destroy();
    header('Location: admin.php');
    exit;
}

$loggedIn = isset($_SESSION['admin_logged_in']);
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Kaura Admin — Recent Works</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css">
  <style>
    body { font-family: 'Inter', sans-serif; }
    .media-card { transition: transform 0.2s, box-shadow 0.2s; }
    .media-card:hover { transform: translateY(-4px); box-shadow: 0 12px 40px -10px rgba(20,184,166,0.3); }
    #drop-zone.dragover { border-color: #14b8a6; background: rgba(20,184,166,0.08); }
    .progress-bar { transition: width 0.3s ease; }
  </style>
</head>
<body class="bg-zinc-950 text-zinc-200 min-h-screen">

<?php if (!$loggedIn): ?>
<!-- LOGIN SCREEN -->
<div class="min-h-screen flex items-center justify-center p-4">
  <div class="bg-zinc-900 border border-zinc-700 rounded-3xl p-10 w-full max-w-sm shadow-2xl">
    <div class="text-center mb-8">
      <div class="w-16 h-16 bg-teal-600/20 border border-teal-500/40 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <i class="fas fa-lock text-teal-400 text-2xl"></i>
      </div>
      <h1 class="text-2xl font-bold">Admin Access</h1>
      <p class="text-zinc-400 text-sm mt-1">Kaura Detailing — Works Manager</p>
    </div>
    <?php if ($error): ?>
      <div class="bg-red-500/10 border border-red-500/30 text-red-400 text-sm rounded-xl px-4 py-3 mb-5">
        <i class="fas fa-exclamation-circle mr-2"></i><?= $error ?>
      </div>
    <?php endif; ?>
    <form method="POST">
      <div class="relative mb-4">
        <i class="fas fa-key absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"></i>
        <input type="password" name="password" placeholder="Enter password" required autofocus
          class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl pl-11 pr-5 py-4 focus:outline-none focus:border-teal-500">
      </div>
      <button type="submit" class="w-full bg-teal-600 hover:bg-teal-500 py-4 rounded-2xl font-semibold transition-all">
        <i class="fas fa-sign-in-alt mr-2"></i>Login
      </button>
    </form>
  </div>
</div>

<?php else: ?>
<!-- ADMIN DASHBOARD -->
<div class="max-w-5xl mx-auto px-6 py-10">

  <!-- Header -->
  <div class="flex items-center justify-between mb-10">
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center">
        <i class="fas fa-images text-white"></i>
      </div>
      <div>
        <h1 class="text-xl font-bold leading-none">Recent Works Manager</h1>
        <p class="text-zinc-400 text-xs mt-0.5">Kaura Mobile Detailing</p>
      </div>
    </div>
    <form method="POST" class="inline">
      <button name="logout" type="submit" class="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 px-5 py-2 rounded-xl text-sm transition-all">
        <i class="fas fa-sign-out-alt mr-2 text-zinc-400"></i>Logout
      </button>
    </form>
  </div>

  <!-- Upload Section -->
  <div class="bg-zinc-900 border border-zinc-700 rounded-3xl p-8 mb-10">
    <h2 class="text-lg font-semibold mb-6"><i class="fas fa-cloud-upload-alt text-teal-400 mr-2"></i>Upload New Work</h2>

    <div id="drop-zone" class="border-2 border-dashed border-zinc-600 rounded-2xl p-10 text-center cursor-pointer mb-6 transition-all">
      <i class="fas fa-photo-video text-4xl text-zinc-500 mb-3 block"></i>
      <p class="text-zinc-400 mb-2">Drag & drop photos or videos here</p>
      <p class="text-zinc-500 text-sm mb-4">JPG, PNG, WEBP, GIF, MP4, WEBM, MOV — max 100MB each</p>
      <label class="bg-teal-600 hover:bg-teal-500 px-6 py-3 rounded-xl font-medium cursor-pointer transition-all inline-block">
        <i class="fas fa-folder-open mr-2"></i>Browse Files
        <input type="file" id="file-input" accept="image/*,video/*" multiple class="hidden">
      </label>
    </div>

    <div class="relative mb-4">
      <i class="fas fa-tag absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"></i>
      <input type="text" id="caption-input" placeholder="Caption (optional) — e.g. Ceramic Coating on Tesla Model 3"
        class="w-full bg-zinc-800 border border-zinc-700 rounded-2xl pl-11 pr-5 py-4 focus:outline-none focus:border-teal-500">
    </div>

    <!-- Upload queue -->
    <div id="upload-queue" class="space-y-3 mb-4 hidden"></div>

    <button id="upload-btn" onclick="startUpload()"
      class="w-full bg-teal-600 hover:bg-teal-500 py-4 rounded-2xl font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed">
      <i class="fas fa-upload mr-2"></i>Upload Selected Files
    </button>
  </div>

  <!-- Gallery Management -->
  <div class="bg-zinc-900 border border-zinc-700 rounded-3xl p-8">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-semibold"><i class="fas fa-th text-teal-400 mr-2"></i>Current Works <span id="works-count" class="text-zinc-400 text-sm font-normal"></span></h2>
      <button onclick="loadWorks()" class="text-sm text-zinc-400 hover:text-teal-400 transition-colors">
        <i class="fas fa-sync-alt mr-1"></i>Refresh
      </button>
    </div>
    <div id="works-grid" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <div class="col-span-full text-center text-zinc-500 py-10">
        <i class="fas fa-spinner fa-spin text-2xl mb-3 block"></i>Loading...
      </div>
    </div>
  </div>

</div>

<script>
let selectedFiles = [];

const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');

dropZone.addEventListener('dragover', e => { e.preventDefault(); dropZone.classList.add('dragover'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('dragover'));
dropZone.addEventListener('drop', e => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  handleFiles(Array.from(e.dataTransfer.files));
});
fileInput.addEventListener('change', () => handleFiles(Array.from(fileInput.files)));

function handleFiles(files) {
  selectedFiles = files;
  const queue = document.getElementById('upload-queue');
  queue.innerHTML = '';
  queue.classList.remove('hidden');
  files.forEach(f => {
    const div = document.createElement('div');
    div.className = 'flex items-center gap-3 bg-zinc-800 rounded-xl px-4 py-3';
    div.innerHTML = `
      <i class="fas ${f.type.startsWith('video') ? 'fa-film' : 'fa-image'} text-teal-400"></i>
      <span class="flex-1 text-sm truncate">${f.name}</span>
      <span class="text-zinc-400 text-xs">${(f.size/1024/1024).toFixed(1)}MB</span>
      <div class="w-24 bg-zinc-700 rounded-full h-1.5"><div class="progress-bar bg-teal-500 h-1.5 rounded-full w-0" id="prog-${f.name.replace(/\W/g,'_')}"></div></div>
    `;
    queue.appendChild(div);
  });
}

async function startUpload() {
  if (!selectedFiles.length) { alert('Please select files first.'); return; }
  const btn = document.getElementById('upload-btn');
  btn.disabled = true;
  const caption = document.getElementById('caption-input').value;

  for (const file of selectedFiles) {
    const fd = new FormData();
    fd.append('media', file);
    fd.append('caption', caption);
    const progId = 'prog-' + file.name.replace(/\W/g,'_');

    try {
      const xhr = new XMLHttpRequest();
      await new Promise((resolve, reject) => {
        xhr.upload.onprogress = e => {
          if (e.lengthComputable) {
            const pct = Math.round(e.loaded / e.total * 100);
            const bar = document.getElementById(progId);
            if (bar) bar.style.width = pct + '%';
          }
        };
        xhr.onload = () => resolve(JSON.parse(xhr.responseText));
        xhr.onerror = reject;
        xhr.open('POST', 'upload.php');
        xhr.send(fd);
      });
    } catch(e) { console.error(e); }
  }

  btn.disabled = false;
  selectedFiles = [];
  fileInput.value = '';
  document.getElementById('caption-input').value = '';
  document.getElementById('upload-queue').classList.add('hidden');
  loadWorks();
}

async function loadWorks() {
  const grid = document.getElementById('works-grid');
  grid.innerHTML = '<div class="col-span-full text-center text-zinc-500 py-10"><i class="fas fa-spinner fa-spin text-2xl mb-3 block"></i>Loading...</div>';
  const res = await fetch('get-works.php?t=' + Date.now());
  const works = await res.json();
  document.getElementById('works-count').textContent = `(${works.length} items)`;

  if (!works.length) {
    grid.innerHTML = '<div class="col-span-full text-center text-zinc-500 py-10"><i class="fas fa-images text-3xl mb-3 block"></i>No works uploaded yet.</div>';
    return;
  }

  grid.innerHTML = works.map(w => `
    <div class="media-card bg-zinc-800 rounded-2xl overflow-hidden border border-zinc-700 group relative">
      ${w.type && w.type.startsWith('video')
        ? `<video src="${w.url}" class="w-full h-40 object-cover" muted playsinline preload="metadata"></video>`
        : `<img src="${w.url}" alt="${w.caption || ''}" class="w-full h-40 object-cover">`
      }
      <div class="p-3">
        <p class="text-xs text-zinc-300 truncate">${w.caption || '<span class="text-zinc-500">No caption</span>'}</p>
        <p class="text-xs text-zinc-500 mt-1">${w.date || ''}</p>
      </div>
      <button onclick="deleteWork('${w.file}')"
        class="absolute top-2 right-2 w-8 h-8 bg-red-600/80 hover:bg-red-500 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
        <i class="fas fa-trash text-xs"></i>
      </button>
    </div>
  `).join('');
}

async function deleteWork(filename) {
  if (!confirm('Delete this item? This cannot be undone.')) return;
  await fetch('delete.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ file: filename })
  });
  loadWorks();
}

loadWorks();
</script>

<?php endif; ?>
</body>
</html>
