(()=>{
 buildGrid();ready=true;openCreator();assert.equal($('name').value,'Hannah');
 const set=(label,i)=>{const r=configRows().find(r=>r.label===label);assert.ok(r&&r.items[i],label);r.set(i);};
 set('Hair',5);set('Colour',3);assert.ok(!configRows().some(r=>r.label==='Face'));set('Build',2);set('Facial hair',4);appearance.skin=4;
 $('lookWear').click();set('Bottoms',1);set('Top',2);set('Colour',2);set('Necklace',1);
 $('lookFace').click();assert.equal(configRows()[2].items[appearance.beard175],'Full beard');
 const key=Appearance45.key(appearance);$('name').value='Robin';$('islandName').value='Old Rayne Isle';newIsland12();persist();
 const saved=JSON.parse(localStorage.getItem(KEY));load(saved);assert.equal(profile.name,'Robin');assert.equal(appearance.beard175,4);assert.equal(appearance.skin,4);assert.equal(appearance.bottom,1);assert.equal(appearance.build175,2);assert.equal(appearance.plain175,1);assert.equal(appearance.hairStyle45,5);assert.equal(appearance.face175,0);assert.equal(key,Appearance45.key(profile.appearance));
 load(fixture);assert.equal(profile.appearance.beard175,0);assert.equal(profile.appearance.build175,0);
 const keys=new Set();for(let hairStyle45=0;hairStyle45<6;hairStyle45++)for(let beard175=0;beard175<5;beard175++)for(let face175=0;face175<3;face175++)for(let build175=0;build175<3;build175++)keys.add(Appearance45.key({hairStyle45,beard175,face175,build175}));assert.equal(keys.size,270);
 console.log('Creator tabs, saved look after reload, legacy defaults and 270 distinct appearance cache keys passed.');
})()
