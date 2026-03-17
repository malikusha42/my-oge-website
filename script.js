// script.js

document.addEventListener('DOMContentLoaded', () => {

    // --- Калькулятор баллов ОГЭ ---
    // Примерные границы перевода первичных баллов в 5-балльную шкалу.
    // ЭТИ ДАННЫЕ НУЖНО АКТУАЛИЗИРОВАТЬ ПО ОФИЦИАЛЬНЫМ ДАННЫМ ФИПИ НА КАЖДЫЙ ГОД!
    const ogeGradingScales = {
        russian: { // Русский язык (макс. 49 первичных баллов)
            49: 5, // 49 и более баллов -> 5
            39: 4, // 39-48 баллов -> 4
            29: 3  // 29-38 баллов -> 3
        },
        math: { // Математика (макс. 31 первичный балл)
            31: 5, // 31 и более -> 5
            22: 4, // 22-30 -> 4
            15: 3  // 15-21 -> 3
        },
        society: { // Обществознание (макс. 37 первичных баллов)
            37: 5,
            29: 4,
            20: 3
        },
        // Добавьте сюда другие предметы по аналогии, если они есть в ОГЭ
        // Например:
        // physics: { 30: 5, 22: 4, 15: 3 }, // Примерные границы для физики
        // english: { 68: 5, 57: 4, 46: 3 }  // Примерные границы для английского (часть "Говорение" и "Письмо" дают разные баллы, это упрощение)
    };

    function calculateOgeScore(subject) {
        const scoreInput = document.getElementById(`${subject}-score`);
        const gradeDisplay = document.getElementById(`${subject}-grade`);
        const primaryScore = parseInt(scoreInput.value);

        if (isNaN(primaryScore) || primaryScore < 0) {
            gradeDisplay.textContent = 'Некорректно';
            return;
        }

        const scales = ogeGradingScales[subject];
        let grade = 2; // По умолчанию 'неуд'

        if (scales) {
            // Проверяем от наибольших баллов к наименьшим
            const thresholds = Object.keys(scales).map(Number).sort((a, b) => b - a);
            for (const threshold of thresholds) {
                if (primaryScore >= threshold) {
                    grade = scales[threshold];
                    break; // Нашли подходящий порог, выходим
                }
            }
        } else {
            gradeDisplay.textContent = 'Данные для предмета отсутствуют';
            return;
        }
        
        gradeDisplay.textContent = grade;
    }

    // Привязка обработчиков к кнопкам калькуляторов
    document.querySelectorAll('.calculator-item button').forEach(button => {
        button.addEventListener('click', (event) => {
            // Пытаемся определить предмет из id кнопки или родительского элемента
            const calculatorItem = event.target.closest('.calculator-item');
            if (calculatorItem) {
                const subjectId = calculatorItem.querySelector('input[type="number"]').id.replace('-score', '');
                calculateOgeScore(subjectId);
            }
        });
    });

    // --- Калькулятор перевода баллов (общий) ---
    // Можно сделать его более универсальным или объединить с ОГЭ, если правила схожи.
    // Здесь используется упрощенная логика.
    const generalGradeScales = {
        5: 5, // 5 и более -> 5
        4: 4, // 4-5 -> 4
        3: 3  // 3-4 -> 3
    };
    function convertPrimaryScore() {
        const primaryScoreInput = document.getElementById('primary-score');
        const convertedGradeDisplay = document.getElementById('converted-grade');
        const score = parseInt(primaryScoreInput.value);

        if (isNaN(score) || score < 0) {
            convertedGradeDisplay.textContent = 'Некорректно';
            return;
        }

        let grade = 2; // По умолчанию 'неуд'
        const thresholds = Object.keys(generalGradeScales).map(Number).sort((a, b) => b - a);
        for (const threshold of thresholds) {
            if (score >= threshold) {
                grade = generalGradeScales[threshold];
                break;
            }
        }
        
        convertedGradeDisplay.textContent = grade;
    }

    // --- Фильтрация колледжей ---
    const collegesData = [
        // Важно: Реальные данные нужно собирать из официальных источников!
        // Список должен быть более полным и содержать актуальную информацию.
        { name: "Краснодарский колледж технологий и сервиса", city: "Краснодар", specialties: "Повар, Стилист, Менеджмент", score: "от 3.8", link: "#" },
        { name: "Колледж машиностроения и экономики (Краснодар)", city: "Краснодар", specialties: "Мехатроника, Сварщик, Автомеханик", score: "от 3.5", link: "#" },
        { name: "Академический колледж №1 (Краснодар)", city: "Краснодар", specialties: "Юриспруденция, Документоведение", score: "от 4.0", link: "#" },
        { name: "Санкт-Петербургский колледж электроники", city: "Санкт-Петербург", specialties: "Радиотехника, Программирование", score: "от 4.2", link: "#" },
        { name: "Московский колледж управления, гостиничного бизнеса и информационных технологий «Городского»", city: "Москва", specialties: "Гостиничный сервис, Управление, Информационные системы", score: "от 4.5", link: "#" },
        { name: "Новосибирский колледж легкой промышленности и сервиса", city: "Новосибирск", specialties: "Дизайн, Швея, Менеджмент", score: "от 3.9", link: "#" },
        { name: "Екатеринбургский финансово-юридический колледж", city: "Екатеринбург", specialties: "Банковское дело, Юриспруденция", score: "от 4.0", link: "#" },
        { name: "Казанский энергетический колледж", city: "Казань", specialties: "Энергетика, Электроснабжение", score: "от 3.7", link: "#" },
        { name: "Нижегородский радиотехнический колледж", city: "Нижний Новгород", specialties: "Радиоаппаратостроение, Информационные сети", score: "от 3.6", link: "#" },
        { name: "Самарский социально-педагогический колледж", city: "Самара", specialties: "Педагогика, Социальная работа", score: "от 4.1", link: "#" },
        { name: "Омский медицинский колледж", city: "Омск", specialties: "Сестринское дело, Лечебное дело", score: "от 4.3", link: "#" },
        { name: "Челябинский строительный колледж", city: "Челябинск", specialties: "Строительство, Архитектура", score: "от 3.5", link: "#" },
        { name: "Ростовский-на-Дону колледж связи и информатики", city: "Ростов-на-Дону", specialties: "Телекоммуникации, Сети, Информационная безопасность", score: "от 4.0", link: "#" },
        { name: "Уфимский колледж статистики, информатики и вычислительной техники", city: "Уфа", specialties: "Прикладная информатика, Статистика", score: "от 3.7", link: "#" },
        { name: "Волгоградский индустриальный техникум", city: "Волгоград", specialties: "Технология машиностроения, Автоматизация", score: "от 3.6", link: "#" },
        { name: "Пермский краевой музыкальный колледж", city: "Пермь", specialties: "Музыкальное искусство, Вокальное искусство", score: "от 3.9", link: "#" },
        { name: "Воронежский музыкальный колледж имени А.С. Суворова", city: "Воронеж", specialties: "Исполнительское искусство, Теория музыки", score: "от 3.8", link: "#" },
        { name: "Саратовский областной колледж искусств", city: "Саратов", specialties: "Живопись, Дизайн, Актерское мастерство", score: "от 3.7", link: "#" },
        { name: "Тюменский колледж железнодорожного транспорта", city: "Тюмень", specialties: "Строительство железных дорог, Организация перевозок", score: "от 4.1", link: "#" },
        { name: "Ижевский колледж", city: "Ижевск", specialties: "Программирование, Дизайн, Машиностроение", score: "от 3.9", link: "#" },
        { name: "Барнаульский базовый медицинский колледж", city: "Барнаул", specialties: "Лечебное дело, Фармация", score: "от 4.2", link: "#" },
        { name: "Иркутский колледж связи №1", city: "Иркутск", specialties: "Связь, Информационные технологии", score: "от 3.7", link: "#" },
        { name: "Хабаровский педагогический колледж", city: "Хабаровск", specialties: "Дошкольное образование, Преподавание в начальных классах", score: "от 4.0", link: "#" },
        { name: "Владивостокский мореходный колледж", city: "Владивосток", specialties: "Судовождение, Эксплуатация судовых энергетических установок", score: "от 3.9", link: "#" },
        { name: "Сочинский профессиональный колледж", city: "Сочи", specialties: "Гостиничный сервис, Повар, Туризм", score: "от 3.5", link: "#" },
        { name: "Калининградский областной музыкальный колледж имени С.В. Рахманинова", city: "Калининград", specialties: "Музыкальное искусство, Педагогика", score: "от 4.0", link: "#" },
        { name: "Севастопольский морской колледж", city: "Севастополь", specialties: "Судовождение, Электрооборудование", score: "от 3.9", link: "#" }
        // Добавьте больше данных!
    ];

    const cityFilter = document.getElementById('city-filter');
    const collegeListContainer = document.getElementById('college-list');

    // Заполнение фильтра городами
    const uniqueCities = [...new Set(collegesData.map(c => c.city))].sort();
    uniqueCities.forEach(city => {
        const option = document.createElement('option');
        option.value = city;
        option.textContent = city;
        cityFilter.appendChild(option);
    });

    function displayColleges(filteredColleges) {
        collegeListContainer.innerHTML = ''; // Очищаем предыдущий список
        if (filteredColleges.length === 0) {
            collegeListContainer.innerHTML = '<p>Колледжи не найдены для выбранного города. Попробуйте выбрать другой.</p>';
            return;
        }
        filteredColleges.forEach(college => {
            const card = document.createElement('div');
            card.className = 'college-card';
            card.setAttribute('data-city', college.city);
            card.innerHTML = `
                <h4>${college.name}</h4>
                <p><strong>Город:</strong> ${college.city}</p>
                <p><strong>Специальности:</strong> ${college.specialties}</p>
                <p><strong>Проходные баллы:</strong> ${college.score}</p>
                <a href="${college.link}" target="_blank">Подробнее</a>
            `;
            collegeListContainer.appendChild(card);
        });
    }

    function filterColleges() {
        const selectedCity = cityFilter.value;
        const filtered = selectedCity 
            ? collegesData.filter(college => college.city === selectedCity)
            : collegesData;
        displayColleges(filtered);
    }

    // --- Чек-листы (сохранение состояния в localStorage) ---
    const checklistContainer = document.getElementById('checklist-container');
    
    function saveChecklistItem(checkbox) {
        const itemId = checkbox.id || `item_${checkbox.labels[0].textContent.trim()}`; // Уникальный ID для чек-бокса
        localStorage.setItem(`checklist-${itemId}`, checkbox.checked);
    }

    function loadChecklistState() {
        checklistContainer.querySelectorAll('input[type="checkbox"]').forEach(checkbox => {
            const itemId = checkbox.id || `item_${checkbox.labels[0].textContent.trim()}`;
            if (localStorage.getItem(`checklist-${itemId}`) === 'true') {
                checkbox.checked = true;
            }
        });
    }

    checklistContainer.addEventListener('change', (event) => {
        if (event.target.type === 'checkbox') {
            saveChecklistItem(event.target);
        }
    });

    // --- Инициализация при загрузке страницы ---
    
    // Инициализация фильтра колледжей
    filterColleges(); 
    
    // Загрузка состояния чек-листов
    loadChecklistState();

    // Привязка ОГЭ калькуляторов при загрузке (если они не были привязаны через HTML)
    // Если у вас уже есть кнопки с onclick="calculateOgeScore('subject')" в HTML, то этот блок не нужен.
    // Если нет, раскомментируйте:
    /*
    document.querySelectorAll('.calculator-item button').forEach(button => {
        button.addEventListener('click', (event) => {
            const calculatorItem = event.target.closest('.calculator-item');
            if (calculatorItem) {
                const subjectId = calculatorItem.querySelector('input[type="number"]').id.replace('-score', '');
                calculateOgeScore(subjectId);
            }
        });
    });
    */
});