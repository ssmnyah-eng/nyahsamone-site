(()=>{
 const page=location.pathname.replace(/\/$/,'')||'/web-ai/';
 const source=page==='/roofing-social-media'?'social-media':page==='/web-ai/web-design'?'web-design':page==='/web-ai/'?'welcome':'service';
 const allowed=()=>{try{return !navigator.globalPrivacyControl&&navigator.doNotTrack!=='1'&&localStorage.getItem('nyah-tracking')!=='off'&&!navigator.webdriver}catch{return false}};
 const packageNames={'Launch page — $350':'launch','Business website — $650':'business','Connected business — $1,200+':'connected','Custom project':'custom','Social media consulting':'social','Branding & identity':'branding','Google Business Profile setup':'google','Yelp profile setup':'yelp','Business consulting':'consulting','Essential — $1,000/month':'essential','Premium — $3,000/month':'premium','Advertising consultation':'advertising','Not sure yet':'unsure'};
 function track(name,detail=''){if(!allowed())return;fetch('/api/events',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name,detail,source}),keepalive:true}).catch(()=>{});}
 window.NyahAnalytics={track};
 track('visit');
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;if(a.dataset.demo)track('portfolio_click',a.dataset.demo);const hash=(a.getAttribute('href')||'').split('#')[1];if(hash==='start'||hash==='contact')track('start_click');if(a.dataset.package)track('package_select',a.dataset.package);else if(a.dataset.socialPackage)track('package_select',packageNames[a.dataset.socialPackage]||'');});
 document.querySelectorAll('select[name="package"]').forEach(select=>select.addEventListener('change',()=>{if(packageNames[select.value])track('package_select',packageNames[select.value]);}));
 const pricing=document.querySelector('#pricing,#packages');
 if(pricing&&'IntersectionObserver'in window){let seen=false;const observer=new IntersectionObserver(entries=>{if(!seen&&entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.2)){seen=true;track('pricing_view');observer.disconnect();}},{threshold:.2});observer.observe(pricing);}
 window.addEventListener('pageshow',e=>{if(e.persisted)track('visit');});
})();
