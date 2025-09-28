let currentPage = 0;

function startSurprise(){
  document.getElementById("page0").classList.remove("active");
  currentPage = 1;
  document.getElementById("page1").classList.add("active");
  makeHearts();
}

function nextPage() {
  document.getElementById("page" + currentPage).classList.remove("active");
  currentPage++;
  const next = document.getElementById("page" + currentPage);
  if(next){ 
    next.classList.add("active"); 
    makeHearts();
  }
}

function makeHearts(){
  for(let i=0;i<8;i++){
    let heart=document.createElement("div");
    heart.className="heart";
    heart.innerHTML="❤";
    heart.style.left=Math.random()*100+"vw";
    heart.style.bottom="0px";
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),4000);
  }
}

// Lightbox gallery
const galleryImgs = document.querySelectorAll(".photo-gallery img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCounter = document.getElementById("lightbox-counter");
let currentImgIndex = 0;

function openLightbox(index){
  currentImgIndex = index;
  lightboxImg.src = galleryImgs[currentImgIndex].src;
  lightboxCounter.textContent = `รูป ${currentImgIndex+1} / ${galleryImgs.length}`;
  lightbox.style.display = "flex";
}
function closeLightbox(){ lightbox.style.display="none"; }
function prevImage(){ 
  currentImgIndex = (currentImgIndex - 1 + galleryImgs.length) % galleryImgs.length;
  lightboxImg.src = galleryImgs[currentImgIndex].src;
  lightboxCounter.textContent = `รูป ${currentImgIndex+1} / ${galleryImgs.length}`;
}
function nextImage(){ 
  currentImgIndex = (currentImgIndex + 1) % galleryImgs.length;
  lightboxImg.src = galleryImgs[currentImgIndex].src;
  lightboxCounter.textContent = `รูป ${currentImgIndex+1} / ${galleryImgs.length}`;
}
galleryImgs.forEach((img,index)=>{ img.addEventListener("click",()=>openLightbox(index)); });
document.getElementById("prevBtn").addEventListener("click",prevImage);
document.getElementById("nextBtn").addEventListener("click",nextImage);
document.getElementById("closeBtn").addEventListener("click",closeLightbox);

// ฟังเพลง
function playMusic(){
  window.open("https://youtu.be/jbOTVZAm21M?si=R8OilDdd7Jo42sS_", "_blank");
}
