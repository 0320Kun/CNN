// 共用正式關卡引擎的最小垂直切片：可調卷積核 → CNN 前向運算 → 預測與提交。
const engineRoot = document.querySelector('#engine-content');
const testImage = [
  [0,0,0,0,0], [0,0,0,0,0], [1,1,1,1,1], [0,0,0,0,0], [0,0,0,0,0],
];
let kernel = [[0,0,0],[0,0,0],[0,0,0]];
function cnnForward() {
  const feature = [];
  for (let y=0; y<3; y++) for(let x=0; x<3; x++) {
    let sum=0;
    for(let ky=0; ky<3; ky++) for(let kx=0; kx<3; kx++) sum += testImage[y+ky][x+kx] * kernel[ky][kx];
    feature.push(Math.max(0,sum)); // ReLU activation
  }
  const pooled=[];
  for(let y=0;y<2;y++) for(let x=0;x<2;x++) pooled.push(Math.max(feature[y*3+x],feature[y*3+x+1],feature[(y+1)*3+x],feature[(y+1)*3+x+1]));
  const logits=[pooled.reduce((a,b)=>a+b,0), 4]; // 凍結的分類層偏置：錯誤類別起始分數較高
  const exps=logits.map(Math.exp), total=exps.reduce((a,b)=>a+b,0);
  return {feature,pooled,prob:exps.map(v=>v/total)}; // Softmax
}
function drawEngine() {
  if(!engineRoot) return;
  const {feature,pooled,prob}=cnnForward();
  const cells=kernel.flatMap((row,y)=>row.map((v,x)=>`<button class="kernel-cell" data-kernel="${y},${x}" aria-label="卷積核 ${y+1},${x+1}">${v}</button>`)).join('');
  engineRoot.innerHTML=`<div class="lesson-panel"><div class="task-workspace"><div class="network-visual"><h3>輸入圖片 · 橫線</h3><div class="pixel-grid">${testImage.flat().map(v=>`<i style="opacity:${v?.95:.14}"></i>`).join('')}</div><p>點卷積核格子循環調整 −1、0、1</p><div class="kernel-grid">${cells}</div><h3>第 1 層特徵圖（ReLU）</h3><div class="feature-grid">${feature.map(v=>`<i style="opacity:${Math.min(.15+v*.16,.95)}">${v}</i>`).join('')}</div><h3>池化輸出</h3><div class="feature-grid small-grid">${pooled.map(v=>`<i>${v}</i>`).join('')}</div></div><div class="weight-panel"><h3>分類機率</h3><p>橫線 ${Math.round(prob[0]*100)}% · 直線 ${Math.round(prob[1]*100)}%</p><button class="button button-secondary" data-engine-hint>取得提示（3 次）</button><p id="engine-feedback" role="status">${prob[0]>=.7?'AI 已準備好提交。':'特徵反應不足，試著調整卷積核。'}</p><button class="button button-primary" data-engine-submit>提交辨認</button></div></div></div>`;
  engineRoot.querySelectorAll('[data-kernel]').forEach(b=>b.onclick=()=>{const [y,x]=b.dataset.kernel.split(',').map(Number);kernel[y][x]=[-1,0,1][([-1,0,1].indexOf(kernel[y][x])+1)%3];drawEngine();});
  engineRoot.querySelector('[data-engine-hint]').onclick=()=>{engineRoot.querySelector('#engine-feedback').textContent='觀察特徵圖的亮度分布，想想橫向模式如何被卷積核回應。';};
  engineRoot.querySelector('[data-engine-submit]').onclick=()=>{engineRoot.querySelector('#engine-feedback').textContent=prob[0]>=.7?'修復成功！CNN 正確辨認橫線。':'辨認尚未成功。可調整模型後重試；錯誤不扣分。';};
}
document.addEventListener('click',e=>{
  if(e.target.closest('#level-list .level-card')) { kernel=[[0,0,0],[0,0,0],[0,0,0]]; showScreen('game-level'); drawEngine(); }
  if(e.target.closest('[data-action="leave-level"]')) showScreen('level-list');
});
