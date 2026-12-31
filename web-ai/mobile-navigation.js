(()=>{
 document.querySelectorAll('nav').forEach(header=>{
 const button=header.querySelector('.menu,.social-menu'),panel=header.querySelector('#studio-nav,#social-nav');if(!button||!panel)return;
 let openedAt=window.scrollY||0;
 function close(){panel.classList.remove('open');button.setAttribute('aria-expanded','false');button.textContent='Menu';}
 close();
 button.addEventListener('click',()=>{const open=panel.classList.contains('open');button.setAttribute('aria-expanded',String(open));button.textContent=open?'Close':'Menu';openedAt=window.scrollY||0;});
 panel.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('click',e=>{if(!header.contains(e.target))close();});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&panel.classList.contains('open')){close();button.focus();}});
 window.addEventListener('scroll',()=>{if(Math.abs((window.scrollY||0)-openedAt)>24)close();},{passive:true});
 window.addEventListener('resize',close);window.addEventListener('pagehide',close);window.addEventListener('pageshow',close);
 });
})();
