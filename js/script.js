document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('regForm');
    const previewBtn = document.getElementById('previewBtn');
    const submitBtn = document.getElementById('submitBtn');

    const fields = {
        fullName: document.getElementById('fullName'),
        address: document.getElementById('address'),
        mobile: document.getElementById('mobile'),
        email: document.getElementById('email'),
        dob: document.getElementById('dob')
    };

    const errors = {
        fullName: document.getElementById('nameError'),
        address: document.getElementById('addressError'),
        mobile: document.getElementById('mobileError'),
        email: document.getElementById('emailError'),
        gender: document.getElementById('genderError'),
        dob: document.getElementById('dobError')
    };

    // Modal elements
    const modal = document.getElementById('previewModal');
    const closeModal = document.querySelector('.close-modal');
    const previewContent = document.getElementById('previewContent');
    const confirmSubmitBtn = document.getElementById('confirmSubmitBtn');
    const editBtn = document.getElementById('editBtn');

    // Regex Patterns
    const patterns = {
        fullName: /^[a-zA-Z\s]{3,}$/,
        mobile: /^[0-9]{10}$/,
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    };

    const messages = {
        fullName: "Name must contain only alphabets and be at least 3 characters.",
        address: "Address is required.",
        mobile: "Mobile number must be exactly 10 digits.",
        email: "Please enter a valid email address.",
        gender: "Please select a gender.",
        dob: "Date of Birth is required."
    };

    // validation
    Object.keys(fields).forEach(key => {
        fields[key].addEventListener('input', () => {
            validateField(key);
            checkFormValidity();
        });
        fields[key].addEventListener('blur', () => {
            validateField(key);
            checkFormValidity();
        });
    });

    // Radio validation
    const genderRadios = document.getElementsByName('gender');
    genderRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            validateGender();
            checkFormValidity();
        });
    });

    function validateField(key) {
        let valid = true;
        const field = fields[key];
        const value = field.value.trim();

        if (key === 'fullName') {
            valid = patterns.fullName.test(value);
        } else if (key === 'mobile') {
            valid = patterns.mobile.test(value);
        } else if (key === 'email') {
            valid = patterns.email.test(value);
        } else {
            // Address and DOB
            valid = value !== '';
        }

        if (!valid) {
            setError(field, errors[key], messages[key]);
        } else {
            setSuccess(field, errors[key]);
        }
        return valid;
    }

    function validateGender() {
        let selected = false;
        for (const radio of genderRadios) {
            if (radio.checked) {
                selected = true;
                break;
            }
        }
        if (!selected) {
            errors.gender.textContent = messages.gender;
            return false;
        } else {
            errors.gender.textContent = "";
            return true;
        }
    }

    function setError(input, errorSpan, message) {
        input.classList.add('invalid');
        input.classList.remove('valid');
        errorSpan.textContent = message;
    }

    function setSuccess(input, errorSpan) {
        input.classList.remove('invalid');
        input.classList.add('valid');
        errorSpan.textContent = "";
    }

    function checkFormValidity() {
        const isNameValid = patterns.fullName.test(fields.fullName.value.trim());
        const isAddressValid = fields.address.value.trim() !== '';
        const isMobileValid = patterns.mobile.test(fields.mobile.value.trim());
        const isEmailValid = patterns.email.test(fields.email.value.trim());
        const isDobValid = fields.dob.value !== '';

        let isGenderValid = false;
        for (const radio of genderRadios) { if (radio.checked) isGenderValid = true; }

        if (isNameValid && isAddressValid && isMobileValid && isEmailValid && isDobValid && isGenderValid) {
            submitBtn.disabled = false;
        } else {
            submitBtn.disabled = true;
        }
    }

    // Preview Logic
    previewBtn.addEventListener('click', () => {
        let allValid = true;
        Object.keys(fields).forEach(key => {
            if (!validateField(key)) allValid = false;
        });
        if (!validateGender()) allValid = false;

        if (allValid) {
            showPreview();
        } else {
            alert("Please correct the errors in the form before previewing.");
        }
    });

    function showPreview() {
        let gender = "";
        for (const radio of genderRadios) { if (radio.checked) gender = radio.value; }

        const html = `
            <p><strong>Full Name:</strong> ${fields.fullName.value}</p>
            <p><strong>Address:</strong> ${fields.address.value}</p>
            <p><strong>Mobile:</strong> ${fields.mobile.value}</p>
            <p><strong>Email:</strong> ${fields.email.value}</p>
            <p><strong>Gender:</strong> ${gender}</p>
            <p><strong>Date of Birth:</strong> ${fields.dob.value}</p>
        `;
        previewContent.innerHTML = html;
        modal.classList.add('show');
    }

    // Modal Controls
    closeModal.onclick = () => modal.classList.remove('show');
    editBtn.onclick = () => modal.classList.remove('show');
    window.onclick = (event) => {
        if (event.target === modal) modal.classList.remove('show');
    };

    // Final Submission
    confirmSubmitBtn.addEventListener('click', () => {
        saveData();
    });

    // form submit if button enabled
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        showPreview();
    });

    function saveData() {
        let gender = "";
        for (const radio of genderRadios) { if (radio.checked) gender = radio.value; }

        const formData = {
            fullName: fields.fullName.value,
            address: fields.address.value,
            mobile: fields.mobile.value,
            email: fields.email.value,
            gender: gender,
            dob: fields.dob.value,
        };

        // Get existing data or initialize empty array
        const existingData = JSON.parse(localStorage.getItem('userRegistrations')) || [];
        existingData.push(formData);

        localStorage.setItem('userRegistrations', JSON.stringify(existingData));

        alert('Registration Successful! Data saved to Local Storage.');
        modal.classList.remove('show');
        form.reset();
        submitBtn.disabled = true;

        // Remove valid classes
        Object.keys(fields).forEach(key => fields[key].classList.remove('valid'));
    }
});
