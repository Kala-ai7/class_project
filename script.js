// Основной файл JavaScript

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация приложения
    initApp();
    
    // Настройка обработчиков событий
    setupEventListeners();
});

// Инициализация приложения
function initApp() {
    // Показываем выбор класса при загрузке
    showClassSelection();
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Клик по классу
    document.querySelectorAll('.class-card').forEach(card => {
        card.addEventListener('click', function() {
            const className = this.getAttribute('data-class');
            showStudentsList(className);
        });
    });
    
    // Кнопка "Назад" из списка учеников
    document.getElementById('back-to-classes').addEventListener('click', showClassSelection);
    
    // Кнопка "Назад" из профиля ученика
    document.getElementById('back-to-students').addEventListener('click', function() {
        showStudentsList(currentClassName);
    });
    
    // Клик по заголовкам разделов (аккордеон)
    document.querySelectorAll('.section-header').forEach(header => {
        header.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const arrow = this.querySelector('.arrow');
            
            if (content.style.display === 'block') {
                content.style.display = 'none';
                arrow.classList.remove('fa-chevron-up');
                arrow.classList.add('fa-chevron-down');
            } else {
                content.style.display = 'block';
                arrow.classList.remove('fa-chevron-down');
                arrow.classList.add('fa-chevron-up');
            }
        });
    });
}

// Глобальная переменная для хранения текущего класса
let currentClassName = '8а';

// Показать выбор класса
function showClassSelection() {
    document.getElementById('class-selection').classList.add('active-section');
    document.getElementById('class-selection').classList.remove('hidden-section');
    document.getElementById('student-list').classList.add('hidden-section');
    document.getElementById('student-list').classList.remove('active-section');
    document.getElementById('student-profile').classList.add('hidden-section');
    document.getElementById('student-profile').classList.remove('active-section');
}

// Показать список учеников
function showStudentsList(className) {
    currentClassName = className; // Сохраняем текущий класс
    // Обновляем заголовок
    document.getElementById('current-class-title').textContent = `${className} сыныбы - Оқушылар тізімі`;
    
    // Рендерим список учеников
    renderStudentsList(className);
    
    // Показываем нужную секцию
    document.getElementById('class-selection').classList.add('hidden-section');
    document.getElementById('class-selection').classList.remove('active-section');
    document.getElementById('student-list').classList.add('active-section');
    document.getElementById('student-list').classList.remove('hidden-section');
    document.getElementById('student-profile').classList.add('hidden-section');
    document.getElementById('student-profile').classList.remove('active-section');
}

