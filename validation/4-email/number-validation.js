
function ValidateNumber(inputText)
{
    var numberFormat = /^[0-9]+$/;

    if (inputText.value.match(numberFormat))
    {
        alert("Number accepted");
        
    }
    else
    {
        alert("You have entered an invalid number!!");
        document.form1.number.focus();
        
    }
}
