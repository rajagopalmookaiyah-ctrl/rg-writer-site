const posts=(window.RG_POSTS||[]).slice().sort((a,b)=>new Date(b.date)-new Date(a.date));
const fmt=d=>new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"2-digit",month:"long",year:"numeric"});
const postURL=p=>"post.html?slug="+encodeURIComponent(p.slug);
document.querySelector(".menuBtn")?.addEventListener("click",()=>document.querySelector(".nav")?.classList.toggle("open"));
if(document.querySelector("#featuredTitle")){
  const f=posts.find(p=>p.featured)||posts[0];
  featuredTitle.textContent=f.title;
  featuredExcerpt.textContent=f.excerpt;
  featuredMeta.textContent=fmt(f.date);
  featuredLink.href=postURL(f);
  recentList.innerHTML=posts.slice(1,5).map(p=>'<article class="recentRow"><div class="recentDate">'+fmt(p.date)+'</div><div class="recentContent"><span class="category">'+p.category+'</span><h3><a href="'+postURL(p)+'">'+p.title+'</a></h3><p>'+p.excerpt+'</p></div><div class="recentTime">'+p.readTime+'</div></article>').join("");
}
if(document.querySelector("#archiveList")){
  const params=new URLSearchParams(location.search),label=params.get("label"); let q="";
  if(label){archiveTitle.textContent=label;document.querySelectorAll(".filters a").forEach(a=>{if(a.textContent===label)a.classList.add("active")})}
  const render=()=>{const filtered=posts.filter(p=>(!label||p.category===label)&&(!q||(p.title+" "+p.excerpt+" "+p.tags.join(" ")).toLowerCase().includes(q)));
    const years=[...new Set(filtered.map(p=>p.date.slice(0,4)))];
    archiveList.innerHTML=years.map(y=>'<section class="yearGroup"><h2>'+y+'</h2>'+filtered.filter(p=>p.date.startsWith(y)).map(p=>'<article class="archiveRow"><img src="'+p.image+'" alt=""><div><span class="category">'+p.category+'</span><h3><a href="'+postURL(p)+'">'+p.title+'</a></h3><p>'+p.excerpt+'</p><div class="meta">'+fmt(p.date)+' · '+p.readTime+'</div></div></article>').join("")+'</section>').join("")||"<p>No writing found.</p>"};
  render(); archiveSearch?.addEventListener("input",e=>{q=e.target.value.toLowerCase().trim();render()});
}
if(document.querySelector("#postRoot")){
  const slug=new URLSearchParams(location.search).get("slug"),p=posts.find(x=>x.slug===slug)||posts[0];
  document.title=p.title+" — RG Writes";
  postRoot.innerHTML='<article><header class="postHead shell"><span class="category">'+p.category+'</span><h1>'+p.title+'</h1><p>'+p.excerpt+'</p><div class="meta">'+fmt(p.date)+' · '+p.readTime+'</div></header><figure class="postHero"><img src="'+p.image+'" alt=""><figcaption>'+(p.caption||p.category+" · RG Writes")+'</figcaption></figure><div class="postBody">'+p.body.map((x,i)=>'<p'+(i===0?' class="lead"':'')+'>'+x+'</p>').join("")+'<div class="postTags">'+p.tags.map(t=>'<span>'+t+'</span>').join("")+'</div><div class="shareBox"><b>Share this piece</b><span>Copy the page URL, or share it from your browser.</span></div><div class="mailBox"><span class="category">WRITE BACK</span><h2>Send me your thoughts.</h2><p>Reader replies and corrections are welcome.</p></div><div class="comments"><span class="category">COMMENTS</span><p>Comments will be connected here after launch.</p></div></div></article>';
}