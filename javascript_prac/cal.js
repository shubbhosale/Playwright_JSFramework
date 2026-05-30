let num1 = 5;
let num2 = 6;

let action = "-";

if (action === "+")
{
    console.log("sum = " + (num1 + num2));
}
else if (action === "-")
{
    console.log("sub = " + (num1 - num2));
}


switch(action)
{
    case "+":
        console.log("sum= " + (num1+num2))
        break;
    case "-":
        console.log("sub= " + (num1-num2))
        break;
}