function registerUser(){

var name=document.getElementById("name").value
var email=document.getElementById("email").value
var password=document.getElementById("password").value

if(name==""||email==""||password==""){
alert("Fill all details")
}
else{
alert("Registered Successfully")
}

}
