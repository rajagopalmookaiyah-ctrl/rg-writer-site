const POSTS=(window.RG_POSTS||[]).slice().sort((a,b)=>new Date(b.date)-new Date(a.date));
const fmt=d=>new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
const url=p=>"post.html?slug="+encodeURIComponent(p.slug);
document.querySelector(".menuBtn")?.addEventListener("click",()=>document.querySelector(".nav")?.classList.toggle("open"));

if(document.querySelector("#featuredTitle")){
 const f=POSTS.find(p=>p.featured)||POSTS[0];
 featuredTitle.textContent=f.title; featuredExcerpt.textContent=f.excerpt; featuredDate.textContent=fmt(f.date);
 featuredLink.href=url(f); featuredImage.src=f.image;
 recentList.innerHTML=POSTS.filter(p=>p!==f).slice(0,3).map(p=>`
 <article class="recent-row">
  <div class="recent-text"><div class="post-meta"><b>${p.category.toUpperCase()}</b><span>·</span><span>${fmt(p.date)}</span></div>
  <h3><a href="${url(p)}">${p.title}</a></h3><p>${p.excerpt}</p>
  <div class="tags">${(p.tags||[]).map(t=>'<a>'+t+'</a>').join(' ')} <a class="edit-tag" href="https://github.com/rajagopalmookaiyah-ctrl/rg-writer-site/blob/main/data.js">Edit</a></div></div>
  <img src="${p.image}" alt="">
 </article>`).join("");
}

if(document.querySelector("#archiveList")){
 const params=new URLSearchParams(location.search); const label=params.get("label")||"";
 archiveTitle.textContent=label||"Archive";
 document.querySelectorAll(".filters a").forEach(a=>{if((label&&a.textContent===label)||(!label&&a.textContent==="All"))a.classList.add("active")});
 const years=[...new Set(POSTS.map(p=>p.date.slice(0,4)))]; yearSelect.innerHTML='<option value="">All years</option>'+years.map(y=>'<option>'+y+'</option>').join('');
 let q="", year="";
 const render=()=>{const items=POSTS.filter(p=>(!label||p.category===label)&&(!year||p.date.startsWith(year))&&(!q||(p.title+" "+p.excerpt+" "+(p.tags||[]).join(" ")).toLowerCase().includes(q)));
 articleCount.textContent=items.length+" article"+(items.length===1?"":"s");
 archiveList.innerHTML=items.map(p=>`<article class="archive-row"><div class="archive-text"><div class="post-meta"><b>${p.category.toUpperCase()}</b><span>·</span><span>${fmt(p.date)}</span></div><h3><a href="${url(p)}">${p.title}</a></h3><p>${p.excerpt}</p><div class="tags">${(p.tags||[]).map(t=>'<a>'+t+'</a>').join(" ")} <a class="edit-tag" href="https://github.com/rajagopalmookaiyah-ctrl/rg-writer-site/blob/main/data.js">Edit</a></div></div><img src="${p.image}" alt=""></article>`).join("")||"<p>No articles found.</p>"};
 archiveSearch?.addEventListener("input",e=>{q=e.target.value.toLowerCase();render()}); viewBtn?.addEventListener("click",()=>{year=yearSelect.value;render()}); render();
}

if(document.querySelector("#postRoot")){
 const slug=new URLSearchParams(location.search).get("slug"); const p=POSTS.find(x=>x.slug===slug)||POSTS[0];
 document.title=p.title+" — RG Writes";
 postRoot.innerHTML='<article><header class="postHead shell"><span class="archive-kicker">'+p.category.toUpperCase()+'</span><h1>'+p.title+'</h1><p>'+p.excerpt+'</p><div class="date">'+fmt(p.date)+' · '+p.readTime+'</div></header><figure class="postHero"><img src="'+p.image+'" alt=""><figcaption>'+((p.tags||[]).join(" · "))+'</figcaption></figure><div class="postBody">'+p.body.map((x,i)=>'<p'+(i===0?' class="lead"':'')+'>'+x+'</p>').join("")+'</div></article>';
}