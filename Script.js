document.getElementById('ticketForm').addEventListener('submit', function(event) {
    // Prevent the default form submission
    event.preventDefault();

    // Get input elements and error/output elements
    const firstNameInput = document.getElementById('firstName');
    const surnameInput = document.getElementById('surname');
    const ageInput = document.getElementById('age');
    const errorMessage = document.getElementById('error-message');
    const ticketOutput = document.getElementById('ticket-output');

    // Reset previous messages/output
    errorMessage.textContent = '';
    ticketOutput.classList.add('hidden');

    // Get trimmed values
    const firstName = firstNameInput.value.trim();
    const surname = surnameInput.value.trim();
    const age = parseInt(ageInput.value.trim(), 10);

    // --- 1. Input Validation ---

    // Validate names are not empty and contain only letters/spaces
    const nameRegex = /^[a-zA-Z\s]+$/;
    if (!firstName || !surname || !nameRegex.test(firstName) || !nameRegex.test(surname)) {
        errorMessage.textContent = 'Please enter a valid First Name and Surname (letters and spaces only).';
        return;
    }

    // Validate age
    if (isNaN(age) || age < 1 || age > 150) {
        errorMessage.textContent = 'Please enter a valid age between 1 and 150.';
        return;
    }

    // --- 2. Price Calculation Logic ---
    let ticketPriceText = '';
    let ticketPriceClass = '';

    if (age >= 1 && age <= 13) {
        // Ages 1 to 13: Free
        ticketPriceText = 'Free (R0)';
        ticketPriceClass = 'price-free';
    } else if (age >= 14 && age <= 18) {
        // Ages 14 to 18: R20
        ticketPriceText = 'R20';
        ticketPriceClass = 'price-youth';
    } else if (age >= 19) {
        // Ages 19 and above: R25
        ticketPriceText = 'R25';
        ticketPriceClass = 'price-adult';
    } else {
        // This should theoretically not be reached due to 'age < 1' validation, but is a safe fallback
        errorMessage.textContent = 'Error calculating price. Please check age.';
        return;
    }

    // --- 3. Display Ticket ---
    
    // Get output spans
    const ticketName = document.getElementById('ticket-name');
    const ticketAge = document.getElementById('ticket-age');
    const ticketPrice = document.getElementById('ticket-price');

    // Set the ticket details
    ticketName.textContent = `${firstName} ${surname}`;
    ticketAge.textContent = age;
    
    // Clear existing price class and apply the new one for styling
    ticketPrice.className = '';
    ticketPrice.textContent = ticketPriceText;
    ticketPrice.classList.add(ticketPriceClass);

    // Show the ticket output area
    ticketOutput.classList.remove('hidden');
});


// Optional: Clear form and hide ticket on Reset
document.getElementById('ticketForm').addEventListener('reset', function() {
    // Wait a brief moment for the form to actually reset before hiding the output
    setTimeout(() => {
        document.getElementById('ticket-output').classList.add('hidden');
        document.getElementById('error-message').textContent = '';
    }, 50); 
});