(async()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 let requests=0,releases=0;
 navigator.wakeLock={request:async kind=>{assert.equal(kind,'screen');requests++;return {release:async()=>{releases++},addEventListener(){}}}};
 await Promise.all([syncWake226(),syncWake226()]);assert.equal(requests,1);
 document.hidden=true;await syncWake226();assert.equal(releases,1);
 document.hidden=false;await syncWake226();assert.equal(requests,2);
 show('menu');assert.equal(releases,2);
 navigator.wakeLock.request=async()=>{throw Error('low battery')};show('game');await Promise.resolve();assert.equal(lock226,null);
 studioIntro162={};audioUnlocked=false;audioPrefs.ambience=true;audioPrefs.ambienceVolume=.3;
 window.AudioContext=class{};biteAudio={state:'suspended',resume:async()=>{throw Error('blocked')}};
 studioAudio226();await Promise.resolve();assert.equal(audioUnlocked,false);
 biteAudio.state='running';studioAudio226();assert.ok(audioUnlocked);
 console.log('Wake lifecycle, rejected lock and blocked/allowed intro audio passed');
})()
