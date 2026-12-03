
const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
if(toggle&&nav){
  toggle.addEventListener('click',()=>{
    const open=nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded',String(open));
  });
  document.querySelectorAll('.nav a').forEach(link=>link.addEventListener('click',()=>{
    nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');
  }));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();
const sections=[...document.querySelectorAll('main section[id]')];
const links=[...document.querySelectorAll('.nav a')];
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting) links.forEach(link=>link.classList.toggle('active',link.getAttribute('href')==='#'+entry.target.id));
  }),{rootMargin:'-35% 0px -55% 0px'});
  sections.forEach(section=>observer.observe(section));
}
const galleries=[...document.querySelectorAll('[data-gallery]')];
let activeGallery=null;
let activeIndex=0;
const lightbox=document.querySelector('.image-lightbox');
const lightboxImg=lightbox?.querySelector('img');
const lightboxCounter=lightbox?.querySelector('.lightbox-counter');
function setGallery(gallery,index){
  const images=[...gallery.querySelectorAll('.gallery-image')];
  const dots=[...gallery.querySelectorAll('.gallery-dot')];
  index=(index+images.length)%images.length;
  images.forEach((img,i)=>img.classList.toggle('is-active',i===index));
  dots.forEach((dot,i)=>dot.classList.toggle('is-active',i===index));
  gallery.querySelector('.gallery-counter').textContent=`${index+1} / ${images.length}`;
  gallery.dataset.index=String(index);
}
function showLightbox(){
  if(!activeGallery||!lightbox) return;
  const images=[...activeGallery.querySelectorAll('.gallery-image')];
  const img=images[activeIndex];
  lightboxImg.src=img.src;lightboxImg.alt=img.alt;
  lightboxCounter.textContent=`${activeIndex+1} / ${images.length}`;
  lightbox.hidden=false;document.body.style.overflow='hidden';
}
function moveLightbox(delta){
  if(!activeGallery) return;
  const images=[...activeGallery.querySelectorAll('.gallery-image')];
  activeIndex=(activeIndex+delta+images.length)%images.length;
  setGallery(activeGallery,activeIndex);showLightbox();
}
galleries.forEach(gallery=>{
  gallery.dataset.index='0';
  gallery.querySelector('.gallery-prev').addEventListener('click',()=>setGallery(gallery,Number(gallery.dataset.index)-1));
  gallery.querySelector('.gallery-next').addEventListener('click',()=>setGallery(gallery,Number(gallery.dataset.index)+1));
  gallery.querySelectorAll('.gallery-dot').forEach((dot,i)=>dot.addEventListener('click',()=>setGallery(gallery,i)));
  gallery.querySelectorAll('.gallery-image').forEach((img,i)=>img.addEventListener('click',()=>{
    activeGallery=gallery;activeIndex=i;showLightbox();
  }));
});
lightbox?.querySelector('.lightbox-close').addEventListener('click',()=>{
  lightbox.hidden=true;document.body.style.overflow='';
});
lightbox?.querySelector('.lightbox-prev').addEventListener('click',()=>moveLightbox(-1));
lightbox?.querySelector('.lightbox-next').addEventListener('click',()=>moveLightbox(1));
lightbox?.addEventListener('click',event=>{
  if(event.target===lightbox){lightbox.hidden=true;document.body.style.overflow='';}
});
document.addEventListener('keydown',event=>{
  if(!lightbox||lightbox.hidden)return;
  if(event.key==='Escape'){lightbox.hidden=true;document.body.style.overflow='';}
  if(event.key==='ArrowLeft')moveLightbox(-1);
  if(event.key==='ArrowRight')moveLightbox(1);
});
