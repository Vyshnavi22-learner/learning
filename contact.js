function sendMessage(){
    var name=document.getElementById("cname").value
    var email=document.getElementById("cemail").value
    var message=document.getElementById("cmessage").value
    if(name==""||email==""||message==""){
            alert("Fill all details")
    }
    else{
            alert("Details Collected Successfully")
}

}
