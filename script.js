var imglist= Array.from( document.querySelectorAll('.item img'));
var lightbox= document.getElementById('boxcontainer');
var lightboxitem =document.getElementById('boxinner');
var currentindex ;
var nexticon = document.getElementById('next');
var previcon = document.getElementById('pre');
var closeicon = document.getElementById('close');

for(var i=0; i<imglist.length; i++){
    imglist[i].addEventListener('click',function(e){
        lightbox.style.display='flex';
        var imgsrc =e.target.getAttribute('src');
        lightboxitem.style.backgroundImage=`url(${imgsrc})`;
        currentindex = imglist.indexOf(e.target);
    })
}
function nextslide(){
    currentindex++ ;
    if(currentindex==imglist.length){
        currentindex=0;
    }
    var imgsrc = imglist[currentindex].getAttribute('src');
    lightboxitem.style.backgroundImage=`url(${imgsrc})`;
}
nexticon.addEventListener('click',nextslide);

function prevslide(){
    currentindex-- ;
    if(currentindex==-1){
        currentindex=imglist.length -1;
    }
    var imgsrc = imglist[currentindex].getAttribute('src');
    lightboxitem.style.backgroundImage=`url(${imgsrc})`;
}
previcon.addEventListener('click',prevslide);

function closeslide(){
    lightbox.style.display='none';
}
closeicon.addEventListener('click',closeslide);

document.addEventListener('keyup',function(e){
    if(e.code == 'Escape'){
        closeslide();
    }
    if(e.code == 'ArrowRight'){
        nextslide();
    }
    if(e.code == 'ArrowLeft'){
        prevslide();
    }
})
lightbox.addEventListener('click',closeslide);
lightboxitem.addEventListener('click',function(e){
    e.stopPropagation();
})