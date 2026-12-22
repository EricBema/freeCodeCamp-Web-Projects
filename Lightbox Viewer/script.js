const galleryImg = document.querySelectorAll('.gallery-item');
const lightbox = document.querySelector('.lightbox')
const lightboxImg = document.getElementById('lightbox-img')
const closeBtn = document.getElementById('close-btn')

galleryImg.forEach((img) => {
    img.addEventListener('click', () => {
        const imgSrc = img.src;
        const imgUrl = imgSrc.replace('-thumbnail', '')
        
        lightbox.style.display = 'flex'

        lightboxImg.src = imgUrl
    })
})

lightbox.addEventListener('click', () => {
    lightbox.style.display ='none'
});
closeBtn.addEventListener('click', () => {
    lightbox.style.display ='none'
})