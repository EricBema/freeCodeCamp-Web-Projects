const input = document.getElementById('text-input');
const btn = document.getElementById('check-btn');
const result = document.getElementById('result');

const nonLetterRegex = /[^a-z0-9]/ig;


function checkPalindrome(){
    const word = checkValidation().toLowerCase();
    const reversedWord = word.split('').reverse().join('');
    
    
    result.textContent = reversedWord === word ? `${input.value} is a palindrome` : `${input.value} is not a palindrome`
    // result.textContent = `${word} ${reversedWord}`
}

function checkValidation() {
    if(input.value === ''){
        alert('Please input a value');
    }

    //check if it has numeric values then remove them
    if(nonLetterRegex.test(input.value)){
        return input.value.replace(nonLetterRegex, '')
    }

    return input.value;
}

btn.addEventListener('click', checkPalindrome)
