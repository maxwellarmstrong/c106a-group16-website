const passwordForm = document.getElementById('password-form');
const passwordInput = document.getElementById('website-password');
const submitButton = passwordForm.querySelector('button');
const passwordFeedback = document.getElementById('password-feedback');

passwordForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (passwordInput.value !== 'haoru') {
        passwordFeedback.textContent = 'Incorrect password. Try again.';
        passwordInput.select();
        return;
    }

    const reportTemplate = document.getElementById('project-report');
    document.body.id = 'top';
    document.body.replaceChildren(reportTemplate.content);
    document.title = 'From hand to HexFellow · EECS C106A Group 16';

    const destination = document.getElementById(window.location.hash.slice(1));
    if (destination) {
        destination.scrollIntoView();
    }
});

submitButton.disabled = false;
