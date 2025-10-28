const elem = document.querySelector('#name-input');
const spanElem = document.querySelector('#name-output');

elem.addEventListener('input', (event) => {
    const trimedValue = event.currentTarget.value.trim();
    if(trimedValue === '') {
        spanElem.textContent = 'Anonymous';
    } else {
        spanElem.textContent = trimedValue;
    }
});
