/* ==========================================================================
   BUBU & DUDU LOVE JOURNEY - MAIN LOGIC
   Thiết kế bởi: Full-stack Senior Developer & UI/UX Designer
   ========================================================================== */

// ==========================================
// 1. CẤU HÌNH THÔNG TIN CỦA CẶP ĐÔI (CÓ THỂ TỰ SỬA Ở ĐÂY)
// ==========================================
const COUPLE_CONFIG = {
    // Ngày bắt đầu yêu nhau (Định dạng: Năm/Tháng/Ngày Giờ:Phút:Giây)
    startDate: "2025-12-29T00:00:00", 
    
    // Tên của hai bạn
    boyName: "Gấu Bố",
    girlName: "Gấu Mẹ",
    
    // Bạn có thể thay đổi các câu thoại khi chọc Bubu ở đây
    bubuQuotes: [
        "Bubu dỗi rồi nhé! Phải mua trà sữa trân châu đường đen cho Bubu ngay! 🧋",
        "Bubu chỉ thích ăn trúc và ôm Dudu ngủ thôi... 🐼",
        "Hôm nay Dudu chọc Bubu hơi bị nhiều rồi đấy nhé! Phạt ôm Bubu 10 cái! 💕",
        "Dudu ngoan xinh yêu của Bubu đi đâu rồi? Mau về dỗ tớ đi! 🥺",
        "Trà sữa ngọt thế nào cũng không ngọt bằng nụ cười của Dudu! 🌸",
        "Hứ! Bubu giận rồi! Nhưng nếu được ăn bánh ngọt thì sẽ xem xét tha lỗi... 🍰",
        "Dudu ơi, tớ đói bụng quá hà... Đi ăn lẩu với tớ đi! 🍲"
    ],

    // Bạn có thể thay đổi các câu thoại khi chọc Dudu ở đây
    duduQuotes: [
        "Bubu đừng dỗi nữa mà, Dudu mua trà sữa trân châu siêu to khổng lồ về rồi nè! 🥤",
        "Dudu làm trò hề cho Bubu xem nhé, cười lên cái coi nào gấu béo ơi! 🧸",
        "Dudu hứa sẽ thương Bubu, chiều Bubu và mua trà sữa cho Bubu trọn đời! ❤️",
        "Bubu ơi, Dudu yêu Bubu nhiều nhất vũ trụ luôn á! 🌌",
        "Mỗi lần Bubu giận, tim Dudu đập nhanh gấp đôi bình thường luôn đó! 💓",
        "Bubu ngoan ngoan nha, Dudu lúc nào cũng ở đây bảo vệ Bubu mà! 🛡️",
        "Ai dám làm Bubu của tớ dỗi? Để Dudu đi xử lý người đó! ⚔️"
    ],

    // Danh sách bài hát cho trình phát nhạc (Dạng URL file âm thanh .mp3 online hoặc local)
    playlist: [
        {
            title: "Bubu-Dudu",
            url: "Bubu-Dudu.mp3"
        },
        {
            title: "Cute Lofi Cafe Beat 🧋",
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
        },
        {
            title: "Happy Sweet Guitar 🎸",
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
        },
        {
            title: "Romantic Piano Lofi 🎹",
            url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
        }
    ],

    // Lời nhắn chữa lành ngẫu nhiên từ ly trà sữa thần kỳ
    healingMessages: [
        "Bubu gửi cho cậu một cái ôm siêu to khổng lồ từ xa! 🤗 Cố lên nhé!",
        "Dudu nhắn nhủ: Hôm nay cậu đã vất vả nhiều rồi. Hãy tự thưởng cho mình một ly trà sữa thật ngon nha! 🧋",
        "Bubu bảo: Đừng lo lắng hay suy nghĩ nhiều nhé, mọi chuyện rồi sẽ ổn thôi, vì luôn có tớ ở bên cạnh cậu! 🌸",
        "Dudu tặng bạn một bông hoa điểm 10 vì sự chăm chỉ và dễ thương ngày hôm nay! 🌹",
        "Hít một hơi thật sâu và cười lên nào! Khi cậu cười là cả thế giới bừng sáng đấy! 😊",
        "Dudu bảo: Hôm nay thời tiết siêu đẹp, rất thích hợp để gửi một lời yêu thương đến người ấy! 💕",
        "Bubu nói nhỏ: Tớ vừa ước một điều ước, đó là cậu luôn được vui vẻ và hạnh phúc mỗi ngày! ✨",
        "Dù ngoài kia có bão giông thế nào, về nhà vẫn luôn có Bubu và Dudu chờ cậu ôm ôm nha! 🧸🐼"
    ],

    // Album khoảnh khắc ngọt ngào của Bubu & Dudu (Đã cập nhật các link GIF chất lượng cao)
    moments: [
        {
            id: 1,
            img: "https://media1.tenor.com/m/9bn_EpSg5KoAAAAC/happy.gif",
            caption: "Cùng nhau chào ngày mới cực kỳ vui vẻ! ☀️",
            likes: 120
        },
        {
            id: 2,
            img: "https://media1.tenor.com/m/al3m976py4QAAAAC/dudu-bubu-cute-kiss.gif",
            caption: "Một nụ hôn ngọt ngào bất ngờ dành cho người thương 💋",
            likes: 185
        },
        {
            id: 3,
            img: "https://media1.tenor.com/m/9Ptzjyi5Q4sAAAAC/bubu-hold-dudu-dudu-cooking.gif",
            caption: "Bubu ôm chặt cứng Dudu khi đang nấu ăn nè 🍳",
            likes: 154
        },
        {
            id: 4,
            img: "https://media1.tenor.com/m/yZZoDKXhRWYAAAAC/dudu-scared-bubu-dudu-kiss.gif",
            caption: "Hôn má chúc ngủ ngon thật là dịu dàng 🥰",
            likes: 199
        },
        {
            id: 5,
            img: "https://media1.tenor.com/m/TnlK4TSqd-wAAAAC/dudu-bike-new-dudu.gif",
            caption: "Dudu đèo Bubu đi trốn trên chiếc xe đạp nhỏ 🚲",
            likes: 210
        },
        {
            id: 6,
            img: "https://media1.tenor.com/m/JsXaXYbU7UoAAAAC/bubu-dudu.gif",
            caption: "Cùng ôm ôm và ngủ nướng ngày chủ nhật 😴",
            likes: 276
        }
    ]
};

