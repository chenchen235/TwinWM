const iwsDetails={
  mug:{name:"Mug grasping",title:"Where does the mug land?",rows:["Keep open","Early release"],episodeLabel:"Keep open — episode 516, seed 0. Early release — episode 518, seed 3.",cam:"Front camera",last:192,description:"Keeping the gripper open prevents a grasp. In the early-release example, the gripper moves on and the mug stays upright off the plate in both the digital twin and TwinWM. Counts cover 25 edited actions that left the mug off the plate in the twin, repeated across five seeds.",heading:"False placements ↓",scores:["52 / 125","74 / 125","50 / 125"]},
  rope:{name:"Rope routing",title:"Which side of the post?",rows:["Recorded","Raised"],id:605,cam:"Overhead camera",last:192,description:"Follow the bend in the rope around the same post as the grippers rise. Across ten scenes and three sampling seeds, raising both grippers should produce the raised route.",heading:"Raised route ↑",scores:["16 / 30","25 / 30","30 / 30"]},
  sweep:{name:"Pile sweeping",title:"Does lifting the brush leave the pile in place?",rows:["Recorded","Raised"],episodeLabel:"Episode 576, seed 1.",cam:"Overhead camera",last:192,description:"The edited action raises the brush and holds the dustpan still. On episode 576 (seed 1), IWS sweeps away both lower balls and TwinWM (SFT) pulls them into the dustpan, whereas TwinWM leaves all four balls cleanly outside — matching the digital twin. All three models sweep correctly on all ten recorded runs; the table counts scenes where both actions are correct.",heading:"Both actions correct ↑",scores:["6 / 10","7 / 10","9 / 10"]},
  push:{name:"Push-T",title:"How far does the block move and turn?",rows:["Early stop","Late stop"],id:594,cam:"Overhead camera",last:38,description:"The two actions stop the arms before or after the block starts moving. Across eight held-out scenes and two seeds, TwinWM achieves the lowest mean displacement and yaw errors, cutting displacement error by 24.3% over IWS.",heading:"Disp. / yaw error ↓",scores:["16.26 mm / 6.45°","12.88 mm / 6.67°","12.31 mm / 6.24°"]}
};

const frankaDetails={
  open:{
    name:"Dark real open-loop replay",
    title:"Two-stage progression on dark real recordings",
    cols:["Real robot","Real-only SFT","Twin-aug. SFT","TwinWM"],
    rows:["Recorded success","Recorded failure"],
    legend:"Held-out dark real episodes (recorded success and recorded failure), wrist + head cameras synchronized at 10 Hz (30 Hz native) with outcome callouts.",
    last:114,
    file:"franka-open",
    description:"Stage 1 (Real-only SFT → Twin-aug. SFT): adding 1,593 balanced twin episodes and dual-domain PRoPE fixes recorded-success collapse and lifts strict agreement from 55.0% to 80.0%. Stage 2 (Twin-aug. SFT → TwinWM): 60 Flow-DPO updates fix residual rim false placement, reaching 85.0% strict agreement with 0/10 false placements (VLM evaluator 95.0%, p = 0.031).",
    heading:"Strict agreement / FP",
    scores:["11/20 (55.0%) · 1/10 FP","16/20 (80.0%) · 1/10 FP","17/20 (85.0%) · 0/10 FP"]
  },
  clreal:{
    name:"Dark real-init closed-loop",
    title:"Eliminating closed-loop hallucinations in two stages",
    cols:["Real-only SFT","Twin-aug. SFT","TwinWM"],
    rows:["World model","Digital twin replay"],
    legend:"Held-out dark scene A (seed 3) initialized from a dark real first frame. Bottom row replays the identical policy actions in Isaac Sim.",
    last:129,
    file:"franka-cl-real",
    description:"A frozen π0.5 policy acts in closed loop inside each world model from dark real first frames (7 held-out scenes × 4 seeds). Real-only SFT hallucinates placement in 56.5% of valid replays; Stage 1 twin augmentation cuts strict false placements to 10.7%, and Stage 2 TwinWM eliminates them completely to 0.0% (28/28 strict agreement, p < 0.001).",
    heading:"Strict false placements ↓",
    scores:["13/23 (56.5%)","3/28 (10.7%)","0/28 (0.0%)"]
  },
  cltwin:{
    name:"Twin-init closed-loop & ranking",
    title:"Guiding real policy success and nine-policy ranking",
    cols:["Real-only SFT","Twin-aug. SFT","TwinWM"],
    rows:["World model","Digital twin replay"],
    legend:"Held-out dark scene B (seed 0) initialized from a twin first frame with frozen π0.5 policy. Bottom row verifies the exact executed actions in Isaac Sim.",
    last:154,
    file:"franka-cl-twin",
    description:"From twin first frames (56 rollouts), Stage 1 twin augmentation cuts false placements (35.7% → 12.5%) while realized twin success stays low (7.1%). Stage 2 TwinWM further cuts false placements to 3.6%, triples realized policy success in the twin to 21.4% (p = 0.021), and is the sole model achieving statistically significant nine-policy closed-loop ranking (Spearman ρ = 0.77).",
    heading:"Realized twin success ↑",
    scores:["2/42 (4.8%)","4/56 (7.1%)","12/56 (21.4%)"]
  }
};

