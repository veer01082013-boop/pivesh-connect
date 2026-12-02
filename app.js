const screens=["welcomeScreen","phoneScreen","otpScreen","chatScreen"];
function showScreen(id){screens.forEach(screen=>document.getElementById(screen).classList.toggle("hidden",screen!==id));}
document.getElementById("getStarted").addEventListener("click",()=>showScreen("phoneScreen"));
document.querySelectorAll("[data-back]").forEach(button=>button.addEventListener("click",()=>showScreen(button.dataset.back)));
document.getElementById("continuePhone").addEventListener("click",()=>{
  const phone=document.getElementById("phoneNumber").value.replace(/\D/g,"");
  const error=document.getElementById("phoneError");
  if(!/^[6-9]\d{9}$/.test(phone)){error.textContent="Enter a valid 10-digit Indian mobile number.";return;}
  error.textContent="";
  showScreen("otpScreen");
});
document.getElementById("backToPhone").addEventListener("click",()=>showScreen("phoneScreen"));
document.getElementById("chatSearch").addEventListener("input",event=>{
  const term=event.target.value.toLowerCase();
  document.querySelectorAll(".chat-item").forEach(item=>item.classList.toggle("hidden",!item.dataset.search.includes(term)));
});
document.getElementById("newChat").addEventListener("click",()=>alert("Contact search will be added when user accounts are connected."));
document.getElementById("updatesTab").addEventListener("click",()=>alert("Updates and stories are planned for a later stage."));
document.getElementById("profileTab").addEventListener("click",()=>alert("Profile setup will be added with account registration."));
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}