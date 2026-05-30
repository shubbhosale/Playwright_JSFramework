let ch = 'A'

if((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z'))
{
    console.log(ch + " Is Alphabet")
}
else if (ch >= '0' && ch <= '9')
    {
        console.log(ch + " Is Number")
    }
    else
        {
            console.log(ch + " Is special character")
        }