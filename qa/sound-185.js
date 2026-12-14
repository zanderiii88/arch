(()=>{
 load(fixture);close();show('game');intro=null;studioIntro162=null;
 const clear=sky184('home',510),rain=sky184('home',910);
 const wet=mix185('dock',rain,1,false),dry=mix185('dock',clear,1,false),house=mix185('house',rain,1,false);
 assert.equal(dry.rain,0);assert.ok(wet.rain>0&&wet.rain>house.rain);assert.ok(house.cutoff<wet.cutoff);
 assert.ok(mix185('woods',clear,1,false).birds);
 assert.ok(!mix185('woods',clear,1,true).birds&&!mix185('woods',rain,1,false).birds);
 assert.ok(!mix185('game',sky184('home',1380),1,false).birds);
 let starts=0,calls=0;
 const param=()=>({value:0,setTargetAtTime(v){this.value=v},cancelScheduledValues(){},setValueAtTime(v){this.value=v},exponentialRampToValueAtTime(v){this.value=v}});
 const node=()=>({gain:param(),frequency:param(),Q:param(),connect(){},start(){starts++},stop(){}});
 biteAudio={state:'running',currentTime:1,destination:{},createGain:node,createOscillator:()=>({...node(),start(){calls++}}),createBiquadFilter:node,createBufferSource:node,createBuffer:(n,len)=>({getChannelData:()=>new Float32Array(len)})};
 audioUnlocked=true;Object.assign(audioPrefs,{music:false,fx:false,ambience:true,ambienceVolume:.32});
 economy.time=30;applyIsland13('home');ambience185(true);assert.equal(starts,3);assert.equal(ambienceGain.gain.value,.32);
 biteAudio.currentTime=16;ambience185();assert.ok(calls>0);
 const count=calls;show('house');biteAudio.currentTime=60;ambience185();assert.equal(calls,count);assert.equal(coast185.air.frequency.value,740);
 audioPrefs.ambience=false;applyAudioLevels();assert.equal(ambienceGain.gain.value,0);
 audioPrefs.ambience=true;applyAudioLevels();assert.equal(ambienceGain.gain.value,.32);
 previewAudio={};ambience185(true);assert.equal(ambienceGain.gain.value,0);previewAudio=null;
 for(let i=0;i<6;i++)startAmbience();assert.equal(starts,3);
 silence185();assert.equal(ambienceGain.gain.value,0);
 for(const k of ['wave','rain','leaves']){
  const a=new Float32Array(22050);bed185(k,a,22050);const rms=Math.sqrt(a.reduce((s,x)=>s+x*x,0)/a.length);
  assert.ok(rms>.04&&rms<.4);assert.equal(Math.abs(a[0])+Math.abs(a.at(-1)),0);
 }
 console.log('Ambience layers, levels, indoor filtering, calls, preview, mute, loop reuse and sample checks passed');
})();
