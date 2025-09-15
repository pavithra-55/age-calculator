const dateInput = document.getElementById('date') as HTMLInputElement;
const nameInput = document.getElementById('name') as HTMLInputElement;
const inputTag = document.getElementById('inputTag') as HTMLElement;
const ageForm = document.getElementById('ageCal') as HTMLFormElement; 


ageForm.addEventListener("submit", (e: Event) => {
    e.preventDefault();

    const fullName: string = nameInput.value;
    const value: string = dateInput.value;
    if (!fullName && !value) {
        alert("Please enter your Name and select your DOB");
        return;
    } else if (!fullName) {
        alert("Please enter your Name");
        return;
    } else if (!value) {
        alert(`${fullName}, please select your DOB`);
        return;
    } else {
    
        const birthDate: Date = new Date(value);
        const currDate: Date = new Date();

        let yearDiff: number = currDate.getFullYear() - birthDate.getFullYear();
        let monthDiff: number = currDate.getMonth() - birthDate.getMonth();
        let days: number = currDate.getDate() - birthDate.getDate();

        // if (monthDiff < 0 || (monthDiff === 0 && currDate.getDate() < birthDate.getDate())) {
        //     yearDiff--;
        // }
        if (days < 0) {
            monthDiff--;
            const prevMonth = new Date(currDate.getFullYear(), currDate.getMonth(), 0);
            days += prevMonth.getDate();
        }

        if (monthDiff < 0) {
            yearDiff--;
            monthDiff += 12;
        }

        inputTag.textContent = `Hello ${fullName}, Your Age is ${yearDiff} years ${monthDiff} months and ${days} days`;
        inputTag.className = 'text-success';
        dateInput.value = '';
        nameInput.value = '';
    }
});