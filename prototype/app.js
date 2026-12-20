const pages=['Home','Articles','Knowledge Base','Engineering Radar','Engineering Lab','Engineering Journey','About'];
const entries=[
 ['트래픽 급증을 견디는 큐 설계','Architecture','queue','처리량과 대기 시간 사이의 균형을 살펴봅니다.'],
 ['Reading a query plan','Database','postgres','How index scans change the cost of a query.'],
 ['분산 추적에서 놓치기 쉬운 경계','Observability','tracing','서비스 경계를 넘는 요청의 흐름을 기록합니다.']
];
const concept=document.querySelector('#concept'),view=document.querySelector('#view');
const params=new URLSearchParams(location.search);
if([...concept.options].some(o=>o.value===params.get('concept')))concept.value=params.get('concept');
let dark=matchMedia('(prefers-color-scheme: dark)').matches;
function style(){document.body.className=concept.value+(dark?' dark':'');document.querySelector('#theme').setAttribute('aria-pressed',dark)}
concept.onchange=()=>{history.replaceState(null,'','?concept='+concept.value+location.hash);style();render()};
document.querySelector('#theme').onclick=()=>{dark=!dark;style()};
const card=(e,i)=>'<a class="card" href="#post-'+i+'"><small>'+e[1]+'　/　#'+e[2]+'</small><h2>'+e[0]+'</h2><p>'+e[3]+'</p></a>';
function render(){
 const route=decodeURIComponent(location.hash.slice(1))||'Home',i=entries.findIndex((_,i)=>route==='post-'+i),page=pages.includes(route)?route:'Home';
 document.querySelector('#nav').innerHTML=pages.map(p=>'<a href="#'+p+'" '+((i>=0?'Articles':page)===p?'aria-current="page"':'')+'>'+p+'</a>').join('');
 if(i>=0){const e=entries[i];view.innerHTML='<p><a href="#Articles">← Articles</a></p><small>'+e[1]+' / #'+e[2]+'</small><h1>'+e[0]+'</h1><p>'+e[3]+'</p><details open><summary>목차</summary><a href="#context" onclick="event.preventDefault();document.getElementById(\'context\').focus()">설계 맥락</a></details><h2 tabindex="-1" id="context">설계 맥락</h2><pre><code>'+['producer → queue → worker','EXPLAIN SELECT * FROM events;','client → gateway → service'][i]+'</code></pre><h2>관련 글</h2>'+card(entries[(i+1)%3],(i+1)%3);return}
 const headings={minimal:'Engineering Notes',atlas:'Engineering Atlas',journal:'The Engineering Journal'};
 view.innerHTML='<h1>'+(page==='Home'?headings[concept.value]:page)+'</h1>';
 if(page==='About'){view.innerHTML+='<p>백엔드 시스템을 설계하며 얻은 경험과 실험 결과를 기록하는 개인 기술 블로그입니다.</p>';return}
 if(page==='Engineering Radar'||page==='Engineering Journey'){view.innerHTML+=page==='Engineering Radar'?'<h2>평가 중</h2><p>OpenTelemetry · 분산 추적 도입 검토</p>':'<h2>2026</h2><p>서비스 경계와 관측 가능성에 관한 설계 기록</p>';return}
 view.innerHTML+='<p>'+({'Home':'백엔드 시스템의 설계 결정과 실험 기록.','Articles':'전체 아티클 검색','Knowledge Base':'주제별로 찾아보는 기술 노트','Engineering Lab':'재현 가능한 실험과 관찰 결과'}[page])+'</p><div class="filters"><input type="search" aria-label="검색" placeholder="글 검색"><select aria-label="카테고리와 태그"><option value="">모든 주제</option>'+entries.map(e=>'<option>'+e[1]+'</option><option>#'+e[2]+'</option>').join('')+'</select></div><div class="cards"></div>';
 function filter(){const q=view.querySelector('input').value.toLowerCase(),t=view.querySelector('select').value.replace('#','');view.querySelector('.cards').innerHTML=entries.map((e,i)=>(page!=='Engineering Lab'||i===1)&&e.join(' ').toLowerCase().includes(q)&&(!t||e.includes(t))?card(e,i):'').join('')||'검색 결과가 없습니다.'}
 view.querySelector('input').oninput=filter;view.querySelector('select').onchange=filter;filter()
}
onhashchange=render;style();render()
