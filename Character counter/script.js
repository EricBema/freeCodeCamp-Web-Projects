const txtInput = document.getElementById('text-input');
const charCount = document.getElementById('char-count');

function getTrimmed(text,limit = 50){
    return text.slice(0, limit)
}

txtInput.addEventListener('input', ()=> {
    txtInput.value = getTrimmed(txtInput.value);

    const currentLength = txtInput.value.length;
    charCount.textContent = `Character Count: ${currentLength}/50`;
    charCount.classList.toggle('max-limit', currentLength === 50);
})