// ==========================================
// 2. KHỞI TẠO CÁC BIẾN & THÀNH PHẦN TOÀN CỤC
// ==========================================
let currentTrackIndex = 0;
let isPlaying = false;
let audioContext = null; // Dùng cho hiệu ứng âm thanh cute khi chọc gấu

const bgAudio = document.getElementById("bgAudio");
const playBtn = document.getElementById("playBtn");
const progressBar = document.getElementById("progressBar");
const songTitle = document.getElementById("songTitle");
const volumeSlider = document.getElementById("volumeSlider");
const leftWheel = document.getElementById("leftWheel");
const rightWheel = document.getElementById("rightWheel");

// ==========================================
// 3. THIẾT LẬP KHI TRANG TẢI XONG (DOM CONTENT LOADED)
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    // 1. Cập nhật tên của cặp đôi từ cấu hình
    document.getElementById("boyName").textContent = COUPLE_CONFIG.boyName;
    document.getElementById("girlName").textContent = COUPLE_CONFIG.girlName;

    // 2. Khởi chạy đếm ngày yêu nhau
    updateLoveCounter();
    setInterval(updateLoveCounter, 1000);

    // 3. Khởi tạo album ảnh
    renderGallery();

    // 4. Tạo hiệu ứng tim rơi ngẫu nhiên trên nền
    createBackgroundHearts();

    // 5. Khởi tạo trình phát nhạc
    initMusicPlayer();

    // Lắng nghe sự kiện để cập nhật thanh tiến trình nhạc
    bgAudio.addEventListener("timeupdate", updateMusicProgress);
    bgAudio.addEventListener("ended", nextSong);
});

