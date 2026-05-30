let speed = 75
let HasLicense = true

if (HasLicense)
    {
        if(speed>=90)
            {
                console.log("OverSpeed")
            }
            else if (speed>=80)
            {
                console.log("High speed")
            }
            else
                {
                    console.log("Safe driving")
                }
    }else
        {
            console.log("No License")
        }