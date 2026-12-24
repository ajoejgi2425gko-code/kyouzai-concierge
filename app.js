'use strict';

const form=document.getElementById('planner'),out=document.getElementById('output'),box=document.getElementById('prompt'),msg=document.getElementById('message');const v=id=>document.getElementById(id).value.trim()||'未入力・未定';

function generate(){const priorities=[...document.querySelectorAll('input[name="priority"]:checked')].map(x=>x.value).join('、')||'指定なし';const text=`あなたは資格試験の教材選定に詳しい学習アドバイザーです。以下の条件に合わせて、無理なく学習を進められるテキスト・問題集・過去問などの選び方を日本語で提案してください。\n\n【受験する資格・試験】\n資格・試験名：${v('exam')}\n試験日：${v('date')}\n学習レベル：${v('level')}\n目標：${v('target')}\n苦手分野・悩み：${v('subjects')}\n\n【教材の希望】\n欲しい種類：${v('types')}\n予算：${v('budget')}\n好みの形式：${v('format')}\n学びやすい教材：${v('style')}\n手持ち教材：${v('owned')}\n比較したい教材：${v('candidates')}\n\n【学習環境】\n1日の勉強時間：${v('time')}\n学習場所：${v('place')}\n重視すること：${priorities}\nその他：${v('notes')}\n\n【回答のお願い】\n1. 最初に、手持ち教材を活用できるか判断し、買い足す必要があるかを明確にしてください。無理な購入は勧めないでください。\n2. 運営者の登録教材に限定せず、利用者の条件に合う実在の教材を公平に比較してください。候補は原則3点程度に絞り、テキストと問題集の組み合わせや、追加購入が不要な場合も示してください。\n3. 最新の公式試験情報と出版社の公式情報を優先し、正式書名・出版社・版・年度・試験範囲への対応を可能な範囲で確認してください。Webで確認できない場合はその旨を明記し、価格・在庫・評価・ページ数などを推測で作らないでください。確認できた情報には出典と確認日を添えてください。\n4. 候補ごとに対象者、長所、注意点、選んだ理由、他教材との役割分担を整理し、利用者の希望との相性を比較してください。\n5. 最小限の購入セットと、予算に余裕がある場合の追加候補を分けてください。\n6. 教材選びの結論に加え、購入後の使い方・勉強順序・1週間の取り組み例を示してください。\n7. 不明点が重大な場合は、回答前に必要最小限の質問をしてください。\n\n【希望する回答形式】\nA. 現状と教材選びの方針\nB. 手持ち教材の活用可否\nC. 比較候補と向いている人\nD. 最小限のおすすめ構成と予算上の注意\nE. 教材の使い方と最初の1週間の進め方\nF. 購入前に公式情報で確認する事項\n\n根拠のない断定を避け、実用的でわかりやすく提案してください。`;$('prompt').value=text + "\n\n回答をアプリで見返すため、上記の回答と注意事項はそのままに、最後に次の見出しで要点を表にまとめてください。各候補は1行で、分からない欄は「未確認」。セル内に縦棒・改行は使わず、合計行や説明文は含めません。価格は整数の円単位。推定価格・幅のある価格は未確認。購入状況は候補とし、URLを創作しない。\n【教材比較表ここから】\n| 教材名 | 価格（円） | 特徴 | 対象者 | 優先順位 | 購入状況 | 版・出版社公式URL |\n|---|---|---|---|---|---|---|\n（ここにデータ行。括弧の説明は出力不要）\n【教材比較表ここまで】";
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
 if(n===2){box.scrollTop=0;msg.textContent='コピーして、AIに貼り付けてください。'}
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
 box.focus();box.select();try{ok=document.execCommand('copy')}catch{}
 }
 msg.textContent=ok?'コピーしました。AIに貼り付けてください。':'相談文を選択して手動でコピーしてください。'
}
$('copy').onclick=copyText
$('share').onclick=async()=>{
 if(!navigator.share)return copyText()
 try{await navigator.share({title:'教材選定コンシェルジュの相談文',text:box.value})}catch(e){if(e.name!=='AbortError')copyText()}
}
document.querySelectorAll('[data-url]').forEach(b=>b.onclick=()=>{copyText();window.open(b.dataset.url,'_blank','noopener,noreferrer')})
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

