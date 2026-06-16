const form = document.getElementById("campaignForm");

form.addEventListener("submit",(e)=>{

e.preventDefault();

const campaign = {
title: document.getElementById("title").value,
category: document.getElementById("category").value,
goal: document.getElementById("goal").value,
image: document.getElementById("image").value,
description: document.getElementById("description").value,
raised: 0
};

let campaigns =
JSON.parse(localStorage.getItem("campaigns")) || [];

campaigns.push(campaign);

localStorage.setItem(
"campaigns",
JSON.stringify(campaigns)
);

alert("Campaign Created Successfully!");

window.location.href = "dashboard.html";

});