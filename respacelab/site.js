(function(){
  if(window.__rslInit) return; window.__rslInit=true;
  var LOGO='https://cdn.jsdelivr.net/gh/tlarufp0701-collab/wellfit@0047d0b66cceaf8faa9cf513cc162aa692061d48/respacelab/logo_color.png';
  var IMG='https://cdn.jsdelivr.net/gh/tlarufp0701-collab/wellfit@b9707b53f3ccc54c4f39f27f4bfab0f443d5bbe4/respacelab/';
  var MENU=[['GongJaeyeon','/gongjaeyeon','회사소개'],['Projects','/projects','현장사례'],['Contact','/contact','문의하기']];
  var STAFF='/live'; /* 임직원 전용: 비로그인 시 아임웹 로그인 화면으로 이동 */
  var PROJ=[
    ['/project-myongji','myongji','교육 · 153평','명지전문대 본관 커뮤니티 공간 환경개선'],
    ['/project-offbeauty','offbeauty','상업 · 54평','오프뷰티 대전둔산점 신규 오픈 인테리어'],
    ['/project-catchingduck','catchingduck','상업 · 29평','캐칭덕 성남모란점 인테리어공사'],
    ['/project-isaac','isaac','업무 · 145평','아이작리서치 리모델링공사'],
    ['/project-ewha','ewha','교육 · 100평','이화신세계관 B303호 서버실 조성공사'],
    ['/project-prado','prado','업무 · 24평','프라도빌딩 화장실 리뉴얼 공사']
  ];

  function ready(fn){ if(document.readyState!=='loading') fn(); else document.addEventListener('DOMContentLoaded',fn); }
  function el(tag,cls,html){ var e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; }

  ready(function(){
    var root=document.querySelector('.rsl[data-page]');
    var page=root?root.getAttribute('data-page'):'';
    var path=location.pathname.replace(/\/+$/,'')||'/';
    document.body.classList.add('rsl-on');
    if(page==='main') document.body.classList.add('rsl-main');

    /* 코드 위젯이 들어있는 섹션을 가로 전체로 */
    document.querySelectorAll('.rsl').forEach(function(r){
      var s=r.closest('.section_wrap'); if(s) s.classList.add('rsl-wide');
      var p=r.parentElement; for(var i=0;i<8&&p&&p!==document.body;i++){ if(p.classList&&(p.classList.contains('inside')||p.classList.contains('container')||p.classList.contains('doz_row'))){ p.style.maxWidth='none'; p.style.paddingLeft='0'; p.style.paddingRight='0'; } p=p.parentElement; }
    });

    /* 상단 메뉴 (숨김형) */
    if(!document.querySelector('.rsl-nav')){
      var nav=el('nav','rsl-nav'); nav.setAttribute('aria-label','주 메뉴');
      nav.innerHTML='<div class="bar"><a class="logo" href="/" aria-label="공간재생연구소 홈"><img src="'+LOGO+'" alt="Re:Space Lab 공간재생연구소"></a>'+
        '<div class="right"><a class="staff" href="'+STAFF+'" aria-label="임직원 로그인"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"></rect><path d="M8 11V7a4 4 0 0 1 8 0v4"></path></svg><span>임직원 로그인</span></a>'+
        '<button class="ham" type="button" aria-label="메뉴 열기" aria-expanded="false"><span></span><span></span><span></span></button></div></div>';
      document.body.appendChild(nav);
      var ovl=el('div','rsl-ovl'); ovl.setAttribute('aria-hidden','true');
      ovl.innerHTML='<nav aria-label="전체 메뉴">'+MENU.map(function(m,i){
          var on=(path===m[1])||(m[1]==='/projects'&&path.indexOf('/project')===0);
          return '<a href="'+m[1]+'"'+(on?' class="on"':'')+'><small>0'+(i+1)+'</small>'+m[0]+'</a>';
        }).join('')+'</nav>'+
        '<div class="ovl-foot"><span>T. 02-6953-1458</span><span>E. info@respacelab.com</span><span>서울특별시 강동구 양재대로81길 69, 4층</span></div>';
      document.body.appendChild(ovl);
      var ham=nav.querySelector('.ham');
      function setMenu(open){ nav.classList.toggle('mopen',open); ovl.classList.toggle('on',open); document.body.classList.toggle('rsl-lock',open); ham.setAttribute('aria-expanded',open?'true':'false'); ham.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기'); ovl.setAttribute('aria-hidden',open?'false':'true'); }
      ham.addEventListener('click',function(){ setMenu(!ovl.classList.contains('on')); });
      document.addEventListener('keydown',function(e){ if(e.key==='Escape') setMenu(false); });
    }

    /* 메인: 영상 아래 요약 섹션 */
    if(page==='main' && !document.querySelector('.rsl-home')){
      var vs=[].slice.call(document.querySelectorAll('.section_wrap')).filter(function(s){ return !s.classList.contains('rsl-wide'); })[0];
      if(vs){
        vs.style.position='relative';
        var sc=el('a','rsl-scroll','SCROLL<i></i>'); sc.href='#rsl-home'; vs.appendChild(sc);
      }
      var home=el('div','rsl rsl-home'); home.id='rsl-home';
      home.innerHTML=
        '<section class="hm-sec hm-intro"><div class="rsl-inner"><span class="rsl-eyebrow">GongJaeyeon · Re:Space Lab</span>'+
          '<h2>공간이 아니라,<br>수익구조를 설계합니다.</h2>'+
          '<p>예상매출 · 원재료 코스트 · 투자대비 손익을 먼저 검토하고, 그 숫자를 바탕으로 디자인 · 설계 · 시공까지 연결합니다.</p>'+
          '<a class="hm-more" href="/gongjaeyeon">회사소개 보기 <span aria-hidden="true">→</span></a></div></section>'+
        '<section class="hm-sec hm-proj"><div class="rsl-inner"><div class="hm-head"><div><span class="rsl-eyebrow">Projects</span><h2>현장사례</h2></div><a class="hm-more" href="/projects">전체 보기 <span aria-hidden="true">→</span></a></div>'+
          '<div class="hm-grid">'+PROJ.map(function(p){ return '<a class="hm-card" href="'+p[0]+'"><div class="th"><img src="'+IMG+p[1]+'_01.jpg" alt="'+p[3]+'" loading="lazy"></div><small>'+p[2]+'</small><b>'+p[3]+'</b></a>'; }).join('')+'</div></div></section>'+
        '<section class="hm-sec hm-dark"><div class="rsl-inner"><div class="hm-head"><div><span class="rsl-eyebrow">What we do</span><h2>숫자에서 시작해 시공으로 끝냅니다</h2></div><a class="hm-more" href="/gongjaeyeon">자세히 보기 <span aria-hidden="true">→</span></a></div>'+
          '<div class="hm-steps">'+
          [['01','사업성 검토','업종·상권·객단가·좌석·운영구조를 기준으로 예상매출과 비용 구조를 검토합니다.'],
           ['02','F&amp;B 전문가 컨설팅','프랜차이즈·F&amp;B 현장 경험을 가진 전문가의 운영 관점을 반영합니다.'],
           ['03','공간 전략','동선·좌석·주방·대기·브랜딩을 매출 구조에 맞춰 설계합니다.'],
           ['04','디자인 &amp; 시공','콘셉트 디자인부터 설계·견적·시공·아웃테리어까지 일관되게 실행합니다.']].map(function(s){ return '<div class="hm-step"><span class="idx">'+s[0]+'</span><h3>'+s[1]+'</h3><p>'+s[2]+'</p></div>'; }).join('')+
          '</div></div></section>'+
        '<section class="hm-band" style="background-image:url(\''+IMG+'myongji_04.jpg\')"><div class="rsl-inner"><h2>내 공간도 이렇게 바꿀 수 있을까요?</h2><p>업종·상권·예산을 알려주시면 사업성 검토부터 함께 살펴봅니다.</p><a class="rsl-btn light" href="/contact">상담 문의하기</a></div></section>';
      var anc=document.getElementById('doz_footer_wrap');
      if(anc&&anc.parentNode) anc.parentNode.insertBefore(home,anc); else document.body.appendChild(home);
    }

    /* 현장 상세: 왼쪽 정보 고정 + 오른쪽 이미지(4:5) */
    if(page==='project' && !document.querySelector('.pd')){
      var dt=document.querySelector('.rsl-detail-top'), info=document.querySelector('.rsl-info');
      if(dt&&info){
        var cat=(dt.querySelector('.cat')||{}).textContent||'';
        var h1=(dt.querySelector('h1')||{}).textContent||'';
        var sum=(dt.querySelector('.sum')||{}).textContent||'';
        var items=[];
        document.querySelectorAll('.rsl-hero img').forEach(function(im){ items.push([im.getAttribute('src'),im.alt,'']); });
        var hc=document.querySelector('.rsl-cap'); if(hc&&items.length) items[0][2]=hc.textContent;
        document.querySelectorAll('.rsl-gal figure').forEach(function(f){ var im=f.querySelector('img'), c=f.querySelector('figcaption'); if(im) items.push([im.getAttribute('src'),im.alt,c?c.textContent:'']); });
        var pd=el('section','pd');
        var esc=function(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'); };
        pd.innerHTML='<div class="rsl-inner pd-grid"><aside class="pd-info"><a class="back" href="/projects">← 현장사례 목록</a>'+
          '<p class="cat">'+esc(cat)+'</p><h1>'+esc(h1)+'</h1><p class="sum">'+esc(sum)+'</p><dl>'+info.innerHTML+'</dl>'+
          '<a class="rsl-btn dark cta" href="/contact">비슷한 공간 상담하기</a></aside>'+
          '<div class="pd-imgs">'+items.map(function(it){ return '<figure><img src="'+esc(it[0])+'" alt="'+esc(it[1])+'" loading="lazy">'+(it[2]?'<figcaption>'+esc(it[2])+'</figcaption>':'')+'</figure>'; }).join('')+'</div></div>';
        dt.parentNode.insertBefore(pd,dt);
        dt.classList.add('pd-hide');
        var hs=info.closest('section'); if(hs) hs.classList.add('pd-hide');
        var gs=document.querySelector('.rsl-gal'); if(gs&&gs.closest('section')) gs.closest('section').classList.add('pd-hide');
      }
    }

    /* 문의: 가운데 연락처 박스 제거, 안내 문구만 */
    if(page==='contact'){
      var cb=document.querySelector('.rsl-contact');
      if(cb){ var note=el('p','ct-note','아래 문의 양식을 남겨주시면 담당자가 확인 후 연락드립니다.'); cb.parentNode.replaceChild(note,cb); }
      var fixForm=function(){
        document.querySelectorAll('.form-widget .form-group').forEach(function(g){
          var lb=g.querySelector('label.control-label'); if(!lb) return;
          var t=lb.textContent.trim();
          if(t.indexOf('희망공간')===0) lb.firstChild.nodeValue='제목';
          if(/^e-?mail/i.test(t)){ var ta=g.querySelector('textarea'); if(ta){ ta.classList.add('rsl-oneline'); ta.setAttribute('rows','1'); ta.addEventListener('keydown',function(e){ if(e.key==='Enter') e.preventDefault(); }); } }
        });
      };
      fixForm(); setTimeout(fixForm,800); setTimeout(fixForm,2500);
    }

    /* 푸터 (전 페이지) */
    if(!document.querySelector('.rsl-foot')){
      var ft=el('footer','rsl-foot');
      ft.innerHTML='<div class="rsl-inner"><div><b class="n">주식회사 공간재생연구소</b>대표이사 이영제 · 사업자등록번호 439-87-03088<br>서울특별시 강동구 양재대로81길 69, 4층 (성내동, 성현빌딩)<br>E. info@respacelab.com<br>© RE:SPACE LAB. All rights reserved.</div>'+
        '<div class="r"><span class="tel">02-6953-1458</span><nav aria-label="하단 메뉴"><a href="/contact">상담문의</a><a href="/?mode=policy">이용약관</a><a href="/?mode=privacy"><b>개인정보처리방침</b></a></nav></div></div>';
      var anchor=document.getElementById('doz_footer_wrap');
      if(anchor&&anchor.parentNode) anchor.parentNode.insertBefore(ft,anchor); else document.body.appendChild(ft);
    }

    /* 메인 문의 버튼 */
    if(page==='main' && !document.querySelector('.rsl-mainfab')){
      var f=el('a','rsl-mainfab'); f.href='/contact';
      f.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>문의하기';
      document.body.appendChild(f);
    }

    /* 연락처·이메일 클릭 비활성 */
    document.querySelectorAll('.rsl a[href^="tel:"], .rsl a[href^="mailto:"]').forEach(function(a){
      var s=el('span','rsl-nolink'); s.innerHTML=a.innerHTML; if(a.className) s.className+=' '+a.className; a.parentNode.replaceChild(s,a);
    });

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
    var gal=document.querySelectorAll('.pd-imgs img, .rsl-gal figure img');
    if(gal.length){
      var lb=el('div','rsl-lb','<img alt="">'); document.body.appendChild(lb);
      lb.addEventListener('click',function(){ lb.classList.remove('on'); });
      gal.forEach(function(im){ im.addEventListener('click',function(){ lb.querySelector('img').src=im.src; lb.querySelector('img').alt=im.alt; lb.classList.add('on'); }); });
      document.addEventListener('keydown',function(e){ if(e.key==='Escape') lb.classList.remove('on'); });
    }

    /* 드래그·우클릭·복사 방지 (입력칸 제외) */
    var editable=function(t){ return t&&t.closest&&t.closest('input,textarea,select,[contenteditable]'); };
    ['contextmenu','dragstart','selectstart','copy'].forEach(function(ev){
      document.addEventListener(ev,function(e){ if(!editable(e.target)) e.preventDefault(); });
    });
  });
})();
