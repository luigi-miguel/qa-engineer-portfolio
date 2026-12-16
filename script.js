const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
const googleVideo=document.getElementById('googleProjectVideo');
document.querySelectorAll('.video-tab').forEach(button=>button.addEventListener('click',()=>{
  const videoId=button.dataset.video;
  googleVideo.src='https://www.youtube-nocookie.com/embed/'+videoId+'?rel=0';
  googleVideo.title=button.dataset.title;
  document.querySelectorAll('.video-tab').forEach(tab=>tab.setAttribute('aria-pressed',String(tab===button)));
}));
