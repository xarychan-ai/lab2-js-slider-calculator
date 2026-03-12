document.addEventListener('DOMContentLoaded', function() {
    
    // СЛАЙДЕР
    const swiper = new Swiper('.swiper', {
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        autoplay: {
            delay: 3000,
        },
        loop: true,
    });
    
    // КАЛЬКУЛЯТОР
    const rates = {
        replenishable: {
            "6 месяцев": 20,
            "1 год": 22,
            "1.5 года": 15,
            "2 года": 10
        },
        urgent: {
            "3 месяца": 20,
            "6 месяцев": 22,
            "9 месяцев": 23,
            "1 год": 24,
            "1.5 года": 18,
            "2 года": 15
        }
    };
    
    const typeSelect = document.getElementById('depositType');
    const termSelect = document.getElementById('depositTerm');
    const amountInput = document.getElementById('amount');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultDiv = document.getElementById('result');
    
    typeSelect.addEventListener('change', function() {
        const selectedType = this.value;
        
        termSelect.innerHTML = '<option value="">-- Выберите срок --</option>';
        termSelect.disabled = !selectedType;
        
        if (selectedType && rates[selectedType]) {
            for (let term in rates[selectedType]) {
                const option = document.createElement('option');
                option.value = term;
                option.textContent = term + ` (${rates[selectedType][term]}% годовых)`;
                termSelect.appendChild(option);
            }
        }
    });
    
    calculateBtn.addEventListener('click', function() {
        const type = typeSelect.value;
        const term = termSelect.value;
        const amount = parseFloat(amountInput.value);
        
        if (!type) {
            resultDiv.innerHTML = 'Ошибка: выберите вид вклада';
            return;
        }
        
        if (!term) {
            resultDiv.innerHTML = 'Ошибка: выберите срок вклада';
            return;
        }
        
        if (isNaN(amount) || amount < 1000) {
            resultDiv.innerHTML = 'Ошибка: введите сумму от 1000 рублей';
            return;
        }
        
        const rate = rates[type][term];
        
        let years = 1;
        if (term.includes('месяц')) {
            years = parseInt(term) / 12;
        } else if (term === '1.5 года') {
            years = 1.5;
        } else if (term === '2 года') {
            years = 2;
        }
        
        const total = amount * Math.pow(1 + rate / 100, years);
        
        let typeText = type === 'replenishable' ? 'Пополняемый' : 'Срочный';
        
        resultDiv.innerHTML = `
            <strong>Результат:</strong><br>
            Вид вклада: ${typeText}<br>
            Срок: ${term}<br>
            Сумма: ${amount.toFixed(2)} руб<br>
            Ставка: ${rate}%<br>
            <strong>Итого: ${total.toFixed(2)} руб</strong>
        `;
    });
});