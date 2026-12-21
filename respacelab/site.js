(function(){
  if(window.__rslInit) return; window.__rslInit=true;
  var LOGO='https://cdn.imweb.me/thumbnail/20260322/0015c1d8aa28c.png';
  var INUS='https://cdn.imweb.me/thumbnail/20260507/101f4eee0d63c.png';
  var MENU=[['GongJaeyeon','/gongjaeyeon'],['Projects','/projects'],['Live Site','/live'],['Contact','/contact']];

  function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded',fn); }

  ready(function(){
    var root=document.querySelector('.rsl[data-page]');
    var page=root?root.getAttribute('data-page'):'';
    var path=location.pathname.replace(/\/+$/,'')||'/';
    document.body.classList.add('rsl-on');
    if(page==='main') document.body.classList.add('rsl-main');

    /* 코드 위젯이 들어있는 섹션을 가로 전체로 */
    document.querySelectorAll('.rsl').forEach(function(el){
      var s=el.closest('.section_wrap'); if(s) s.classList.add('rsl-wide');
      var p=el.parentElement; for(var i=0;i<8&&p&&p!==document.body;i++){ if(p.classList&&(p.classList.contains('inside')||p.classList.contains('container')||p.classList.contains('doz_row'))){ p.style.maxWidth='none'; p.style.paddingLeft='0'; p.style.paddingRight='0'; } p=p.parentElement; }
    });

    /* 상단 메뉴 */
    if(!document.querySelector('.rsl-nav')){
      var links=MENU.map(function(m){
        var on=(path===m[1])||(m[1]==='/projects'&&path.indexOf('/project')===0);
        return '<a href="'+m[1]+'"'+(on?' class="on"':'')+'>'+m[0]+'</a>';
      }).join('');
      var nav=document.createElement('nav');
      nav.className='rsl-nav'; nav.setAttribute('aria-label','주 메뉴');
      nav.innerHTML='<div class="bar"><a class="logo" href="/" aria-label="공간재생연구소 홈"><img src="'+LOGO+'" alt="Re:Space Lab 공간재생연구소"></a>'+
        '<button class="ham" type="button" aria-label="메뉴 열기"><span></span><span></span><span></span></button>'+
        '<div class="links">'+links+'<div class="drop"><button class="pbtn" type="button">Partners <span class="arrow">▼</span></button>'+
        '<div class="menu"><a href="https://www.theinus.co.kr/html/00_main" target="_blank" rel="noopener"><img src="'+INUS+'" alt="inus"></a></div></div></div></div>';
      document.body.appendChild(nav);
      nav.querySelector('.ham').addEventListener('click',function(){ nav.classList.toggle('mopen'); });
      var drop=nav.querySelector('.drop');
      drop.querySelector('.pbtn').addEventListener('click',function(e){ e.stopPropagation(); drop.classList.toggle('open'); });
      document.addEventListener('click',function(e){ if(!drop.contains(e.target)) drop.classList.remove('open'); });
    }

    /* 메인: 문의 버튼만 */
    if(page==='main'){
      if(!document.querySelector('.rsl-mainfab')){
        var f=document.createElement('a'); f.className='rsl-mainfab'; f.href='/contact';
        f.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>문의하기';
        document.body.appendChild(f);
      }
    } else if(!document.querySelector('.rsl-foot')){
      /* 푸터 */
      var ft=document.createElement('footer'); ft.className='rsl-foot';
      ft.innerHTML='<div class="rsl-inner"><div><b class="n">주식회사 공간재생연구소</b>대표이사 이영제 · 사업자등록번호 439-87-03088<br>서울특별시 강동구 양재대로81길 69, 4층 (성내동, 성현빌딩)<br>E. <a href="mailto:info@respacelab.com">info@respacelab.com</a><br>© RE:SPACE LAB. All rights reserved.</div>'+
        '<div class="r"><a class="tel" href="tel:0269531458">02-6953-1458</a><nav aria-label="하단 메뉴"><a href="/contact">상담문의</a><a href="/?mode=policy">이용약관</a><a href="/?mode=privacy"><b>개인정보처리방침</b></a></nav></div></div>';
      var anchor=document.getElementById('doz_footer_wrap');
      if(anchor&&anchor.parentNode) anchor.parentNode.insertBefore(ft,anchor); else document.body.appendChild(ft);
    }

    /* 현장사례 필터 */
    var fl=document.querySelector('.rsl-filter');
    if(fl){
      var cards=[].slice.call(document.querySelectorAll('.rsl-pcard'));
      var cnt=fl.querySelector('.cnt b');
      fl.querySelectorAll('button').forEach(function(b){
        b.addEventListener('click',function(){
          fl.querySelectorAll('button').forEach(function(x){x.classList.remove('on')}); b.classList.add('on');
          var c=b.getAttribute('data-c'); var n=0;
          cards.forEach(function(k){ var show=(c==='all'||k.getAttribute('data-c')===c); k.style.display=show?'':'none'; if(show)n++; });
          if(cnt) cnt.textContent=n;
        });
      });
    }

    /* 사진 크게 보기 */
    var gal=document.querySelectorAll('.rsl-gal figure img, .rsl-hero img');
    if(gal.length){
      var lb=document.createElement('div'); lb.className='rsl-lb'; lb.innerHTML='<img alt="">'; document.body.appendChild(lb);
      lb.addEventListener('click',function(){ lb.classList.remove('on'); });
      gal.forEach(function(im){ im.addEventListener('click',function(){ lb.querySelector('img').src=im.src; lb.querySelector('img').alt=im.alt; lb.classList.add('on'); }); });
      document.addEventListener('keydown',function(e){ if(e.key==='Escape') lb.classList.remove('on'); });
    }
  });
})();
