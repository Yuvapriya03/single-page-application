function showMessage()
{
    document.getElementById("result").innerHTML =
    "Thank you! We will contact you soon.";
}

document.getElementById("topBtn")
.addEventListener("click", function(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});