// ==========================================
// 4. LOGIC ĐẾM NGÀY YÊU NHAU (LOVE COUNTER)
// ==========================================
function updateLoveCounter() {
    const startDate = new Date(COUPLE_CONFIG.startDate);
    const now = new Date();
    
    // Tính toán tổng số ngày chênh lệch đơn thuần
    const timeDifference = now - startDate;
    const totalDays = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    
    // Hiển thị số ngày yêu chính
    document.getElementById("daysNumber").textContent = totalDays;

    // Tính toán chi tiết: Năm, Tháng, Ngày, Giờ, Phút, Giây
    let years = now.getFullYear() - startDate.getFullYear();
    let months = now.getMonth() - startDate.getMonth();
    let days = now.getDate() - startDate.getDate();
    let hours = now.getHours() - startDate.getHours();
    let minutes = now.getMinutes() - startDate.getMinutes();
    let seconds = now.getSeconds() - startDate.getSeconds();

    // Chuẩn hóa thời gian khi có số âm
    if (seconds < 0) {
        minutes--;
        seconds += 60;
    }
    if (minutes < 0) {
        hours--;
        minutes += 60;
    }
    if (hours < 0) {
        days--;
        hours += 24;
    }
    if (days < 0) {
        // Lấy số ngày của tháng trước đó
        const prevMonthDate = new Date(now.getFullYear(), now.getMonth(), 0);
        months--;
        days += prevMonthDate.getDate();
    }
    if (months < 0) {
        years--;
        months += 12;
    }

    // Cập nhật lên giao diện (định dạng thêm số 0 ở trước nếu < 10)
    document.getElementById("yearsNum").textContent = years < 10 ? "0" + years : years;
    document.getElementById("monthsNum").textContent = months < 10 ? "0" + months : months;
    document.getElementById("daysNum").textContent = days < 10 ? "0" + days : days;
    document.getElementById("hoursNum").textContent = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutesNum").textContent = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("secondsNum").textContent = seconds < 10 ? "0" + seconds : seconds;
}

// ==========================================
// 5. TƯƠNG TÁC CHỌC NHÂN VẬT (POKE INTERACTION)
// ==========================================
// Khởi tạo AudioContext khi người dùng tương tác lần đầu
function initAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

// Hàm tạo âm thanh bíp cute bằng Code (Web Audio API) để không bị phụ thuộc file âm thanh ngoài
function playCutePokeSound() {
    try {
        initAudioContext();
        if (!audioContext) return;

        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();

        osc.connect(gain);
        gain.connect(audioContext.destination);

        // Tạo tiếng chíp chíp cao tần siêu đáng yêu
        osc.type = "sine";
        osc.frequency.setValueAtTime(600, audioContext.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.15);

        gain.gain.setValueAtTime(0.15, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);

        osc.start();
        osc.stop(audioContext.currentTime + 0.16);
    } catch (e) {
        console.log("Audio API not supported or user interaction required:", e);
    }
}

let bubuTimeout, duduTimeout;

function pokeCharacter(charName) {
    // 1. Phát âm thanh dễ thương
    playCutePokeSound();

    // 2. Tạo hiệu ứng rung lắc (wiggle) của Avatar gấu
    const avatarImg = document.getElementById(charName === "bubu" ? "bubuImg" : "duduImg");
    avatarImg.classList.add("wiggle");
    setTimeout(() => {
        avatarImg.classList.remove("wiggle");
    }, 500);

    // 3. Hiển thị bong bóng thoại lời thả thính ngẫu nhiên
    const bubble = document.getElementById(charName === "bubu" ? "bubuBubble" : "duduBubble");
    const quotesList = charName === "bubu" ? COUPLE_CONFIG.bubuQuotes : COUPLE_CONFIG.duduQuotes;
    const randomQuote = quotesList[Math.floor(Math.random() * quotesList.length)];

    bubble.innerHTML = `<strong>${charName === 'bubu' ? 'Bubu 🐼' : 'Dudu 🧸'}:</strong> ${randomQuote}`;
    bubble.classList.add("show");

    // Xóa các hiệu ứng tắt bong bóng cũ để không bị chồng chéo
    if (charName === "bubu") {
        clearTimeout(bubuTimeout);
        bubuTimeout = setTimeout(() => bubble.classList.remove("show"), 4000);
    } else {
        clearTimeout(duduTimeout);
        duduTimeout = setTimeout(() => bubble.classList.remove("show"), 4000);
    }

    // 4. Tạo hiệu ứng một vài trái tim nhỏ bay lên tại vị trí nút chọc
    const event = window.event;
    if (event) {
        createHeartBurst(event.clientX, event.clientY, 5);
    }
}

// ==========================================
// 6. ALBUM KHOẢNH KHẮC & THẢ TIM (GALLERY & LIKE)
// ==========================================
function renderGallery() {
    const galleryGrid = document.getElementById("galleryGrid");
    galleryGrid.innerHTML = "";

    COUPLE_CONFIG.moments.forEach(moment => {
        const card = document.createElement("div");
        card.className = "gallery-card glass-card";
        card.innerHTML = `
            <div class="gallery-img-wrapper">
                <img src="${moment.img}" alt="${moment.caption}" class="gallery-img" loading="lazy">
            </div>
            <div class="gallery-info">
                <span class="gallery-caption">${moment.caption}</span>
                <button class="gallery-like-btn" onclick="likePhoto(event, ${moment.id})">
                    <i class="fa-solid fa-heart"></i> <span id="like-count-${moment.id}">${moment.likes}</span>
                </button>
            </div>
        `;
        galleryGrid.appendChild(card);
    });
}

