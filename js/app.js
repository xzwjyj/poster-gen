// 预设场景词汇库
const sceneWords = {
    '超市': {
        core: [
            { pinyin: 'shōu yín yuán', word: '收银员' },
            { pinyin: 'huò jià', word: '货架' },
            { pinyin: 'shōu yín tái', word: '收银台' },
            { pinyin: 'gòu wù chē', word: '购物车' },
            { pinyin: 'gòu wù lán', word: '购物篮' }
        ],
        items: [
            { pinyin: 'píng guǒ', word: '苹果' },
            { pinyin: 'niú nǎi', word: '牛奶' },
            { pinyin: 'miàn bāo', word: '面包' },
            { pinyin: 'jī dàn', word: '鸡蛋' },
            { pinyin: 'shuǐ guǒ', word: '水果' },
            { pinyin: 'shū cài', word: '蔬菜' },
            { pinyin: 'bǎn nǎi', word: '酸奶' },
            { pinyin: 'bīng qí lín', word: '冰淇淋' }
        ],
        environment: [
            { pinyin: 'chū kǒu', word: '出口' },
            { pinyin: 'rù kǒu', word: '入口' },
            { pinyin: 'jià biāo', word: '价签' },
            { pinyin: 'dēng', word: '灯' },
            { pinyin: 'qiáng', word: '墙' }
        ]
    },
    '医院': {
        core: [
            { pinyin: 'yī shēng', word: '医生' },
            { pinyin: 'hù shi', word: '护士' },
            { pinyin: 'bìng chuáng', word: '病床' },
            { pinyin: 'tīng zhěn qì', word: '听诊器' },
            { pinyin: 'wēn dù jì', word: '温度计' }
        ],
        items: [
            { pinyin: 'yào', word: '药' },
            { pinyin: 'zhēn tǒng', word: '针筒' },
            { pinyin: 'bǎn dài', word: '绷带' },
            { pinyin: 'kǒu zhào', word: '口罩' },
            { pinyin: 'shuǐ yī', word: '水杯' },
            { pinyin: 'bào zhǐ', word: '报纸' },
            { pinyin: 'huā', word: '花' },
            { pinyin: 'guà hào', word: '挂号单' }
        ],
        environment: [
            { pinyin: 'mén', word: '门' },
            { pinyin: 'chuāng', word: '窗' },
            { pinyin: 'yī liáo guì', word: '医药柜' },
            { pinyin: 'dēng', word: '灯' },
            { pinyin: 'zhǐ shì pái', word: '指示牌' }
        ]
    },
    '公园': {
        core: [
            { pinyin: 'huá tī', word: '滑梯' },
            { pinyin: 'qiū qiān', word: '秋千' },
            { pinyin: 'shā kēng', word: '沙坑' },
            { pinyin: 'dàn gāo', word: '单杠' },
            { pinyin: 'yáo mǎ', word: '摇马' }
        ],
        items: [
            { pinyin: 'bēi zǐ', word: '杯子' },
            { pinyin: 'shuǐ guǒ', word: '水果' },
            { pinyin: 'zhǐ jīn', word: '纸巾' },
            { pinyin: 'wán jù', word: '玩具' },
            { pinyin: 'fēng zhēng', word: '风筝' },
            { pinyin: 'pào mò', word: '泡泡' },
            { pinyin: ' pí qiú', word: '皮球' },
            { pinyin: 'shǒu juàn', word: '手绢' }
        ],
        environment: [
            { pinyin: 'cǎo dì', word: '草地' },
            { pinyin: 'huā', word: '花' },
            { pinyin: 'shù', word: '树' },
            { pinyin: 'cháng yǐ', word: '长椅' },
            { pinyin: 'lù', word: '路' }
        ]
    },
    '学校': {
        core: [
            { pinyin: 'lǎo shī', word: '老师' },
            { pinyin: 'hēi bǎn', word: '黑板' },
            { pinyin: 'zhuō zi', word: '桌子' },
            { pinyin: 'yǐ zi', word: '椅子' },
            { pinyin: 'jiào shì', word: '教室' }
        ],
        items: [
            { pinyin: 'shū bāo', word: '书包' },
            { pinyin: 'qiān bǐ', word: '铅笔' },
            { pinyin: 'bǐ', word: '笔' },
            { pinyin: 'běn zi', word: '本子' },
            { pinyin: 'shū', word: '书' },
            { pinyin: 'xiàng pí', word: '橡皮' },
            { pinyin: 'chǐ zi', word: '尺子' },
            { pinyin: 'cǎi bǐ', word: '彩笔' }
        ],
        environment: [
            { pinyin: 'cāo chǎng', word: '操场' },
            { pinyin: 'guó qí', word: '国旗' },
            { pinyin: 'mén', word: '门' },
            { pinyin: 'chuāng', word: '窗' },
            { pinyin: 'dēng', word: '灯' }
        ]
    },
    '餐厅': {
        core: [
            { pinyin: 'chú shī', word: '厨师' },
            { pinyin: 'fú wù yuán', word: '服务员' },
            { pinyin: 'cān zhuō', word: '餐桌' },
            { pinyin: 'yǐ zi', word: '椅子' },
            { pinyin: 'cān jīn', word: '餐巾' }
        ],
        items: [
            { pinyin: 'fàn wǎn', word: '饭碗' },
            { pinyin: 'cài', word: '菜' },
            { pinyin: 'tāng', word: '汤' },
            { pinyin: 'kuaì zi', word: '筷子' },
            { pinyin: 'sháo zi', word: '勺子' },
            { pinyin: 'bēi zi', word: '杯子' },
            { pinyin: 'tiáo liào', word: '调料' },
            { pinyin: 'shuǐ guǒ', word: '水果' }
        ],
        environment: [
            { pinyin: 'mén', word: '门' },
            { pinyin: 'chuāng', word: '窗' },
            { pinyin: 'zhuāng shì', word: '装饰' },
            { pinyin: 'dēng', word: '灯' },
            { pinyin: 'huā', word: '花' }
        ]
    },
    '家庭': {
        core: [
            { pinyin: 'bà ba', word: '爸爸' },
            { pinyin: 'mā ma', word: '妈妈' },
            { pinyin: 'wǒ', word: '我' },
            { pinyin: 'shā fā', word: '沙发' },
            { pinyin: 'diàn shì', word: '电视' }
        ],
        items: [
            { pinyin: 'chú fáng', word: '厨房' },
            { pinyin: 'bǎo mǔ', word: '宝宝' },
            { pinyin: 'wán jù', word: '玩具' },
            { pinyin: 'shū', word: '书' },
            { pinyin: 'shuǐ guǒ', word: '水果' },
            { pinyin: 'bēi zi', word: '杯子' },
            { pinyin: 'táo qì', word: '淘气' },
            { pinyin: 'māo', word: '猫' }
        ],
        environment: [
            { pinyin: 'mén', word: '门' },
            { pinyin: 'chuāng', word: '窗' },
            { pinyin: 'chuáng', word: '床' },
            { pinyin: 'zhuō zi', word: '桌子' },
            { pinyin: 'dēng', word: '灯' }
        ]
    },
    '动物园': {
        core: [
            { pinyin: 'shī zi', word: '狮子' },
            { pinyin: 'dà xiàng', word: '大象' },
            { pinyin: 'cháng jǐng lù', word: '长颈鹿' },
            { pinyin: 'hóu zi', word: '猴子' },
            { pinyin: 'xióng māo', word: '熊猫' }
        ],
        items: [
            { pinyin: 'hóu táo', word: '猴桃' },
            { pinyin: 'xiāng jiāo', word: '香蕉' },
            { pinyin: 'luó bo', word: '萝卜' },
            { pinyin: 'shēng cǎo', word: '生草' },
            { pinyin: 'ròu', word: '肉' },
            { pinyin: 'yú', word: '鱼' },
            { pinyin: 'jiāo shǒu', word: '娇手' },
            { pinyin: 'piào', word: '票' }
        ],
        environment: [
            { pinyin: 'lù', word: '路' },
            { pinyin: 'shù', word: '树' },
            { pinyin: 'huā', word: '花' },
            { pinyin: 'cǎo', word: '草' },
            { pinyin: 'zhǎo zé', word: '沼泽' }
        ]
    },
    '图书馆': {
        core: [
            { pinyin: 'guǎn lǐ yuán', word: '管理员' },
            { pinyin: 'shū jià', word: '书架' },
            { pinyin: 'zhuō zi', word: '桌子' },
            { pinyin: 'yǐ zi', word: '椅子' },
            { pinyin: 'dēng', word: '灯' }
        ],
        items: [
            { pinyin: 'shū', word: '书' },
            { pinyin: 'bǐ jì běn', word: '笔记本' },
            { pinyin: 'bǐ', word: '笔' },
            { pinyin: 'fàng dà jìng', word: '放大镜' },
            { pinyin: 'yǐn qíng', word: '眼镜' },
            { pinyin: 'shuǐ bēi', word: '水杯' },
            { pinyin: 'shuǐ guǒ', word: '水果' },
            { pinyin: 'bǐng gān', word: '饼干' }
        ],
        environment: [
            { pinyin: 'chuāng', word: '窗' },
            { pinyin: 'qiáng', word: '墙' },
            { pinyin: 'dì tǎn', word: '地毯' },
            { pinyin: 'huā', word: '花' },
            { pinyin: 'mén', word: '门' }
        ]
    }
};

