document.addEventListener("DOMContentLoaded", () => {
    
    // 1. HIỆU ỨNG XUẤT HIỆN LẦN ĐẦU (Loader & Hero Animation)
    const loader = document.getElementById('loader');
    const heroContent = document.querySelector('.hero-content');

    // Giả lập thời gian load trang (bạn có thể thay bằng window.onload)
    setTimeout(() => {
        // Fade out loader
        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        
        // Kích hoạt animation cho chữ ở Hero section bay lên
        setTimeout(() => {
            heroContent.classList.remove('hidden-on-load');
        }, 300); // Đợi loader mờ đi một chút rồi mới cho chữ xuất hiện

    }, 2000); // Hiển thị loader trong 2 giây


    // 2. HIỆU ỨNG XUẤT HIỆN TỪNG HÌNH KHI LƯỚT TỚI (Scroll Reveal)
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15, // Phần tử hiện ra 15% trên khung hình là kích hoạt
        rootMargin: "0px 0px -50px 0px" 
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                // Thêm class active để CSS thực thi hiệu ứng transform
                entry.target.classList.add('active');
                // Ngừng theo dõi phần tử này sau khi nó đã xuất hiện để tối ưu hiệu suất
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });
});