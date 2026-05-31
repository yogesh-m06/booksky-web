var popupoverlay = document.querySelector(".popup-overlay")
var boxpopup =document.querySelector(".-boxpopup")
var addbutton = document.getElementById ("add-pop-button")

addbutton .addEventListener ("click",function(){
    popupoverlay.style.display="block" 
     boxpopup.style.display="block" 
})


var cancelbutton = document.getElementById("cancel-popup")

cancelbutton.addEventListener("click",function(event){
event.preventDefault()
 popupoverlay.style.display="none" 
     boxpopup.style.display="none" 

})

var container = document.querySelector(".container")
var addbook = document.getElementById("add-book")
var booktitleinput = document.getElementById("book-tittle-input")
var bookauthorinput = document.getElementById("book-Author-input")
var bookdescriptioninput = document.getElementById("book-description-input")


addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div = document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML = `<h2>${booktitleinput.value}</h2>
<h5>${bookauthorinput.value}</h5>
<p>${bookdescriptioninput.value}</p>
<button onclick="deletebook(event)">Delete</button>`
container.append(div)
popupoverlay.style.display="none" 
     boxpopup.style.display="none" 

})

function deletebook(event){

    event.target.parentElement.remove() 

}