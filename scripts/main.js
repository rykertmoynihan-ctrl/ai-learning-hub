/**
 * AI学习笔记网站 - 主JavaScript文件
 * 处理交互逻辑、动态内容加载和动画效果
 */

// ============================================
// 学习笔记数据
// ============================================
const notesData = [
    {
        id: 1,
        title: "Prompt工程基础：如何写出高效的AI提示词",
        excerpt: "学习如何构建清晰、具体的提示词，让AI更好地理解你的需求。包括角色设定、上下文提供、输出格式指定等技巧...",
        category: "prompt",
        categoryName: "Prompt工程",
        date: "2024-03-20",
        readTime: "5分钟"
    },
    {
        id: 2,
        title: "Claude vs GPT-4：不同AI模型的特点对比",
        excerpt: "深入分析Claude和GPT-4在代码生成、创意写作、逻辑推理等方面的表现差异，帮助你选择适合的AI工具...",
        category: "model",
        categoryName: "AI模型",
        date: "2024-03-18",
        readTime: "8分钟"
    },
    {
        id: 3,
        title: "用AI辅助编程：从需求到代码的完整流程",
        excerpt: "分享我使用AI进行网页开发的实际经验，包括如何分解需求、迭代优化代码、调试和测试的最佳实践...",
        category: "coding",
        categoryName: "AI编程",
        date: "2024-03-15",
        readTime: "10分钟"
    },
    {
        id: 4,
        title: "神经网络入门：理解深度学习的基本原理",
        excerpt: "从感知机到深度神经网络，用通俗易懂的方式解释AI背后的数学原理，不需要复杂的数学基础也能理解...",
        category: "theory",
        categoryName: "理论知识",
        date: "2024-03-12",
        readTime: "15分钟"
    },
    {
        id: 5,
        title: "AI绘图技巧：Midjourney提示词优化指南",
        excerpt: "掌握Midjourney的高级用法，学习如何通过参数调整、风格参考、构图控制来生成理想的图像...",
        category: "prompt",
        categoryName: "Prompt工程",
        date: "2024-03-10",
        readTime: "6分钟"
    },
    {
        id: 6,
        title: "本地部署大模型：Ollama使用教程",
        excerpt: "教你如何在本地电脑上运行开源大语言模型，保护隐私的同时享受AI的强大能力，包含硬件要求详解...",
        category: "model",
        categoryName: "AI模型",
        date: "2024-03-08",
        readTime: "12分钟"
    }
];

// ============================================
// DOM元素
// ============================================
const notesGrid = document.getElementById('notesGrid');
const categoryTags = document.querySelectorAll('.tag');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const toast = document.getElementById('toast');
const statNumbers = document.querySelectorAll('.stat-number');

// ============================================
// 初始化
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    renderNotes('all');
    initNavigation();
    initScrollEffects();
    initStatsAnimation();
});

// ============================================
// 渲染笔记卡片
// ============================================
function renderNotes(category) {
    const filteredNotes = category === 'all' 
        ? notesData 
        : notesData.filter(note => note.category === category);
    
    notesGrid.innerHTML = filteredNotes.map((note, index) => `
        <article class="note-card" style="animation-delay: ${index * 0.1}s" data-id="${note.id}">
            <div class="note-header">
                <span class="note-category">${note.categoryName}</span>
                <span class="note-date">${formatDate(note.date)}</span>
            </div>
            <h3 class="note-title">${note.title}</h3>
            <p class="note-excerpt">${note.excerpt}</p>
            <div class="note-footer">
                <span class="read-time">⏱️ ${note.readTime}</span>
                <a href="#" class="read-more" onclick="showNoteDetail(${note.id}); return false;">
                    阅读更多 →
                </a>
            </div>
        </article>
    `).join('');
}

// ============================================
// 分类标签切换
// ============================================
categoryTags.forEach(tag => {
    tag.addEventListener('click', () => {
        // 更新激活状态
        categoryTags.forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
        
        // 重新渲染笔记
        const category = tag.dataset.category;
        renderNotes(category);
    });
});

// ============================================
// 导航功能
// ============================================
function initNavigation() {
    // 汉堡菜单切换
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // 点击导航链接后关闭菜单
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // 更新激活状态
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // 点击页面其他地方关闭菜单
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ============================================
// 滚动效果
// ============================================
function initScrollEffects() {
    // 导航栏滚动效果
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // 添加/移除阴影
        if (currentScroll > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });

    // 更新导航激活状态
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// 统计数字动画
// ============================================
function initStatsAnimation() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateNumber(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
        current += step;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// ============================================
// 工具函数
// ============================================
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '今天';
    if (diffDays === 2) return '昨天';
    if (diffDays <= 7) return `${diffDays}天前`;
    
    return `${date.getMonth() + 1}月${date.getDate()}日`;
}

function showToast(message, duration = 3000) {
    const toastMessage = toast.querySelector('.toast-message');
    toastMessage.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

// ============================================
// 全局函数（HTML中调用）
// ============================================
window.showComingSoon = function() {
    showToast('🚧 功能开发中，敬请期待！');
};

window.showNoteDetail = function(noteId) {
    const note = notesData.find(n => n.id === noteId);
    if (note) {
        showToast(`📖 正在打开《${note.title}》...`);
        // 这里可以添加跳转到详情页的逻辑
    }
};

// ============================================
// 平滑滚动增强
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // 减去导航栏高度
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// 卡片悬停效果增强
// ============================================
document.addEventListener('mouseover', (e) => {
    const card = e.target.closest('.note-card, .project-card');
    if (card) {
        card.style.transform = 'translateY(-8px) scale(1.02)';
    }
});

document.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.note-card, .project-card');
    if (card) {
        card.style.transform = '';
    }
});

// ============================================
// 键盘快捷键
// ============================================
document.addEventListener('keydown', (e) => {
    // ESC关闭菜单
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
    
    // /键聚焦搜索（如果有搜索功能）
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        showToast('🔍 搜索功能即将上线！');
    }
});

console.log('🤖 AI学习笔记网站已加载完成！');
console.log('📚 当前有', notesData.length, '篇学习笔记');
