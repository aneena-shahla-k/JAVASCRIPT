function stringlength(inputtxt, minlength, maxlength)
{
    var field = inputtxt.value;
    var mnlen = minlength;
    var mxlen = maxlength;

    if(field.length<mnlen || field.length>mxlen)
    {
        alert("Please input the userid between 6 to 8 characters");
    }
    else
    {
        alert('Your userid have accepted.');
    }
}