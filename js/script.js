document.addEventListener('DOMContentLoaded', () => {
    const welcomeMessageElement = document.getElementById('welcomeMessage');
    const currentTimeElement = document.getElementById('currentTime');
    const messageForm = document.getElementById('messageForm');
    const outputMessageDiv = document.getElementById('outputMessage');

    // --- Data Default ---
    const defaultUserName = "ADC"; 
    
    // --- Fungsi Bantuan untuk Format Waktu ---
    function formatCurrentTimeForSubmit(label = "Current time") {
        const now = new Date();
        const formattedTime = now.toString().split(' (')[0]; 
        return `${label} : ${formattedTime}`;
    }
    
    // --- 1. Inisialisasi Halaman ---
    if (welcomeMessageElement) {
        welcomeMessageElement.textContent = `Hi ${defaultUserName}, Welcome To Website`;
    }
    
    // Inisialisasi Current Time saat halaman dimuat
    if (currentTimeElement) {
        currentTimeElement.textContent = formatCurrentTimeForSubmit("Current time");
    }

    // Inisialisasi outputMessage dengan field kosong
    if (outputMessageDiv) {
        outputMessageDiv.innerHTML = `
            Nama : <br>
            Tanggal Lahir : <br>
            Jenis Kelamin : <br>
            Pesan : 
        `;
    }


    // --- 2. Fungsi Submit Form (Mengambil nilai berdasarkan NAME) ---
    messageForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        
        // Mengakses elemen form menggunakan event.target.elements
        const formElements = event.target.elements;

        // 1. PENGAMBILAN NILAI INPUT berdasarkan atribut NAME
        // Ini adalah metode pengambilan nilai yang paling stabil
        const nama = formElements.nama.value.trim();
        const tanggalLahirInput = formElements.tanggalLahir.value; // YYYY-MM-DD
        const pesan = formElements.pesan.value.trim(); 
        
        // Jenis kelamin (sudah stabil karena memiliki NAME yang sama)
        const jenisKelamin = document.querySelector('input[name="jenisKelamin"]:checked');
        const jenisKelaminValue = jenisKelamin ? jenisKelamin.value : 'Tidak Terpilih'; 

        
        // --- PEMFORMATAN TANGGAL SESUAI INPUT ---
        let tanggalTampil = '';
        if (tanggalLahirInput) {
            const dateParts = tanggalLahirInput.split('-');
            if (dateParts.length === 3) {
                 tanggalTampil = `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}`;
            } else {
                 tanggalTampil = tanggalLahirInput; // Fallback
            }
        }
        
        // --- OUTPUT DATA ---
        
        const outputHTML = `
            Nama : ${nama}<br>
            Tanggal Lahir : ${tanggalTampil}<br>
            Jenis Kelamin : ${jenisKelaminValue}<br>
            Pesan : ${pesan}
        `;

        // 2. MENAMPILKAN OUTPUT DI KOTAK SEBELAH KANAN
        outputMessageDiv.innerHTML = outputHTML;
        
        // 3. Update Current time
        if (currentTimeElement) {
            currentTimeElement.textContent = formatCurrentTimeForSubmit("Current time"); 
        }

        // 4. RESET FORM
        formElements.nama.value = "";
        formElements.pesan.value = "";
        formElements.tanggalLahir.value = ""; 
        document.querySelector('input[name="jenisKelamin"][value="Laki-Laki"]').checked = true;
    });
});