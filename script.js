// Navbar Create Campaign Button

const createBtn = document.querySelector("nav button");

createBtn.addEventListener("click", () => {
    window.location.href = "create.html";
});

// Hero Button

const startBtn = document.querySelector(".start-btn");

startBtn.addEventListener("click", () => {
    window.location.href = "create.html";
});

// Explore Button

const exploreBtn = document.querySelector(".explore-btn");

exploreBtn.addEventListener("click", () => {

    document.querySelector(".campaigns")
    .scrollIntoView({
        behavior: "smooth"
    });

});

// CTA Button

const ctaBtn = document.querySelector(".cta button");

ctaBtn.addEventListener("click", () => {
    window.location.href = "create.html";
});

// Donate Buttons

const donateBtns =
document.querySelectorAll(".campaign-card button");

donateBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

let options = {

key:"rzp_test_T0n12Nm36zJPt9",

amount:100000,

currency:"INR",

name:"FundSphere",

description:"Campaign Donation",

handler:function(response){

alert(
"Payment Successful ❤️\nPayment ID: "
+ response.razorpay_payment_id
);

}

};

let rzp = new Razorpay(options);

rzp.open();

});

});

// Counter Animation

const counters =
document.querySelectorAll(".counter");

counters.forEach(counter=>{

const updateCounter=()=>{

const target =
+counter.getAttribute("data-target");

const current =
+counter.innerText;

const increment =
target/100;

if(current < target){

counter.innerText =
Math.ceil(current+increment);

setTimeout(updateCounter,20);

}else{

counter.innerText = target;

}

};

updateCounter();

});

const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

link.addEventListener("click", () => {

navLinks.forEach(item =>
item.classList.remove("active")
);

link.classList.add("active");

});

});

const contactForm =
document.getElementById("contactForm");

if(contactForm){

contactForm.addEventListener("submit",(e)=>{

e.preventDefault();

const name =
contactForm.querySelector(
'input[type="text"]'
).value;

alert(
`🎉 Thank You ${name}!\n\nYour message has been sent successfully.\nOur team will contact you soon.`
);

contactForm.reset();

});

}

function animate(id,end,symbol){

let count=0;

let speed=end/100;

let counter=setInterval(()=>{

count+=speed;

if(count>=end){

count=end;
clearInterval(counter);

}

document.getElementById(id).innerHTML=
Math.floor(count)+symbol;

},20);

}

animate("funds",50,"L+");
animate("campaignCount",1200,"+");
animate("donors",8000,"+");
animate("success",95,"%");