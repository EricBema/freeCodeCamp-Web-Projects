const themes = [
    {
        name: 'light theme',
        message: 'Switched to Light theme!',
        color: 'white',
        textColor : 'black'
    },
      {
        name: 'dark theme',
        message: 'Switched to Dark theme!',
        color : '#1c1c1c',
        textColor : 'white'
    },
      {
        name: 'neon theme',
        message: 'Switched to neon theme!',
        color: '#c9ff35',
        textColor: 'black'
    },
      {
        name: 'lh theme',
        message: 'Switched to LH theme!',
        color: '#ffec02',
        textColor: 'black'
    }
]

const button = document.getElementById('btn');
const dropDown = document.getElementById('theme-dropdown');
const body = document.querySelector('body');
const menuItems = document.querySelectorAll('[role="menuitem"]')
const statusMsg = document.getElementById('status-msg')

button.addEventListener('click', () => {
    if (dropDown.hasAttribute('hidden')){
        button.setAttribute('aria-expanded', 'true');
        dropDown.removeAttribute('hidden');
    } else {
        button.setAttribute('aria-expanded', 'false');
        dropDown.setAttribute('hidden', '');
    }
   
    console.log(button.getAttribute('aria-expanded'))
})

dropDown.addEventListener('click', () => {
     dropDown.setAttribute('hidden', '');
})

menuItems.forEach((menuItem) => {
    menuItem.addEventListener('click', () => {
        themes.forEach((theme) => {
            if (theme.name === menuItem.textContent.toLowerCase()){
                body.style.backgroundColor = theme.color;
                statusMsg.style.color = theme.textColor;
                statusMsg.innerText = theme.message;
            }
        })
        console.log(menuItem.textContent);
    })
})