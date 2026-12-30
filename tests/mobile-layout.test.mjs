import test from 'node:test';
import assert from 'node:assert/strict';
import {quickBuyLayout} from '../shared/mobile-quick-buy-layout.mjs';
import {restoreCart} from '../shared/cart-restore.mjs';

test('mobile quick buy fits viewport with colour row and never shrinks to 144px on two-column cards',()=>{
 for(const [width,height] of [[320,568],[375,667],[390,844],[430,932],[844,390]]){
  for(const photo of [{left:12,bottom:height+120,width:140},{left:width-140,bottom:30,width:140}]){
   for(const row of [54,98]){
    const result=quickBuyLayout(photo,{width,height},true,row);
    assert.equal(result.width,220);
    assert.ok(result.left>=8 && result.left+result.width<=width-8);
    assert.ok(result.top>=8 && result.top+result.width+row<=height-8);
   }
  }
 }
});
test('desktop quick buy anchors near product without escaping viewport, and shrinks if viewport genuinely too small',()=>{
 const desktop=quickBuyLayout({width:300,left:400,bottom:400},{width:1200,height:800},false,34);
 assert.equal(desktop.width,216);assert.equal(desktop.top,400-216*.84);
 const short=quickBuyLayout({width:140,left:20,bottom:250},{width:280,height:190},true,54);
 assert.equal(short.width,120);assert.equal(short.top,8);
});
test('cart reload removes unpublished/missing variants and merges duplicate entries within shared product stock',()=>{
 const products=[{id:'top',stock:4,colors:['cream','black'],sizes:['S','M'],unavailableSizes:['S']}];
 const saved=[{id:'deleted',color:'cream',size:'M',qty:1},{id:'top',color:'cream',size:'S',qty:2},{id:'top',color:'cream',size:'M',qty:2},{id:'top',color:'cream',size:'M',qty:1},{id:'top',color:'black',size:'M',qty:4}];
 assert.deepEqual(restoreCart(saved,products),[{id:'top',color:'cream',size:'M',qty:3},{id:'top',color:'black',size:'M',qty:1}]);
 assert.deepEqual(restoreCart(null,products),[]);
});
