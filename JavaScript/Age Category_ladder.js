const { truncate } = require("fs")

let age = 25

if(age >= 75)
{
    console.log("Senior Citizen")
}
else if (age >= 55)
{
    console.log("Senior")
}
else if (age >= 35)
{
    console.log("Adult")
}
else if (age >= 15)
{
    console.log("Youngster")
}
else
    {
        console.log("Teenagers")
    }

    switch(true)
    {
        case (age >= 75):
            console.log(age + "Senior Citizen")
        break;
        case (age >= 55):
            console.log(age + "Senior")
        break;
        case (age >= 35):
            console.log(age + "Adult")
        break;
        case (age >= 15):
            console.log(age + " Youngster")
        break;
        default:
        console.log("Teenagers")

    }