// Рендер списка учеников
function renderStudentsList(className) {
    const container = document.getElementById('students-container');
    const classStudents = studentsData.filter(student => student.class === className);
    
    let html = '';
    
    classStudents.forEach((student, index) => {
        const cattell = student.tests && student.tests.cattell !== undefined ? student.tests.cattell : '-';
        const digital = student.tests && student.tests.digital !== undefined ? student.tests.digital : '-';
        html += `
            <div class="student-card" data-id="${student.id}">
                <div class="student-number">${index + 1}</div>
                <div class="student-avatar">
                    <img src="${student.photo}" alt="${student.lastName} ${student.firstName}" 
                         onerror="this.src='https://via.placeholder.com/70x70/2a5298/ffffff?text=${student.firstName.charAt(0)}'">
                </div>
                <div class="student-info">
                    <h3>${student.lastName} ${student.firstName}</h3>
                    <p>Кэттелл: ${cattell} | Цифралық: ${digital}</p>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    // Добавляем обработчики кликов на карточки учеников
    document.querySelectorAll('.student-card').forEach(card => {
        card.addEventListener('click', function() {
            const studentId = parseInt(this.getAttribute('data-id'));
            showStudentProfile(studentId);
        });
    });
}

// Показать профиль ученика
function showStudentProfile(studentId) {
    const student = studentsData.find(s => s.id === studentId);
    
    if (!student) {
        alert('Оқушы табылмады!');
        return;
    }
    
    // Заполняем основную информацию
    document.getElementById('profile-title').textContent = `${student.lastName} ${student.firstName}`;
    document.getElementById('student-photo').src = student.photo;
    document.getElementById('student-photo').alt = `${student.lastName} ${student.firstName}`;
    document.getElementById('student-class').textContent = student.class;
    document.getElementById('student-birthdate').textContent = student.birthDate || 'Деректер жоқ';
    
    // Заполняем разделы профиля
    renderTests(student.tests);
    renderPerformance(student.performance);
    renderCompetitions(student.competitions);
    renderOlympiads(student.olympiads);
    renderClubs(student.clubs);
    renderSports(student.sports);
    
    // Открываем все разделы по умолчанию
    document.querySelectorAll('.section-content').forEach(content => {
        content.style.display = 'block';
    });
    
    document.querySelectorAll('.section-header .arrow').forEach(arrow => {
        arrow.classList.remove('fa-chevron-down');
        arrow.classList.add('fa-chevron-up');
    });
    
    // Показываем нужную секцию
    document.getElementById('class-selection').classList.add('hidden-section');
    document.getElementById('class-selection').classList.remove('active-section');
    document.getElementById('student-list').classList.add('hidden-section');
    document.getElementById('student-list').classList.remove('active-section');
    document.getElementById('student-profile').classList.add('active-section');
    document.getElementById('student-profile').classList.remove('hidden-section');
}

// Рендер раздела "Тест нәтижелері"
function renderTests(tests) {
    const container = document.getElementById('tests-content');
    
    if (!tests || (!tests.cattell && !tests.digital)) {
        container.innerHTML = '<p class="no-data">Тест деректері жоқ</p>';
        return;
    }
    
    let html = '<div class="tests-grid">';
    
    if (tests.cattell !== undefined || tests.cattell === '0') {
        html += `
            <div class="test-card">
                <h4>Кэттелл тесті</h4>
                <div class="test-score">${tests.cattell}</div>
                ${tests.torrens === '*' ? '<div class="test-badge">Творчестволық</div>' : ''}
            </div>
        `;
    }
    
    if (tests.digital !== undefined || tests.digital === '0') {
        html += `
            <div class="test-card">
                <h4>Цифрлық тест</h4>
                <div class="test-score">${tests.digital}</div>
            </div>
        `;
    }
    
    html += '</div>';
    container.innerHTML = html;
}

// Рендер раздела "Білім сапасы мен үлгерімі"
function renderPerformance(performance) {
    const container = document.getElementById('performance-content');
    
    if (!performance || Object.keys(performance).length === 0) {
        container.innerHTML = '<p class="no-data">Білім сапасы деректері жоқ</p>';
        return;
    }
    
    let html = '<div class="performance-grid">';
    
    if (performance.term1) {
        html += `
            <div class="term-card">
                <h4>1 тоқсан</h4>
                <div class="grade">${performance.term1}</div>
            </div>
        `;
    }
    
    if (performance.term2) {
        html += `
            <div class="term-card">
                <h4>2 тоқсан</h4>
                <div class="grade">${performance.term2}</div>
            </div>
        `;
    }
    
    if (performance.term3) {
        html += `
            <div class="term-card">
                <h4>3 тоқсан</h4>
                <div class="grade">${performance.term3}</div>
            </div>
        `;
    }
    
    if (performance.term4) {
        html += `
            <div class="term-card">
                <h4>4 тоқсан</h4>
                <div class="grade">${performance.term4}</div>
            </div>
        `;
    }
    
    if (performance.average) {
        html += `
            <div class="term-card" style="border-top-color: #ffd700;">
                <h4>Орташа балл</h4>
                <div class="grade" style="color: #ffd700;">${performance.average}</div>
            </div>
        `;
    }
    
    html += '</div>';
    container.innerHTML = html;
}

// Рендер раздела "Байқаулар, интеллектуалық жарыстар"
function renderCompetitions(competitions) {
    const container = document.getElementById('competitions-content');
    
    if (!competitions || competitions.length === 0) {
        container.innerHTML = '<p class="no-data">Байқауларға қатыспаған</p>';
        return;
    }
    
    let html = '';
    
    competitions.forEach(comp => {
        let placeClass = '';
        const placeStr = String(comp.place);
        if (placeStr === '1' || placeStr === '1-орын') placeClass = 'gold';
        else if (placeStr === '2' || placeStr === '2-орын') placeClass = 'silver';
        else if (placeStr === '3' || placeStr === '3-орын') placeClass = 'bronze';
        
        html += `
            <div class="achievement-card">
                <div class="achievement-icon ${placeClass}">
                    <i class="fas fa-trophy"></i>
                </div>
                <div class="achievement-details">
                    <h4>${comp.name}</h4>
                    <p>${comp.level ? comp.level + ' • ' : ''}${comp.place} • ${comp.year} жыл</p>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Рендер раздела "Олимпиадалар"
function renderOlympiads(olympiads) {
    const container = document.getElementById('olympiads-content');
    
    if (!olympiads || olympiads.length === 0) {
        container.innerHTML = '<p class="no-data">Олимпиадаларға қатыспаған</p>';
        return;
    }
    
    let html = '';
    
    olympiads.forEach(olymp => {
        let placeClass = '';
        const placeStr = String(olymp.place);
        if (placeStr === '1' || placeStr === '1-орын') placeClass = 'gold';
        else if (placeStr === '2' || placeStr === '2-орын') placeClass = 'silver';
        else if (placeStr === '3' || placeStr === '3-орын') placeClass = 'bronze';
        
        html += `
            <div class="achievement-card">
                <div class="achievement-icon ${placeClass}">
                    <i class="fas fa-medal"></i>
                </div>
                <div class="achievement-details">
                    <h4>${olymp.subject}</h4>
                    <p>${olymp.level} • ${olymp.place} • ${olymp.year} жыл</p>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Рендер раздела "Үйірмелер"
function renderClubs(clubs) {
    const container = document.getElementById('clubs-content');
    
    if (!clubs || clubs.length === 0) {
        container.innerHTML = '<p class="no-data">Үйірмелерге қатыспайды</p>';
        return;
    }
    
    let html = '<div class="clubs-list">';
    
    clubs.forEach(club => {
        html += `
            <div class="club-card">
                <i class="fas fa-palette"></i>
                <span>${club}</span>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

// Рендер раздела "Спорт түрлері"
function renderSports(sports) {
    const container = document.getElementById('sports-content');
    
    if (!sports || sports.length === 0) {
        container.innerHTML = '<p class="no-data">Спортпен айналыспайды</p>';
        return;
    }
    
    let html = '<div class="sports-list">';
    
    sports.forEach(sport => {
        html += `
            <div class="sport-card">
                <i class="fas fa-running"></i>
                <span>${sport}</span>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}