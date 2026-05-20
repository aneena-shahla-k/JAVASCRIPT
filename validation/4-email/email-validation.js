function ValidateEmail(inputText)
{
    var mailformat = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ ; //email regex
    if(inputText.value.match(mailformat))
    {
        alert("email accepted");
    }
    else{
        alert("You have entered an invalid email address!!");
        document.form1.text1.focus();
    }

}