/* Entre Caminhos V2 — deterministic, portable narrative engine; no dependencies. */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.EC=api;})(globalThis,function(){
'use strict';
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const copy=o=>JSON.parse(JSON.stringify(o));
function matches(c,s) {
 if(!c) return true;
 if(c.all)return c.all.every(x=>matches(x,s));if(c.any)return c.any.some(x=>matches(x,s));if(c.not)return !matches(c.not,s);
 let value=c.flag!==undefined?s.flags[c.flag]:s.metrics[c.metric]??0;
 if(own(c,'eq'))return value===c.eq;if(own(c,'gte'))return value>=c.gte;if(own(c,'lte'))return value<=c.lte;
 throw Error('Invalid condition');
}
function destination(spec,s){
 if(typeof spec==='string')return spec;
 if(spec&&Array.isArray(spec.cases)){const found=spec.cases.find(r=>matches(r.when,s));return found?found.scene:spec.fallback;}
 throw Error('Invalid destination');
}
function create(story) {
 if(!story||!story.id||!story.version||!story.scenes||!story.scenes[story.start])throw Error('Story schema invalid');
 const scenes=story.scenes, ids=Object.keys(scenes);
 function targets(spec){if(typeof spec==='string')return [spec];if(spec&&Array.isArray(spec.cases))return [...spec.cases.map(c=>c.scene),spec.fallback];throw Error('Missing destination');}
 ids.forEach(id=>{let s=scenes[id];if(typeof s.title!=='string'||typeof s.text!=='string')throw Error('Invalid scene '+id);if(s.ending){if(s.choices?.length)throw Error('Ending has choices '+id);return;}if(!Array.isArray(s.choices)||!s.choices.length)throw Error('Scene without choices '+id);let seen=new Set();s.choices.forEach(c=>{if(!c.id||!c.label||seen.has(c.id))throw Error('Invalid choice '+id);seen.add(c.id);targets(c.next).forEach(t=>{if(!own(scenes,t))throw Error('Unknown target '+t);});for(const v of Object.values(c.effects||{}))if(!Number.isFinite(v))throw Error('Non-numeric effect');});});
 function init(){return {story:story.id,version:story.version,scene:story.start,metrics:copy(story.metrics||{}),flags:copy(story.flags||{}),history:[],events:[],lastResponse:''};}
 function scene(s){if(!own(scenes,s.scene))throw Error('Unknown scene');return scenes[s.scene];}
 function choices(s){return (scene(s).choices||[]).filter(c=>matches(c.when,s));}
 function step(s,id){
   const c=choices(s).find(x=>x.id===id);if(!c)throw Error('Unavailable choice '+id);
   let n=copy(s);n.history.push({scene:s.scene,choice:id});
   for(const [k,v] of Object.entries(c.effects||{}))n.metrics[k]=(n.metrics[k]||0)+v;
   for(const [k,v] of Object.entries(c.set||{}))n.flags[k]=v;
   for(const rule of c.setIf||[])if(matches(rule.when,n))for(const [k,v] of Object.entries(rule.values||{}))n.flags[k]=v;
   n.lastResponse=c.response||'';
   n.scene=destination(c.next,n);if(!own(scenes,n.scene))throw Error('Invalid destination result');
   const entry=scenes[n.scene].onEnter||{};for(const [k,v] of Object.entries(entry))n.flags[k]=v;
   n.events.push({scene:s.scene,choice:id,before:copy(s.flags),effects:copy(c.set||{}),entry:copy(entry),after:copy(n.flags)});
   return n;
 }
 function replay(history){if(!Array.isArray(history)||history.length>500)throw Error('Invalid history');let s=init();for(const h of history){if(!h||h.scene!==s.scene)throw Error('History inconsistent');s=step(s,h.choice);}return s;}
 function restore(raw){if(!raw||raw.story!==story.id||raw.version!==story.version)throw Error('Save incompatible');return replay(raw.history);}
 function previous(s){return replay(s.history.slice(0,-1));}
 function explore(max=100){
   const visits=new Set(), endings={}, paths=[];let count=0;
   function visit(s,trail){
     if(++count>100000)throw Error('State exploration limit');if(s.history.length>max)throw Error('Path exceeds '+max+' steps');
     visits.add(s.scene);let current=scene(s);
     if(current.ending){endings[s.scene]=(endings[s.scene]||0)+1;paths.push({ending:s.scene,history:s.history});return;}
     const opts=choices(s);if(!opts.length)throw Error('Dead-end '+s.scene);
     const key=JSON.stringify([s.scene,s.metrics,s.flags]);if(trail.has(key))throw Error('Narrative cycle '+s.scene);
     const nextTrail=new Set(trail).add(key);opts.forEach(c=>visit(step(s,c.id),nextTrail));
   }visit(init(),new Set());return {count,reachable:[...visits],unreachable:ids.filter(x=>!visits.has(x)),endings,paths};
 }
 return {story,init,scene,choices,step,replay,restore,previous,explore};
}
return {create,matches};
});
