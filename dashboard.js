const container =
document.getElementById("campaignContainer");

let campaigns =
JSON.parse(localStorage.getItem("campaigns")) || [];

function displayCampaigns(data){

container.innerHTML = "";

if(data.length === 0){

container.innerHTML =
"<h2>No Campaigns Found</h2>";

return;

}

data.forEach((campaign,index)=>{

container.innerHTML += `

<div class="card">

<img src="${campaign.image}" alt="">

<div class="card-content">

<h3>${campaign.title}</h3>

<p>${campaign.description}</p>

<p><strong>Category:</strong>
${campaign.category}</p>

<p><strong>Goal:</strong>
₹${campaign.goal}</p>

<div class="progress-bar">

<div
class="progress"
style="width:${
(campaign.raised / campaign.goal) * 100
}%">

</div>

</div>

<p><strong>Raised:</strong>
₹${campaign.raised}</p>

<input
type="number"
id="donationAmount${index}"
placeholder="Enter Amount"
min="1">



<button onclick="donate(${index})">
Donate ₹1000
</button>

<button class="delete-btn"
onclick="deleteCampaign(${index})">
Delete
</button>

</div>

</div>

`;

});

}

displayCampaigns(campaigns);

function deleteCampaign(index){

campaigns.splice(index,1);

localStorage.setItem(
"campaigns",
JSON.stringify(campaigns)
);

displayCampaigns(campaigns);

}

function donate(index){

const amount = Number(
document.getElementById(
`donationAmount${index}`
).value
);

if(amount <= 0){
alert("Enter valid amount");
return;
}
var options = {

key: "rzp_test_T0n12Nm36zJPt9",

amount: amount * 100,

currency: "INR",

name: "FundSphere",

description: campaigns[index].title,

image: campaigns[index].image,

handler: function (response) {

campaigns[index].raised += amount;

localStorage.setItem(
"campaigns",
JSON.stringify(campaigns)
);

displayCampaigns(campaigns);

alert(
"Payment Successful ✅\nPayment ID: "
+ response.razorpay_payment_id
);

}

};

var rzp = new Razorpay(options);

rzp.open();

}