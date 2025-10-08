document.addEventListener('DOMContentLoaded', () => {
    const daysContainer = document.getElementById('days');
    const prevMonthBtn = document.getElementById('prevMonth');
    const nextMonthBtn = document.getElementById('nextMonth');
    const monthAndYear = document.getElementById('monthAndYear');
    let currentYear = new Date().getFullYear();
    let currentMonth = new Date().getMonth();

    const renderCalendar = () => {
        daysContainer.innerHTML = '';
        
        const firstDay = new Date(currentYear, currentMonth, 1);
        const lastDay = new Date(currentYear, currentMonth + 1, 0);
        const dateString = firstDay.toLocaleDateString('pl-PL', { month: 'long', year: 'numeric' });
        
        monthAndYear.textContent = dateString;

        // Dostosowanie do pierwszego dnia miesiąca
        const startDayOfWeek = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;

        for (let i = 0; i < startDayOfWeek; i++) {
            const spacer = document.createElement('div');
            spacer.classList.add('day');
            
            daysContainer.appendChild(spacer);
        }

        for (let i = 1; i <= lastDay.getDate(); i++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('day');
            
            const dayOfWeek = new Date(currentYear, currentMonth, i).getDay();
            
            if (dayOfWeek === 0 || dayOfWeek === 6) {
                dayElement.classList.add('weekend');
            }

            if (i === new Date().getDate() 
                && currentMonth === new Date().getMonth() 
                && currentYear === new Date().getFullYear()) {
                dayElement.classList.add('today');
            }

            dayElement.textContent = i;
            daysContainer.appendChild(dayElement);
        }
    };

    prevMonthBtn.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });

    renderCalendar();
});
