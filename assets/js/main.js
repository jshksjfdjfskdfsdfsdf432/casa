const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];

const header=$('.site-header');
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>40));
const menu=$('.menu-toggle'),nav=$('.main-nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);document.body.classList.toggle('menu-open',open)});
$$('.main-nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');document.body.classList.remove('menu-open');menu.setAttribute('aria-expanded','false')}));

const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
$$('.reveal').forEach(el=>observer.observe(el));

const packages={
 wedding:{label:'Signature celebration',title:'The Heritage Wedding',image:'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1300&q=85',description:'A graceful, private setting for your ceremony, portraits, cocktails, and reception—all within one storied estate.',includes:['Exclusive estate use','Garden ceremony area','Grand Hall or courtyard','Bridal preparation suite','Heritage rooms for portraits','Venue coordinator','Guest parking','Backup power provision'],price:'From ₱95,000',note:'Up to 150 guests'},
 debut:{label:'Milestone celebration',title:'Debut & Birthday Experience',image:'https://images.unsplash.com/photo-1507501336603-6e31db2be093?auto=format&fit=crop&w=1300&q=85',description:'Celebrate a milestone in a venue that feels intimate, elegant, and made for unforgettable photographs.',includes:['Choice of event space','Portrait access','Preparation room','Standard tables and chairs','Basic venue lighting','Guest parking','Event ingress period','Venue coordinator'],price:'From ₱65,000',note:'Up to 120 guests'},
 corporate:{label:'Purposeful gatherings',title:'Corporate Estate Day',image:'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1300&q=85',description:'Host leadership sessions, product launches, retreats, dinners, and client events away from the ordinary.',includes:['Flexible hall setup','Garden breakout area','Presentation-ready zone','Registration area','Coffee station area','Parking access','Supplier access','Venue coordinator'],price:'From ₱48,000',note:'Half-day or full-day'},
 family:{label:'Intimate experiences',title:'Gatherings & Editorial Shoots',image:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1300&q=85',description:'Bring generations together for reunions, anniversaries, private dinners, prenup sessions, and editorial productions.',includes:['Selected space access','Heritage room access','Garden access','Preparation area','Basic utilities','Parking access','Shoot or event coordination','Flexible time blocks'],price:'From ₱18,000',note:'Custom schedules available'}
};
function renderPackage(key){const p=packages[key];$('#packagePanel').innerHTML=`<div class="package-image"><img src="${p.image}" alt="${p.title}"></div><div class="package-content"><span class="package-label">${p.label}</span><h3>${p.title}</h3><p>${p.description}</p><div class="inclusion-grid">${p.includes.map(x=>`<span>${x}</span>`).join('')}</div><div class="package-footer"><div><strong>${p.price}</strong><small>${p.note}</small></div><a href="#contact" class="btn btn-dark">Request proposal</a></div></div>`}
renderPackage('wedding');
$$('.tab').forEach(t=>t.addEventListener('click',()=>{$$('.tab').forEach(x=>x.classList.remove('active'));t.classList.add('active');renderPackage(t.dataset.package)}));

const guests=$('#calcGuests');
function calculate(){const type=$('#calcType').value,schedule=$('#calcSchedule').value,g=+guests.value;$('#guestValue').textContent=g;let base={wedding:65000,debut:48000,corporate:36000,family:32000,photoshoot:15000}[type];base+=Math.max(0,g-50)*380;base*=({weekday:.9,weekend:1,premium:1.22}[schedule]);const low=Math.round(base/5000)*5000,high=Math.round(base*1.2/5000)*5000;$('#estimateValue').textContent=`₱${low.toLocaleString()} – ₱${high.toLocaleString()}`}
['input','change'].forEach(evt=>$('#quoteCalculator').addEventListener(evt,calculate));calculate();

$$('.gallery-filter').forEach(b=>b.addEventListener('click',()=>{$$('.gallery-filter').forEach(x=>x.classList.remove('active'));b.classList.add('active');$$('.gallery-item').forEach(item=>item.classList.toggle('hidden',b.dataset.filter!=='all'&&item.dataset.category!==b.dataset.filter))}));
const imageModal=$('#imageModal');
$$('.gallery-item').forEach(item=>item.addEventListener('click',()=>{$('img',imageModal).src=item.dataset.full;imageModal.classList.add('open');imageModal.setAttribute('aria-hidden','false')}));
function closeModal(modal){modal.classList.remove('open');modal.setAttribute('aria-hidden','true')}
$$('.modal-close').forEach(b=>b.addEventListener('click',()=>closeModal(b.closest('.modal'))));
$$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)closeModal(m)}));