// 生成提示词
function generatePrompt(theme, title) {
    const words = sceneWords[theme];
    if (!words) {
        throw new Error('未找到该场景的词汇库');
    }

    const formatWords = (arr) => arr.map(w => `${w.pinyin} ${w.word}`).join(', ');

    return `请生成一张儿童识字小报《${theme}》，竖版 A4，学习小报版式，适合 5–9 岁孩子 认字与看图识物。

# 一、小报标题区（顶部）

**顶部居中大标题**：《${title}》
* **风格**：十字小报 / 儿童学习报感
* **文本要求**：大字、醒目、卡通手写体、彩色描边
* **装饰**：周围添加与 ${theme} 相关的贴纸风装饰，颜色鲜艳

# 二、小报主体（中间主画面）

画面中心是一幅 **卡通插画风的「${theme}」场景**：
* **整体气氛**：明亮、温暖、积极
* **构图**：物体边界清晰，方便对应文字，不要过于拥挤。

**场景分区与核心内容**
1.  **核心区域 A（主要对象）**：表现 ${theme} 的核心活动。
2.  **核心区域 B（配套设施）**：展示相关的工具或物品。
3.  **核心区域 C（环境背景）**：体现环境特征（如墙面、指示牌等）。

**主题人物**
* **角色**：1 位可爱卡通人物（职业/身份：与 ${theme} 匹配）。
* **动作**：正在进行与场景相关的自然互动。

# 三、必画物体与识字清单（Generated Content）

**请务必在画面中清晰绘制以下物体，并为其预留贴标签的位置：**

**1. 核心角色与设施：**
${formatWords(words.core)}

**2. 常见物品/工具：**
${formatWords(words.items)}

**3. 环境与装饰：**
${formatWords(words.environment)}

*(注意：画面中的物体数量不限于此，但以上列表必须作为重点描绘对象)*

# 四、识字标注规则

对上述清单中的物体，贴上中文识字标签：
* **格式**：两行制（第一行拼音带声调，第二行简体汉字）。
* **样式**：彩色小贴纸风格，白底黑字或深色字，清晰可读。
* **排版**：标签靠近对应的物体，不遮挡主体。

# 五、画风参数
* **风格**：儿童绘本风 + 识字小报风
* **色彩**：高饱和、明快、温暖 (High Saturation, Warm Tone)
* **质量**：8k resolution, high detail, vector illustration style, clean lines.`;
}

