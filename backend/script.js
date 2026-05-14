const form = document.getElementById('idForm');
const card = document.getElementById('idCard');

function updatePreview(data = {}) {
  const defaults = {
    fullName: 'Full Name',
    role: 'Role / Job Title',
    department: 'Department',
    empId: 'EMP-XXXX',
    expiry: 'dd-mm-yyyy',
    photoUrl: '',
    theme: document.getElementById('theme')?.value || 'modern-gradient',
    qrCodeDataUrl: ''
  };

  const d = { ...defaults, ...data };

  card.className = `id-card theme-${d.theme}`;

  card.innerHTML = `
    <div class="card-header">
      <div class="logo"><i class="fa-solid fa-shield-halved"></i> SECUREID</div>
    </div>
    <div class="card-body">
      <div class="photo-container">
        ${d.photoUrl 
          ? `<img src="${d.photoUrl}" alt="Photo" onerror="this.src='/images/placeholder-user.png'">`
          : '<div class="placeholder"><i class="fa-solid fa-user"></i></div>'}
      </div>
      <div class="name">${d.fullName}</div>
      <div class="role">${d.role}</div>
      <div class="details-grid">
        <div><strong>Department</strong><span>${d.department}</span></div>
        <div><strong>Employee ID</strong><span>${d.empId}</span></div>
        <div><strong>Expiry</strong><span>${d.expiry}</span></div>
      </div>
      ${d.qrCodeDataUrl 
        ? `<div class="qr-container"><img src="${d.qrCodeDataUrl}" alt="QR Code"></div>` 
        : ''}
    </div>
    <div class="footer">AUTHORIZED PERSONNEL</div>
  `;
}

// Live preview while typing
['fullName', 'role', 'department', 'empId', 'expiry', 'photoUrl', 'theme'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('input', () => updatePreview());
  }
});

// Form submit → save & show final preview with QR
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData);

  try {
    const res = await fetch('/api/create', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    if (result.success) {
      updatePreview(result.id);
      alert('ID card created successfully!');
      form.reset();
      // Optional: refresh live preview to defaults after reset
      updatePreview();
    } else {
      alert('Error: ' + (result.error || 'Unknown error'));
    }
  } catch (err) {
    console.error('Submission error:', err);
    alert('Failed to connect to server. Please check if the backend is running.');
  }
});

// Initial render (empty preview)
updatePreview();