// admin-dashboard.js - placeholder for admin features

window.initAdminDashboard = function(root){
  const el = document.createElement('div');
  el.className = 'mt-4';
  el.innerHTML = `
    <h2 class="text-xl font-semibold mb-2">Dashboard Admin</h2>
    <p class="text-gray-600">Kelola pengguna, mitra, dan laporan sistem.</p>
  `;
  root.appendChild(el);
};