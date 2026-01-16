/* Countdown */

let Days=document.getElementById("days");
let Hours=document.getElementById("hours");
let Mins=document.getElementById("minutes");
let Secs=document.getElementById("seconds");


/*create a date object that represents january 20 at midnight*/
/* the .getTime() converts the date object to milliseconds*/
let target_date=new Date("January 20 2026 00:00:00").getTime()

function timer(){
    /*create a date object for the current momentand 
    use getTime() to convert it to milliseconds */
    let current_date=new Date().getTime();

    /*calculate the distance/time between the target date and the current date
    which will be in milliseconds  */
    let distance=target_date - current_date;

    /*covert the milliseconds to days 
    ms/1000 --> s
    s/60--> min
    min/60--> hr
    hr/24 --> day
     */

    /*floor is used to remove decimals */
    let days=Math.floor(distance/1000/60/60/24);


    /*to knoe the hours remaining after a full day 
    we use the %24 to know the remainder */
    let hours=Math.floor(distance/1000/60/60)%24;


    /*to knoe the mins remaining after a full hour 
    we use the %60 to know the remainder */
    let mins=Math.floor(distance/1000/60)%60;


    /*to knoe the secs remaining after a full min 
    we use the %60 to know the remainder */
    let secs=Math.floor(distance/1000)%60;


    Days.innerHTML=days;
    Hours.innerHTML=hours;
    Mins.innerHTML=mins;
    Secs.innerHTML=secs;



    /*if the distance<0 ----> the day arrived put the coundown to be 0 */
    if (distance<0){
        Days.innerHTML="00";
        Hours.innerHTML="00";
        Mins.innerHTML="00";
        Secs.innerHTML="00";
    }
}


/*update the countdown every second */
setInterval(timer,1000)
/* Countdown */




/* Cart */

let decrease_btn=document.getElementsByClassName("decrease-item");
let increase_btn=document.getElementsByClassName("increase-item");

let quantity=1;


function increase_quan(btn){


    /*select the element directly before the button in the html 
    which is the span*/
    let span =btn.previousElementSibling;


    /*the span has default the number 1 which is a string 
    we convert it to a number by using parseInt
    inorder to do some calculations */
    let quantity = parseInt(span.innerHTML);

    quantity++;
    span.innerHTML=quantity;
}


function decrease_quan(btn){

    /*select the element directly after the button in the html 
    which is the span*/    
    let span =btn.nextElementSibling;


    /*the span has default the number 1 which is a string 
    we convert it to a number by using parseInt
    inorder to do some calculations */    
    let quantity = parseInt(span.innerHTML);
    quantity--;
    span.innerHTML=quantity;


    /*if the quantity is negative we make it zero */
    if (quantity<0){
        quantity=0;
        span.innerHTML=quantity;
    }
}

/* Cart */








