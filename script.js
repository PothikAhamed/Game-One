
// ================================================

let divone =document.getElementById("divone")
let inputone =document.getElementById("inputone")
let buttonone =document.getElementById("buttonone")
let errorone =document.getElementById("errorone")



let divtwo =document.getElementById("divtwo")
let inputtwo =document.getElementById("inputtwo")
let buttontwo =document.getElementById("buttontwo")
let errortwo =document.getElementById("errortwo")
let textone =document.getElementById("textone")


let divthree =document.getElementById("divthree")
let inputthree =document.getElementById("inputthree")
let buttonthree =document.getElementById("buttonthree")
let errorthree =document.getElementById("errorthree")


let divfour =document.getElementById("divfour")
let inputfour =document.getElementById("inputfour")
let buttonfour =document.getElementById("buttonfour")
let errorfour =document.getElementById("errorfour")
let texttwo =document.getElementById("texttwo")


buttonone.addEventListener("click",()=>{
    if(inputone.value ===""){
        errorone.style.display="block"

    
    }else{
        divone.style.display="none"
        divtwo.style.display="block"
        textone.innerText=`Player-1${inputone.value}`
     }
})


// ================================================




buttontwo.addEventListener("click",()=>{
    if(inputtwo.value ===""){
        errortwo.style.display="block"


    }else{
        divtwo.style.display="none"
        divthree.style.display="block"
        
     }
})


// ================================================

buttonthree.addEventListener("click",()=>{
    if(inputthree.value ===""){
        errorthree.style.display="block"


    }else{
        divthree.style.display="none"
        divfour.style.display="block"
        texttwo.innerText=`Player-2${inputthree.value}`
        
     }
})
buttonfour.addEventListener("click",()=>{
    if(inputfour.value === inputtwo.value ){

        divfour.style.display="none"
        resultPage.style.display = "block"
    }else{
        


        errorfour.innerHTML = "Did Not match"
        errorfour.style.display="block"
        errorfour.style.color = "red"
        
        
     }
})