// API 配置
const API_BASE = 'https://api.kie.ai/api/v1';

// 创建任务
async function createTask(apiKey, prompt) {
    const response = await fetch(`${API_BASE}/jobs/createTask`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model: 'google/nano-banana',
            input: {
                prompt: prompt,
                output_format: 'png',
                image_size: '4:3'
            }
        })
    });

    const data = await response.json();
    if (data.code !== 200) {
        throw new Error(data.msg || '创建任务失败');
    }
    return data.data.taskId;
}

// 查询任务状态
async function queryTask(apiKey, taskId) {
    const response = await fetch(`${API_BASE}/jobs/recordInfo?taskId=${taskId}`, {
        headers: {
            'Authorization': `Bearer ${apiKey}`
        }
    });

    const data = await response.json();
    if (data.code !== 200) {
        throw new Error(data.msg || '查询任务失败');
    }
    return data.data;
}

// 轮询等待任务完成
async function waitForTaskComplete(apiKey, taskId, onStatusChange, maxAttempts = 60) {
    for (let i = 0; i < maxAttempts; i++) {
        const result = await queryTask(apiKey, taskId);
        onStatusChange(result);

        if (result.state === 'success') {
            return result;
        }

        if (result.state === 'fail') {
            throw new Error(result.failMsg || '生成失败');
        }

        // 等待 2 秒后继续轮询
        await new Promise(resolve => setTimeout(resolve, 2000));
    }

    throw new Error('生成超时，请稍后重试');
}

