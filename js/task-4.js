const formElem = document.querySelector('.login-form');

formElem.addEventListener('submit', e => {
    e.preventDefault();

    const formData = new FormData (formElem);
    const userData = Object.fromEntries(formData.entries());
    
    formData.forEach((value, key) => {
        userData[key] = value.trim();
    })

    if (!userData.email || !userData.password) {{
        alert ('All form fields must be filled in');
        return;
    }}

    console.log(userData)

    formElem.reset();
});

