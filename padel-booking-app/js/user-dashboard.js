// user-dashboard.js - placeholder functions for user dashboard

window.initUserDashboard = function(root){
  const el = document.createElement('div');
  el.className = 'mt-4';
  el.innerHTML = `
    <h2 class="text-xl font-semibold mb-2">Dashboard Pemain</h2>
    <p class="text-gray-600">Lihat booking Anda dan riwayat permainan.</p>
  `;
  root.appendChild(el);
};