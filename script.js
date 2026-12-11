// 커스텀 커서
const cursor = document.querySelector('.cursor');
const imgSelected = document.querySelector('.img-selected');

document.addEventListener('DOMContentLoaded', function() {
    // 마우스 이동 시 커서 위치 업데이트
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // img-selected 영역에 마우스가 들어올 때
    imgSelected.addEventListener('mouseenter', () => {
        cursor.style.display = 'flex';
        cursor.innerHTML = 'GET INTO<br>DETAIL';
        cursor.classList.add('expanded');
    });

    // img-selected 영역에서 마우스가 나갈 때
    imgSelected.addEventListener('mouseleave', () => {
        cursor.classList.remove('expanded');
    });
});


// 서울 시간
function updateSeoulTime() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    document.querySelector('.hours').textContent = hours;
    document.querySelector('.minutes').textContent = minutes;
    document.querySelector('.seconds').textContent = seconds;
}

// 1초마다 updateSeoulTime 함수 호출
setInterval(updateSeoulTime, 1000);

// 페이지 로드 시 즉시 시간 표시
updateSeoulTime();


// 페이지 로드 완료 후 실행
window.onload = function() {

    // 서울 시간 초기화 및 업데이트
    updateSeoulTime();
    setInterval(updateSeoulTime, 1000);
};


// Quick Scroll 기능 구현
document.addEventListener('DOMContentLoaded', function() {
    // Quick Scroll 기능 구현
    const scrollText = document.querySelector('.scroll-text');
    
    if (scrollText) {
        scrollText.addEventListener('click', function() {
            // 부드러운 스크롤 효과로 페이지 최상단으로 이동
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});


// works detail 페이지 네비게이션
// AI WORKS와 WORKS는 각자 안에서만 이전/다음으로 이동합니다.
// 새 작업을 올리면 TOTAL_WORKS를 늘리고, AI 작업이면 AI_WORKS에 번호를 추가하세요.
const TOTAL_WORKS = 46;
const AI_WORKS = [40, 41, 42, 43, 44, 45, 46];
// 숨긴 작업: 목록과 PREV/NEXT에서 빠집니다. 다시 보이게 하려면 번호를 지우고, css/roundot.css의 '숨긴 작업'에서도 지우세요.
const HIDDEN_WORKS = [35]; // 35: Jung Key - 빠져버렸어 (Feat. 수안 of 퍼플키스) MV

document.addEventListener('DOMContentLoaded', function() {
    const prevButton = document.getElementById('prev-button-text');
    const nextButton = document.getElementById('next-button-text');

    if (prevButton && nextButton) {
        // URL에서 현재 페이지 번호 추출
        const currentPageNumber = parseInt(window.location.pathname.match(/(\d+)/)?.[1]) || 1;

        // 같은 카테고리의 작업 번호 (오름차순)
        const allWorks = Array.from({ length: TOTAL_WORKS }, (_, i) => i + 1);
        const group = (AI_WORKS.includes(currentPageNumber)
            ? AI_WORKS.slice().sort((a, b) => a - b)
            : allWorks.filter(n => !AI_WORKS.includes(n)))
            .filter(n => !HIDDEN_WORKS.includes(n) || n === currentPageNumber);
        const index = group.indexOf(currentPageNumber);
        const newer = index >= 0 && index < group.length - 1 ? group[index + 1] : null; // PREV: 더 최신 작업
        const older = index > 0 ? group[index - 1] : null;                              // NEXT: 더 이전 작업

        function setState(button, target) {
            button.disabled = !target;
            button.style.opacity = target ? '1' : '0.2';
            button.style.cursor = target ? 'pointer' : 'default';
        }
        setState(prevButton, newer);
        setState(nextButton, older);

        nextButton.addEventListener('click', () => {
            if (older) window.location.href = `${older}.html`;
        });
        prevButton.addEventListener('click', () => {
            if (newer) window.location.href = `${newer}.html`;
        });
    }
});


// 썸네일 GIF 불러오기
// 페이지가 다 뜬 뒤, 화면에 보이거나 곧 보일 카드의 GIF부터 미리 받아둡니다.
// 마우스가 없는 기기(휴대폰 등)에서는 GIF가 보이지 않으므로 받지 않습니다.
(function () {
    function load(img) {
        if (img && img.dataset.src && !img.getAttribute('src')) img.src = img.dataset.src;
    }
    function start() {
        var hoverable = window.matchMedia && window.matchMedia('(hover: hover)').matches;
        var items = document.querySelectorAll('.project-item');
        if (!hoverable || !items.length) return;
        var gifOf = function (item) { return item.querySelector('.project-video img[data-src]'); };
        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (e.isIntersecting) { load(gifOf(e.target)); io.unobserve(e.target); }
                });
            }, { rootMargin: '1000px 0px' });
            items.forEach(function (item) { io.observe(item); });
        } else {
            items.forEach(function (item) { load(gifOf(item)); });
        }
        // 미리 받지 못한 카드는 마우스를 올리는 순간 받기
        items.forEach(function (item) {
            item.addEventListener('mouseenter', function () { load(gifOf(item)); });
        });
    }
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start);
})();
