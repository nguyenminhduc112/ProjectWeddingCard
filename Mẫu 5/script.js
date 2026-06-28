document.addEventListener("DOMContentLoaded", () => {
    // 1. CHỨC NĂNG MỞ THIỆP & PHÁT NHẠC TỰ ĐỘNG
    const openBtn = document.getElementById("openBtn");
    const cover = document.getElementById("cover");
    const mainContent = document.getElementById("main-content");
    const bgMusic = document.getElementById("bg-music");
    const musicToggle = document.getElementById("music-toggle");
    const musicIcon = musicToggle.querySelector("i");

    openBtn.addEventListener("click", () => {
        // Trượt cover lên và hiện nội dung
        mainContent.classList.remove("hidden");
        cover.classList.add("slide-up");
        
        // Hiện nút nhạc
        musicToggle.classList.remove("hidden");

        // Phát nhạc (Trình duyệt yêu cầu user tương tác mới cho auto-play)
        bgMusic.play().catch(error => console.log("Trình duyệt chặn tự động phát nhạc."));

        setTimeout(() => { cover.style.display = "none"; }, 1200);
    });

    // Bật/tắt nhạc khi click vào nút đĩa CD
    musicToggle.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play();
            musicIcon.classList.remove("fa-spin-paused");
        } else {
            bgMusic.pause();
            musicIcon.classList.add("fa-spin-paused");
        }
    });

    // 2. CHỨC NĂNG ĐẾM NGƯỢC THỜI GIAN
    const weddingDate = new Date("May 24, 2026 11:30:00").getTime();

    const timer = setInterval(() => {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            clearInterval(timer);
            document.getElementById("countdown").innerHTML = "<h3>Đám cưới đang diễn ra!</h3>";
            return;
        }

        document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
        document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000);
    }, 1000);

    // 3. HIỆU ỨNG XUẤT HIỆN KHI CUỘN TRANG (INTERSECTION OBSERVER)
    const reveals = document.querySelectorAll(".reveal");
    const revealOptions = { threshold: 0.15 }; // Hiện khi cuộn tới 15% phần tử

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target); // Chạy 1 lần rồi thôi
            }
        });
    }, revealOptions);

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    // 4. CHỨC NĂNG MODAL MỪNG CƯỚI (QR CODE)
    const modal = document.getElementById("gift-modal");
    const btnOpenModal = document.getElementById("open-gift-modal");
    const btnCloseModal = document.querySelector(".close-modal");

    btnOpenModal.addEventListener("click", () => { modal.classList.add("show"); });
    btnCloseModal.addEventListener("click", () => { modal.classList.remove("show"); });
    window.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("show");
    });
});
document.addEventListener("DOMContentLoaded", () => {
    
    // --- LẤY CÁC THÀNH PHẦN THAO TÁC DOM ---
    const wishForm = document.getElementById("wish-form");
    const wishesWall = document.getElementById("wishes-wall");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    // 1. XỬ LÝ GỬI LỜI CHÚC TRÊN MÀN HÌNH TẠI CHỖ (REAL-TIME EFFECT)
    if (wishForm) {
        wishForm.addEventListener("submit", (e) => {
            e.preventDefault(); // Ngăn trang reload

            // Lấy dữ liệu người dùng nhập vào
            const name = document.getElementById("wish-name").value.trim();
            const relation = document.getElementById("wish-relation").value;
            const message = document.getElementById("wish-message").value.trim();

            if (!name || !message) return;

            // Khởi tạo thẻ lời chúc mới chuẩn thiết kế cấu trúc
            const newCard = document.createElement("div");
            newCard.className = "wish-card animate-in"; // Thêm class animation động

            newCard.innerHTML = `
                <div class="wish-header">
                    <span class="wish-author">${escapeHTML(name)}</span>
                    <span class="wish-tag">${relation}</span>
                </div>
                <p class="wish-text">${escapeHTML(message)}</p>
                <span class="wish-time">Vừa xong</span>
            `;

            // Đưa lời chúc mới lên vị trí đầu tiên của Bức tường (Prepend)
            wishesWall.insertBefore(newCard, wishesWall.firstChild);

            // Làm sạch Form và đẩy cuộn lên đầu bức tường
            wishForm.reset();
            document.querySelector(".wishes-wall-wrapper").scrollTop = 0;
        });
    }

    // Hàm chống tiêm nhiễm mã độc (XSS) khi khách nhập văn bản bừa bãi
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }


    // 2. LOGIC CHUYỂN TÁP NHÀ TRAI / NHÀ GÁI TRONG HỘP MỪNG CƯỚI
    tabButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            // Gỡ hoạt động ở các tab cũ
            tabButtons.forEach(b => b.classList.remove("active"));
            tabContents.forEach(c => c.classList.remove("active"));

            // Kích hoạt tab được bấm trúng
            btn.classList.add("active");
            const targetId = btn.getAttribute("data-tab");
            document.getElementById(targetId).classList.add("active");
        });
    });
});

// 3. HÀM CHỨC NĂNG SAO CHÉP NHANH SỐ TÀI KHOẢN (CLIPBOARD API)
function copyAccount(elementId, buttonElement) {
    const textToCopy = document.getElementById(elementId).innerText;

    navigator.clipboard.writeText(textToCopy).then(() => {
        // Thay đổi UI nút tạm thời để báo thành công cho khách biết
        const originalContent = buttonElement.innerHTML;
        buttonElement.innerHTML = `<i class="fas fa-check"></i> Đã chép!`;
        buttonElement.style.color = "#4a6c52";
        buttonElement.style.fontWeight = "bold";

        // Trả về trạng thái nút ban đầu sau 2 giây
        setTimeout(() => {
            buttonElement.innerHTML = originalContent;
            buttonElement.style.color = "";
            buttonElement.style.fontWeight = "";
        }, 2000);
    }).catch(err => {
        console.error("Lỗi khi sao chép số tài khoản: ", err);
    });
}