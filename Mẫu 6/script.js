document.addEventListener("DOMContentLoaded", () => {

    // --- 1. HIỆU ỨNG RÚT PHONG BÌ & MỞ WEB ---
    const envelope = document.getElementById("envelope");
    const openBtn = document.getElementById("open-btn");
    const envelopeScreen = document.getElementById("envelope-screen");
    const mainContent = document.getElementById("main-content");
    const bgMusic = document.getElementById("bg-music");
    const musicToggle = document.getElementById("music-toggle");

    if (openBtn) {
        openBtn.addEventListener("click", () => {
            // Bước 1: Kích hoạt hiệu ứng mở nắp sáp và rút thư lên trong CSS
            envelope.classList.add("is-open");

            // Bước 2: Fade-out màn hình chờ để mở giao diện web chính sau 1.2s
            setTimeout(() => {
                envelopeScreen.style.opacity = "0";
                envelopeScreen.style.visibility = "hidden";
                mainContent.classList.remove("hidden");

                // Kích hoạt thanh điều khiển nhạc & tự động phát audio
                if (musicToggle) {
                    musicToggle.classList.remove("hidden");
                    bgMusic.play().catch(err => console.log("Hệ thống chặn tự động phát nhạc: yêu cầu tương tác."));
                }
            }, 1200);

            // Bước 3: Gỡ hoàn toàn màn hình chờ khỏi hệ thống DOM
            setTimeout(() => {
                envelopeScreen.remove();
            }, 2300);
        });
    }

    // --- 2. LOGIC ĐIỀU KHIỂN AUDIO NHẠC NỀN ---
    if (musicToggle) {
        musicToggle.addEventListener("click", () => {
            if (bgMusic.paused) {
                bgMusic.play();
                musicToggle.classList.remove("paused");
            } else {
                bgMusic.pause();
                musicToggle.classList.add("paused");
            }
        });
    }

    // --- 3. HIỆU ỨNG XUẤT HIỆN KHI LƯỚT CUỘN (SCROLL REVEAL) ---
    // Sử dụng IntersectionObserver cao cấp tối ưu hóa bộ nhớ RAM
    const revealElements = document.querySelectorAll('.reveal');
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Chỉ tạo hiệu ứng chuyển động một lần
            }
        });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.12 });

    revealElements.forEach(el => scrollObserver.observe(el));

    // --- 4. BỘ ĐẾM THỜI GIAN NGÀY CƯỚI (COUNTDOWN) ---
    // Sửa lại ngày tháng ở dòng dưới đây (Định dạng: Tháng Ngày, Năm Giờ:Phút:Giây)
    const targetDate = new Date("December 20, 2026 11:00:00").getTime();

    const countdownContainer = document.getElementById("countdown");
    if (countdownContainer) {
        const timerInterval = setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;

            if (distance < 0) {
                clearInterval(timerInterval);
                countdownContainer.innerHTML = "<h3 style='color: var(--primary); font-family: var(--font-heading); font-size: 1.8rem; grid-column: 1 / -1;'>Lễ cưới đang diễn ra!</h3>";
                return;
            }
            document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
            document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
            document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
            document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');
        }, 1000);
    }

    // --- 5. ĐÓNG MỞ MODAL & CHUYỂN TAB HỘP QUÀ ---
    const giftModal = document.getElementById("gift-modal");
    const btnOpenGift = document.getElementById("open-gift-modal");
    const btnCloseGift = document.getElementById("close-gift-modal");
    const tabBtns = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    if (btnOpenGift && giftModal) {
        btnOpenGift.addEventListener("click", () => giftModal.classList.add("active"));
        btnCloseGift.addEventListener("click", () => giftModal.classList.remove("active"));
        giftModal.addEventListener("click", (e) => {
            if (e.target === giftModal) giftModal.classList.remove("active");
        });
    }

    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(btn.getAttribute("data-target")).classList.add("active");
        });
    });

    // --- 6. XỬ LÝ SỰ KIỆN FORM LỜI CHÚC (REAL-TIME UPDATE) ---
    const wishForm = document.getElementById("wish-form");
    const wishesWall = document.getElementById("wishes-wall");

    if (wishForm) {
        wishForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("wish-name").value.trim();
            const relation = document.getElementById("wish-relation").value;
            const message = document.getElementById("wish-message").value.trim();

            if (!name || !message) return;

            // Đóng gói cấu trúc thẻ nội dung
            const cardHTML = `
                <div class="wish-card">
                    <div class="wish-header">
                        <strong>${escapeInput(name)}</strong> <span class="badge">${relation}</span>
                    </div>
                    <p>${escapeInput(message)}</p>
                </div>
            `;

            // Đẩy lời chúc mới lên vị trí đầu tiên của bảng hiển thị
            wishesWall.insertAdjacentHTML('afterbegin', cardHTML);

            // Xóa dữ liệu cũ trong input form và tự động cuộn khung nhìn lên đầu
            wishForm.reset();
            wishesWall.scrollTop = 0;
        });
    }

    // Hàm mã hóa ký tự đặc biệt phòng chống mã độc tấn công XSS dữ liệu đầu vào
    function escapeInput(text) {
        return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
    }
});

// --- 7. HÀM CHỨC NĂNG SAO CHÉP STK NHANH NGOẠI KHỐI ---
window.copySTK = function (elementId, btnElement) {
    const textToCopy = document.getElementById(elementId).innerText;
    navigator.clipboard.writeText(textToCopy).then(() => {
        const originalHTML = btnElement.innerHTML;
        // Đổi giao diện nút thông báo thành công tạm thời trong 2s
        btnElement.innerHTML = `<i class="fas fa-check" style="color:#28a745;"></i> Đã lưu!`;
        setTimeout(() => { btnElement.innerHTML = originalHTML; }, 2000);
    }).catch(err => {
        console.error("Không thể sao chép số tài khoản: ", err);
    });
};
// --- BỘ ĐẾM NGÀY YÊU NHAU ---
// Nhập ngày hai bạn bắt đầu quen/yêu nhau
const startLoveDate = new Date("January 01, 2023 00:00:00").getTime();
const loveDaysEl = document.getElementById("love-days-count");

if (loveDaysEl) {
    const now = new Date().getTime();
    const distanceLove = now - startLoveDate;
    
    // Tính tổng số ngày đã trôi qua
    const daysTogether = Math.floor(distanceLove / (1000 * 60 * 60 * 24));
    
    // Hiệu ứng chạy số từ 0 đến số ngày thực tế
    let startCount = 0;
    const duration = 2000; // Thời gian chạy hiệu ứng (2 giây)
    const increment = Math.ceil(daysTogether / (duration / 16)); // 16ms tương đương ~60fps
    
    const counterInterval = setInterval(() => {
        startCount += increment;
        if (startCount >= daysTogether) {
            startCount = daysTogether;
            clearInterval(counterInterval);
        }
        loveDaysEl.innerText = startCount;
    }, 16);
}

