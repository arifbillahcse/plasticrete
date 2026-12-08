(()=>{
  const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];

  // mobile menu
  const burger=$('#burger'), menu=$('#menu');
  if(burger&&menu){
    const swap=o=>{if(/^[☰✕]$/.test(burger.textContent.trim()))burger.textContent=o?'✕':'☰'};
    burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);swap(o)});
    $$('#menu a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false);swap(false)}));
  }

  // header turns solid on scroll (design C)
  const hdr=$('#hdr');
  if(hdr){const f=()=>hdr.classList.toggle('solid',scrollY>40);f();addEventListener('scroll',f,{passive:true})}

  // reveal + counters
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return; e.target.classList.add('in'); io.unobserve(e.target);
    $$('[data-n]',e.target).forEach(count);
    if(e.target.id==='tl')e.target.classList.add('go');
  }),{threshold:.15});
  $$('.rv,#tl').forEach(el=>io.observe(el));
  function count(el){const to=+el.dataset.n,s=el.dataset.s||el.dataset.suffix||'';let t0;
    const f=t=>{t0??=t;const p=Math.min((t-t0)/1200,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)))+s;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

  // contact form (front-end validation only)
  const form=$('#form'), msg=$('#msg');
  if(form&&msg){
    form.addEventListener('submit',e=>{
      e.preventDefault(); let ok=true;
      $$('input,textarea,select',form).forEach(f=>{
        let bad;
        if(f.type==='checkbox')bad=f.required&&!f.checked;
        else bad=f.required&&(!f.value.trim()||(f.type==='email'&&!/^\S+@\S+\.\S+$/.test(f.value)));
        f.classList.toggle('err',bad);
        const c=f.closest('.chk'); if(c)c.classList.toggle('err',bad);
        if(bad)ok=false;
      });
      msg.className='msg '+(ok?'ok':'bad');
      msg.textContent=ok?'Validated — connect a backend or form service to deliver this message.':'Please complete every required field with valid details.';
      if(ok)form.reset();
    });
  }
})();
