(()=>{
 buildGrid();ready=true;
 const main='archipelago-save-v1',story='archipelago-story-test-v45';
 for(const k of [main,story])window.localStorage.setItem(k,JSON.stringify(fixture));
 const snapshot=window.localStorage.getItem(main);
 load(JSON.parse(snapshot));intro=null;close();show('menu');
 const name=profile.name;
 menu302();assert.ok($('try302-fish').onclick());assert.equal(profile.name,name);
 economy.coins=999;persist();
 for(const k of [main,story])assert.equal(window.localStorage.getItem(k),snapshot);
 const pulses=[];navigator.vibrate=n=>pulses.push(n);settings.vibration=true;
 for(let f=0;f<60;f++){clock=f/60;footstep302();}
 assert.deepEqual(pulses,[6,6,6]);playFX('wood');assert.equal(pulses.at(-1),18);
 console.log('Both slots unchanged, player name retained and wood vibration cadence passed');
})();