const spaces={
 garden:{title:'The Heritage Garden',capacity:'Up to 300 guests',text:'A generous lawn framed by mature trees and the ancestral house—ideal for ceremonies, cocktails, receptions, and tented celebrations.',features:['Ceremony-ready lawn','Cocktail zones','Vehicle access for suppliers','Outdoor power points','Rain-plan compatibility','Golden-hour portrait areas']},
 hall:{title:'The Grand Hall',capacity:'Up to 120 guests',text:'An air-conditioned reception space with heritage character, adaptable layouts, and direct access to the garden.',features:['Air-conditioned','Stage-ready','Sound system provision','Flexible floor plans','Accessible restrooms','Garden access']},
 suite:{title:'The Bridal Room',capacity:'Private preparation suite',text:'A calm, naturally lit room for preparation, portraits, and quiet moments before the celebration begins.',features:['Full-length mirrors','Makeup stations','Private restroom','Lounge seating','Garment storage','Portrait-ready light']},
 rooms:{title:'Heritage Rooms',capacity:'Portraits and intimate gatherings',text:'Preserved rooms, textured walls, vintage details, and elegant windows give every photograph a sense of place.',features:['Multiple portrait settings','Original architectural details','Controlled access','Natural window light','Climate-controlled rooms','Styling-friendly spaces']},
 courtyard:{title:'The Courtyard',capacity:'Up to 80 guests',text:'An intimate open-air setting for welcome dinners, cocktail hours, smaller receptions, and private celebrations.',features:['Ambient evening lighting','Dining layouts','Cocktail setup','Garden connection','Nearby kitchen access','Weather contingency options']}
};
const spaceModal=$('#spaceModal');
$$('[data-space]').forEach(b=>b.addEventListener('click',()=>{const s=spaces[b.dataset.space];$('#spaceModalContent').innerHTML=`<p class="eyebrow">Venue space</p><h2>${s.title}</h2><p><strong>${s.capacity}</strong></p><p>${s.text}</p><ul>${s.features.map(x=>`<li>${x}</li>`).join('')}</ul><a href="#contact" class="btn btn-dark modal-inquire">Inquire about this space</a>`;spaceModal.classList.add('open');spaceModal.setAttribute('aria-hidden','false');$('.modal-inquire').addEventListener('click',()=>closeModal(spaceModal))}));

