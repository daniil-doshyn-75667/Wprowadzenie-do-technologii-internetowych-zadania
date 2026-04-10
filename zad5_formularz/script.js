document.getElementById('contactForm').addEventListener('submit', function(event) {
    // Zatrzymanie domyślnego wysyłania formularza (brak backendu)
    event.preventDefault();

    // Resetowanie komunikatów o błędach
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(el => el.textContent = '');
    document.getElementById('successMessage').style.display = 'none';

    let isValid = true;

    // Pobranie wartości pól
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Wyrażenia regularne
    const noDigitsRegex = /^[^0-9]*$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Walidacja Imienia
    if (!firstName) {
        document.getElementById('firstNameError').textContent = "Imię jest wymagane.";
        isValid = false;
    } else if (!noDigitsRegex.test(firstName)) {
        document.getElementById('firstNameError').textContent = "Imię nie może zawierać cyfr.";
        isValid = false;
    }

    // Walidacja Nazwiska
    if (!lastName) {
        document.getElementById('lastNameError').textContent = "Nazwisko jest wymagane.";
        isValid = false;
    } else if (!noDigitsRegex.test(lastName)) {
        document.getElementById('lastNameError').textContent = "Nazwisko nie może zawierać cyfr.";
        isValid = false;
    }

    // Walidacja E-mail
    if (!email) {
        document.getElementById('emailError').textContent = "E-mail jest wymagany.";
        isValid = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById('emailError').textContent = "Wprowadź poprawny adres e-mail.";
        isValid = false;
    }

    // Walidacja Wiadomości
    if (!message) {
        document.getElementById('messageError').textContent = "Wiadomość nie może być pusta.";
        isValid = false;
    }

    // Jeśli wszystkie dane są poprawne
    if (isValid) {
        document.getElementById('successMessage').style.display = 'block';
        this.reset(); // Czyszczenie formularza po sukcesie
    }
});