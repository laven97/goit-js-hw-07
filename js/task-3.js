const elem = document.querySelector('#name-input');

elem.addEventListener('input', (event) => {
    const nameOutput = document.querySelector('#name-output');
    if(event.currentTarget.value === ''){
        nameOutput.textContent = 'Anonymous';
    }else {
        nameOutput.textContent = event.currentTarget.value;
    }
});
