
var message=document.querySelector("#message")
var count=document.querySelector("#count")
var warning=document.querySelector("#warning")

message.addEventListener("input",function(){

    var Typed = message.value.length
    var remaining=200-Typed;
    count.textContent="Typed"+Typed+"  Remaining:"+remaining;
    if(Typed==200){
        warning.textContent="character limit reacher!"
    }
    else{
        warning.textContent="character limit not reacher"
    }
})
