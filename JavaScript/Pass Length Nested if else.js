let password = '1234edPass'

if(password.length >=10)
    {
        if(password.length >=12)
            {
                console.log("Strong password")
            }
            else if (password.length >=8)
            {
                console.log("Moderate")
            }
            else
            {
                console.log("Medium")
            }
    }
else
    {
        console.log("weak password")
    }