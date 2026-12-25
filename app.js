'use strict';

const form=document.getElementById('planner'),out=document.getElementById('output'),box=document.getElementById('prompt'),msg=document.getElementById('message');const v=id=>document.getElementById(id).value.trim()||'未入力・未定';

function generate(){const priorities=[...document.querySelectorAll('input[name="priority"]:checked')].map(x=>x.value).join('、')||'指定なし';const text=`あなたは資格試験の教材選定に詳しい学習アドバイザーです。以下の条件に合わせて、無理なく学習を進められるテキスト・問題集・過去問などの選び方を日本語で提案してください。\n\n【受験する資格・試験】\n資格・試験名：${v('exam')}\n試験日：${v('date')}\n学習レベル：${v('level')}\n目標：${v('target')}\n苦手分野・悩み：${v('subjects')}\n\n【教材の希望】\n欲しい種類：${v('types')}\n予算：${v('budget')}\n好みの形式：${v('format')}\n学びやすい教材：${v('style')}\n手持ち教材：${v('owned')}\n比較したい教材：${v('candidates')}\n\n【学習環境】\n1日の勉強時間：${v('time')}\n学習場所：${v('place')}\n重視すること：${priorities}\nその他：${v('notes')}\n\n【選定の順序】
・上の入力は相談条件として扱う。試験名や級が曖昧で結論が変わる場合だけ、先に一問確認。それ以外の未定は仮定を明示して進める。
・冒頭に「今選ぶなら」を一つ。手持ちで足りれば購入不要。不足があれば何を補うか。残り日数と1日の時間で演習・復習まで回せる量か、苦手や学習場所に合うかで判断する。
・指定候補を優先し、実在する有力候補を原則3点以内で比較。解説の粒度、問題の解き直しやすさ等、この人に効く違いと弱点、次点が逆転する条件を具体的に。役割の違う教材は併用の必要性を区別。数合わせは不要。
・試験実施団体の出題範囲・改定と出版社の正式名、版、対象年度、税込価格を確認。確認できた事実には公式URLと確認日を本文に付け、推奨理由と区別。検索できなければ明記。価格、版、対応状況、URL等を創作しない。旧版は使える部分と要確認箇所を区別。
・最小構成の追加総額を予算と照合。継続課金は期間も考慮。不明なら未確認とし予算内と断定しない。試し読みで見極める具体的な課題と、初週の短い使い方を示す。
【持ち歩き用メモ】
本文は簡潔に。最後にGoogle Keepへそのまま貼れるメモを、表を使わず一つのプレーンテキストのコードブロックで出力。1行目は試験名＋教材選び。続けて結論と理由、候補別に書名・出版社・版・価格と決め手や弱点を各1〜2行、追加総額、購入前の確認点、今日やること。本文と一致させ、スマホで読める短さに。ファイルを添付できる場合のみ同じメモをBOM付きUTF-8の教材メモ.txtとして実際に添付。架空リンク不要。`;$('prompt').value=text;
 const recap=$('recap')
 recap.replaceChildren()
 for(const [label,value] of [['試験',v('exam')],['教材',v('types')],['予算',v('budget')],['形式',v('format')],['重視',priorities],['手持ち',$('owned').value.trim()],['比較候補',$('candidates').value.trim()]]){
  if(!value)continue
  const term=document.createElement('dt'),desc=document.createElement('dd')
  term.textContent=label;desc.textContent=value;recap.append(term,desc)
 }
}
const $=id=>document.getElementById(id),pages=[...document.querySelectorAll('section')],heading=document.querySelector('.hero h2')
let step=0
const stages=[...document.querySelectorAll('nav button')]
function ready(){
 if($('exam').value.trim())return true
 show(0)
 $('exam').setCustomValidity('資格・試験名を入力してください')
 $('exam').reportValidity()
 return false
}
stages.forEach((button,n)=>button.onclick=()=>{
 if(n===step || (n>0&&!ready()))return
 if(n===2){update();generate()}
 show(n)
})
function show(n){
 step=n
 pages.forEach((p,i)=>p.hidden=i!==n)
 $('count').textContent=(n+1)+' / 3'
 document.querySelector('.progress i').style.width=(n+1)*100/3+'%'
 document.querySelector('.hero').style.backgroundPosition='center '+n*50+'%'
 stages.forEach((button,i)=>button.setAttribute('aria-current',i===n?'step':'false'))
 heading.textContent=['どの試験の教材を探そうか？','どんな教材なら続けられそう？','条件を確認して、AIに相談しよう！'][n]
 if(n===2){box.scrollTop=0;msg.textContent='相談文をコピーして、いつものAIに貼り付けて送信します。'}
 heading.focus({preventScroll:true});window.scrollTo(0,0)
}
$('help').onclick=()=>$('helpDialog').showModal()
const tabs=['一から相談','テキスト・参考書','問題集・過去問','テキスト＋問題集','電子書籍・アプリ・動画','模試・直前対策'].map((t,i)=>{
 const b=document.createElement('button');b.type='button';b.textContent=t
 const note=document.createElement('span')
 note.textContent=['何を買うか迷ったら','基礎から理解したい','演習を増やしたい','読んで解きたい','移動中も学びたい','本番に備えたい'][i]
 b.append(note)
 b.title=$('types').options[i].text
 b.onclick=()=>{$('types').selectedIndex=i;update()}
 $('choices').append(b);return b
})
const controls=[...form.querySelectorAll('input,textarea,select')],key='kyouzai-draft-v1'
function render(){
 document.getElementById("date").parentElement.classList.toggle("empty",!document.getElementById("date").value)
 tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===$('types').selectedIndex))

 $('prior').textContent='重視したいこと（'+form.querySelectorAll(':checked[type=checkbox]').length+'件）・その他の希望'
}
function update(){
 render()
 try{localStorage.setItem(key,JSON.stringify(controls.map(x=>x.type==='checkbox'?x.checked:x.value)));$('saved').textContent='このブラウザに保存しました'}
 catch{$('saved').textContent='この環境では自動保存できません'}
}
try{
 const data=JSON.parse(localStorage.getItem(key))
 if(Array.isArray(data)&&data.length===controls.length){
 controls.forEach((x,i)=>{if(x.type==='checkbox')x.checked=data[i];else x.value=data[i]})
 $('saved').textContent='前回の入力内容を復元しました'}
}catch{}
render();show(0)
form.oninput=()=>{$('exam').setCustomValidity('');update()}
form.onchange=update
form.onsubmit=e=>{
 e.preventDefault()
 if(!ready())return
 update()
 if(step===2)return
 if(step===1)generate()
 show(step+1)
}
$('reset').onclick=()=>{
 if(!confirm('保存した入力内容も含めてリセットしますか？'))return
 form.reset();$('exam').setCustomValidity('');box.value=''
 document.querySelectorAll('details').forEach(d=>d.open=false)
 try{localStorage.removeItem(key);$('saved').textContent='入力内容をリセットしました'}catch{$('saved').textContent='保存データを削除できませんでした'}
 render();show(0)
}
async function copyText(){
 let ok=false
 try{await navigator.clipboard.writeText(box.value);ok=true}catch{
 box.closest("details").open=true;box.focus();box.select();try{ok=document.execCommand('copy')}catch{}
 }
 if(!ok)box.closest("details").open=true;msg.textContent=ok?'コピーしました。AIに貼り付けてください。':'相談文を選択して手動でコピーしてください。'
}
$('copy').onclick=copyText
$('share').onclick=async()=>{
 if(!navigator.share)return copyText()
 try{await navigator.share({title:'教材選定コンシェルジュの相談文',text:box.value})}catch(e){if(e.name!=='AbortError')copyText()}
}
document.querySelectorAll('[data-url]').forEach(b=>b.onclick=()=>{copyText();window.open(b.dataset.url,'_blank','noopener,noreferrer')})
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

