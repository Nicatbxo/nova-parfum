(() => {
"use strict";
const cfg=window.NOVA_CONFIG||{};
const WA=String(cfg.whatsappNumber||"994771756163").replace(/\D/g,"");
const catalog=Array.isArray(window.NOVA_CATALOG)?window.NOVA_CATALOG:[];
const $=s=>document.querySelector(s);
const money=n=>`${Math.round(n*100)/100} AZN`;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const storageKey="nova_parfum_v5_cart";
let cart=[];
try{cart=JSON.parse(localStorage.getItem(storageKey)||"[]");if(!Array.isArray(cart))cart=[];}catch{cart=[];}
let visibleLimit=24;
const byId=id=>catalog.find(p=>p.id===id);
function qty(){return cart.reduce((n,p)=>n+p.qty,0);}
function priceFor(n){return Math.floor(n/10)*95+Math.floor((n%10)/5)*50+(n%5)*13;}
function priceLabel(n){if(!n)return "—";const a=[];if(Math.floor(n/10))a.push(`${Math.floor(n/10)} × 10-luq paket`);if(Math.floor((n%10)/5))a.push(`${Math.floor((n%10)/5)} × 5-li paket`);if(n%5)a.push(`${n%5} × tək`);return a.join(" + ");}
function toast(t){const el=$("#toast");el.textContent=t;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2200);}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(cart));}catch{}renderCart();}
function drawProducts(reset=true){
 if(reset)visibleLimit=24;
 const q=$("#search").value.trim().toLocaleLowerCase("az"),cat=$("#category").value,sort=$("#sort").value;
 let list=catalog.filter(p=>(p.name||"").toLocaleLowerCase("az").includes(q)&&(cat==="all"||p.category===cat));
 if(sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name,"az"));
 if(sort==="za")list.sort((a,b)=>b.name.localeCompare(a.name,"az"));
 $("#productTotal").textContent=`${list.length} çeşid`;
 $("#resultText").textContent=`${Math.min(visibleLimit,list.length)} / ${list.length} ətir göstərilir`;
 $("#products").innerHTML=list.length?list.slice(0,visibleLimit).map(p=>`<article class="product"><div class="product-art"><div class="mini-bottle"></div>${p.top?'<span class="product-tag">SEÇİLMİŞ</span>':""}</div><div class="product-info"><h3>${esc(p.name)}</h3><div class="product-meta">${esc(p.category==="Hamısı"?"Növü dəqiqləşdirilməyib":p.category)} · 50 ml</div><div class="product-bottom"><strong class="product-price">13 AZN</strong><button class="add-btn" data-add="${esc(p.id)}">+ Səbətə</button></div></div></article>`).join(""):'<div class="empty">Axtarışa uyğun ətir tapılmadı. Adını özün əlavə edə bilərsən.</div>';
 $("#loadMore").hidden=visibleLimit>=list.length;
}
function add(id){const p=byId(id);if(!p)return;const row=cart.find(x=>x.id===id);if(row)row.qty++;else cart.push({id,name:p.name,qty:1});persist();toast("Ətir səbətə əlavə edildi.");}
function change(id,d){const row=cart.find(x=>x.id===id);if(!row)return;row.qty+=d;if(row.qty<=0)cart=cart.filter(x=>x.id!==id);persist();}
function renderCart(){
 const count=qty(),total=priceFor(count);
 $("#cartCount").textContent=count;$("#drawerCount").textContent=count;$("#itemCount").textContent=count;
 $("#cartTotal").textContent=money(total);$("#packageLabel").textContent=priceLabel(count);
 $("#cartItems").innerHTML=cart.length?cart.map(x=>`<div class="cart-row"><div><b>${esc(x.name)}</b><small>50 ml · ${x.qty} ədəd</small></div><div class="qty"><button data-change="${esc(x.id)}" data-delta="-1" aria-label="Azalt">−</button><span>${x.qty}</span><button data-change="${esc(x.id)}" data-delta="1" aria-label="Artır">+</button></div></div>`).join(""):'<div class="empty">Səbət boşdur. Kataloqdan ətir seç.</div>';
 $("#checkoutSummary").textContent=`${count} ədəd · ${priceLabel(count)} · Yekun: ${money(total)}`;
}
function openCart(){$("#drawer").classList.add("open");$("#overlay").classList.add("open");$("#drawer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closeCart(){$("#drawer").classList.remove("open");$("#overlay").classList.remove("open");$("#drawer").setAttribute("aria-hidden","true");document.body.style.overflow="";}
function openCheckout(){if(!cart.length){toast("Əvvəlcə səbətə ətir əlavə et.");return;}$("#checkoutSummary").textContent=`${qty()} ədəd · ${priceLabel(qty())} · Yekun: ${money(priceFor(qty()))}`;$("#checkoutModal").classList.add("open");}
function closeCheckout(){$("#checkoutModal").classList.remove("open");}
function buildMessage(data){
 const lines=cart.map((x,i)=>`${i+1}. ${x.name} — ${x.qty} ədəd`).join("\n");
 return `Salam, NOVA PARFUM! Sifariş vermək istəyirəm.\n\n${lines}\n\nMəhsul sayı: ${qty()}\nPaket hesabı: ${priceLabel(qty())}\nYekun məbləğ: ${money(priceFor(qty()))}\n\nAd və soyad: ${data.name}\nTelefon: ${data.phone}\nTəhvil üsulu: ${data.delivery}\nÖdəniş: ${data.payment||"Razılaşdırılsın"}\nÜnvan/qeyd: ${data.address||"Qeyd edilməyib"}\nSatış köməkçisi: ${data.helper||"Yoxdur"}\n\nQeyd: Xahiş edirəm, ətirlərin mövcudluğunu və çatdırılma şərtlərini təsdiqləyin.`;
}
$("#products").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b)add(b.dataset.add);});
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-change]");if(b)change(b.dataset.change,Number(b.dataset.delta));});
$("#search").addEventListener("input",()=>drawProducts());
$("#category").addEventListener("change",()=>drawProducts());
$("#sort").addEventListener("change",()=>drawProducts());
$("#loadMore").addEventListener("click",()=>{visibleLimit+=24;drawProducts(false);});
$("#cartOpen").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#overlay").addEventListener("click",closeCart);
$("#checkoutStart").addEventListener("click",()=>{if(!cart.length){toast("Səbət boşdur.");return;}closeCart();openCheckout();});
$("#checkoutClose").addEventListener("click",closeCheckout);
$("#checkoutModal").addEventListener("click",e=>{if(e.target===$("#checkoutModal"))closeCheckout();});
$("#addCustom").addEventListener("click",()=>{const input=$("#customPerfume"),name=input.value.trim();if(!name){input.focus();return;}const id="custom-"+Date.now();cart.push({id,name,qty:1});input.value="";persist();toast("Ətir sifariş qeydinə əlavə edildi.");});
$("#customPerfume").addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();$("#addCustom").click();}});
document.querySelectorAll("[data-pack]").forEach(b=>b.addEventListener("click",()=>{closeCheckout();openCart();document.querySelector("#catalog").scrollIntoView({behavior:"smooth"});toast(`${b.dataset.pack}-li paket üçün səbətə ətir seç.`);}));
$("#orderForm").addEventListener("submit",e=>{
 e.preventDefault();if(!cart.length){toast("Səbət boşdur.");closeCheckout();return;}
 const fd=new FormData(e.currentTarget),data=Object.fromEntries(fd.entries());
 const message=buildMessage(data);
 try{localStorage.setItem("nova_parfum_last_order",message);}catch{}
 const url=`https://wa.me/${WA}?text=${encodeURIComponent(message)}`;
 const win=window.open(url,"_blank");
 if(!win)location.href=url;
});
$("#contactWhatsApp").href=`https://wa.me/${WA}?text=${encodeURIComponent("Salam, NOVA PARFUM haqqında məlumat almaq istəyirəm.")}`;
$("#year").textContent=new Date().getFullYear();
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeCheckout();}});
renderCart();drawProducts();
})();