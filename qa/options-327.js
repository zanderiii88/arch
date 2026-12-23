(()=>{
 show('menu');$('menuSettings').click();
 for(let i=0;i<4;i++)$('version327').click();
 assert.ok(!$('modalBody').innerHTML.includes('try302-'));
 $('version327').click();assert.ok($('modalBody').innerHTML.includes('try302-'));
 console.log('Options shortcut passed');
})();
