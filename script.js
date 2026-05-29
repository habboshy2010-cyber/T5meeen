// بنك كلمات ضخم غني بالأسماء والألعاب المنوعة حسب مستويات الصعوبة
const gameDatabase = {
    football: {
        easy: [
            "كريستيانو رونالدو", "ليونيل ميسي", "كيليان مبابي", "نيمار دا سيلفا",
            "محمد صلاح", "كريم بنزيما", "فينيسيوس جونيور", "لوكا مودريتش",
            "روبرت ليفاندوفسكي", "إيرلينغ هالاند", "جود بيلينغهام", "هاري كين"
        ],
        medium: [
            "أشرف حكيمي", "رياض محرز", "باولو ديبالا", "أنطوان غريزمان",
            "ياغو أسباس", "برناردو سيلفا", "توني كروس", "سيرجيو راموس",
            "رونالدينيو", "زين الدين زيدان", "ظاهرة رونالدو", "زلاتان إبراهيموفيتش",
            "ياسين بونو", "حكيم زياش", "أمجد عطوان", "أيمن حسين"
        ],
        hard: [
            "أليساندرو نيستا", "غوتي", "ديفيد بيكهام", "روبيرتو كارلوس",
            "دنيس بيركامب", "روبين فان بيرسي", "أندريا بيرلو", "فرانسيسكو توتي",
            "ويسلي شنايدر", "تشافي هيرنانديز", "أندريس إنييستا", "باولو مالديني",
            "يونس محمود", "نشأت أكرم", "نور صبري", "هوار ملا محمد"
        ]
    },
    games: {
        easy: [
            "ماينكرافت", "جراند ثفت أوتو V", "ببجي موبايل", "اف سي / فيفا",
            "كول اوف ديوتي", "كلاش أوف كلانس", "فورتنايت", "روكيت ليغ",
            "روبلوكس", "ليغ أوف ليجندز", "امونغ اس", "سابوي"
        ],
        medium: [
            "ريد ديد ريدمبشن 2", "ذا لاست أوف أس", "إيلدن رينغ", "جود اوف وار",
            "سبايدرمان", "اساسنز كريد", "كاونتر سترايك", "ريزيدنت إيفل",
            "أوفرواتش", "تومب رايدر", "سايبر بانك 2077", "أنشارتد"
        ],
        hard: [
            "دارك سولز", "بلادبورن", "سيكيرو", "ميتال جير سوليد",
            "ذا ويتشر 3", "هيل بليد", "بايوشوك", "أوت لاست",
            "ألان ويك", "هالو", "دووم ايلترنال", "ديترويت"
        ]
    },
    random: {
        easy: [
            "هاتف ذكي", "سيارة فراري", "بيتزا إيطالية", "برج إيفل",
            "طائرة سفر", "قهوة إسبريسو", "برجر", "كمبيوتر محمول",
            "ساعة يد", "تلفزيون ذكي", "دراجة هوائية", "الشمس"
        ],
        medium: [
            "ذكاء اصطناعي", "روبوت متحرك", "محطة الفضاء الدولية", "جبال الهملايا",
            "البحر الميت", "الأهرامات", "طاقة شمسية", "القرش الأبيض",
            "غابات الأمازون", "الغواصة", "المنطاد الطائر", "نظام أندرويد"
        ],
        hard: [
            "الثقب الأسود", "مسرع الجسيمات", "سور الصين العظيم", "حضارة بابل",
            "لوحة الموناليزا", "عملة البيتكوين", "تأثير الفراشة", "تلسكوب جيمس ويب",
            "شفرة مورس", "النانو تكنولوجي", "خندق ماريانا", "الألياف الضوئية"
        ]
    }
};

let currentCategory = '';
let currentDifficulty = '';
let p1Secret = '';
let p2Secret = '';

// دالة التنقل بين الشاشات
function nextScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
}

// 1. اختيار التصنيف
function selectCategory(category) {
    currentCategory = category;
    nextScreen('screen-difficulty');
}

// 2. اختيار الصعوبة وبناء الكلمات
function selectDifficulty(difficulty) {
    currentDifficulty = difficulty;
    
    const finalWordsList = [...gameDatabase[currentCategory][currentDifficulty]];

    // اختيار كلمة اللاعب الأول وحذفها لتفادي التشابه والتكرار
    const idx1 = Math.floor(Math.random() * finalWordsList.length);
    p1Secret = finalWordsList[idx1];
    finalWordsList.splice(idx1, 1);

    // اختيار كلمة اللاعب الثاني التنافسية
    const idx2 = Math.floor(Math.random() * finalWordsList.length);
    p2Secret = finalWordsList[idx2];

    document.getElementById('p1-word').innerText = p1Secret;
    document.getElementById('p2-word').innerText = p2Secret;

    nextScreen('screen-player1');
}

// دالة كشف الكلمة بخصوصية وسرعة فائقة
function revealWord(box, wordId) {
    const lockIcon = box.querySelector('.lock-icon');
    const clickText = box.querySelector('.click-text');
    const wordEl = document.getElementById(wordId);

    lockIcon.style.display = 'none';
    clickText.style.display = 'none';
    wordEl.style.display = 'block';
    box.style.pointerEvents = 'none'; 

    // قراءة سريعة واختفاء تلقائي للحفاظ على سرية الكلمة عند تبادل الجوال
    setTimeout(() => {
        wordEl.style.display = 'none';
        clickText.innerText = "تم الحفظ والتأمين بنجاح ✓";
        clickText.style.color = "#2dd4bf";
        clickText.style.display = 'block';

        if (wordId === 'p1-word') {
            const b = document.getElementById('btn-to-p2');
            b.disabled = false;
            b.style.opacity = '1';
        } else {
            const b = document.getElementById('btn-to-game');
            b.disabled = false;
            b.style.opacity = '1';
        }
    }, 2400); 
}

// إعادة تصفير اللعبة بالكامل للرجوع للقائمة الرئيسية وجولة جديدة
function resetToHome() {
    currentCategory = '';
    currentDifficulty = '';
    p1Secret = '';
    p2Secret = '';

    document.querySelectorAll('.reveal-box').forEach(b => {
        b.style.pointerEvents = 'auto';
        b.querySelector('.lock-icon').style.display = 'block';
        const ct = b.querySelector('.click-text');
        ct.style.display = 'block';
        ct.innerText = "انقر للكشف السري";
        ct.style.color = "#64748b";
    });

    document.querySelectorAll('.secret-word').forEach(w => w.style.display = 'none');

    const btn1 = document.getElementById('btn-to-p2');
    btn1.disabled = true;
    btn1.style.opacity = '0.3';

    const btn2 = document.getElementById('btn-to-game');
    btn2.disabled = true;
    btn2.style.opacity = '0.3';

    nextScreen('screen-main');
}
