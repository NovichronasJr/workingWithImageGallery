const displayedImage = document.querySelector('.displayed-img');
const thumbBar = document.querySelector('.thumb-bar');

const btn = document.querySelector('button');
const overlay = document.querySelector('.overlay');
const head = document.querySelector('.text-display')
let darken = true;
/* Declaring the array of image filenames */
const images = ['./images/pic1.jpg','./images/pic2.jpg','./images/pic3.jpg','./images/pic4.jpg','./images/pic5.jpg']
/* Declaring the alternative text for each image file */
const imgtext = ['eye','shell','flower','mural','butter-fly']
/* Looping through images */

for(let i = 0 ; i < images.length ;i++){
const newImage = document.createElement('img');
newImage.setAttribute('src', images[i]);
newImage.setAttribute('alt', imgtext[i]);
thumbBar.appendChild(newImage);
}

/* Wiring up the Darken/Lighten button */

thumbBar.addEventListener('click',(e)=>{
    let img = e.target.getAttribute('src')
    displayedImage.setAttribute('src',img)
    for(let i = 0 ; i < images.length ; i++)
    {
        if(images[i] === img)
        {
            head.innerText = imgtext[i];
        }
    }
    
})

btn.addEventListener('click',()=>{
    if(darken)
    {
        overlay.style.backgroundColor = "rgb(0,0,0,0.3)"
        head.style.color = "white"
        head.style.display = "block"
        darken = !darken

    }else{
        overlay.style.backgroundColor = "rgb(0,0,0,0)"
         head.style.display = "none"
        darken = !darken
    }
})