import { test, expect } from '@playwright/test';

test('addition pgr', async ({ page }) => {

    let x: number = 10;
    let y: number = 15;

    let z = x + y;
    console.log("Sum = " +z);

});

test('calci', async ({ page }) => {

let units = 120;

if (units <= 100) 
{
  console.log(units * 4 + " This is calculated unit rates ");
}
 else if (units <= 200)
{
  console.log(units * 7 + " This is calculated unit rates ");
} 
else 
{
  console.log(units * 2 + " This is calculated unit rates ");
}


}); 