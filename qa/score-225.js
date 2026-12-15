(async()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 window.Audio=class{constructor(src){this.src=src}addEventListener(k,f){this[k]=f}async play(){this.paused=false}pause(){this.paused=true}};
 audioUnlocked=true;studioIntro162=null;audioPrefs.music=true;economy.time=0;
 intro={stage:'sea68'};lastTitleTrack24=0;assert.equal(nextMusicIndex(),2);
 intro=null;dialogue15={landing228:true};assert.equal(nextMusicIndex(),2);
 audioPrefs.tracks[2]=false;assert.equal(nextMusicIndex(),1);
 audioPrefs.tracks[2]=true;dialogue15=null;
 for(const [id,i] of [['pinewatch',5],['emberstone',7],['reedhaven',12],['home',3]]){
  routine.activeIsland=id;assert.ok(playlist225().includes(i));
 }
 screen='woods';assert.equal(nextMusicIndex(),11);screen='stuartIsland130';assert.equal(nextMusicIndex(),9);
 screen='game';economy.time=720;assert.equal(nextMusicIndex(),10);
 economy.time=0;routine.activeIsland='pinewatch';await playNextMusic();assert.ok([5,6].includes(musicCurrent.index));
 const first=musicCurrent.el;routine.activeIsland='reedhaven';score225(1.3);await Promise.resolve();
 assert.equal(musicIncoming.index,12);tickAudio(3);assert.ok(first.paused);
 musicCurrent.el.ended();assert.ok(quiet225>=10);await playNextMusic();assert.equal(musicCurrent,null);
 audioPrefs.tracks.fill(false);audioPrefs.tracks[1]=true;assert.equal(nextMusicIndex(),1);
 audioPrefs.tracks.fill(false);assert.equal(nextMusicIndex(),undefined);
 console.log('Music zones, fallback, crossfade, ambient interval and all tracks off passed.');
})()
