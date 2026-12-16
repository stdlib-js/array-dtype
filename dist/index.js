"use strict";var t=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(q){throw (r=0, q)}};};var i=t(function(w,a){
var s={Float16Array:"float16",Float32Array:"float32",Float64Array:"float64",Array:"generic",Int16Array:"int16",Int32Array:"int32",Int8Array:"int8",Uint16Array:"uint16",Uint32Array:"uint32",Uint64Array:"uint64",Uint8Array:"uint8",Uint8ClampedArray:"uint8c",Complex64Array:"complex64",Complex128Array:"complex128",BooleanArray:"bool"};a.exports=s
});var u=t(function(z,n){
var c=require('@stdlib/array-float64/dist'),p=require('@stdlib/array-float32/dist'),f=require('@stdlib/array-float16/dist'),x=require('@stdlib/array-uint64/dist'),m=require('@stdlib/array-uint32/dist'),U=require('@stdlib/array-int32/dist'),C=require('@stdlib/array-uint16/dist'),F=require('@stdlib/array-int16/dist'),I=require('@stdlib/array-uint8/dist'),d=require('@stdlib/array-uint8c/dist'),S=require('@stdlib/array-int8/dist'),T=require('@stdlib/array-complex64/dist'),g=require('@stdlib/array-complex128/dist'),B=require('@stdlib/array-bool/dist'),E=[c,p,f,x,U,m,F,C,S,I,d,T,g,B];n.exports=E
});var y=t(function(G,o){
var P=["float64","float32","float16","uint64","int32","uint32","int16","uint16","int8","uint8","uint8c","complex64","complex128","bool"];o.exports=P
});var v=t(function(H,l){
var Y=require('@stdlib/assert-is-buffer/dist'),b=require('@stdlib/assert-is-array/dist'),D=require('@stdlib/utils-constructor-name/dist'),N=i(),O=u(),A=y(),R=A.length;function h(e){var r;if(b(e))return"generic";if(Y(e))return null;for(r=0;r<R;r++)if(e instanceof O[r])return A[r];return N[D(e)]||null}l.exports=h
});var j=v();module.exports=j;
/** @license Apache-2.0 */
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
