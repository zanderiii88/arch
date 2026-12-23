(async()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 const slot=KEY;profile.name='First';persist();
 const before=localStorage.getItem(slot),data=JSON.parse(before);data.name='Second';data.islandName='Sea & Sky';
 const file=async d=>{settingsPanel();await $('importFile').onchange({target:{files:[{size:500,text:async()=>JSON.stringify(d)}]}});};
 await file({...data,routine:null});assert.equal(profile.name,'First');assert.equal(localStorage.getItem(slot),before);
 await file(data);assert.ok($('modalBody').innerHTML.includes('Sea &amp; Sky'));const stale=$('confirm325').onclick;$('cancel325').click();assert.ok(!stale());assert.equal(profile.name,'First');
 await file(data);const write=window.localStorage.setItem;window.localStorage.setItem=()=>{throw Error('quota')};
 assert.ok(!$('confirm325').onclick());window.localStorage.setItem=write;assert.equal(profile.name,'First');assert.equal(localStorage.getItem(slot),before);
 await file(data);assert.ok($('confirm325').onclick());assert.equal(JSON.parse(localStorage.getItem(slot)).name,'Second');
 await file(fixture);assert.ok($('confirm325').onclick());assert.equal(profile.name,fixture.name);
 console.log('Passed');
})();
