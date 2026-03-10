// 카드에 마우스 이벤트 추가
const card = document.querySelector('.card');
const contactItems = document.querySelectorAll('.contact-item');

// 카드 클릭 효과
card.addEventListener('click', function() {
    this.style.animation = 'none';
    setTimeout(() => {
        this.style.animation = '';
    }, 10);
});

// 연락처 항목 복사 기능
contactItems.forEach(item => {
    item.style.cursor = 'pointer';
    
    item.addEventListener('click', function(e) {
        e.preventDefault();
        
        const link = this.querySelector('a');
        const text = link.textContent;
        
        // 클립보드에 복사
        navigator.clipboard.writeText(text).then(() => {
            // 피드백 제공
            const originalText = text;
            const copied = this.textContent;
            
            const feedback = document.createElement('span');
            feedback.textContent = '복사됨!';
            feedback.style.position = 'fixed';
            feedback.style.top = '20px';
            feedback.style.left = '50%';
            feedback.style.transform = 'translateX(-50%)';
            feedback.style.background = '#667eea';
            feedback.style.color = 'white';
            feedback.style.padding = '10px 20px';
            feedback.style.borderRadius = '5px';
            feedback.style.zIndex = '1000';
            feedback.style.animation = 'fadeInOut 2s ease-in-out';
            
            document.body.appendChild(feedback);
            
            setTimeout(() => {
                feedback.remove();
            }, 2000);
        });
    });
});

// CSS 애니메이션 추가
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInOut {
        0% {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px);
        }
        10% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        90% {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        100% {
            opacity: 0;
            transform: translateX(-50%) translateY(-10px);
        }
    }
`;
document.head.appendChild(style);

// 페이지 로드 완료 후 실행
document.addEventListener('DOMContentLoaded', function() {
    console.log('웹 명함 준비 완료!');
});

// 키보드 단축키 추가
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + E: 이메일로 이동
    if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault();
        const emailLink = document.querySelector('a[href^="mailto"]');
        if (emailLink) emailLink.click();
    }
    
    // Ctrl/Cmd + P: 전화
    if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        const phoneLink = document.querySelector('a[href^="tel"]');
        if (phoneLink) phoneLink.click();
    }
});