// DOM 元素
const form = document.getElementById('generatorForm');
const apiKeyInput = document.getElementById('apiKey');
const themeSelect = document.getElementById('theme');
const titleInput = document.getElementById('title');
const resultArea = document.getElementById('resultArea');
const promptOutput = document.getElementById('promptOutput');
const generatedImage = document.getElementById('generatedImage');
const imageStatus = document.getElementById('imageStatus');
const copyPromptBtn = document.getElementById('copyPrompt');
const btnGenerate = form.querySelector('.btn-generate');
const btnText = btnGenerate.querySelector('.btn-text');
const btnLoading = btnGenerate.querySelector('.btn-loading');

// 表单提交
form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const apiKey = apiKeyInput.value.trim();
    const theme = themeSelect.value;
    const title = titleInput.value.trim();

    if (!apiKey || !theme || !title) {
        alert('请填写完整信息');
        return;
    }

    // 显示结果区域
    resultArea.style.display = 'block';

    // 生成提示词
    const prompt = generatePrompt(theme, title);
    promptOutput.textContent = prompt;

    // 清空图片
    generatedImage.src = '';
    generatedImage.style.display = 'none';

    // 设置按钮为加载状态
    btnGenerate.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';

    try {
        // 创建任务
        imageStatus.className = 'image-status waiting';
        imageStatus.textContent = '正在创建生成任务...';

        const taskId = await createTask(apiKey, prompt);

        // 轮询等待完成
        imageStatus.textContent = '任务已创建，正在生成图片...';

        const result = await waitForTaskComplete(apiKey, taskId, (status) => {
            if (status.state === 'waiting') {
                imageStatus.textContent = '等待生成中...';
            } else if (status.state === 'processing') {
                imageStatus.textContent = '正在生成中...';
            }
        });

        // 解析结果
        const resultData = JSON.parse(result.resultJson);
        const imageUrl = resultData.resultUrls[0];

        // 保存到历史记录
        currentImageData = {
            theme: theme,
            title: title,
            prompt: prompt,
            imageUrl: imageUrl,
            createTime: Date.now()
        };
        saveToHistory(currentImageData);

        // 显示图片
        generatedImage.src = imageUrl;
        generatedImage.style.display = 'block';

        imageStatus.className = 'image-status success';
        imageStatus.textContent = '生成成功！';

    } catch (error) {
        console.error('生成失败:', error);
        imageStatus.className = 'image-status error';
        imageStatus.textContent = `生成失败: ${error.message}`;
    } finally {
        // 恢复按钮状态
        btnGenerate.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
});

// 复制提示词
copyPromptBtn.addEventListener('click', () => {
    const prompt = promptOutput.textContent;
    navigator.clipboard.writeText(prompt).then(() => {
        const originalText = copyPromptBtn.textContent;
        copyPromptBtn.textContent = '已复制!';
        setTimeout(() => {
            copyPromptBtn.textContent = originalText;
        }, 2000);
    });
});

// ====== 新增功能：下载图片、生成新小报、查看历史 ======

// 历史记录管理
const HISTORY_KEY = 'name2pic_history';
const MAX_HISTORY = 20;

// 获取历史记录
function getHistory() {
    const data = localStorage.getItem(HISTORY_KEY);
    return data ? JSON.parse(data) : [];
}

