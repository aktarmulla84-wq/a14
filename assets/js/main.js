(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}
var ST='classic',R={classic:[.5,.5,1,1,'Bright and properly tangy. Great for cucumbers, onions and carrots.'],sweet:[.5,.5,1,2.5,'Sweet-sour and moreish. Lovely with beetroot, red onion and cabbage.'],mild:[.35,.65,1,1.2,'Gentle and approachable. Ideal for kids and delicate radishes.'],spicy:[.5,.5,1,1,'Add 1 to 2 sliced chillies and a teaspoon of chilli flakes per jar.']};
function br(){var j=+$('br-j').value;$('br-jv').textContent=j>=1000?(j/1000)+' L':j+' ml';var liq=j*.55,r=R[ST],v=liq*r[0],w=liq*r[1],salt=liq/250*r[2],sug=liq/250*r[3];
 function f(x){return x<1?'½':(Math.round(x*2)/2).toString().replace('.5','½');}
 $('br-l').innerHTML=[['Vinegar (5%)',Math.round(v/5)*5+' ml'],['Water',Math.round(w/5)*5+' ml'],['Salt',f(salt)+' tbsp'],['Sugar',f(sug)+' tbsp'],['Vegetables','about '+Math.round(j*.45/10)*10+' g']].map(function(x){return '<li><span>'+x[0]+'</span><b>'+x[1]+'</b></li>';}).join('');
 $('br-x').textContent=r[4];$('br-liq').setAttribute('fill',ST==='sweet'?'#F3C9D6':ST==='spicy'?'#F6C59A':ST==='mild'?'#F2F5D8':'#E8F0B8');}
if($('br-j')){$('br-j').addEventListener('input',br);[].slice.call(document.querySelectorAll('#br-s button')).forEach(function(b){b.addEventListener('click',function(){ST=b.dataset.v;[].slice.call(document.querySelectorAll('#br-s button')).forEach(function(x){x.classList.toggle('on',x===b);});br();});});br();}
var PB='flat',DS='soup',A={soup:'lemon juice or cider vinegar',curry:'lime juice or tamarind',salad:'lemon juice or a sharp vinegar',sauce:'lemon juice'},
 M={flat:['Add acid, then taste','Your dish needs brightness rather than more salt.',-14,'Start with half a teaspoon per portion of '],rich:['Cut through with acid','Acid slices through fat and makes rich food feel lighter.',-10,'Stir in half a teaspoon per portion of '],
 salty:['Balance with acid and bulk','Acid softens the impression of salt, but adding unsalted liquid or vegetables helps most.',6,'Add a little '],sweet:['Sharpen it up','Acid balances sugar the way salt balances bitterness.',-8,'Add a few drops at a time of '],spicy:['Cool it, then brighten','Add yoghurt, coconut milk or cream to calm the heat first.',12,'Finish with a squeeze of ']};
function bl(){var m=M[PB];$('bl-t').textContent=m[0];$('bl-x').textContent=m[1];$('bl-y').textContent=m[3]+A[DS]+', stir, wait a moment and taste again.';$('bl-arm').style.transform='rotate('+m[2]+'deg)';}
function chips(id,f){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(b){b.addEventListener('click',function(){f(b.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.classList.toggle('on',x===b);});bl();});});}
if($('bl-t')){chips('bl-p',function(v){PB=v;});chips('bl-d',function(v){DS=v;});bl();}
})();
