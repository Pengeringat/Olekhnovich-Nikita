// Кнопка "Узнать больше"
document.getElementById('learnMoreBtn').addEventListener('click', function(e) {
    e.preventDefault();
    alert('Больше информации скоро появится! Спасибо за интерес.');
});

// Клик по блокам features
const featureButtons = document.querySelectorAll('.feature-item');
featureButtons.forEach(button => {
    button.addEventListener('click', function() {
        const blockName = this.querySelector('h3')?.innerText || 'блок';
        alert(`Вы выбрали: ${blockName}`);
    });
});

// Отправка формы обратного звонка
document.getElementById('callbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Ваш вопрос отправлен. Ожидайте звонка!');
    this.reset();
});

// новая форма заказа 
const orderForm = document.getElementById('orderForm');
const firstName = document.getElementById('firstName');
const lastName = document.getElementById('lastName');
const middleName = document.getElementById('middleName');
const phone = document.getElementById('phone');
const address = document.getElementById('address');
const passengers = document.getElementById('passengers');

// Блоки для сообщений об ошибках
const firstNameMsg = document.getElementById('firstNameMsg');
const lastNameMsg = document.getElementById('lastNameMsg');
const middleNameMsg = document.getElementById('middleNameMsg');
const phoneMsg = document.getElementById('phoneMsg');
const addressMsg = document.getElementById('addressMsg');
const passengersMsg = document.getElementById('passengersMsg');

// Блок вывода результата
const orderResult = document.getElementById('orderResult');

// Функции валидации
function validateName(value, fieldName) {
    const regex = /^[A-Za-zА-Яа-яЁё\s\-]+$/;
    if (!value.trim()) return `${fieldName} обязательно для заполнения`;
    if (!regex.test(value.trim())) return `${fieldName} должно содержать только буквы, пробелы или дефис`;
    if (value.trim().length < 2) return `${fieldName} должно быть не менее 2 символов`;
    return '';
}

function validatePhone(value) {
    const regex = /^\+7\d{10}$/;
    if (!value.trim()) return 'Телефон обязателен';
    if (!regex.test(value.trim())) return 'Телефон должен быть в формате +79991234567 (ровно 11 цифр после +7)';
    return '';
}

function validateAddress(value) {
    if (!value.trim()) return 'Адрес отправления обязателен';
    if (value.trim().length < 5) return 'Адрес должен содержать минимум 5 символов';
    return '';
}

function validatePassengers(value) {
    const num = Number(value);
    if (value === '') return 'Укажите количество товара';
    if (isNaN(num) || !Number.isInteger(num)) return 'Введите целое число';
    if (num < 0 || num > 5) return 'Количество товара должно быть от 0 до 5';
    return '';
}

// Функция очистки ошибок
function clearErrors() {
    firstNameMsg.textContent = '';
    lastNameMsg.textContent = '';
    middleNameMsg.textContent = '';
    phoneMsg.textContent = '';
    addressMsg.textContent = '';
    passengersMsg.textContent = '';
}

// Обработка отправки формы
orderForm.addEventListener('submit' , function(e) {
    e.preventDefault();
    clearErrors();
    
    // Валидация
    const firstNameError = validateName(firstName.value, 'Имя');
    const lastNameError = validateName(lastName.value, 'Фамилия');
    const middleNameError = validateName(middleName.value, 'Отчество');
    const phoneError = validatePhone(phone.value);
    const addressError = validateAddress(address.value);
    const passengersError = validatePassengers(passengers.value);
    
    let isValid = true;
    
    if (firstNameError) {
        firstNameMsg.textContent = firstNameError;
        isValid = false;
    }
    if (lastNameError) {
        lastNameMsg.textContent = lastNameError;
        isValid = false;
    }
    if (middleNameError) {
        middleNameMsg.textContent = middleNameError;
        isValid = false;
    }
    if (phoneError) {
        phoneMsg.textContent = phoneError;
        isValid = false;
    }
    if (addressError) {
        addressMsg.textContent = addressError;
        isValid = false;
    }
    if (passengersError) {
        passengersMsg.textContent = passengersError;
        isValid = false;
    }
    
    if (!isValid) return;
    
    // Сбор данных
    const formData = {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        middleName: middleName.value.trim(),
        phone: phone.value.trim(),
        address: address.value.trim(),
        passengers: passengers.value
    };
    
    // Вывод в блок под формой
    orderResult.classList.add('show');
    orderResult.innerHTML = `
        <h3>Ваш заказ:</h3>
        <p><strong>Имя:</strong> ${formData.firstName}</p>
        <p><strong>Фамилия:</strong> ${formData.lastName}</p>
        <p><strong>Отчество:</strong> ${formData.middleName}</p>
        <p><strong>Телефон:</strong> ${formData.phone}</p>
        <p><strong>Адрес отправления:</strong> ${formData.address}</p>
        <p><strong>Количество товара:</strong> ${formData.passengers}</p>
    `;
    
    // Также выводим alert с данными
    alert(`Заказ оформлен!\n\nИмя: ${formData.firstName} ${formData.lastName} ${formData.middleName}\nТелефон: ${formData.phone}\nАдрес: ${formData.address}\nкол-во товара: ${formData.passengers}`);
    
    // Очистка формы
    orderForm.reset();
});


// Клик по логотипу меняет цвет фона header и footer на случайный градиент
const logo = document.getElementById('mainLogo');
const header = document.getElementById('header');
const footer = document.querySelector('.footer');

logo.addEventListener('click', function() {
    const randomColor1 = '#' + Math.floor(Math.random()*16777215).toString(16);
    const randomColor2 = '#' + Math.floor(Math.random()*16777215).toString(16);
    const randomColor3 = '#' + Math.floor(Math.random()*16777215).toString(16);
    
    header.style.background = `linear-gradient(to bottom, ${randomColor1}, ${randomColor2}, ${randomColor3})`;
    footer.style.background = `linear-gradient(to bottom, ${randomColor1}, ${randomColor2}, ${randomColor3})`;
});

// Двойной клик по заголовку "Что Вам необходимо?" меняет цвет текста
const featuresTitle = document.getElementById('featuresTitle');
featuresTitle.addEventListener('dblclick', function() {
    const randomColor = '#' + Math.floor(Math.random()*16777215).toString(16);
    
    
    this.style.color = randomColor;
    this.style.backgroundColor = randomBg;
    this.style.transition = 'all 0.3s';
    this.style.padding = '10px 20px';
    this.style.borderRadius = '30px';
});