const $=s=>document.querySelector(s);
const film=$('#film'),cover=$('#playcover');
if(film&&cover){
  cover.hidden=false;film.controls=false;
  const disableTracks=()=>{if(film.textTracks)for(const tr of film.textTracks)tr.mode='disabled'};
  film.addEventListener('loadedmetadata',disableTracks);disableTracks();
  async function startFilm(){disableTracks();cover.hidden=true;film.controls=true;try{await film.play()}catch{film.controls=true}}
  cover.addEventListener('click',startFilm);
  film.addEventListener('play',()=>{cover.hidden=true;film.controls=true});
  film.addEventListener('ended',()=>{film.controls=true});
}

(function initWorkcell(){
  const grid=$('#wc-grid'),scrub=$('#wc-scrub'),play=$('#wc-play'),out=$('#wc-frame');
  if(!grid)return;
  const fps=20,last=162;
  function upd(){
    const n=Math.min(last,Math.max(0,Math.round(grid.currentTime*fps)||0));
    scrub.value=n;out.value=n+'/'+last;
  }
  grid.addEventListener('timeupdate',upd);
  grid.addEventListener('seeked',upd);
  grid.addEventListener('loadedmetadata',upd);
  for(const evt of ['play','pause','ended']){
    grid.addEventListener(evt,()=>{
      play.textContent=grid.paused?'Play':'Pause';
      play.setAttribute('aria-label',grid.paused?'Play workcell comparison':'Pause workcell comparison');
    });
  }
  play.addEventListener('click',async()=>{
    if(grid.paused){if(grid.ended)grid.currentTime=0;try{await grid.play()}catch{grid.controls=true}}
    else grid.pause();
  });
  scrub.addEventListener('input',()=>{
    grid.pause();grid.currentTime=Number(scrub.value)/fps;
    out.value=scrub.value+'/'+last;
  });
})();

