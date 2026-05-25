const eventsData = [
    {
        id: 1,
        title: "Весенний IT-Хакатон",
        category: "IT",
        date: "28 Мая 2026, 10:00",
        rawDate: "2026-05-28",
        location: "Аудитория 404, Главный корпус",
        description: "Собери команду и создай рабочий прототип приложения за 48 часов! Лучшие проекты получат поддержку от партнеров университета и ценные призы. Еда и кофе за счет организаторов.",
        image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        title: "Турнир по Волейболу",
        category: "Спорт",
        date: "2 Июня 2026, 16:30",
        rawDate: "2026-06-02",
        location: "Спортивный комплекс",
        description: "Ежегодный межфакультетский турнир по волейболу. Приходи поддержать своих или собирай команду для участия. Победители заберут переходящий кубок!",
        image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        title: "Выставка Digital-арта",
        category: "Искусство",
        date: "5 Июня 2026, 12:00",
        rawDate: "2026-06-05",
        location: "Арт-пространство 'Точка'",
        description: "Работы студентов кафедры дизайна в формате цифровых инсталляций и VR. Погрузитесь в современное искусство и пообщайтесь с авторами проектов.",
        image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        title: "Лекция: Нейросети в учебе",
        category: "IT",
        date: "10 Июня 2026, 15:00",
        rawDate: "2026-06-10",
        location: "Аудитория 201",
        description: "Как правильно использовать AI для написания курсовых и подготовки к экзаменам, не нарушая академическую этику. Спикер: приглашенный Data Scientist.",
        image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        title: "Студенческий Экватор",
        category: "Вечеринки",
        date: "20 Июня 2026, 22:00",
        rawDate: "2026-06-20",
        location: "Клуб 'Neon'",
        description: "Главная вечеринка для третьекурсников! Празднуем середину обучения. Диджей-сет от наших студентов, welcome drink и отличная атмосфера гарантированы.",
        image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    renderEvents(eventsData);
    renderCalendar();
});

function navigateTo(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('page--active');
    });
    
    const targetPage = document.getElementById(pageId);
    if(targetPage) {
        targetPage.classList.add('page--active');
    }

    document.querySelectorAll('.nav__button').forEach(btn => {
        btn.classList.remove('nav__button--active');
    });
    
    if(pageId !== 'details') {
        const activeBtn = document.getElementById(`nav-${pageId}`);
        if(activeBtn) {
            activeBtn.classList.add('nav__button--active');
        }
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderEvents(data) {
    const grid = document.getElementById('events-grid');
    grid.innerHTML = '';

    if(data.length === 0) {
        grid.innerHTML = `<p class="events__empty">В этой категории пока нет событий.</p>`;
        return;
    }

    data.forEach(event => {
        const card = document.createElement('div');
        card.className = "card";
        card.onclick = () => openEventDetails(event.id);
        
        card.innerHTML = `
            <div class="card__image" style="background-image: url('${event.image}')"></div>
            <div class="card__content">
                <span class="card__category">${event.category}</span>
                <h3 class="card__title">${event.title}</h3>
                <div class="card__meta">
                    <svg class="card__icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                    ${event.date}
                </div>
                <button class="card__button">Подробнее</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterEvents(category) {
    document.querySelectorAll('.filters__button').forEach(btn => {
        if(btn.innerText.trim() === category) {
            btn.classList.add('filters__button--active');
        } else {
            btn.classList.remove('filters__button--active');
        }
    });

    if (category === 'Все') {
        renderEvents(eventsData);
    } else {
        const filtered = eventsData.filter(e => e.category === category);
        renderEvents(filtered);
    }
}

function renderCalendar() {
    const list = document.getElementById('calendar-list');
    const sortedEvents = [...eventsData].sort((a, b) => new Date(a.rawDate) - new Date(b.rawDate));

    sortedEvents.forEach(event => {
        const dateParts = event.date.split(' ');
        const day = dateParts[0];
        const month = dateParts[1].substring(0, 3);
        const time = event.date.split(',')[1].trim();

        const item = document.createElement('div');
        item.className = "calendar__item";
        item.onclick = () => openEventDetails(event.id);
        
        item.innerHTML = `
            <div class="calendar__date">
                <span class="calendar__day">${day}</span>
                <span class="calendar__month">${month}</span>
            </div>
            <div class="calendar__info">
                <h4 class="calendar__title">${event.title}</h4>
                <div class="calendar__meta">
                    <span>${time}</span>
                    <span class="calendar__dot">•</span>
                    <span>${event.location}</span>
                </div>
            </div>
            <div class="calendar__tags">
                <span class="calendar__tag">${event.category}</span>
            </div>
        `;
        list.appendChild(item);
    });
}

function openEventDetails(id) {
    const event = eventsData.find(e => e.id === id);
    if(!event) return;

    document.getElementById('detail-title').innerText = event.title;
    document.getElementById('detail-category').innerText = event.category;
    document.getElementById('detail-date').innerText = event.date;
    document.getElementById('detail-location').innerText = event.location;
    document.getElementById('detail-description').innerText = event.description;
    document.getElementById('form-event-id').value = event.id;
    
    const imageEl = document.getElementById('detail-image');
    imageEl.style.backgroundImage = `url('${event.image}')`;

    document.getElementById('registration-form').reset();

    navigateTo('details');
}

function handleRegistration(e) {
    e.preventDefault();
    
    showToast("Вы успешно зарегистрированы на мероприятие!");
    
    e.target.reset();
    
    setTimeout(() => {
        navigateTo('home');
    }, 2500);
}

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').innerText = message;
    
    toast.classList.add('toast--show');
    
    setTimeout(() => {
        toast.classList.remove('toast--show');
    }, 3000);
}