let viewDate=new Date(); viewDate.setDate(1);
function statusFor(y,m,d){const n=(y*13+(m+1)*17+d*7)%11;if(n===0||n===4)return'booked';if(n===2||n===8)return'limited';return'available'}
function renderCalendar(){const y=viewDate.getFullYear(),m=viewDate.getMonth(),first=new Date(y,m,1).getDay(),days=new Date(y,m+1,0).getDate();$('#calendarTitle').textContent=viewDate.toLocaleDateString('en-US',{month:'long',year:'numeric'});let html='';for(let i=0;i<first;i++)html+='<span class="calendar-day empty"></span>';for(let d=1;d<=days;d++){const st=statusFor(y,m,d);html+=`<button class="calendar-day ${st}" data-date="${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}" ${st==='booked'?'disabled':''}>${d}</button>`}$('#calendarDays').innerHTML=html;$$('.calendar-day:not(.empty):not(.booked)').forEach(btn=>btn.addEventListener('click',()=>{$$('.calendar-day').forEach(x=>x.classList.remove('selected'));btn.classList.add('selected');const date=new Date(btn.dataset.date+'T12:00:00');$('#selectedDateText').textContent=date.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric',year:'numeric'});$('#selectedDateStatus').textContent=btn.classList.contains('limited')?'Limited availability—please inquire soon.':'This date currently appears available for inquiry.';$('#inquiryDate').value=btn.dataset.date}))}
$('#prevMonth').addEventListener('click',()=>{viewDate.setMonth(viewDate.getMonth()-1);renderCalendar()});$('#nextMonth').addEventListener('click',()=>{viewDate.setMonth(viewDate.getMonth()+1);renderCalendar()});renderCalendar();

const testimonials=[
{quote:'The estate made our wedding feel deeply personal. Every photo looked timeless, and our guests kept telling us the venue felt like a beautiful family home.',name:'Mara & Luis',event:'Garden Wedding'},
{quote:'Our leadership dinner felt polished without becoming corporate or cold. The team handled the venue details with care, and the setting encouraged real conversation.',name:'Andrea Santos',event:'Corporate Client Dinner'},
{quote:'We celebrated three generations of our family in one place. The garden, heritage rooms, and quiet atmosphere made the reunion truly meaningful.',name:'The Reyes Family',event:'Family Reunion'}
];let ti=0;function renderTestimonial(){const t=testimonials[ti];$('#testimonialContent').innerHTML=`<div class="testimonial"><div class="stars">★★★★★</div><blockquote>“${t.quote}”</blockquote><cite>${t.name} · ${t.event}</cite></div>`}renderTestimonial();$('#testimonialPrev').onclick=()=>{ti=(ti-1+testimonials.length)%testimonials.length;renderTestimonial()};$('#testimonialNext').onclick=()=>{ti=(ti+1)%testimonials.length;renderTestimonial()};

const faqs=[
['Can we bring our own caterer?','Yes. You may choose from our accredited partners or request approval for your preferred caterer, subject to venue requirements and supplier guidelines.'],
['What is the maximum guest capacity?','The estate can accommodate up to 300 guests for selected outdoor formats. Indoor capacities vary by room and setup.'],
['What happens if it rains?','We help identify a suitable rain contingency based on your guest count, reserved spaces, and tenting requirements.'],
['Is parking available?','Yes. On-site and managed overflow parking options are available. Final capacity depends on your event layout and supplier vehicles.'],
['Can we decorate the venue ourselves?','Yes, provided all décor follows preservation, safety, installation, and removal guidelines. Nothing may permanently alter historic surfaces.'],
['Is there backup power?','The venue has backup power provisions for essential areas. Discuss production and sound requirements with the venue team before finalizing suppliers.'],
['Until what time can music play?','Event hours and amplified music limits depend on the selected package, date, and local regulations. These will be stated clearly in your agreement.'],
['Are pets allowed?','Pets may be allowed for ceremonies or portraits with prior approval, responsible handling, and appropriate cleanup arrangements.']
];$('#faqAccordion').innerHTML=faqs.map(([q,a])=>`<div class="faq-item"><button class="faq-question">${q}<span>+</span></button><div class="faq-answer"><p>${a}</p></div></div>`).join('');$$('.faq-question').forEach(q=>q.addEventListener('click',()=>q.parentElement.classList.toggle('open')));

const launcher=$('#chatLauncher'),chat=$('#chatBox');launcher.onclick=()=>{chat.classList.toggle('open');chat.setAttribute('aria-hidden',!chat.classList.contains('open'))};$('#chatClose').onclick=()=>chat.classList.remove('open');
const replies={availability:'Our sample calendar is in the Availability section. Final dates are confirmed by the venue team after your inquiry.',capacity:'The estate supports intimate events and celebrations of up to 300 guests, depending on your layout and selected spaces.',packages:'Packages are available for weddings, debuts, birthdays, corporate events, reunions, and photoshoots.',tour:'You can book a private tour through the inquiry form. Choose your preferred date and our venue team will reply.'};
$$('.quick-replies button').forEach(b=>b.addEventListener('click',()=>{const text=b.textContent;$('#chatMessages').insertAdjacentHTML('beforeend',`<div class="user-message">${text}</div><div class="bot-message">${replies[b.dataset.reply]}</div>`);$('#chatMessages').scrollTop=$('#chatMessages').scrollHeight}));

$('#inquiryForm').addEventListener('submit',e=>{if(location.protocol==='file:'){e.preventDefault();alert('Form validated successfully. Deploy to Netlify to activate form submissions, or connect your preferred form backend.')}});

$('#year').textContent=new Date().getFullYear();
document.addEventListener('keydown',e=>{if(e.key==='Escape')$$('.modal.open').forEach(closeModal)});
