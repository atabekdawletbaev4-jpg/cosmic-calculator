document.addEventListener('DOMContentLoaded', () => {
    // Tillar ma'lumotlari
    const translations = {
        uz: {
            title: 'Cosmic <span class="highlight">Unity</span> Calculator',
            subtitle: 'Atom va Koinot sirlarini hisoblang',
            modeAtomic: 'Atom Zarralari',
            modePlanets: 'Sayyoralarda Og\'irlik',
            tabElectron: 'Elektron',
            tabProton: 'Proton',
            tabNeutron: 'Neytron',
            labelParticleCount: 'lar sonini kiriting:',
            labelMConstant: 'ning tinch holatdagi massasi:',
            labelMassInput: 'Jismning Yerda og\'irligini kiriting (kg):',
            labelGConstant: 'da erkin tushish tezlanishi:',
            labelResult: 'Natija:',
            btnCalculate: 'Hisoblash',
            sciView: 'Ilmiy ko\'rinish:',
            inGrams: 'Grumda:',
            weightN: 'Planetadagi og\'irlik (N):',
            gravRatio: 'Gravitatsiya nisbati:',
            alertPositive: 'Iltimos, musbat son kiriting!',
            alertWeight: 'Iltimos, vazningizni kiriting!',
            planets: {
                mercury: 'Merkuriy', venus: 'Venera', earth: 'Yer', mars: 'Mars',
                jupiter: 'Yupiter', saturn: 'Saturn', uranus: 'Uran', neptune: 'Neptun', moon: 'Oy', sun: 'Quyosh'
            }
        },
        en: {
            title: 'Cosmic <span class="highlight">Unity</span> Calculator',
            subtitle: 'Calculate the secrets of Atoms and Universe',
            modeAtomic: 'Atomic Particles',
            modePlanets: 'Weight on Planets',
            tabElectron: 'Electron',
            tabProton: 'Proton',
            tabNeutron: 'Neutron',
            labelParticleCount: 'Enter number of ',
            labelMConstant: ' rest mass:',
            labelMassInput: 'Enter weight on Earth (kg):',
            labelGConstant: ' gravitational acceleration:',
            labelResult: 'Result:',
            btnCalculate: 'Calculate',
            sciView: 'Scientific notation:',
            inGrams: 'In grams:',
            weightN: 'Weight on planet (N):',
            gravRatio: 'Gravity ratio:',
            alertPositive: 'Please enter a positive number!',
            alertWeight: 'Please enter your weight!',
            planets: {
                mercury: 'Mercury', venus: 'Venus', earth: 'Earth', mars: 'Mars',
                jupiter: 'Jupiter', saturn: 'Saturn', uranus: 'Uran', neptune: 'Neptune', moon: 'Moon', sun: 'Sun'
            }
        },
        ru: {
            title: 'Cosmic <span class="highlight">Unity</span> Calculator',
            subtitle: 'Раскройте тайны атомов и Вселенной',
            modeAtomic: 'Атомные частицы',
            modePlanets: 'Вес на планетах',
            tabElectron: 'Электрон',
            tabProton: 'Протон',
            tabNeutron: 'Нейтрон',
            labelParticleCount: 'Введите количество ',
            labelMConstant: ' масса покоя:',
            labelMassInput: 'Введите вес на Земле (кг):',
            labelGConstant: ' ускорение свободного падения:',
            labelResult: 'Результат:',
            btnCalculate: 'Рассчитать',
            sciView: 'Научный вид:',
            inGrams: 'В граммах:',
            weightN: 'Вес на планете (Н):',
            gravRatio: 'Соотношение гравитации:',
            alertPositive: 'Пожалуйста, введите положительное число!',
            alertWeight: 'Пожалуйста, введите свой вес!',
            planets: {
                mercury: 'Меркурий', venus: 'Венера', earth: 'Земля', mars: 'Марс',
                jupiter: 'Юпитер', saturn: 'Сатурн', uranus: 'Уран', neptune: 'Нептун', moon: 'Луна', sun: 'Солнце'
            }
        }
    };

    let currentLang = 'uz';

    // UI Elementlari
    const modeBtns = document.querySelectorAll('.mode-btn');
    const langBtns = document.querySelectorAll('.lang-btn');
    const atomicSection = document.getElementById('atomic-section');
    const planetsSection = document.getElementById('planets-section');
    const calculateBtn = document.getElementById('calculate-btn');
    const resultArea = document.getElementById('result-area');
    const resultMain = document.getElementById('result-main');
    const resultUnit = document.getElementById('result-unit');
    const extraResults = document.getElementById('extra-results');
    const resultExtra1 = document.getElementById('result-extra-1');
    const resultExtra2 = document.getElementById('result-extra-2');
    const extraLabel1 = document.getElementById('extra-label-1');
    const extraLabel2 = document.getElementById('extra-label-2');

    const particleInput = document.getElementById('particle-count');
    const particleNameSpan = document.getElementById('particle-name');
    const constantLabelSpan = document.getElementById('constant-label');
    const mConstantCode = document.getElementById('m_constant');
    const tabBtns = document.querySelectorAll('.tab-btn');

    const massInput = document.getElementById('mass-input');
    const planetBtns = document.querySelectorAll('.planet-btn');
    const selectedPlanetName = document.getElementById('selected-planet-name');
    const gConstantCode = document.getElementById('g_constant');

    let currentMode = 'atomic';
    let currentParticle = 'electron';
    let currentPlanet = 'mercury';

    const atomicData = {
        electron: { mass: 9.10938356e-31, symbol: 'm<sub>e</sub>', display: '9.10938356 × 10<sup>-31</sup>' },
        proton: { mass: 1.67262192e-27, symbol: 'm<sub>p</sub>', display: '1.67262192 × 10<sup>-27</sup>' },
        neutron: { mass: 1.67492749e-27, symbol: 'm<sub>n</sub>', display: '1.67492749 × 10<sup>-27</sup>' }
    };

    const planetData = {
        mercury: { g: 3.7 }, venus: { g: 8.87 }, earth: { g: 9.81 },
        mars: { g: 3.71 }, jupiter: { g: 24.79 }, saturn: { g: 10.44 },
        uranus: { g: 8.69 }, neptune: { g: 11.15 }, moon: { g: 1.62 }, sun: { g: 274 }
    };

    function updateLanguage(lang) {
        currentLang = lang;
        const t = translations[lang];

        // Header
        document.getElementById('main-title').innerHTML = t.title;
        document.getElementById('main-subtitle').textContent = t.subtitle;

        // Modes
        document.getElementById('mode-atomic-btn').textContent = t.modeAtomic;
        document.getElementById('mode-planets-btn').textContent = t.modePlanets;

        // Tabs
        document.getElementById('tab-electron').textContent = t.tabElectron;
        document.getElementById('tab-proton').textContent = t.tabProton;
        document.getElementById('tab-neutron').textContent = t.tabNeutron;

        // Atomic Labels
        updateAtomicLabels();

        // Planet Labels
        document.getElementById('label-mass-input').textContent = t.labelMassInput;
        updatePlanetLabels();
        
        // Planet Grid
        document.querySelectorAll('.planet-name').forEach(span => {
            const key = span.getAttribute('data-planet-key');
            span.textContent = t.planets[key];
        });

        // Calculate Button & Results
        calculateBtn.textContent = t.btnCalculate;
        document.getElementById('label-result').textContent = t.labelResult;

        resultArea.classList.add('hidden');
    }

    function updateAtomicLabels() {
        const t = translations[currentLang];
        const pName = t[`tab${currentParticle.charAt(0).toUpperCase() + currentParticle.slice(1)}`];
        
        if (currentLang === 'uz') {
            document.getElementById('label-particle-count').innerHTML = `<span id="particle-name">${pName}</span>${t.labelParticleCount}`;
            document.getElementById('label-m-constant').innerHTML = `<span id="constant-label">${pName}</span>${t.labelMConstant}`;
        } else {
            document.getElementById('label-particle-count').innerHTML = `${t.labelParticleCount}<span id="particle-name">${pName}</span>:`;
            document.getElementById('label-m-constant').innerHTML = `<span id="constant-label">${pName}</span>${t.labelMConstant}`;
        }
    }

    function updatePlanetLabels() {
        const t = translations[currentLang];
        const plName = t.planets[currentPlanet];
        document.getElementById('label-g-constant').innerHTML = `<span id="selected-planet-name">${plName}</span>${t.labelGConstant}`;
    }

    // Til tugmalari
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            updateLanguage(btn.getAttribute('data-lang'));
        });
    });

    // Rejimni almashtirish
    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentMode = btn.getAttribute('data-mode');

            if (currentMode === 'atomic') {
                atomicSection.classList.remove('hidden');
                planetsSection.classList.add('hidden');
            } else {
                atomicSection.classList.add('hidden');
                planetsSection.classList.remove('hidden');
            }
            resultArea.classList.add('hidden');
        });
    });

    // Atom tablarini almashtirish
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentParticle = btn.getAttribute('data-particle');
            const data = atomicData[currentParticle];
            updateAtomicLabels();
            mConstantCode.innerHTML = `${data.symbol} ≈ ${data.display} kg`;
            resultArea.classList.add('hidden');
        });
    });

    // Sayyora tanlash
    planetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            planetBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentPlanet = btn.getAttribute('data-planet');
            const data = planetData[currentPlanet];
            updatePlanetLabels();
            gConstantCode.innerHTML = `g ≈ ${data.g} m/s²`;
            resultArea.classList.add('hidden');
        });
    });

    // Hisoblash
    calculateBtn.addEventListener('click', () => {
        const t = translations[currentLang];
        if (currentMode === 'atomic') {
            const count = parseFloat(particleInput.value);
            if (isNaN(count) || count <= 0) {
                alert(t.alertPositive);
                return;
            }
            const mass = atomicData[currentParticle].mass;
            const totalKg = count * mass;
            const totalG = totalKg * 1000;

            resultMain.textContent = totalKg.toLocaleString(currentLang === 'uz' ? 'uz-UZ' : (currentLang === 'ru' ? 'ru-RU' : 'en-US'), { maximumFractionDigits: 40 });
            resultUnit.textContent = 'kg';
            
            extraResults.classList.remove('hidden');
            extraLabel1.textContent = t.sciView;
            resultExtra1.textContent = totalKg.toExponential(8) + ' kg';
            extraLabel2.textContent = t.inGrams;
            resultExtra2.textContent = totalG.toExponential(8) + ' g';

        } else {
            const earthMass = parseFloat(massInput.value);
            if (isNaN(earthMass) || earthMass <= 0) {
                alert(t.alertWeight);
                return;
            }
            const gEarth = 9.81;
            const gPlanet = planetData[currentPlanet].g;
            const planetWeight = earthMass * (gPlanet / gEarth);

            resultMain.textContent = planetWeight.toFixed(2);
            resultUnit.textContent = 'kg';
            
            extraResults.classList.remove('hidden');
            extraLabel1.textContent = t.weightN;
            resultExtra1.textContent = (planetWeight * 9.81).toFixed(2) + ' N';
            extraLabel2.textContent = t.gravRatio;
            resultExtra2.textContent = (gPlanet / gEarth).toFixed(2) + ' x ' + t.planets.earth;
        }

        resultArea.classList.remove('hidden');
    });

    // Enter tugmasi
    [particleInput, massInput].forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') calculateBtn.click();
        });
    });
});
