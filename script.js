// ================= ATTRACTIONS DATA =================

const attractionData = {
 bridge:{
   title:"Lake View Bridge",
   adult:20,
   child:10,
   images:["images/bridge2.jpg","images/bridge3.jpg","images/bridge4.jpg","images/bridge5.jpg"]
 },
 glow:{
   title:"Glow Garden",
   adult:20,
   child:10,
   images:["images/glow1.jpg","images/glow4.jpg","images/glow3.jpg","images/glow5.jpg"]
 },
 dino:{
   title:"Dinosaur Park",
   adult:20,
   child:10,
   images:["images/dinosaur5.jpg","images/dinosaur2.jpg","images/dinosaur3.jpg","images/dinosaur4.jpg"]
 },
 fountain:{
   title:"Musical Fountain",
    adult:10,
    child:10,
   images:["images/fountain1.jpg","images/fountain5.jpg","images/fountain3.jpg","images/fountain4.jpg"]
 },
 boating:{
   title:"Boating",
   adult:200,
   child:100,
   images:["images/boat2.jpg","images/boat3.jpg","images/boat4.jpg","images/boat5.jpg"]
 },
 ruby:{
   title:"Ruby Necklace Road",
   adult:20,
   child:10,
   images:["images/ruby1.jpg","images/ruby2.jpg","images/ruby3.jpg","images/ruby5.jpg"]
 },
 viewmore:{
  title:"More Views",
  images:[
    "images/view3.jpg",
    "images/view6.jpg",
    "images/view7.jpg",
    "images/view8.jpg",
    "images/view1.jpg",
    "images/view9.jpg",
    "images/view10.jpg",

  ]
}
};
// ================= EXPLORE CLICK =================

function showAttraction(key){

 const box = document.getElementById("details");
 if(!box) return;

 box.style.display = "block";

 const data = attractionData[key];

 document.getElementById("detail-title").innerText = data.title;

 const priceLine = document.querySelector("#details p");

 // Hide price for View More
 if(key === "viewmore"){
   priceLine.style.display = "none";
 }else{
   priceLine.style.display = "block";
   document.getElementById("child-price").innerText = data.child;
   document.getElementById("adult-price").innerText = data.adult;
 }

 const gallery = document.getElementById("detail-gallery");
 gallery.innerHTML = "";

 data.images.forEach(img=>{
   const im = document.createElement("img");
   im.src = img;
   gallery.appendChild(im);
 });

 box.scrollIntoView({behavior:"smooth"});
}
// ================= CALCULATE BILL =================

function calculateBill(){

 const adults = parseInt(document.getElementById("adults").value) || 0;
 const children = parseInt(document.getElementById("children").value) || 0;

 let total = 0;

 document.querySelectorAll("input[type=checkbox]:checked").forEach(i=>{
   const p = attractionData[i.value];
   total += (p.adult * adults) + (p.child * children);
 });

 document.getElementById("totalAmount").innerText = total;
 return total;
}

// ================= PAY & CONFIRM =================

function payNow(){

 const adults = document.getElementById("adults").value;
 const children = document.getElementById("children").value;

 const selected = [...document.querySelectorAll("input[type=checkbox]:checked")];

 if(selected.length === 0){
   alert("Please select attractions");
   return;
 }

 const total = calculateBill();

 if(total === 0){
   alert("Please enter adults / children");
   return;
 }

 const booking = {
   id: "KC" + Date.now(),
   adults,
   children,
   places: selected.map(i => attractionData[i.value].title),
   total
 };

 let bookings = JSON.parse(localStorage.getItem("bookings")) || [];
 bookings.push(booking);

 localStorage.setItem("bookings", JSON.stringify(bookings));

 alert("Booking Confirmed!");

 location.href = "bookings.html";
}

// ================= SHOW BOOKINGS =================

document.addEventListener("DOMContentLoaded",()=>{

 const list = document.getElementById("booking-list");
 if(!list) return;

 const data = JSON.parse(localStorage.getItem("bookings"));

 if(!data || data.length === 0){
   list.innerHTML = "<p>No bookings yet.</p>";
   return;
 }

 data.forEach(b=>{
   list.innerHTML += `
   <div class="booking-card">
      <h3>Booking ID: ${b.id}</h3>
      <p><strong>Adults:</strong> ${b.adults}</p>
      <p><strong>Children:</strong> ${b.children}</p>
      <p><strong>Attractions:</strong> ${b.places.join(", ")}</p>
      <p><strong>Total:</strong> ₹${b.total}</p>
   </div>`;
 });

});