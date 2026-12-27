(function(){
  'use strict';
  let waiting = false;
  function showJoined(name){
    let toast = document.getElementById('lbJoinedToast');
    if(!toast){
      toast = document.createElement('div');
      toast.id = 'lbJoinedToast';
      toast.setAttribute('role','status');
      toast.setAttribute('aria-live','polite');
      toast.style.cssText = 'position:fixed;z-index:99999;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translateX(-50%);width:max-content;max-width:calc(100vw - 32px);padding:13px 18px;border-radius:18px;background:#71334f;color:#fff;box-shadow:0 8px 28px rgba(64,20,42,.24);font:600 14px/1.4 system-ui,sans-serif;text-align:center;opacity:0;transition:opacity .18s ease;pointer-events:none';
      document.body.appendChild(toast);
    }
    toast.textContent = '✓ You’ve joined ' + name + '. Welcome to the group chat!';
    toast.style.opacity = '1';
    clearTimeout(toast.__hideTimer);
    toast.__hideTimer = setTimeout(function(){toast.style.opacity='0';},3500);
  }
  document.addEventListener('click', function(event){
    const button = event.target && event.target.closest ? event.target.closest('#lbJoin') : null;
    if(!button || waiting) return;
    waiting = true;
    const card = button.closest('.lb-community-card');
    const name = card && card.querySelector('h2') ? card.querySelector('h2').textContent.trim() : 'the group';
    const page = document.getElementById('pageContent');
    if(!page){waiting=false;return;}
    const observer = new MutationObserver(function(){
      if(page.querySelector('.lb-community-room')){
        observer.disconnect();
        waiting = false;
        showJoined(name);
      } else if(page.querySelector('#lbJoin')) {
        observer.disconnect();
        waiting = false;
      }
    });
    observer.observe(page,{childList:true,subtree:true});
    setTimeout(function(){observer.disconnect();waiting=false;},15000);
  }, true);
})();
