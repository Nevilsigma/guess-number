let submit = document.querySelector('#submit')
let replay = document.querySelector('#replay')
let mytext = document.querySelector('#mytext')
let historique = document.querySelector('#historique')
let historiques =[]
let type = document.querySelector("#type")
 let winner=false
 let guess=3
 let randomNumber = Math.round(Math.random() * 10)
 let rand= document.querySelector('#rand')
document.querySelector('#rand').addEventListener('click',function(){
  let limit= document.querySelector('#limit')
    let min= parseInt(document.querySelector('#min').value)
    let max=parseInt(document.querySelector('#max').value) 
    randomNumber = Math.round(Math.random() *(max-min)) +min 
  limit.textContent= 'Devinnez un nombre entre '+ (min) + ' et ' + (max)

})
document.querySelector('#min').addEventListener('input',function(e){

    let min= parseInt(document.querySelector('#min').value)
    let max=parseInt(document.querySelector('#max').value) 
    if(min > max){  
      rand.style.opacity="0"
            rand.style.zIndex="-5"
    }
      else{
         rand.style.opacity="5"
            rand.style.zIndex="2"
      }
})
document.querySelector('#max').addEventListener('input',function(){
    let min= parseInt(document.querySelector('#min').value)
    let max=parseInt(document.querySelector('#max').value) 
    if(min<max )
        {   
            rand.style.opacity="5"
            rand.style.zIndex="2"}
    else{
           rand.style.opacity="0"
            rand.style.zIndex="-5"
    }
     
})









document.querySelector("#level").addEventListener('change', function (e){
    console.log(e.target.value)
 if(e.target.value=="facile"){
    guess=3
 }
 if(e.target.value=="Moyen"){
    guess=2
 }
 if(e.target.value=="Difficile"){
    guess=1
 }
})

    function checkNumber() {
    let userInput = document.querySelector('#userInput').value
    if (userInput == randomNumber) {
        mytext.textContent = "Tu as devinné" + "," + " le nombre etait " + randomNumber
        mytext.style.color = "green"
        winner=true

    }
    else if (userInput > randomNumber) {
        mytext.textContent = "Votre nombre est trop grand"
        // historique.textContent= historique.textContent +  userInput + ','
    
    }
    else if (userInput< randomNumber) {
        mytext.innerHTML = "Votre nombre est trop petit"
        // historique.textContent= historique.textContent +  userInput  + ',' 
    }

    else if (userInput>1) {
        let min= parseInt(document.querySelector('#min').value)
        let max=parseInt(document.querySelector('#max').value) 
        mytext.textContent = " Trop grand, le nombre doit etre entre "+ (min) + ' et ' + (max)
    }
    else if (isNaN(userInput)) {
        mytext.textContent = "c'est pas un nombre!"
    }
    else {
        let min= parseInt(document.querySelector('#min').value)
        let max=parseInt(document.querySelector('#max').value)
        mytext.textContent = "Trop faible,le nombre doit etre entre " + (min) + ' et ' + (max)
    }
    if(!historiques.includes(userInput)){
         historiques.push(userInput)
    } 

    historique.textContent=historiques.join()

   


}


submit.addEventListener('click', function(){
    if(guess!=0){
        checkNumber()
        guess--
        type.textContent=guess
    }

    if(guess==0 && winner==false){
        console.log('vous avez perdu gros  null')
        mytext.textContent = "Tu as perdu" + "," + " le nombre etait " + randomNumber
           mytext.style.color = "red"
    }

  
}
)
replay.addEventListener('click', function () {
 location.reload()

})