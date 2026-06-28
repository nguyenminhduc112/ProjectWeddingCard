document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Tắt hiệu ứng Intro sau khi load xong (Mô phỏng delay 2.5 giây cho đẹp)
    setTimeout(() => {
        const introScreen = document.getElementById('intro-screen');
        introScreen.style.opacity = '0';
        introScreen.style.visibility = 'hidden';
        // Kích hoạt animation cho hero text ngay khi intro tắt
        document.querySelector('.hero-text').classList.add('active');
    }, 2500);

    // 2. Hiệu ứng Scroll Reveal (Xuất hiện khi lướt tới)
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15, // Kích hoạt khi phần tử hiện 15% trên màn hình
        rootMargin: "0px 0px -50px 0px" 
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Ngừng theo dõi sau khi đã xuất hiện để tối ưu
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // 3. Xử lý Form Gửi lời chúc (Ngăn load lại trang)
    const form = document.getElementById('wish-form');
    const thankYouMsg = document.getElementById('thank-you-msg');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Chặn hành vi mặc định
        
        // Bạn có thể thêm logic gửi data qua API (VD: Google Sheets, EmailJS) ở đây
        
        // Hiệu ứng giả lập gửi thành công
        const btn = form.querySelector('.btn');
        const originalText = btn.innerText;
        btn.innerText = "Đang gửi...";
        
        setTimeout(() => {
            form.style.display = 'none';
            thankYouMsg.classList.remove('hidden');
        }, 1000);
    });
});