function likePhoto(e, id) {
    e.preventDefault();
    
    // Tìm moment và tăng số lượng tim
    const moment = COUPLE_CONFIG.moments.find(m => m.id === id);
    if (moment) {
        moment.likes++;
        document.getElementById(`like-count-${id}`).textContent = moment.likes;
        
        // Phát tiếng bíp nhỏ
        playCutePokeSound();

        // Lấy tọa độ nút bấm để tạo hiệu ứng tim bay bùng nổ
        const rect = e.currentTarget.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Tạo 15 trái tim bay bùng nổ
        createHeartBurst(centerX, centerY, 15);
    }
}

// ==========================================
// 7. HIỆU ỨNG TIM BAY BÙNG NỔ (HEART PARTICLE EXPLOSION)
// ==========================================
function createHeartBurst(x, y, count) {
    const heartSymbols = ["❤️", "💖", "💝", "💕", "🌸", "💗"];
    
    for (let i = 0; i < count; i++) {
        const heart = document.createElement("div");
        heart.className = "heart-particle";
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
        
        // Đặt vị trí xuất hiện ban đầu tại tâm click
        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;
        
        // Tạo các thuộc tính bay ngẫu nhiên bằng biến CSS
        const angle = Math.random() * Math.PI * 2; // Góc bay ngẫu nhiên
        const velocity = 50 + Math.random() * 120; // Tốc độ bay
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity - 30; // Hơi bay hướng lên trên
        const rot = Math.random() * 360; // Góc xoay ngẫu nhiên
        
        heart.style.setProperty("--dx", `${dx}px`);
        heart.style.setProperty("--dy", `${dy}px`);
        heart.style.setProperty("--rot", `${rot}deg`);
        
        // Kích thước ngẫu nhiên
        const size = 15 + Math.random() * 20;
        heart.style.fontSize = `${size}px`;
        
        document.body.appendChild(heart);
        
        // Xóa tim khỏi DOM sau khi hoàn tất hiệu ứng bay (800ms)
        setTimeout(() => {
            heart.remove();
        }, 800);
    }
}

// ==========================================
// 8. HIỆU ỨNG TIM NỀN BAY LÊN (BACKGROUND HEARTS)
// ==========================================
function createBackgroundHearts() {
    const container = document.getElementById("heartBgContainer");
    const heartSymbols = ["❤️", "💖", "💝", "💕", "💗"];
    const maxBackgroundHearts = 25; // Giới hạn số tim nền để tối ưu hiệu năng

    function spawnHeart() {
        if (container.childElementCount >= maxBackgroundHearts) {
            return;
        }

        const heart = document.createElement("div");
        heart.className = "bg-heart-item";
        heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

        // Đặt vị trí ngang ngẫu nhiên
        heart.style.left = `${Math.random() * 100}%`;
        
        // Đặt kích thước ngẫu nhiên
        const size = 10 + Math.random() * 20;
        heart.style.fontSize = `${size}px`;

        // Thời gian chạy animation ngẫu nhiên
        const duration = 6 + Math.random() * 8;
        heart.style.animationDuration = `${duration}s`;

        // Độ mờ ngẫu nhiên
        heart.style.opacity = 0.15 + Math.random() * 0.3;

        container.appendChild(heart);

        // Tự động xóa tim khi chạy hết animation
        setTimeout(() => {
            heart.remove();
        }, duration * 1000);
    }

    // Tạo tim ban đầu
    for (let i = 0; i < 10; i++) {
        setTimeout(spawnHeart, Math.random() * 5000);
    }

    // Tự động tạo tim mới mỗi 1.5 giây
    setInterval(spawnHeart, 1500);
}

// ==========================================
// 9. GÓC TƯƠNG TÁC MINI - TRÀ SỮA THẦN KỲ
// ==========================================
let isGettingMessage = false;

