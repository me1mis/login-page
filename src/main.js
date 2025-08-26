const user = [ "m@mail.ru" , "182010"]

function eMailCheck(){
    let eMailInput = document.loginCheck.eMail

    if(eMailInput.value == user[0]){
        eMailInput.style.border = '2px solid green'
        document.querySelectorAll('span')[0].innerHTML = "<i class='fa-solid fa-check color'></i>"
    }else{
        eMailInput.style.border = '2px solid red'
        document.querySelectorAll('span')[0].innerHTML = "<i class='fa-solid fa-times error'></i>"
    }
}


function passwordCheck(){
    let passwordInput = document.loginCheck.password

    if(passwordInput.value == user[1]){
        passwordInput.style.border = '2px solid green'
        document.querySelectorAll('span')[1].innerHTML = "<i class='fa-solid fa-check color'></i>"
    }else{
        passwordInput.style.border = '2px solid red'
        document.querySelectorAll('span')[1].innerHTML = "<i class='fa-solid fa-times error'></i>"
    }
}