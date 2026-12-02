const screens=["welcomeScreen","phoneScreen","otpScreen","profileScreen","chatScreen","conversationScreen","aiScreen"];
function showScreen(id){screens.forEach(s=>document.getElementById(s).classList.toggle("hidden",s!==id));}
document.getElementById("getStarted").addEventListener("click",()=>showScreen("phoneScreen"));
document.querySelectorAll("[data-back]").forEach(b=>b.addEventListener("click",()=>showScreen(b.dataset.back)));
document.getElementById("continuePhone").addEventListener("click",()=>{const n=document.getElementById("phoneNumber").value.replace(/\D/g,"");const e=document.getElementById("phoneError");if(!/^[6-9]\d{9}$/.test(n)){e.textContent="Enter a valid 10-digit Indian mobile number.";return;}e.textContent="";showScreen("otpScreen");});
document.getElementById("backToPhone").addEventListener("click",()=>showScreen("phoneScreen"));
document.getElementById("previewProfile").addEventListener("click",()=>showScreen("profileScreen"));
document.getElementById("previewChats").addEventListener("click",()=>{const n=document.getElementById("displayName").value.trim();if(!n){document.getElementById("displayName").setCustomValidity("Please enter a display name.");document.getElementById("displayName").reportValidity();return;}document.getElementById("displayName").setCustomValidity("");document.querySelector(".chat-header h2").textContent="Hello, "+n;showScreen("chatScreen");});
document.getElementById("chatSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();document.querySelectorAll(".chat-open").forEach(x=>x.classList.toggle("hidden",!x.dataset.search.includes(q)));});
document.querySelectorAll(".chat-open").forEach(x=>x.addEventListener("click",()=>{document.getElementById("conversationName").textContent=x.dataset.person;document.getElementById("conversationAvatar").textContent=x.dataset.person[0];const h=document.getElementById("messageHistory");h.innerHTML="";const d=document.createElement("p");d.className="day-divider";d.textContent="TODAY";h.appendChild(d);const m=document.createElement("div");m.className="message received";m.textContent=x.dataset.message;h.appendChild(m);showScreen("conversationScreen");}));
document.getElementById("backToChats").addEventListener("click",()=>showScreen("chatScreen"));
document.getElementById("messageForm").addEventListener("submit",e=>{e.preventDefault();const i=document.getElementById("messageInput"),v=i.value.trim();if(!v)return;const m=document.createElement("div");m.className="message sent";m.textContent=v;const t=document.createElement("time");t.textContent="Now ✓";m.appendChild(t);document.getElementById("messageHistory").appendChild(m);i.value="";document.getElementById("messageHistory").scrollTop=999999;});
document.getElementById("newChat").addEventListener("click",()=>alert("Contact search will be added with real accounts."));
document.getElementById("updatesTab").addEventListener("click",()=>alert("Updates and stories are planned for a later stage."));
document.getElementById("profileTab").addEventListener("click",()=>showScreen("profileScreen"));
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));

