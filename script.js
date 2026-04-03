let secretNumber = Math.floor(Math.random() * 100) + 1;
let tries = 0;

const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const resetBtn = document.getElementById('reset-btn');
const guessResult = document.getElementById('guess-result');
const tryCount = document.getElementById('try-count');

guessBtn.addEventListener('click', () => {
    const guess = parseInt(guessInput.value);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        guessResult.textContent = "Please enter a number between 1 and 100!";
        guessResult.style.color = "red";
        return;
    }
    
    tries++;
    tryCount.textContent = tries;
    
    if (guess === secretNumber) {
        guessResult.textContent = `🎉 Correct! You guessed it in ${tries} tries!`;
        guessResult.style.color = "#48bb78";
        guessBtn.disabled = true;
    } else if (guess > secretNumber) {
        guessResult.textContent = "Too High! ↓";
        guessResult.style.color = "#e53e3e";
    } else {
        guessResult.textContent = "Too Low! ↑";
        guessResult.style.color = "#e53e3e";
    }
    
    guessInput.value = '';
    guessInput.focus();
});

resetBtn.addEventListener('click', () => {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    tries = 0;
    tryCount.textContent = 0;
    guessResult.textContent = '';
    guessBtn.disabled = false;
    guessInput.value = '';
    guessInput.focus();
});

const valueInput = document.getElementById('value-input');
const fromUnit = document.getElementById('from-unit');
const converterError = document.getElementById('converter-error');

const kmEl = document.getElementById('km');
const mEl = document.getElementById('m');
const cmEl = document.getElementById('cm');
const mmEl = document.getElementById('mm');

function convertUnits() {
    const value = parseFloat(valueInput.value);
    
    if (isNaN(value) || value < 0) {
        converterError.textContent = "Please enter a valid positive number";
        kmEl.textContent = mEl.textContent = cmEl.textContent = mmEl.textContent = "0";
        return;
    }
    
    converterError.textContent = "";
    
    let meters = 0;
    
    switch(fromUnit.value) {
        case 'km': meters = value * 1000; break;
        case 'm': meters = value; break;
        case 'cm': meters = value / 100; break;
        case 'mm': meters = value / 1000; break;
    }
    
    kmEl.textContent = (meters / 1000).toFixed(4);
    mEl.textContent = meters.toFixed(2);
    cmEl.textContent = (meters * 100).toFixed(2);
    mmEl.textContent = (meters * 1000).toFixed(2);
}

valueInput.addEventListener('input', convertUnits);
fromUnit.addEventListener('change', convertUnits);

const clockEl = document.getElementById('clock');
const greetingEl = document.getElementById('greeting');

function updateClock() {
    const now = new Date();
    
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    
    const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    clockEl.textContent = timeString;
    
    let greeting = "";
    if (hours >= 5 && hours < 12) greeting = "🌅 Good Morning";
    else if (hours >= 12 && hours < 18) greeting = "☀️ Good Afternoon";
    else if (hours >= 18 && hours < 22) greeting = "🌆 Good Evening";
    else greeting = "🌙 Good Night";
    
    greetingEl.textContent = greeting;
}

setInterval(updateClock, 1000);
updateClock();

const submitBtn = document.getElementById('submit-btn');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const ageError = document.getElementById('age-error');
const termsError = document.getElementById('terms-error');
const successMsg = document.getElementById('form-success');

function validateForm() {
    let isValid = true;
    
    nameError.textContent = '';
    emailError.textContent = '';
    ageError.textContent = '';
    termsError.textContent = '';
    successMsg.textContent = '';
    
    const name = document.getElementById('name').value.trim();
    if (name.length < 3) {
        nameError.textContent = "Name must be at least 3 letters";
        isValid = false;
    }
    
    const email = document.getElementById('email').value.trim();
    if (!email.includes('@') || email.length < 5) {
        emailError.textContent = "Please enter a valid email (must contain @)";
        isValid = false;
    }
    
    const age = parseInt(document.getElementById('age').value);
    if (isNaN(age) || age < 18 || age > 60) {
        ageError.textContent = "Age must be between 18 and 60";
        isValid = false;
    }
    
    const termsChecked = document.getElementById('terms').checked;
    if (!termsChecked) {
        termsError.textContent = "You must agree to the terms";
        isValid = false;
    }
    
    if (isValid) {
        successMsg.textContent = "✅ Form Submitted Successfully!";
        successMsg.style.display = "block";
        
        setTimeout(() => {
            document.getElementById('validation-form').reset();
            successMsg.textContent = '';
        }, 3000);
    }
}

submitBtn.addEventListener('click', validateForm);