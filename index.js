import{a as S,S as q,i}from"./assets/vendor-C2ySes1p.js";(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const l of t.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&a(l)}).observe(document,{childList:!0,subtree:!0});function r(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(e){if(e.ep)return;e.ep=!0;const t=r(e);fetch(e.href,t)}})();const M="55228649-a7872b5b6b47d5521bc55f8f5",R="https://pixabay.com/api/";async function h(o,s){return(await S.get(R,{params:{key:M,q:o,page:s,per_page:15,image_type:"photo",orientation:"horizontal",safesearch:!0}})).data}const m=document.querySelector(".gallery"),g=document.querySelector(".loader"),y=document.querySelector(".load-more"),B=new q(".gallery a",{captionsData:"alt",captionDelay:250});function $(o){return o.map(({webformatURL:s,largeImageURL:r,tags:a,likes:e,views:t,comments:l,downloads:P})=>`
        <li class="gallery-item">
          <a class="gallery-link" href="${r}">
            <img
              class="gallery-image"
              src="${s}"
              alt="${a}"
            />
          </a>
          <div class="info">
            <p class="info-item">
              <span class="info-title">Likes</span>
              <span>${e}</span>
            </p>
            <p class="info-item">
              <span class="info-title">Views</span>
              <span>${t}</span>
            </p>
            <p class="info-item">
              <span class="info-title">Comments</span>
              <span>${l}</span>
            </p>
            <p class="info-item">
              <span class="info-title">Downloads</span>
              <span>${P}</span>
            </p>
          </div>
        </li>
      `).join("")}function w(o){m.insertAdjacentHTML("beforeend",$(o)),B.refresh()}function E(){m.innerHTML=""}function L(){g.classList.add("is-visible")}function p(){g.classList.remove("is-visible")}function b(){y.classList.remove("is-hidden")}function c(){y.classList.add("is-hidden")}const f=document.querySelector(".form"),O=document.querySelector(".load-more");document.querySelector(".gallery");let u="",n=1,d=0;const v=15;c();p();f.addEventListener("submit",async o=>{o.preventDefault();const s=o.currentTarget.elements["search-text"].value.trim();if(!s){i.show({message:"Please fill in the search field!",position:"topRight",color:"red"});return}u=s,n=1,E(),c(),L();try{const r=await h(u,n);if(d=r.totalHits,r.hits.length===0){i.show({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight",color:"red"});return}w(r.hits);const a=Math.ceil(d/v);n<a?b():(c(),i.show({message:"We're sorry, but you've reached the end of search results.",position:"topRight",color:"blue"}))}catch{i.show({message:"Something went wrong. Please try again later.",position:"topRight",color:"red"})}finally{p(),f.reset()}});O.addEventListener("click",async()=>{n+=1,c(),L();try{const o=await h(u,n);w(o.hits);const s=Math.ceil(d/v);n<s?b():(c(),i.show({message:"We're sorry, but you've reached the end of search results.",position:"topRight",color:"blue"}));const r=document.querySelector(".gallery-item").getBoundingClientRect();window.scrollBy({top:r.height*2,behavior:"smooth"})}catch{i.show({message:"Something went wrong. Please try again later.",position:"topRight",color:"red"})}finally{p()}});
//# sourceMappingURL=index.js.map
