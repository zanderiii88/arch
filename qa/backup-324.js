(()=>{
 buildGrid();ready=true;load(fixture);close();show('game');intro=null;
 const [main,story]=saveDownloadSlots151;
 KEY=main.key;persist();const old=backup324(main);
 window.localStorage.setItem(story.key,old);
 const write=window.localStorage.setItem;
 window.localStorage.setItem=()=>{throw Error('quota')};
 economy.coins=978;profile.islandName='Fern Cove';persist();
 assert.equal(localStorage.getItem(KEY),old);assert.equal(failedSlot324,KEY);
 settingsPanel();assert.ok($('modalBody').innerHTML.includes('before closing'));
 const latest=backup324(main);assert.equal(JSON.parse(latest).economy.coins,978);
 assert.equal(backup324(story),old);assert.ok(downloadSlot151(main));
 practice302=true;assert.ok(!backup324(main));assert.ok(!downloadSlot151(main));practice302=false;
 window.localStorage.setItem=write;close();load(JSON.parse(latest));assert.equal(islandLabel(),'Fern Cove');persist();
 assert.equal(failedSlot324,null);assert.equal(JSON.parse(localStorage.getItem(KEY)).economy.coins,978);
 console.log('Storage failure, live export, slot isolation and recovery passed');
})();