function initBoard({details,prefix,initialKey,onChoose}){
  const grid=$(`#${prefix}-grid`),scrub=$(`#${prefix}-scrub`),play=$(`#${prefix}-play`),out=$(`#${prefix}-frame`);
  const tabs=[...document.querySelectorAll(`[data-group="${prefix}"]`)];
  let cur=initialKey;
  function updateFrame(){
    const d=details[cur];
    const n=Math.min(d.last,Math.max(0,Math.round(grid.currentTime*10)||0));
    scrub.value=n;out.value=n+'/'+d.last;
  }
  grid.addEventListener('timeupdate',updateFrame);
  grid.addEventListener('seeked',updateFrame);
  grid.addEventListener('loadedmetadata',updateFrame);
  for(const evt of ['play','pause','ended']){
    grid.addEventListener(evt,()=>{
      play.textContent=grid.paused?'Play':'Pause';
      play.setAttribute('aria-label',grid.paused?'Play synchronized comparison':'Pause synchronized comparison');
    });
  }
  play.addEventListener('click',async()=>{
    if(grid.paused){
      if(grid.ended)grid.currentTime=0;
      try{await grid.play()}catch{grid.controls=true}
    }else grid.pause();
  });
  scrub.addEventListener('input',()=>{
    grid.pause();
    grid.currentTime=Number(scrub.value)/10;
    out.value=scrub.value+'/'+details[cur].last;
  });
  function choose(key){
    cur=key;
    const d=details[key];
    grid.pause();
    onChoose(key,d,grid);
    tabs.forEach(b=>{
      const on=b.dataset.id===key;
      b.setAttribute('aria-selected',on);
      b.tabIndex=on?0:-1;
    });
    scrub.max=d.last;scrub.value=0;out.value='0/'+d.last;
  }
  tabs.forEach((b,i)=>{
    b.onclick=()=>choose(b.dataset.id);
    b.onkeydown=e=>{
      let j;
      if(e.key==='ArrowRight')j=(i+1)%tabs.length;
      else if(e.key==='ArrowLeft')j=(i+tabs.length-1)%tabs.length;
      else if(e.key==='Home')j=0;
      else if(e.key==='End')j=tabs.length-1;
      else return;
      e.preventDefault();tabs[j].focus();choose(tabs[j].dataset.id);
    };
  });
  choose(initialKey);
}

initBoard({
  details:iwsDetails,
  prefix:'iws',
  initialKey:'mug',
  onChoose:(key,d,grid)=>{
    $('#iws-panel').setAttribute('aria-labelledby','tab-iws-'+key);
    $('#iws-title').textContent=d.title;
    $('#iws-copy').textContent=d.description;
    $('#iws-thead').textContent=d.heading;
    $('#iws-row-a').textContent=d.rows[0];
    $('#iws-row-b').textContent=d.rows[1];
    $('#iws-legend').textContent=(d.episodeLabel||('Episode '+d.id+'.'))+' '+d.cam+' · Action frames 0–'+d.last+' at 10 Hz.';
    ['iws','sft','twinpo'].forEach((s,i)=>$('#iws-n-'+s).textContent=d.scores[i]);
    grid.poster='assets/'+key+'.jpg';
    grid.src='assets/'+key+'.mp4';
  }
});

initBoard({
  details:frankaDetails,
  prefix:'franka',
  initialKey:'open',
  onChoose:(key,d,grid)=>{
    $('#franka-panel').setAttribute('aria-labelledby','tab-franka-'+key);
    $('#franka-title').textContent=d.title;
    $('#franka-copy').textContent=d.description;
    $('#franka-thead').textContent=d.heading;
    $('#franka-row-a').textContent=d.rows[0];
    $('#franka-row-b').textContent=d.rows[1];
    $('#franka-legend').textContent=d.legend;
    const colsEl=$('#franka-cols');
    colsEl.className='cols'+(d.cols.length===3?' cols-3':'');
    colsEl.innerHTML=d.cols.map((c,i)=>`<span class="${i===d.cols.length-2?'mid-col':''}">${c}</span>`).join('');
    ['realonly','twinaug','twinpo'].forEach((s,i)=>$('#franka-n-'+s).textContent=d.scores[i]);
    grid.poster='assets/'+d.file+'.jpg';
    grid.src='assets/'+d.file+'.mp4';
  }
});

const copyBtn=$('#copy-bib');
if(copyBtn){
  copyBtn.addEventListener('click',async()=>{
    const text=$('#bibtex-code').textContent;
    try{
      await navigator.clipboard.writeText(text);
      copyBtn.textContent='Copied!';
      setTimeout(()=>{copyBtn.textContent='Copy BibTeX'},1800);
    }catch{
      copyBtn.textContent='Select & Copy';
    }
  });
}
