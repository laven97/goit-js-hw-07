const ulElem = document.querySelector('#categories');
console.log(`Number of categories: ${ulElem.children.length}`);

const liElems = ulElem.querySelectorAll('.item');
liElems.forEach((liElem) => {
    const titleElem = liElem.querySelector('h2');   
    const sublistElems = liElem.querySelectorAll('li');
    
    console.log(`Category: ${titleElem.textContent}`);
    console.log(`Elements: ${sublistElems.length}`);
});