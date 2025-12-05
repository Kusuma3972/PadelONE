// partner-dashboard.js - placeholder for partner (mitra) features

window.initPartnerDashboard = function(root){
  const el = document.createElement('div');
  el.className = 'mt-4';
  el.innerHTML = `
    <h2 class="text-xl font-semibold mb-2">Dashboard Mitra</h2>
    <p class="text-gray-600">Kelola venue dan lihat laporan booking.</p>
  `;
  root.appendChild(el);
};