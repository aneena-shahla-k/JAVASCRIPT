function ValidateName(inputText)
{
    var letterformat = /^[A-Za-z]+$/ ; //email regex
    if(inputText.value.match(letterformat))
    {
        alert("name accepted");
    }
    else{
        alert("You have entered an invalid!!");
        document.form1.text1.focus();
    }

}