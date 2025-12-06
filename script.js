// Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            navMenu.classList.remove('active');
        }
    });
});

// Projects Data (JSON 배열 변수)
const projectsData = [
    {
        id: 1,
        title: "DNA 염기 서열 분석기",
        description: "파이썬 리스트(List)를 활용하여 DNA 문자열을 분석하고, 4가지 염기(A, T, G, C)의 구성 비율을 자동으로 계산하는 프로그램입니다.",
        technologies: ["Python", "데이터분석", "과제"]
    },
    {
        id: 2,
        title: "상담 예약 관리 시스템",
        description: "파이썬 딕셔너리를 활용한 스케줄 관리 프로그램입니다. 중복 예약 방지, 점심시간 제외 등 실제 예약 시스템에 필요한 필수 기능을 구현했습니다.",
        technologies: ["Python", "예약시스템", "비즈니스로직"]
    }
];

// Load Projects from internal data
function loadProjects() {
    displayProjects(projectsData);
}

function displayProjects(projects) {
    const container = document.getElementById('projectsContainer');
    container.innerHTML = '';

    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        
        const technologies = project.technologies.map(tech => 
            `<span class="tech-tag">#${tech}</span>`
        ).join('');

        card.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-technologies">
                ${technologies}
            </div>
        `;

        container.appendChild(card);
    });
}

// Contact Form Handler
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
    };

    // 메일 발송을 위한 mailto 링크 생성
    const subject = encodeURIComponent(`포트폴리오 문의: ${formData.name}`);
    const body = encodeURIComponent(`이름: ${formData.name}\n이메일: ${formData.email}\n\n메시지:\n${formData.message}`);
    const mailtoLink = `mailto:dbswl2551@naver.com?subject=${subject}&body=${body}`;
    
    // 새 창에서 메일 클라이언트 열기
    window.location.href = mailtoLink;
    
    // 폼 초기화
    contactForm.reset();
    
    // 사용자에게 알림
    alert('메일 클라이언트가 열립니다. 메일을 보내주세요!');
});

// Scroll Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
        }
    });
}, observerOptions);

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

// 저장된 테마 불러오기 또는 기본값 설정
const currentTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
}

// 페이지 로드 시 프로젝트 불러오기
document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    
    // 애니메이션을 위한 요소 관찰
    document.querySelectorAll('.project-card, .about-content, .contact-form, .strength-item, .timeline-item, .hobby-tag, .skill-category, .about-image').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s, transform 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
        observer.observe(el);
    });
});

// Navbar 스크롤 효과
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll <= 0) {
        navbar.style.boxShadow = 'none';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.3)';
    }
    
    lastScroll = currentScroll;
});

