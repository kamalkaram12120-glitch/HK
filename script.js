const BRAND={whatsapp:"201016647955",display:"01016647955"};

const products=[
  {name:"البلوزة الأنيقة",type:"blouse",price:"350 ج.م",desc:"بلوزة بتفصيل أنيق وخامة قابلة للاختيار.",image:"collection1.jpg"},
  {name:"الدريس العصري",type:"dress",price:"680 ج.م",desc:"دريس أنيق بتفصيل حسب الطلب.",image:"collection2.jpg"},
  {name:"تفصيل خاص",type:"custom",price:"حسب الطلب",desc:"ابعتي فكرتك وننفذها حسب ذوقك.",image:"collection1.jpg"}
];

const el=document.querySelector("#products");

function render(filter="all"){
  el.innerHTML=products
    .filter(p=>filter==="all"||p.type===filter)
    .map(p=>`
      <article class="product">
        <div class="photo" style="background-image:url('${p.image}');"></div>
        <div class="info">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <span class="price">${p.price}</span>
          <button class="order" onclick="pick('${p.name}')">اطلبيها</button>
        </div>
      </article>
    `).join("");
}

function pick(name){
  document.querySelector('[name="details"]').value="أرغب في طلب: "+name;
  document.querySelector("#custom").scrollIntoView({behavior:"smooth"});
}

render();

document.querySelectorAll(".filters button").forEach(button=>{
  button.addEventListener("click",()=>{
    document.querySelectorAll(".filters button").forEach(x=>x.classList.remove("active"));
    button.classList.add("active");
    render(button.dataset.f);
  });
});

document.querySelector("#displayPhone").textContent=BRAND.display;
document.querySelector("#wa").href=`https://wa.me/${BRAND.whatsapp}`;

document.querySelector("#orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const msg=`مرحبًا HK 👋
أريد طلب تفصيل.

الاسم: ${f.get("name")}
رقم واتساب: ${f.get("phone")}
القطعة: ${f.get("type")}
المقاس: ${f.get("size")||"غير محدد"}
اللون: ${f.get("color")||"غير محدد"}
التفاصيل: ${f.get("details")||"لا توجد"}

أريد معرفة السعر وموعد التنفيذ.`;

  window.open(`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`,"_blank");
});

document.querySelector(".menu").addEventListener("click",()=>{
  const nav=document.querySelector("nav");
  nav.style.display=nav.style.display==="flex"?"none":"flex";
  nav.style.position="absolute";
  nav.style.top="74px";
  nav.style.right="4%";
  nav.style.left="4%";
  nav.style.padding="15px";
  nav.style.background="#fff";
  nav.style.flexDirection="column";
  nav.style.border="1px solid #ddd";
});
