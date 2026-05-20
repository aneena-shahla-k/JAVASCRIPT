function ValidateUser(inputText)
{
    var nameformat = /^[a-zA-Z0-9]+$/; //email regex
    if(inputText.value.match(nameformat))
    {
        alert("username accepted");
    }
    else{
        alert("You have entered an invalid username address!!");
        document.form1.text1.focus();
    }

}