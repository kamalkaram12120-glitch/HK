const BRAND={whatsapp:"201016647955",display:"01016647955"};
const products=[
{name:"Blouse 01",type:"blouse",price:"من 450 ج.م",desc:"قصة ناعمة قابلة للتعديل.",p:"p1"},
{name:"Dress 01",type:"dress",price:"من 650 ج.م",desc:"دريس يومي بتفصيل خاص.",p:"p2"},
{name:"Blouse 02",type:"blouse",price:"من 500 ج.م",desc:"تفاصيل بسيطة وأنيقة.",p:"p3"},
{name:"Dress 02",type:"dress",price:"من 900 ج.م",desc:"قطعة للمناسبات.",p:"p4"},
{name:"Custom Piece",type:"custom",price:"حسب الطلب",desc:"ابعتِ فكرتك وننفذها.",p:"p5"},
{name:"Your Dress",type:"custom",price:"حسب الطلب",desc:"من المقاس حتى آخر تفصيلة.",p:"p6"}];
const el=document.querySelector("#products");
function render(f="all"){el.innerHTML=products.filter(x=>f==="all"||x.type===f).map(x=>`<article class="product"><div class="photo ${x.p}"></div><div class="info"><h3>${x.name}</h3><p>${x.desc}</p><span class="price">${x.price}</span><button class="order" onclick="pick('${x.name}')">اطلبيها</button></div></article>`).join("")}
function pick(n){document.querySelector('[name="details"]').value="أرغب في طلب: "+n;document.querySelector("#custom").scrollIntoView({behavior:"smooth"})}
render();
document.querySelectorAll(".filters button").forEach(b=>b.onclick=()=>{document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("active"));b.classList.add("active");render(b.dataset.f)});
document.querySelector("#displayPhone").textContent=BRAND.display;document.querySelector("#wa").href=`https://wa.me/${BRAND.whatsapp}`;
document.querySelector("#orderForm").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);let msg=`مرحبًا HK 👋\nأريد طلب تفصيل.\n\nالاسم: ${f.get("name")}\nرقم واتساب: ${f.get("phone")}\nالقطعة: ${f.get("type")}\nالمقاس: ${f.get("size")||"غير محدد"}\nاللون: ${f.get("color")||"غير محدد"}\nالتفاصيل: ${f.get("details")||"لا توجد"}\n\nأريد معرفة السعر وموعد التنفيذ.`;window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`,"_blank")};
document.querySelector(".menu").onclick=()=>{let n=document.querySelector("nav");n.style.display=n.style.display==="flex"?"none":"flex";n.style.position="absolute";n.style.top="74px";n.style.right="4%";n.style.left="4%";n.style.padding="15px";n.style.background="#fff";n.style.flexDirection="column";n.style.border="1px solid #ddd"};
