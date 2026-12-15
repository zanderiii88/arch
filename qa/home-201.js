(()=>{
 buildGrid();ready=true;artReady29=true;player29=new Proxy({}, {get:(_,k)=>k==="track"?()=>({}):()=>{}});brothers29=player29;load(fixture);close();applyIsland13('home');show('house');intro=null;
 const spare=source=>inventoryEntries(source).find(e=>e.key==='outfit201');
 assert.ok(spare('pack'));assert.ok(!canBin72(spare('pack')));assert.ok(!inventoryValid(spare('pack'),'fridge'));
 assert.ok(!homeObject58('wardrobe201'));assert.ok(!availableStock('shop').some(i=>i.id==='wardrobe201')||opening45().houseSeen);
 const n=packUsed();opening45().houseSeen=false;show('game');enterHouse();
 assert.ok(dialogue15.shackTour45);dialogue15.index=dialogue15.lines.length-1;paintDialogue15();$('conversationChoice15-0').click();
 assert.ok(spare('chest'));assert.ok(inventoryMove(spare('chest'),'pack'));assert.ok(inventoryMove(spare('pack'),'chest'));assert.equal(packUsed(),n-1);
 const before={...economy.stock};for(const k of supplyKeys.slice(0,12))economy.stock[k]=1;
 assert.ok(!inventoryMove(spare('chest'),'pack'));assert.ok(spare('chest'));economy.stock=before;
 assert.ok(inventoryMove(spare('chest'),'pack'));assert.equal(packUsed(),n);
 opening45().houseSeen=true;const real=boatState;boatState=()=>({active:true});show('dock');economy.coins=310;
 for(const id of Object.keys(pieces201)){assert.ok(buyItem(id,'shop'),id);assert.ok(!buyItem(id,'shop'));close();}
 boatState=real;assert.equal(economy.coins,55);show('house');
 for(const id of Object.keys(pieces201)){assert.ok(toggleDecor(id),id);assert.ok(homeObject58(id));}
 const reach=homeConnectivity59();for(const id of ['bed','chest','nook202'])assert.ok(approachPoints59(homeObject58(id)).some(reach),id);assert.ok(reach({x:256,y:584}));
 assert.ok(approach202('nook202'));assert.equal(roomTarget,'nook202');roomPath=[];Object.assign(routine.room,roomSpots.nook202);finishRoomAction();assert.ok(sofaReading109);close();
 assert.ok(transfer201('wardrobe'));assert.ok(!spare('pack')&&!spare('chest'));persist();
 load(JSON.parse(localStorage.getItem(KEY)));show('house');assert.ok(homeObject58('wardrobe201'));assert.ok(clothes200().hung);
 assert.ok(toggleDecor('wardrobe201'));assert.ok(spare('chest'));assert.ok(!clothes200().hung);
 assert.ok(transfer201('pack'));outfits200();const t=clothes200().set.topColour45;$('swap200').click();assert.equal(profile.appearance.topColour45,t);
 console.log('Clothes slot, full bag, shop pricing, placement, wardrobe storage, reload and safe removal passed.');
})();
