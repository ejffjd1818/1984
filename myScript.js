/**
 * 1984 INTERACTIVE INTEGRATED ARCHITECTURE
 */

document.addEventListener('DOMContentLoaded', () => {
    const introGate = document.getElementById('intro-gate');
    const mainContent = document.getElementById('main-content');
    const irisGroup = document.getElementById('iris-group');
    const diaryInput = document.getElementById('diary-input');
    const censorOverlay = document.getElementById('censor-overlay');

    // [1] 게이트 스크린 클릭 이벤트 (클릭 후 본문 페이지 출현)
    if (introGate && mainContent) {
        introGate.addEventListener('click', () => {
            // 인트로 가림막 위로 슬라이드 아웃 숨기기
            introGate.classList.add('disappeared');
            
            // 실제 웹페이지 본문 블록 활성화 및 페이드인
            mainContent.classList.remove('content-hidden');
            mainContent.classList.add('content-visible');
            
            // 본문이 나타난 후 스크롤이 가능하도록 기본 body 잠금 해제 
            document.body.style.overflowY = 'auto';
        });
    }

    // [2] 텔레스크린 눈동자 정밀 타원 트래킹 (마우스 감시 모션 - 보정 버전 통합)
    window.addEventListener('mousemove', (e) => {
        if (!irisGroup) return;

        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;

        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        const angle = Math.atan2(deltaY, deltaX);

        // 눈 구조에 맞춘 타원형 경계 범위 고정
        const maxDistanceX = 35; 
        const maxDistanceY = 14; 
        
        const screenHypot = Math.hypot(centerX, centerY);
        const currentDistance = Math.hypot(deltaX, deltaY);
        const ratio = Math.min((currentDistance / screenHypot) * 2, 1);

        const moveX = Math.cos(angle) * maxDistanceX * ratio;
        const moveY = Math.sin(angle) * maxDistanceY * ratio;

        irisGroup.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    // [3] 윈스턴의 일기 검열 시스템 시뮬레이션
    if (diaryInput && censorOverlay) {
        diaryInput.addEventListener('input', () => {
            if (diaryInput.value.length > 5) {
                censorOverlay.style.display = 'block';
            } else {
                censorOverlay.style.display = 'none';
            }
        });
    }

    // [4] 증오의 시간 연타 인터랙션 모듈 (스크립트 내부 DOMContentLoaded 안에 넣어주세요)
    const btnHate = document.getElementById('btn-hate-trigger');
    const telescreenHate = document.getElementById('telescreen-hate');
    const glitchFlash = document.getElementById('glitch-flash');
    const hateProgress = document.getElementById('hate-progress');
    const hateVal = document.getElementById('hate-val');
    const hateTargetText = document.getElementById('hate-target-text');

    let count = 0;
    const maxHate = 10;

    if (btnHate && telescreenHate && glitchFlash) {
        btnHate.addEventListener('click', () => {
            if (count >= maxHate) return; // 이미 충성 완료 시 리턴

            count++;
            
            // 1. 카운터 및 게이지 업데이트
            hateVal.innerText = count;
            hateProgress.style.width = `${(count / maxHate) * 100}%`;

            // 2. 텔레스크린 붉은 플래시 타격 이펙트 트리거
            glitchFlash.classList.remove('flash-active');
            void glitchFlash.offsetWidth; // 브라우저가 애니메이션을 리셋하도록 강제 트리거
            glitchFlash.classList.add('flash-active');

            // 3. 연타 도중 무작위 텍스트 오염 (글리치 텍스트 감성)
            if (count === 3) hateTargetText.innerText = "WAR IS PEACE";
            if (count === 6) hateTargetText.innerText = "FREEDOM IS SLAVERY";

            // 4. 10번 연타 완료 시 - 광기적인 순응 및 강제 복종 상태 돌입
            if (count === maxHate) {
                telescreenHate.classList.add('telescreen-locked');
                telescreenHate.style.backgroundColor = '#ff3333';
                hateTargetText.innerText = "당에 대한 복종 완료";
                hateTargetText.style.color = "#000000";
                
                btnHate.innerText = "시스템에 동화되었습니다.";
                btnHate.style.borderColor = "#555";
                btnHate.style.color = "#555";
                btnHate.disabled = true;
            }
        });
    }
});

// [4] 증오의 시간 광기 시뮬레이션 (전역 함수)
/*function triggerHateState(buttonElement) {
    const videoBox = document.querySelector('.video-placeholder');
    if (videoBox) {
        videoBox.style.backgroundColor = '#ff3333';
        const textElement = videoBox.querySelector('.video-overlay-text');
        if (textElement) {
            textElement.innerText = "WAR IS PEACE // FREEDOM IS SLAVERY";
            textElement.style.color = "#000000";
        }
        buttonElement.innerText = "당에 대한 복종 완료";
        buttonElement.style.borderColor = "#ffffff";
        buttonElement.style.color = "#ffffff";
    }
}*/