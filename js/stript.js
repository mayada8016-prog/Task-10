var allproducts = document.querySelectorAll(".products li")
var div = document.querySelector("#content")
var button = document.querySelector("#showprice")
var totalprice = 0

allproducts.forEach(function(item) {
    item.onclick = function (){

         totalprice += item.getAttribute("price")

        div.innerHTML += item.textContent

        if (div.innerHTML != "" ){
            button.style.display= "block"
            button.style.width= "150px"
            button.style.height= "50px"
            button.style.color= "white"
            button.style.background= "red"  
        }
    }
})
button.onclick = function (){
    console.log(totalprice)
}