// 保存到历史记录
function saveToHistory(item) {
    const history = getHistory();
    history.unshift(item);
    // 限制历史记录数量
    if (history.length > MAX_HISTORY) {
        history.pop();
    }
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

// DOM 元素
const downloadBtn = document.getElementById('downloadBtn');
const newGenerateBtn = document.getElementById('newGenerateBtn');
const historyBtn = document.getElementById('historyBtn');
const historyModal = document.getElementById('historyModal');
const historyList = document.getElementById('historyList');
const closeHistoryBtn = document.getElementById('closeHistory');

// 当前生成的图片信息
let currentImageData = null;

// 1. 保存图片 - 直接下载到默认路径
downloadBtn.addEventListener('click', async () => {
    if (!currentImageData || !currentImageData.imageUrl) {
        alert('没有可保存的图片');
        return;
    }

    const imageUrl = currentImageData.imageUrl;
    const fileName = `识字小报_${currentImageData.theme}_${currentImageData.title}.png`;

    // 显示加载提示
    const originalText = downloadBtn.innerHTML;
    downloadBtn.innerHTML = '<span class="btn-icon">⏳</span> 保存中...';
    downloadBtn.disabled = true;

    try {
        // 使用 fetch 获取图片 blob
        const response = await fetch(imageUrl);

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const blob = await response.blob();

        // 创建 blob URL 并下载
        const blobUrl = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = blobUrl;
        a.download = fileName;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();

        // 清理
        document.body.removeChild(a);
        window.URL.revokeObjectURL(blobUrl);

        // 恢复按钮
        downloadBtn.innerHTML = originalText;
        downloadBtn.disabled = false;

    } catch (error) {
        console.error('下载失败:', error);

        // 恢复按钮
        downloadBtn.innerHTML = originalText;
        downloadBtn.disabled = false;

        // 尝试在新标签页打开
        const newTab = window.open(imageUrl, '_blank');

        if (!newTab) {
            // 如果被阻止打开新窗口，则提示用户
            alert('由于浏览器安全限制，无法直接下载图片。\n\n请在页面中的图片上右键，选择"图片另存为"来保存。');
        } else {
            alert('图片已在新标签页打开。\n请在图片上右键，选择"另存为"保存到您的电脑。');
        }
    }
});

// 2. 生成新的小报
newGenerateBtn.addEventListener('click', () => {
    // 清空表单
    themeSelect.value = '';
    titleInput.value = '';

    // 隐藏结果区域
    resultArea.style.display = 'none';

    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // 清空当前数据
    currentImageData = null;
});

// 3. 查看历史
historyBtn.addEventListener('click', () => {
    renderHistory();
    historyModal.style.display = 'flex';
});

// 关闭历史弹窗
closeHistoryBtn.addEventListener('click', () => {
    historyModal.style.display = 'none';
});

// 点击弹窗外部关闭
historyModal.addEventListener('click', (e) => {
    if (e.target === historyModal) {
        historyModal.style.display = 'none';
    }
});

// 渲染历史记录
function renderHistory() {
    const history = getHistory();

    if (history.length === 0) {
        historyList.innerHTML = '<div class="history-empty">暂无历史记录</div>';
        return;
    }

    historyList.innerHTML = history.map((item, index) => `
        <div class="history-item" data-index="${index}">
            <img src="${item.imageUrl}" alt="${item.title}">
            <div class="history-info">
                <div class="history-title">${item.title} (${item.theme})</div>
                <div class="history-time">${formatDate(item.createTime)}</div>
            </div>
        </div>
    `).join('');

    // 添加点击事件
    historyList.querySelectorAll('.history-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            viewHistoryDetail(history[index]);
        });
    });
}

// 查看历史详情
function viewHistoryDetail(item) {
    // 显示结果区域
    resultArea.style.display = 'block';

    // 填充数据
    themeSelect.value = item.theme;
    titleInput.value = item.title;
    promptOutput.textContent = item.prompt;

    // 显示图片
    generatedImage.src = item.imageUrl;
    generatedImage.style.display = 'block';

    // 设置状态
    imageStatus.className = 'image-status success';
    imageStatus.textContent = '从历史记录加载';

    // 设置当前数据
    currentImageData = item;

    // 关闭弹窗
    historyModal.style.display = 'none';

    // 滚动到结果区域
    resultArea.scrollIntoView({ behavior: 'smooth' });
}

// 格式化日期
function formatDate(timestamp) {
    const date = new Date(timestamp);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day} ${hour}:${minute}`;
}
