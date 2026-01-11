let display = document.querySelector('.display')


let clearBtn = () => {
    display.innerHTML = '0'
}

let appendValue = (val) => {
    if(display.innerHTML == '0' || display.innerHTML == 'Error' || display.innerHTML == 'Infinity'){
        display.innerHTML = val
    }
    else{
        display.append(val)
    }
}


let calculate = () => {
    try {
        let result = eval(display.innerHTML)
        display.innerHTML = result.toFixed(4)
    } catch (error) {
        display.innerHTML = 'Error'
    }
}