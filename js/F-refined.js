(()=>{
const entries=[['Task-Aware Modulation','The model learns one set of task tokens for sparse&nbsp;clicks and another for dense&nbsp;masks.'],['Spatial-Aware Loss','For point-guided training, we map clicks to latent&#8209;space weights for the flow matching loss.'],['Intra-Chunk Temporal Attention','Annotated frames divide the video into chunks. Each frame attends to others in its chunk.']];
const copy=['How Click2Insert works','Click2Insert uses a single video diffusion model for both click-guided and mask-guided object insertion.'];
const area=$('#overview');
area.className='ovD ovF';
const text={
 source:['Source video','The VAE encodes the input video into a sequence of latent features.','source concat'],
 condition:['Condition','The VAE encodes a click map or a mask sequence as the spatial condition.','condition concat task learn'],
 target:['Training target','Noise is added to the encoded target video during flow-matching training.','target concat'],
 concat:['Channel concatenation','The source, condition and noisy target each contribute 16 channels to the DiT input.','source condition target concat dit'],
 text:['T5 text encoder','T5 encodes the object description. Cross-attention passes that information to the video tokens.','text cross dit'],
 dit:['Diffusion transformer','The repeated blocks combine visual features, spatial guidance and the text description.','dit task cross temporal text concat output'],
 task:['Task-aware modulation','Shallow self-attention blocks combine video tokens with learned tokens for the current guidance type.','dit task tokens learn joint discard keep'],
 cross:['Cross-attention','Video tokens attend to the T5 features describing the object to insert.','cross text dit'],
 temporal:['Intra-chunk temporal attention','Each frame can exchange information with other frames in the same temporal chunk.','dit temporal chunks early late masked'],
 output:['Output video','The VAE decoder converts the denoised latents back into the edited video.','dit output'],
 tokens:['Video tokens','Rotary position embeddings (RoPE) encode position information for video tokens.','task tokens joint keep'],
 learn:['Task tokens','The model selects a learned set of tokens for either click or mask guidance.','task learn joint discard'],
 joint:['Self-attention','Task tokens and video tokens interact in one attention sequence. Only the updated video tokens continue.','task tokens learn joint discard keep'],
 discard:['Discard task tokens','After attention, the task token outputs are removed from the sequence.','task learn joint discard'],
 keep:['Keep video tokens','The updated video tokens continue to the next operation in the transformer.','task tokens joint keep'],
 chunks:['Temporal chunks','Annotated frames are mapped to the latent timeline and define the boundaries between chunks.','temporal chunks early late masked'],
 early:['Chunk 1','The first two positions attend to one another within the first chunk.','temporal chunks early'],
 late:['Chunk 2','The next three positions attend to one another within the second chunk.','temporal chunks late'],
 masked:['Masked out','Tokens in different chunks do not attend to each other in this temporal attention module.','temporal masked']
};
const fig='<figure id="arch"><div class="panels">'+$('#panels').innerHTML+'</div><figcaption><i></i><div id="notice" aria-live="polite"></div><button id="clear" hidden>Reset '+ic('cross')+'</button></figcaption></figure>';
const base='<div class="ohead"><div><div class="overline"><i></i>Overview</div><h2>'+copy[0]+'</h2><p>'+copy[1]+'</p></div></div>';
area.innerHTML=base+'<div id="mount">'+fig+'</div><div class="contrib">'+entries.map(([n,t],i)=>'<article><b>0'+(i+1)+'</b><h3>'+n+'</h3><p>'+t+'</p></article>').join('')+'</div>';
const box=$('#arch'),note=$('#notice'),units=all('[data-unit]',box),keys=new Set(),reset=$('#clear');
let pinned='',over='',focus='';
function paint(){
 const id=pinned||over||focus,x=text[id],selected=x?x[2].split(' '):[];
 const color=['task','learn','joint','discard'].includes(id)?'#bf6b09':['temporal','chunks','early','late','masked','tokens','keep'].includes(id)?'#255fc7':'#44526b';
 box.style.setProperty('--tone',color);
 for(const el of units){
  el.classList.toggle('dim',!!id&&!selected.includes(el.dataset.unit));
  el.classList.toggle('active',id===el.dataset.unit);
  if(el.hasAttribute('tabindex'))el.setAttribute('aria-pressed',String(pinned===el.dataset.unit));
 }
 if(box.dataset.show!==id){
  note.innerHTML=x?'<b>'+x[0]+'</b> '+x[1]:'Hover to trace connections. Click to pin.';
  box.dataset.show=id;
 }
 reset.hidden=!pinned;
}
function clear(){pinned=over=focus='';paint()}
function pin(k){pinned=pinned===k?'':k;paint()}
for(const g of units){
 const id=g.dataset.unit;g.setAttribute('aria-label',text[id][0]);
 if(!keys.has(id)){
  keys.add(id);g.setAttribute('tabindex','0');g.setAttribute('role','button');
  g.onfocus=()=>{if(g.matches(':focus-visible')){focus=id;paint()}};
  g.onblur=()=>{focus='';paint()};
  g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pin(id)}};
 }
 g.onpointerenter=e=>{if(e.pointerType!=='touch'){over=id;paint()}};
 g.onpointerleave=()=>{over='';paint()};
 g.onclick=()=>pin(id);
}
reset.onclick=clear;
const labels=all('text',box),vaes=all('path[fill="#fbe5d8"]',box);
const diff={"2": [[{"x": "350", "y": "121", "font-size": "16", "font-weight": "680", "fill": "#1b2637", "text-anchor": "middle"}, "DiT × N"], [{"x": "350", "y": "121", "font-size": "16", "font-weight": "680", "fill": "#1b2637", "text-anchor": "middle"}, "DiT (×N)"]], "11": [[{"x": "216", "y": "85", "font-size": "13", "font-weight": "550", "fill": "#5b697f", "text-anchor": "middle"}, "concat"], [{"x": "216", "y": "85", "font-size": "13", "font-weight": "550", "fill": "#5b697f", "text-anchor": "middle"}, "Concat"]], "12": [[{"x": "0", "y": "-3.5", "font-size": "14", "font-weight": "650", "fill": "#79420b", "text-anchor": "middle"}, "Self-attention"], [{"x": "0", "y": "-3.5", "font-size": "14", "font-weight": "650", "fill": "#79420b", "text-anchor": "middle"}, "Self Attn w/"]], "13": [[{"x": "0", "y": "13.5", "font-size": "14", "font-weight": "650", "fill": "#79420b", "text-anchor": "middle"}, "+ task modulation"], [{"x": "0", "y": "13.5", "font-size": "14", "font-weight": "650", "fill": "#79420b", "text-anchor": "middle"}, "Task Aware Mod"]], "14": [[{"x": "0", "y": "5.0", "font-size": "14", "font-weight": "650", "fill": "#713d2e", "text-anchor": "middle"}, "Cross-attention"], [{"x": "0", "y": "5.0", "font-size": "14", "font-weight": "650", "fill": "#713d2e", "text-anchor": "middle"}, "Cross Attn"]], "15": [[{"x": "0", "y": "-3.5", "font-size": "14", "font-weight": "650", "fill": "#194d9f", "text-anchor": "middle"}, "Intra-chunk"], [{"x": "0", "y": "-3.5", "font-size": "14", "font-weight": "650", "fill": "#194d9f", "text-anchor": "middle"}, "Intra-Chunk"]], "16": [[{"x": "0", "y": "13.5", "font-size": "14", "font-weight": "650", "fill": "#194d9f", "text-anchor": "middle"}, "temporal attention"], [{"x": "0", "y": "13.5", "font-size": "14", "font-weight": "650", "fill": "#194d9f", "text-anchor": "middle"}, "Tem Attn"]], "24": [[{"x": "202", "y": "70", "font-size": "14", "font-weight": "600", "fill": "#225dca", "text-anchor": "middle"}, "Video tokens"], [{"x": "202", "y": "70", "font-size": "14", "font-weight": "600", "fill": "#225dca", "text-anchor": "middle"}, "Video Token"]], "28": [[{"x": "65", "y": "118", "font-size": "14", "font-weight": "550", "fill": "#1b2637", "text-anchor": "middle"}, "Learnable"], [{"x": "68", "y": "128", "font-size": "14", "font-weight": "550", "fill": "#1b2637", "text-anchor": "middle"}, "Learnable"]], "29": [[{"x": "65", "y": "136", "font-size": "14", "font-weight": "650", "fill": "#b9650c", "text-anchor": "middle"}, "task tokens"], [{"x": "68", "y": "146", "font-size": "14", "font-weight": "650", "fill": "#b9650c", "text-anchor": "middle"}, "Task Token"]], "31": [[{"x": "139.5", "y": "242.0", "font-size": "15", "font-weight": "650", "fill": "#774509", "text-anchor": "middle"}, "Self-attention"], [{"x": "139.5", "y": "242.0", "font-size": "15", "font-weight": "650", "fill": "#774509", "text-anchor": "middle"}, "Attention"]], "33": [[{"x": "68", "y": "341", "font-size": "13", "font-weight": "550", "fill": "#b9650c", "text-anchor": "middle"}, "task tokens"], [{"x": "68", "y": "341", "font-size": "13", "font-weight": "550", "fill": "#b9650c", "text-anchor": "middle"}, "Task Token"]], "36": [[{"x": "202", "y": "341", "font-size": "13", "font-weight": "550", "fill": "#225dca", "text-anchor": "middle"}, "video tokens"], [{"x": "202", "y": "341", "font-size": "13", "font-weight": "600", "fill": "#225dca", "text-anchor": "middle"}, "Video Token"]], "39": [[{"x": "172", "y": "69", "font-size": "14", "font-weight": "550", "fill": "#1b2637", "text-anchor": "middle"}, "Video tokens grouped by annotation"], [{"x": "172", "y": "70", "font-size": "14", "font-weight": "600", "fill": "#225dca", "text-anchor": "middle"}, "Video Token Chunked by Annotation"]]};
const revised=true;
 box.classList.toggle('clean',revised);
 for(const [i,pair] of Object.entries(diff)){
  const [attrs,word]=pair[revised?1:0],el=labels[i];
  for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
  el.textContent=word;
 }
 for(const v of vaes)v.setAttribute('stroke',revised?'none':'#f4c8b0');
 paint();
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape' && pinned && !dialog.open){e.preventDefault();clear()}
 });
 history.scrollRestoration='manual';
})();
