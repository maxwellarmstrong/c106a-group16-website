const passwordForm = document.getElementById('password-form');
const passwordInput = document.getElementById('website-password');
const submitButton = passwordForm.querySelector('button');
const passwordFeedback = document.getElementById('password-feedback');

passwordForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (passwordInput.value !== 'haoru') {
        passwordFeedback.textContent = 'Incorrect password. Try again.';
        passwordInput.select();
        return;
    }

    passwordInput.value = '';
    passwordInput.disabled = true;
    submitButton.disabled = true;
    passwordFeedback.textContent = 'Loading project report...';

    try {
        const response = await fetch('report.html');
        if (!response.ok) {
            throw new Error('Could not load the report.');
        }

        const reportHtml = await response.text();
        const reportDocument = new DOMParser().parseFromString(reportHtml, 'text/html');
        const reportTemplate = reportDocument.querySelector('template#project-report');
        if (!reportTemplate) {
            throw new Error('Report content is missing.');
        }

        document.body.id = 'top';
        document.body.replaceChildren(document.importNode(reportTemplate.content, true));
        document.title = reportDocument.title;

        const destination = document.getElementById(window.location.hash.slice(1));
        if (destination) {
            destination.scrollIntoView();
        }
    } catch (error) {
        passwordFeedback.textContent = 'Could not load the report. Please try again.';
        passwordInput.disabled = false;
        submitButton.disabled = false;
        passwordInput.focus();
    }
});

submitButton.disabled = false;
