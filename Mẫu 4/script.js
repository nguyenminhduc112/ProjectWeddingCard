document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Hiệu ứng mở màn (Intro Curtain)
    const introScreen = document.getElementById('intro-screen');
    
    // Sau 2.5s sẽ kéo rèm lên
    setTimeout(() => {
        introScreen.classList.add('hidden');
        // Kích hoạt animation cho section đầu tiên ngay khi mở rèm
        triggerVisibleReveals();
    }, 2500);

    // 2. Hiệu ứng xuất hiện khi lướt (Intersection Observer)
    const reveals = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.15, // Kích hoạt khi 15% phần tử xuất hiện
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            // Thêm class active để kích hoạt CSS Transition
            entry.target.classList.add('active');
            
            // Ngừng theo dõi sau khi đã xuất hiện để tối ưu hiệu suất
            observer.unobserve(entry.target);
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // Hàm phụ để check reveal cho các phần tử trên màn hình đầu tiên
    function triggerVisibleReveals() {
        reveals.forEach(reveal => {
            const windowHeight = window.innerHeight;
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight) {
                reveal.classList.add('active');
            }
        });
    }

    // 3. Logic Đếm Ngược Thời Gian Yêu Nhau
    // Thay đổi ngày bắt đầu yêu của 2 bạn tại đây (Năm, Tháng (0-11), Ngày)
    // Lưu ý: Tháng trong JS bắt đầu từ 0 (0 = Tháng 1, 11 = Tháng 12)
    const startDate = new Date(2022, 0, 1); // VD: 01/01/2022

    function calculateTimeTogether() {
        const now = new Date();
        
        let years = now.getFullYear() - startDate.getFullYear();
        let months = now.getMonth() - startDate.getMonth();
        let days = now.getDate() - startDate.getDate();

        if (days < 0) {
            months--;
            // Lấy số ngày của tháng trước đó
            const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
            days += prevMonth.getDate();
        }

        if (months < 0) {
            years--;
            months += 12;
        }

        // Đẩy dữ liệu ra DOM
        document.getElementById('years').innerText = years.toString().padStart(2, '0');
        document.getElementById('months').innerText = months.toString().padStart(2, '0');
        document.getElementById('days').innerText = days.toString().padStart(2, '0');
    }

    // Chạy ngay khi load và cập nhật mỗi ngày (hoặc mỗi giờ nếu muốn)
    calculateTimeTogether();

    // 4. Xử lý Form Gửi Lời Chúc (Chặn reload trang mặc định)
    const wishForm = document.getElementById('wish-form');
    wishForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('guest-name').value;
        alert(`Cảm ơn ${name} đã gửi lời chúc tốt đẹp nhất đến chúng mình!`);
        wishForm.reset();
    });

});