const colors = ["green", "red", "rgba(133,122,200)", "#f15025",'purple', 'brown','orange','grey'];

const btn = document.getElementById("btn");
const color = document.querySelector(".color");

btn.addEventListener("click", ()=>{
    const randNumber = getRandomNumber();
    const finalRand = Math.floor(randNumber);
    console.log(finalRand);
    color.innerHTML = colors[finalRand];
    document.body.style.backgroundColor = colors[finalRand];
})


//function to get random number
function getRandomNumber(){
    //math.random returns number from 0 - 1
    // return Math.random();
    // multiply by whole number to get larger numbers and use ceil or floor to get nearest integer
    // the number used to multiply will be the largest number the rand can reach or attain
    // in the case of an array, use array.length
    return Math.random() * colors.length;
}