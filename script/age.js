var dateInput = document.getElementById('date');
var nameInput = document.getElementById('name');
var inputTag = document.getElementById('inputTag');
var ageForm = document.getElementById('ageCal');
ageForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var fullName = nameInput.value;
    var value = dateInput.value;
    if (!fullName && !value) {
        alert("Please enter your Name and select your DOB");
        return;
    }
    else if (!fullName) {
        alert("Please enter your Name");
        return;
    }
    else if (!value) {
        alert("".concat(fullName, ", please select your DOB"));
        return;
    }
    else {
        var birthDate = new Date(value);
        var currDate = new Date();
        var yearDiff = currDate.getFullYear() - birthDate.getFullYear();
        var monthDiff = currDate.getMonth() - birthDate.getMonth();
        var days = currDate.getDate() - birthDate.getDate();
        // if (monthDiff < 0 || (monthDiff === 0 && currDate.getDate() < birthDate.getDate())) {
        //     yearDiff--;
        // }
        if (days < 0) {
            monthDiff--;
            var prevMonth = new Date(currDate.getFullYear(), currDate.getMonth(), 0);
            days += prevMonth.getDate();
        }
        if (monthDiff < 0) {
            yearDiff--;
            monthDiff += 12;
        }
        inputTag.textContent = "Hello ".concat(fullName, ", Your Age is ").concat(yearDiff, " years ").concat(monthDiff, " months and ").concat(days, " days");
        inputTag.className = 'text-success';
        dateInput.value = '';
        nameInput.value = '';
    }
});
