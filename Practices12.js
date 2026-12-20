let number = 12345;
let reverse = 0;
let rev = 0

while (number>0)
{   rev=number%10;
    rev=rev*10+rev;
    number= (number/10)
}

console.log("reverse Number is :",  rev)
     
   