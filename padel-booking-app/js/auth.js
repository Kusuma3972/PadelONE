// Simulasi database user (dalam aplikasi nyata, ini akan di backend)
const users = [
    {
        id: 1,
        name: "User Demo",
        email: "user@demo.com",
        password: "password",
        role: "user",
        phone: "081234567890",
        createdAt: "2023-01-15"
    },
    {
        id: 2,
        name: "Mitra Demo",
        email: "mitra@demo.com",
        password: "password",
        role: "partner",
        phone: "081298765432",
        company: "Padel Center Jakarta",
        createdAt: "2023-02-10"
    },
    {
        id: 3,
        name: "Admin Demo",
        email: "admin@demo.com",
        password: "password",
        role: "admin",
        phone: "081277788899",
        createdAt: "2023-01-01"
    }
];

// Data venue/lapangan (simulasi)
const venues = [
    {
        id: 1,
        name: "Padel Center Jakarta",
        location: "Jakarta Selatan",
        ownerId: 2,
        courts: [
            { id: 1, name: "Lapangan 1", type: "Indoor", price: 150000 },
            { id: 2, name: "Lapangan 2", type: "Outdoor", price: 120000 },
            { id: 3, name: "Lapangan 3", type: "Indoor", price: 150000 }
        ],
        facilities: ["Parkir luas", "Cafe", "Shower", "Rental raket"],
        rating: 4.5
    },
    {
        id: 2,
        name: "Padel Arena Bandung",
        location: "Bandung",
        ownerId: 2,
        courts: [
            { id: 4, name: "Lapangan A", type: "Outdoor", price: 100000 },
            { id: 5, name: "Lapangan B", type: "Indoor", price: 130000 }
        ],
        facilities: ["Parkir", "Mushola", "Minimarket"],
        rating: 4.2
    }
];

// Data booking (simulasi)
const bookings = [
    {
        id: 1,
        userId: 1,
        venueId: 1,
        courtId: 1,
        date: "2023-10-15",
        time: "18:00-20:00",
        duration: 2,
        totalPrice: 300000,
        status: "confirmed",
        paymentMethod: "transfer",
        createdAt: "2023-10-10"
    },
    {
        id: 2,
        userId: 1,
        venueId: 1,
        courtId: 2,
        date: "2023-10-16",
        time: "20:00-22:00",
        duration: 2,
        totalPrice: 240000,
        status: "pending",
        paymentMethod: "cash",
        createdAt: "2023-10-11"
    }
];

// Fungsi untuk login user
function loginUser(email, password, role) {
    const user = users.find(u => 
        u.email === email && 
        u.password === password && 
        u.role === role
    );
    
    if (user) {
        // Simpan user ke sessionStorage
        sessionStorage.setItem('currentUser', JSON.stringify(user));
        return true;
    }
    
    return false;
}

// Fungsi untuk logout
function logoutUser() {
    sessionStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

// Fungsi untuk mendapatkan user yang sedang login
function getCurrentUser() {
    const userStr = sessionStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
}

// Fungsi untuk mendapatkan data venue
function getVenues() {
    return venues;
}

// Fungsi untuk mendapatkan venue berdasarkan ID
function getVenueById(id) {
    return venues.find(v => v.id === id);
}

// Fungsi untuk mendapatkan bookings berdasarkan user ID
function getBookingsByUserId(userId) {
    return bookings.filter(b => b.userId === userId);
}

// Fungsi untuk mendapatkan bookings berdasarkan venue ID
function getBookingsByVenueId(venueId) {
    return bookings.filter(b => b.venueId === venueId);
}

// Fungsi untuk membuat booking baru
function createBooking(bookingData) {
    const newId = bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 1;
    const newBooking = {
        id: newId,
        ...bookingData,
        createdAt: new Date().toISOString().split('T')[0]
    };
    
    bookings.push(newBooking);
    return newBooking;
}