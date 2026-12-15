(()=>{
 buildGrid();ready=true;load(fixture);close();show('woods');intro=null;routine.activeIsland='home';
 project47().complete=true;reedChapter125().finished=false;springChapter127().supper=false;
 homeStory14().memorialSeen=false;
 openMemorial14();assert.ok(dialogue15.lines.join().includes('Hello, you two'));endDialogue15(false);
 assert.equal(tableStory211(),undefined);
 for(const [id,action] of [['boards',()=>{}],['reeds',()=>reedChapter125().finished=true],['tea',()=>springChapter127().supper=true],['bank',()=>habitat161().paid210=true]]){
 action();assert.equal(woodlandStory211(),id);openMemorial14();assert.deepEqual(dialogue15.lines,family193[id].slice(1));endDialogue15(false);assert.equal(woodlandStory211(),undefined);
 }
 load(JSON.parse(localStorage.getItem(KEY)));assert.ok(tableStory211().includes('dragonfly'));assert.equal(woodlandStory211(),undefined);
 load({...fixture,family193:[]});assert.equal(tableStory211(),undefined);
 console.log('Four woodland stories, first greeting, reload and separate save passed');
})();
