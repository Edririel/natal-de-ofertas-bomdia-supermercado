(function(){
var v=document.getElementById('v'),n=document.getElementById('n'),t=document.getElementById('t');
v.addEventListener('input',function(){
var x=parseFloat(v.value);
if(!(x>=0)){n.textContent='0';t.textContent='cupons. Digite o valor da compra.';return}
var c=Math.floor(x/100);
n.textContent=c;
t.textContent=c===1?'cupom para concorrer':'cupons para concorrer';
});
})();