function getMagicMessage() {
    if (isGettingMessage) return;
    isGettingMessage = true;

    // 1. Phát âm thanh cute
    playCutePokeSound();

    // 2. Tạo hiệu ứng tim bay từ ly trà sữa
    const bubbleTeaWrapper = document.querySelector(".bubble-tea-wrapper");
    const rect = bubbleTeaWrapper.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    createHeartBurst(centerX, centerY, 8);

    // Thêm class hoạt cảnh đập nhẹ cho ly trà sữa
    bubbleTeaWrapper.style.transform = "scale(0.85) rotate(-10deg)";
    
    setTimeout(() => {
        bubbleTeaWrapper.style.transform = "";
    }, 200);

    // 3. Chọn ngẫu nhiên lời nhắn và nhân vật gửi
    const messages = COUPLE_CONFIG.healingMessages;
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    
    // Đổi ngẫu nhiên người gửi
    const authors = [
        "Bubu gửi tặng cậu: 🐼💖",
        "Dudu gửi tặng cậu: 🧸💙",
        "Cả Bubu và Dudu chúc bạn: 🐾💕"
    ];
    const randomAuthor = authors[Math.floor(Math.random() * authors.length)];

    // 4. Hiển thị thông điệp với hiệu ứng
    const messageCard = document.getElementById("messageCardWrapper");
    const authorEl = document.getElementById("messageAuthor");
    const textEl = document.getElementById("messageText");

    // Thêm hiệu ứng lắc card thư và đổi text
    messageCard.classList.remove("reveal");
    
    // Kích hoạt lại animation sau 50ms
    setTimeout(() => {
        authorEl.innerHTML = randomAuthor;
        textEl.textContent = `"${randomMsg}"`;
        messageCard.classList.add("reveal");
        isGettingMessage = false;
    }, 50);
}

// ==========================================
// 10. TRÌNH PHÁT NHẠC NỀN CASSETTE (MUSIC PLAYER)
// ==========================================
function initMusicPlayer() {
    // Nạp bài hát đầu tiên
    loadTrack(currentTrackIndex);
    // Thiết lập âm lượng mặc định 50%
    bgAudio.volume = 0.5;
}

function loadTrack(index) {
    const track = COUPLE_CONFIG.playlist[index];
    bgAudio.src = track.url;
    songTitle.textContent = track.title;
    
    // Nếu nhạc đang chạy, nạp xong sẽ tự động phát tiếp
    if (isPlaying) {
        bgAudio.play().catch(e => {
            console.log("Auto-play blocked by browser. User must click play.", e);
            setPlayState(false);
        });
    }
}

function togglePlay() {
    // Đồng thời kích hoạt âm thanh bíp cute
    playCutePokeSound();

    if (isPlaying) {
        bgAudio.pause();
        setPlayState(false);
    } else {
        bgAudio.play().then(() => {
            setPlayState(true);
        }).catch(e => {
            console.log("Error playing audio: ", e);
            alert("Trình duyệt chặn tự động phát nhạc. Vui lòng bấm lại nút Play nha! 🎧");
        });
    }
}

function setPlayState(play) {
    isPlaying = play;
    if (play) {
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        leftWheel.classList.add("spinning");
        rightWheel.classList.add("spinning");
    } else {
        playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
        leftWheel.classList.remove("spinning");
        rightWheel.classList.remove("spinning");
    }
}

function nextSong() {
    currentTrackIndex = (currentTrackIndex + 1) % COUPLE_CONFIG.playlist.length;
    // Bật trạng thái đang phát trước để tự nạp là tự chạy
    isPlaying = true; 
    setPlayState(true);
    loadTrack(currentTrackIndex);
}

function prevSong() {
    currentTrackIndex = (currentTrackIndex - 1 + COUPLE_CONFIG.playlist.length) % COUPLE_CONFIG.playlist.length;
    isPlaying = true;
    setPlayState(true);
    loadTrack(currentTrackIndex);
}

function updateMusicProgress() {
    if (bgAudio.duration) {
        const progressPercent = (bgAudio.currentTime / bgAudio.duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
    }
}

function setProgress(e) {
    const width = e.currentTarget.clientWidth;
    const clickX = e.offsetX;
    const duration = bgAudio.duration;

    if (duration) {
        bgAudio.currentTime = (clickX / width) * duration;
    }
}

function changeVolume(value) {
    bgAudio.volume = value;
}

// Đóng mở giao diện cassette music player
function togglePlayerCollapse() {
    const player = document.getElementById("musicPlayer");
    player.classList.toggle("expanded");
    
    // Phát âm thanh bíp nhỏ khi click đóng mở
    playCutePokeSound();
}
