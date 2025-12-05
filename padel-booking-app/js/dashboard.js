// Fungsi untuk memuat dashboard berdasarkan role
function loadDashboard(role) {
    const container = document.getElementById('dashboard-container');
    
    // Bersihkan container
    container.innerHTML = '';
    
    // Load template berdasarkan role
    switch(role) {
        case 'user':
            loadUserDashboard(container);
            break;
        case 'partner':
            loadPartnerDashboard(container);
            break;
        case 'admin':
            loadAdminDashboard(container);
            break;
        default:
            container.innerHTML = '<p class="text-center text-red-500 p-8">Role tidak valid. <a href="login.html" class="text-primary">Kembali ke login</a></p>';
    }
}

// Template dasar dashboard
function getDashboardBaseTemplate(role, title) {
    const currentUser = getCurrentUser();
    
    return `
        <!-- Sidebar -->
        <div class="flex flex-col md:flex-row">
            <div class="bg-dark text-white w-full md:w-64 min-h-screen">
                <div class="p-6">
                    <div class="flex items-center space-x-2 mb-8">
                        <i class="fas fa-table-tennis-paddle-ball text-2xl text-primary"></i>
                        <a href="dashboard.html" class="text-2xl font-bold text-white">Padel<span class="text-primary">Book</span></a>
                    </div>
                    
                    <!-- User Info -->
                    <div class="mb-8 p-4 bg-gray-800 rounded-lg">
                        <div class="flex items-center space-x-3">
                            <div class="bg-primary w-10 h-10 rounded-full flex items-center justify-center">
                                <i class="fas fa-user text-white"></i>
                            </div>
                            <div>
                                <p class="font-medium">${currentUser.name}</p>
                                <p class="text-sm text-gray-400">${role === 'user' ? 'Pemain' : role === 'partner' ? 'Mitra' : 'Admin'}</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Menu -->
                    <nav class="space-y-2" id="dashboard-menu">
                        <!-- Menu akan diisi oleh masing-masing role -->
                    </nav>
                </div>
                
                <div class="p-6 border-t border-gray-800 mt-auto">
                    <button onclick="logoutUser()" class="flex items-center space-x-2 text-gray-300 hover:text-white w-full">
                        <i class="fas fa-sign-out-alt"></i>
                        <span>Keluar</span>
                    </button>
                </div>
            </div>
            
            <!-- Main Content -->
            <div class="flex-1">
                <!-- Header -->
                <header class="bg-white shadow-sm p-4">
                    <div class="flex justify-between items-center">
                        <h1 class="text-2xl font-bold text-dark">${title}</h1>
                        <div class="flex items-center space-x-4">
                            <div class="hidden md:block">
                                <p class="text-gray-600">${new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                            </div>
                            <div class="relative">
                                <button id="notif-btn" class="text-gray-600 hover:text-primary">
                                    <i class="fas fa-bell"></i>
                                    <span class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">3</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </header>
                
                <!-- Content Area -->
                <main class="p-4 md:p-6" id="dashboard-content">
                    <!-- Konten akan diisi oleh masing-masing role -->
                </main>
            </div>
        </div>
    `;
}