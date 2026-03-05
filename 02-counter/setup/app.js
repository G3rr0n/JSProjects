//set initial count to 0
let count = 0;

//get html value to be placing count value
let value = document.getElementById('value');

// get all elements with btn class
let btns = document.querySelectorAll(".btn");

btns.forEach((btn)=>{
    btn.addEventListener("click", (event)=>{
        const btnStyle = event.currentTarget.classList;
        console.log(btnStyle)
        if (btnStyle.contains('decrease')) {
            count--;
            value.innerHTML = count;
        } else if(btnStyle.contains('reset')){
            count = 0;
            value.innerHTML = count;
        }else if(btnStyle.contains('increase')){
            count++;
            value.innerHTML = count;
        }

        if(count > 0){
            value.style.color = "green";
        }else if(count < 0){
            value.style.color = "red";
        }else{
            value.style.color = "black";
        }
    })
})