const title = document.getElementById("title")
const message = document.getElementById("message")
const btn = document.getElementById("btn")

const plus = document.getElementById("plus")
const minus = document.getElementById("minus")
const count = document.getElementById("count")
const reset = document.getElementById("reset")

title.innerHTML = "Learn DOM Manipulation in Javascript"

btn.addEventListener("click", function(){
    message.innerHTML = "This is the message"
})


let total = 0
plus.addEventListener("click", function(){
    count.innerHTML = ++total
})

minus.addEventListener("click", function(){
    if(total>0){
        count.innerHTML =--total
    }
})

reset.addEventListener("click", function(){
    count.innerHTML = 0
})

console.log(title)