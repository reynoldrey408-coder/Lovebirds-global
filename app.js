(function(){

const s=document.createElement("script");
let retried=false;
function showStartupError(){
 const a=document.getElementById("authView"),v=document.getElementById("appView"),st=document.getElementById("status");
 if(a&&v&&a.classList.contains("hidden")&&v.classList.contains("hidden")){
  a.classList.remove("hidden");
  if(st){st.className="status error";st.textContent="We could not load the app. Check your connection and refresh the page."}
 }
}
function loadGroupFeedback(){
 const patch=document.createElement("script");
 patch.src="/group-join-feedback.js?v=lb-profile-actions-independent-20261226";
 document.head.appendChild(patch);
}
s.fetchPriority="high";
s.src="/community-main.js?v=lb-profile-save-success-popup-20261231b";
s.onload=loadGroupFeedback;
s.onerror=function(){
 if(!retried){retried=true;const retry=document.createElement("script");retry.src="/community-main.js?v=lb-profile-save-success-popup-20261231b";retry.onload=loadGroupFeedback;retry.onerror=showStartupError;document.head.appendChild(retry)}
 else showStartupError();
};
document.head.appendChild(s);
})();