// PiVeSh AI preview. This version stores the demo conversation on this device only.
// Replies are simulated until a secure, authenticated AI backend is configured.
const aiHistory=document.getElementById("aiHistory");
const AI_STORAGE_KEY="pivesh-connect-ai-demo-v1";
function addAIMessage(text,kind,save=true){
  const m=document.createElement("div");m.className="ai-message "+kind;m.textContent=text;aiHistory.appendChild(m);
  if(save)saveAIHistory();aiHistory.scrollTop=aiHistory.scrollHeight;
}
function saveAIHistory(){
  try{
    const items=[...aiHistory.querySelectorAll(".ai-message")].map(m=>({text:m.textContent,kind:m.classList.contains("user")?"user":"assistant"}));
    localStorage.setItem(AI_STORAGE_KEY,JSON.stringify(items.slice(-60)));
  }catch(_){}
}
function restoreAIHistory(){
  try{
    const items=JSON.parse(localStorage.getItem(AI_STORAGE_KEY)||"[]");
    if(!Array.isArray(items))return;
    items.slice(-60).forEach(item=>{if(typeof item.text==="string"&&["user","assistant"].includes(item.kind))addAIMessage(item.text,item.kind,false);});
  }catch(_){}
}
function sampleAIReply(prompt){
  const q=prompt.toLowerCase();
  if(/^(hi|hello|hey|good morning|good evening)\b/.test(q))return "Hello! 👋 I'm PiVeSh AI. What would you like to explore today?";
  if(q.includes("photosynthesis"))return "Photosynthesis is the process by which green plants make their food. They use sunlight, water and carbon dioxide, and release oxygen. 🌱";
  if(q.includes("translate")){
    if(q.includes("hello")&&q.includes("hindi"))return "“Hello, how are you?” in Hindi is: “नमस्ते, आप कैसे हैं?”";
    return "Tell me the text and the language you want it translated into. I can demonstrate a few sample translations in this preview.";
  }
  if(q.includes("2+2")||q.includes("2 + 2"))return "2 + 2 = 4.";
  if(q.includes("idea")||q.includes("project"))return "Here are three starter ideas:\n1. A working water-filter model\n2. A solar-powered mini house\n3. A model showing the water cycle\n\nTell me your subject and I can help you develop one.";
  if(q.includes("write")||q.includes("message"))return "I can help draft a message. Tell me who it is for and the tone you want—friendly, formal or short.";
  return "Thanks for asking! This is still PiVeSh AI's demonstration mode, so I can't generate a full answer yet. The secure AI model connection is the next backend stage.";
}
restoreAIHistory();
document.getElementById("openPiVeShAI").addEventListener("click",()=>showScreen("aiScreen"));
document.getElementById("backFromAI").addEventListener("click",()=>showScreen("chatScreen"));
document.querySelectorAll("[data-ai-prompt]").forEach(b=>b.addEventListener("click",()=>{document.getElementById("aiInput").value=b.dataset.aiPrompt;document.getElementById("aiForm").requestSubmit();}));
document.getElementById("aiForm").addEventListener("submit",e=>{
  e.preventDefault();const i=document.getElementById("aiInput"),v=i.value.trim();if(!v)return;
  addAIMessage(v,"user");i.value="";
  const send=document.querySelector("#aiForm button");send.disabled=true;send.textContent="…";
  window.setTimeout(()=>{addAIMessage(sampleAIReply(v),"assistant");send.disabled=false;send.textContent="➤";i.focus();},350);
});


// PiVeSh AI quick-reply: creates an editable suggestion; it never auto-sends.
function makeQuickReply(incoming,attempt=0){
  const t=(incoming||"").toLowerCase();
  const variants=[
    ["are we still meeting","Yes, we are! What time works best for you?","Yes, absolutely. Let me know the time."],
    ["where are you","I'm on my way. I'll update you soon.","Just a moment, I'll let you know shortly."],
    ["how are you","I'm good, thanks for asking! How about you?","Doing well! Hope you're doing good too."],
    ["thank","You're welcome! 😊","No problem at all!"],
    ["sorry","It's okay, don't worry about it.","No worries. It's all good."],
    ["call","I can't talk right now. Can I call you a little later?","I'm a bit busy at the moment. I'll call you when I'm free."]
  ];
  const match=variants.find(v=>t.includes(v[0]));
  if(match)return match[1+(attempt%2)];
  if(t.includes("?"))return attempt%2===0?"Let me check and get back to you in a little while.":"I'll think about it and let you know soon.";
  return attempt%2===0?"Got your message! I'm a little busy right now, but I'll reply properly soon.":"Thanks for messaging! Give me a little time and I'll get back to you.";
}
let quickReplyAttempt=0;
function prepareQuickReply(){
  const incoming=[...document.querySelectorAll("#messageHistory .message.received")].pop();
  const source=incoming?incoming.childNodes[0].textContent.trim():"";
  document.getElementById("quickReplyDraft").value=makeQuickReply(source,quickReplyAttempt++);
  document.getElementById("quickReplyPanel").classList.remove("hidden");
}
document.getElementById("quickAIReply").addEventListener("click",prepareQuickReply);
document.getElementById("regenerateAIReply").addEventListener("click",prepareQuickReply);
document.getElementById("useAIReply").addEventListener("click",()=>{
  const draft=document.getElementById("quickReplyDraft").value.trim();
  if(!draft)return;
  const input=document.getElementById("messageInput");
  input.value=draft;
  input.focus();
  document.getElementById("quickReplyPanel").classList.add("hidden");
});
