// 全局变量
let selectedTemplate = null;
let posterData = {
    headline: '',
    subheadline: '',
    template: 1
};

// DOM元素
const headlineInput = document.getElementById('headline-input');
const subheadlineInput = document.getElementById('subheadline-input');
const generateBtn = document.getElementById('generate-btn');
const downloadBtn = document.getElementById('download-btn');
const resultSection = document.getElementById('result-section');
const downloadSection = document.getElementById('download-section');
const posterCanvas = document.getElementById('poster-canvas');
const posterHeadline = document.getElementById('poster-headline');
const posterSubheadline = document.getElementById('poster-subheadline');

// 模板选择功能
document.querySelectorAll('.template-card').forEach(card => {
    card.addEventListener('click', function() {
        // 移除其他选中状态
        document.querySelectorAll('.template-card').forEach(c => {
            c.classList.remove('selected');
        });
        
        // 添加选中状态
        this.classList.add('selected');
        
        // 保存选中的模板
        selectedTemplate = this.dataset.template;
        posterData.template = parseInt(selectedTemplate);
        
        console.log('选中模板:', selectedTemplate);
    });
});

// 输入框实时更新
headlineInput.addEventListener('input', function() {
    posterData.headline = this.value;
    if (posterHeadline) {
        posterHeadline.textContent = this.value || 'Your Headline Here';
    }
});

subheadlineInput.addEventListener('input', function() {
    posterData.subheadline = this.value;
    if (posterSubheadline) {
        posterSubheadline.textContent = this.value || 'Your subheadline here';
    }
});

// 生成海报功能
generateBtn.addEventListener('click', function() {
    // 验证输入
    if (!posterData.headline.trim()) {
        alert('请输入标题！');
        headlineInput.focus();
        return;
    }
    
    if (!selectedTemplate) {
        alert('请选择一个模板！');
        return;
    }
    
    // 显示加载状态
    this.classList.add('btn-loading');
    this.textContent = '生成中...';
    
    // 模拟生成过程
    setTimeout(() => {
        generatePoster();
        
        // 恢复按钮状态
        this.classList.remove('btn-loading');
        this.textContent = 'Generate Poster';
        
        // 滚动到结果区域
        resultSection.scrollIntoView({ behavior: 'smooth' });
    }, 1500);
});

// 生成海报
function generatePoster() {
    // 更新海报内容
    posterHeadline.textContent = posterData.headline;
    posterSubheadline.textContent = posterData.subheadline;
    
    // 应用模板样式
    applyTemplateStyle(posterData.template);
    
    // 显示结果和下载区域
    resultSection.classList.remove('hidden');
    downloadSection.classList.remove('hidden');
    
    // 添加动画效果
    resultSection.classList.add('fade-in');
    downloadSection.classList.add('fade-in');
}

// 应用模板样式
function applyTemplateStyle(templateId) {
    // 移除所有模板样式
    posterCanvas.classList.remove('template-style-1', 'template-style-2', 'template-style-3');
    
    // 添加选中的模板样式
    posterCanvas.classList.add(`template-style-${templateId}`);
    
    // 根据模板调整文字颜色
    if (templateId == 1 || templateId == 2 || templateId == 3) {
        posterHeadline.style.color = 'white';
        posterSubheadline.style.color = 'rgba(255, 255, 255, 0.9)';
    } else {
        posterHeadline.style.color = '#1f2937';
        posterSubheadline.style.color = '#6b7280';
    }
}

// 可编辑文本功能
posterHeadline.addEventListener('click', function() {
    makeEditable(this);
});

posterSubheadline.addEventListener('click', function() {
    makeEditable(this);
});

// 使文本可编辑
function makeEditable(element) {
    const currentText = element.textContent;
    const input = document.createElement('input');
    input.type = 'text';
    input.value = currentText;
    input.className = 'bg-transparent border-none outline-none text-center w-full';
    input.style.fontSize = window.getComputedStyle(element).fontSize;
    input.style.fontWeight = window.getComputedStyle(element).fontWeight;
    input.style.color = window.getComputedStyle(element).color;
    
    // 替换元素
    element.textContent = '';
    element.appendChild(input);
    input.focus();
    input.select();
    
    // 处理编辑完成
    input.addEventListener('blur', function() {
        element.textContent = this.value;
        updatePosterData(element.id, this.value);
    });
    
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            this.blur();
        }
    });
}

// 更新海报数据
function updatePosterData(elementId, value) {
    if (elementId === 'poster-headline') {
        posterData.headline = value;
        headlineInput.value = value;
    } else if (elementId === 'poster-subheadline') {
        posterData.subheadline = value;
        subheadlineInput.value = value;
    }
}

// 下载功能
downloadBtn.addEventListener('click', function() {
    // 显示加载状态
    this.classList.add('btn-loading');
    this.textContent = '下载中...';
    
    // 模拟下载过程
    setTimeout(() => {
        downloadPoster();
        
        // 恢复按钮状态
        this.classList.remove('btn-loading');
        this.textContent = 'Download PNG';
    }, 1000);
});

// 下载海报
function downloadPoster() {
    // 使用html2canvas库来生成图片
    if (typeof html2canvas !== 'undefined') {
        html2canvas(posterCanvas).then(canvas => {
            const link = document.createElement('a');
            link.download = `poster-${Date.now()}.png`;
            link.href = canvas.toDataURL();
            link.click();
        });
    } else {
        // 如果没有html2canvas，显示提示
        alert('海报已生成！请右键保存图片。');
        
        // 添加html2canvas库
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
        document.head.appendChild(script);
    }
}

// 页面加载完成后的初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('Qwen Image Poster Generator 已加载');
    
    // 默认选中第一个模板
    const firstTemplate = document.querySelector('.template-card');
    if (firstTemplate) {
        firstTemplate.classList.add('selected');
        selectedTemplate = firstTemplate.dataset.template;
        posterData.template = parseInt(selectedTemplate);
    }
    
    // 添加键盘快捷键
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + Enter 生成海报
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            generateBtn.click();
        }
        
        // Ctrl/Cmd + S 下载海报
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            if (!downloadSection.classList.contains('hidden')) {
                downloadBtn.click();
            }
        }
    });
});

// 响应式处理
window.addEventListener('resize', function() {
    // 调整海报画布大小
    if (window.innerWidth <= 768) {
        posterCanvas.style.height = '300px';
    } else {
        posterCanvas.style.height = '384px';
    }
});

// 添加html2canvas库（如果还没有的话）
if (typeof html2canvas === 'undefined') {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
    document.head.appendChild(script);
} 