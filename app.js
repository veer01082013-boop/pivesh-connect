const screens=["welcomeScreen","phoneScreen","otpScreen","profileScreen","chatScreen"];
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
document.getElementById("previewProfile").addEventListener("click",()=>showScreen("profileScreen"));
document.getElementById("previewChats").addEventListener("click",()=>{
  const name=document.getElementById("displayName").value.trim();
  if(!name){document.getElementById("displayName").focus();document.getElementById("displayName").setCustomValidity("Please enter a display name.");document.getElementById("displayName").reportValidity();return;}
  document.getElementById("displayName").setCustomValidity("");
  document.querySelector(".chat-header h2").textContent="Hello, "+name;
  showScreen("chatScreen");
});
document.getElementById("chatSearch").addEventListener("input",event=>{
  const term=event.target.value.toLowerCase();
  document.querySelectorAll(".chat-item").forEach(item=>item.classList.toggle("hidden",!item.dataset.search.includes(term)));
});
document.getElementById("newChat").addEventListener("click",()=>alert("Contact search will be added when user accounts are connected."));
document.getElementById("updatesTab").addEventListener("click",()=>alert("Updates and stories are planned for a later stage."));
document.getElementById("profileTab").addEventListener("click",()=>showScreen("profileScreen"));
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}