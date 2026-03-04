const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];

const btn = document.getElementById('btn');
const color = document.querySelector('.color');

btn.addEventListener('click', ()=>{
    let hexColor = "#"; //start with # because hex values start with a #

    //use a for loop to loop through the array 6 times to get 6 characters fromt he array
    for(let i = 0; i<6; i++){
        // get random number from randomnumber function
        let randomNumber = getRandomNumber();
        // after every iteration add a random value from the hex array to the hexColor variable
        hexColor += hex[randomNumber];
    }

    // log hex color after iteration
    console.log(hexColor);

    //change background of body to generated hex color and show the hex color text
    document.body.style.backgroundColor = hexColor;
    color.innerHTML = hexColor;
})

function getRandomNumber(){
    return Math.floor(Math.random() * hex.length);
}