
const intMethods = () => {

 addBodyStyleAndContent();

 addButtonEvents();


}

const addBodyStyleAndContent = () => {

    document.body.style.backgroundColor = '#B0FFFA';

    appendDiv();
}

const appendDiv = () => {
   const div = document.createElement('DIV')

   div.setAttribute('id' , 'joke-container')
   div.classList.add('center-div')

   appendHeadding(div);
   appendJokes(div);
   appendButton(div);

   document.body.appendChild(div)
}

const appendJokes = div => {
    const jokeDiv = document.createElement('DIV')
    jokeDiv.id = 'jokediv'
    jokeDiv.classList.add('joke-div')

    const headding = document.createElement('H1')
    headding.id = 'loading'
    headding.textContent = "Loading..."

    jokeDiv.appendChild(headding)
    div.appendChild(jokeDiv)

}

const appendHeadding = div =>{
    const headding = document.createElement('H2');
    headding.textContent = "chuck norris jokes"
    headding.style.color = 'gray'

    div.appendChild(headding)
}

const appendButton = div => {
   const button = document.createElement('BUTTON')
   button.id = 'jokeBtn'
   button.value = "Click Me"
   button.textContent = "Generate Joke"
   
   div.appendChild(button)
}

const addButtonEvents = () => {

    const button  = document.querySelector('#jokeBtn');
    const jokeHeadding = document.querySelector('#loading')

    const paragraph = document.createElement('P');
    
    button.addEventListener('click',() => {

    const fetchedXhr = new XMLHttpRequest();

    fetchedXhr.open('GET', 'https://api.chucknorris.io/jokes/random')

    fetchedXhr.onreadystatechange = function(){
    if(this.readyState === 4 && this.status === 200){
        const response = JSON.parse(this.responseText).value
        paragraph.textContent = response
        paragraph.style.fontSize = "30px"
        jokeHeadding.replaceWith(paragraph)

    }
    }

    fetchedXhr.send();
    });

    
}

document.addEventListener('DOMContentLoaded',intMethods);
