(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var t0={exports:{}},Qc={},n0={exports:{}},Qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jo=Symbol.for("react.element"),gx=Symbol.for("react.portal"),vx=Symbol.for("react.fragment"),_x=Symbol.for("react.strict_mode"),xx=Symbol.for("react.profiler"),yx=Symbol.for("react.provider"),Sx=Symbol.for("react.context"),Mx=Symbol.for("react.forward_ref"),Ex=Symbol.for("react.suspense"),wx=Symbol.for("react.memo"),Tx=Symbol.for("react.lazy"),Dp=Symbol.iterator;function bx(t){return t===null||typeof t!="object"?null:(t=Dp&&t[Dp]||t["@@iterator"],typeof t=="function"?t:null)}var i0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},r0=Object.assign,s0={};function Na(t,e,n){this.props=t,this.context=e,this.refs=s0,this.updater=n||i0}Na.prototype.isReactComponent={};Na.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Na.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function a0(){}a0.prototype=Na.prototype;function ph(t,e,n){this.props=t,this.context=e,this.refs=s0,this.updater=n||i0}var mh=ph.prototype=new a0;mh.constructor=ph;r0(mh,Na.prototype);mh.isPureReactComponent=!0;var Ip=Array.isArray,o0=Object.prototype.hasOwnProperty,gh={current:null},l0={key:!0,ref:!0,__self:!0,__source:!0};function c0(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)o0.call(e,i)&&!l0.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:jo,type:t,key:s,ref:a,props:r,_owner:gh.current}}function Ax(t,e){return{$$typeof:jo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function vh(t){return typeof t=="object"&&t!==null&&t.$$typeof===jo}function Rx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Up=/\/+/g;function yu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Rx(""+t.key):e.toString(36)}function ql(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case jo:case gx:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+yu(a,0):i,Ip(r)?(n="",t!=null&&(n=t.replace(Up,"$&/")+"/"),ql(r,e,n,"",function(c){return c})):r!=null&&(vh(r)&&(r=Ax(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Up,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Ip(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+yu(s,o);a+=ql(s,e,n,l,r)}else if(l=bx(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+yu(s,o++),a+=ql(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function nl(t,e,n){if(t==null)return t;var i=[],r=0;return ql(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Cx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Nn={current:null},Yl={transition:null},Px={ReactCurrentDispatcher:Nn,ReactCurrentBatchConfig:Yl,ReactCurrentOwner:gh};function u0(){throw Error("act(...) is not supported in production builds of React.")}Qe.Children={map:nl,forEach:function(t,e,n){nl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return nl(t,function(){e++}),e},toArray:function(t){return nl(t,function(e){return e})||[]},only:function(t){if(!vh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Qe.Component=Na;Qe.Fragment=vx;Qe.Profiler=xx;Qe.PureComponent=ph;Qe.StrictMode=_x;Qe.Suspense=Ex;Qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Px;Qe.act=u0;Qe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=r0({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=gh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)o0.call(e,l)&&!l0.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:jo,type:t.type,key:r,ref:s,props:i,_owner:a}};Qe.createContext=function(t){return t={$$typeof:Sx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:yx,_context:t},t.Consumer=t};Qe.createElement=c0;Qe.createFactory=function(t){var e=c0.bind(null,t);return e.type=t,e};Qe.createRef=function(){return{current:null}};Qe.forwardRef=function(t){return{$$typeof:Mx,render:t}};Qe.isValidElement=vh;Qe.lazy=function(t){return{$$typeof:Tx,_payload:{_status:-1,_result:t},_init:Cx}};Qe.memo=function(t,e){return{$$typeof:wx,type:t,compare:e===void 0?null:e}};Qe.startTransition=function(t){var e=Yl.transition;Yl.transition={};try{t()}finally{Yl.transition=e}};Qe.unstable_act=u0;Qe.useCallback=function(t,e){return Nn.current.useCallback(t,e)};Qe.useContext=function(t){return Nn.current.useContext(t)};Qe.useDebugValue=function(){};Qe.useDeferredValue=function(t){return Nn.current.useDeferredValue(t)};Qe.useEffect=function(t,e){return Nn.current.useEffect(t,e)};Qe.useId=function(){return Nn.current.useId()};Qe.useImperativeHandle=function(t,e,n){return Nn.current.useImperativeHandle(t,e,n)};Qe.useInsertionEffect=function(t,e){return Nn.current.useInsertionEffect(t,e)};Qe.useLayoutEffect=function(t,e){return Nn.current.useLayoutEffect(t,e)};Qe.useMemo=function(t,e){return Nn.current.useMemo(t,e)};Qe.useReducer=function(t,e,n){return Nn.current.useReducer(t,e,n)};Qe.useRef=function(t){return Nn.current.useRef(t)};Qe.useState=function(t){return Nn.current.useState(t)};Qe.useSyncExternalStore=function(t,e,n){return Nn.current.useSyncExternalStore(t,e,n)};Qe.useTransition=function(){return Nn.current.useTransition()};Qe.version="18.3.1";n0.exports=Qe;var re=n0.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nx=re,Lx=Symbol.for("react.element"),Dx=Symbol.for("react.fragment"),Ix=Object.prototype.hasOwnProperty,Ux=Nx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Fx={key:!0,ref:!0,__self:!0,__source:!0};function d0(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Ix.call(e,i)&&!Fx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Lx,type:t,key:s,ref:a,props:r,_owner:Ux.current}}Qc.Fragment=Dx;Qc.jsx=d0;Qc.jsxs=d0;t0.exports=Qc;var u=t0.exports,f0={exports:{}},Kn={},h0={exports:{}},p0={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(B,G){var q=B.length;B.push(G);e:for(;0<q;){var $=q-1>>>1,ue=B[$];if(0<r(ue,G))B[$]=G,B[q]=ue,q=$;else break e}}function n(B){return B.length===0?null:B[0]}function i(B){if(B.length===0)return null;var G=B[0],q=B.pop();if(q!==G){B[0]=q;e:for(var $=0,ue=B.length,Ie=ue>>>1;$<Ie;){var ee=2*($+1)-1,ae=B[ee],xe=ee+1,Ce=B[xe];if(0>r(ae,q))xe<ue&&0>r(Ce,ae)?(B[$]=Ce,B[xe]=q,$=xe):(B[$]=ae,B[ee]=q,$=ee);else if(xe<ue&&0>r(Ce,q))B[$]=Ce,B[xe]=q,$=xe;else break e}}return G}function r(B,G){var q=B.sortIndex-G.sortIndex;return q!==0?q:B.id-G.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],h=1,p=null,d=3,m=!1,_=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(B){for(var G=n(c);G!==null;){if(G.callback===null)i(c);else if(G.startTime<=B)i(c),G.sortIndex=G.expirationTime,e(l,G);else break;G=n(c)}}function S(B){if(M=!1,y(B),!_)if(n(l)!==null)_=!0,J(A);else{var G=n(c);G!==null&&k(S,G.startTime-B)}}function A(B,G){_=!1,M&&(M=!1,f(E),E=-1),m=!0;var q=d;try{for(y(G),p=n(l);p!==null&&(!(p.expirationTime>G)||B&&!L());){var $=p.callback;if(typeof $=="function"){p.callback=null,d=p.priorityLevel;var ue=$(p.expirationTime<=G);G=t.unstable_now(),typeof ue=="function"?p.callback=ue:p===n(l)&&i(l),y(G)}else i(l);p=n(l)}if(p!==null)var Ie=!0;else{var ee=n(c);ee!==null&&k(S,ee.startTime-G),Ie=!1}return Ie}finally{p=null,d=q,m=!1}}var b=!1,x=null,E=-1,I=5,R=-1;function L(){return!(t.unstable_now()-R<I)}function z(){if(x!==null){var B=t.unstable_now();R=B;var G=!0;try{G=x(!0,B)}finally{G?D():(b=!1,x=null)}}else b=!1}var D;if(typeof g=="function")D=function(){g(z)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,V=P.port2;P.port1.onmessage=z,D=function(){V.postMessage(null)}}else D=function(){v(z,0)};function J(B){x=B,b||(b=!0,D())}function k(B,G){E=v(function(){B(t.unstable_now())},G)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(B){B.callback=null},t.unstable_continueExecution=function(){_||m||(_=!0,J(A))},t.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<B?Math.floor(1e3/B):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(B){switch(d){case 1:case 2:case 3:var G=3;break;default:G=d}var q=d;d=G;try{return B()}finally{d=q}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(B,G){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var q=d;d=B;try{return G()}finally{d=q}},t.unstable_scheduleCallback=function(B,G,q){var $=t.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?$+q:$):q=$,B){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=q+ue,B={id:h++,callback:G,priorityLevel:B,startTime:q,expirationTime:ue,sortIndex:-1},q>$?(B.sortIndex=q,e(c,B),n(l)===null&&B===n(c)&&(M?(f(E),E=-1):M=!0,k(S,q-$))):(B.sortIndex=ue,e(l,B),_||m||(_=!0,J(A))),B},t.unstable_shouldYield=L,t.unstable_wrapCallback=function(B){var G=d;return function(){var q=d;d=G;try{return B.apply(this,arguments)}finally{d=q}}}})(p0);h0.exports=p0;var Ox=h0.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kx=re,$n=Ox;function le(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var m0=new Set,So={};function Ls(t,e){_a(t,e),_a(t+"Capture",e)}function _a(t,e){for(So[t]=e,t=0;t<e.length;t++)m0.add(e[t])}var or=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cd=Object.prototype.hasOwnProperty,Bx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Fp={},Op={};function zx(t){return Cd.call(Op,t)?!0:Cd.call(Fp,t)?!1:Bx.test(t)?Op[t]=!0:(Fp[t]=!0,!1)}function Hx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Gx(t,e,n,i){if(e===null||typeof e>"u"||Hx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Ln(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var pn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){pn[t]=new Ln(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];pn[e]=new Ln(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){pn[t]=new Ln(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){pn[t]=new Ln(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){pn[t]=new Ln(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){pn[t]=new Ln(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){pn[t]=new Ln(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){pn[t]=new Ln(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){pn[t]=new Ln(t,5,!1,t.toLowerCase(),null,!1,!1)});var _h=/[\-:]([a-z])/g;function xh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(_h,xh);pn[e]=new Ln(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(_h,xh);pn[e]=new Ln(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(_h,xh);pn[e]=new Ln(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){pn[t]=new Ln(t,1,!1,t.toLowerCase(),null,!1,!1)});pn.xlinkHref=new Ln("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){pn[t]=new Ln(t,1,!1,t.toLowerCase(),null,!0,!0)});function yh(t,e,n,i){var r=pn.hasOwnProperty(e)?pn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Gx(e,n,r,i)&&(n=null),i||r===null?zx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var fr=kx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,il=Symbol.for("react.element"),Ks=Symbol.for("react.portal"),Js=Symbol.for("react.fragment"),Sh=Symbol.for("react.strict_mode"),Pd=Symbol.for("react.profiler"),g0=Symbol.for("react.provider"),v0=Symbol.for("react.context"),Mh=Symbol.for("react.forward_ref"),Nd=Symbol.for("react.suspense"),Ld=Symbol.for("react.suspense_list"),Eh=Symbol.for("react.memo"),Tr=Symbol.for("react.lazy"),_0=Symbol.for("react.offscreen"),kp=Symbol.iterator;function ka(t){return t===null||typeof t!="object"?null:(t=kp&&t[kp]||t["@@iterator"],typeof t=="function"?t:null)}var Ft=Object.assign,Su;function Za(t){if(Su===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Su=e&&e[1]||""}return`
`+Su+t}var Mu=!1;function Eu(t,e){if(!t||Mu)return"";Mu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Mu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Za(t):""}function Vx(t){switch(t.tag){case 5:return Za(t.type);case 16:return Za("Lazy");case 13:return Za("Suspense");case 19:return Za("SuspenseList");case 0:case 2:case 15:return t=Eu(t.type,!1),t;case 11:return t=Eu(t.type.render,!1),t;case 1:return t=Eu(t.type,!0),t;default:return""}}function Dd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Js:return"Fragment";case Ks:return"Portal";case Pd:return"Profiler";case Sh:return"StrictMode";case Nd:return"Suspense";case Ld:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case v0:return(t.displayName||"Context")+".Consumer";case g0:return(t._context.displayName||"Context")+".Provider";case Mh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Eh:return e=t.displayName||null,e!==null?e:Dd(t.type)||"Memo";case Tr:e=t._payload,t=t._init;try{return Dd(t(e))}catch{}}return null}function Wx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Dd(e);case 8:return e===Sh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function qr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function x0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function jx(t){var e=x0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function rl(t){t._valueTracker||(t._valueTracker=jx(t))}function y0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=x0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function pc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Id(t,e){var n=e.checked;return Ft({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Bp(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=qr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function S0(t,e){e=e.checked,e!=null&&yh(t,"checked",e,!1)}function Ud(t,e){S0(t,e);var n=qr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Fd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Fd(t,e.type,qr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function zp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Fd(t,e,n){(e!=="number"||pc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Qa=Array.isArray;function ca(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+qr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Od(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(le(91));return Ft({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Hp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(le(92));if(Qa(n)){if(1<n.length)throw Error(le(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:qr(n)}}function M0(t,e){var n=qr(e.value),i=qr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Gp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function E0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function kd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?E0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var sl,w0=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(sl=sl||document.createElement("div"),sl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=sl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Mo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var so={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Xx=["Webkit","ms","Moz","O"];Object.keys(so).forEach(function(t){Xx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),so[e]=so[t]})});function T0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||so.hasOwnProperty(t)&&so[t]?(""+e).trim():e+"px"}function b0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=T0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var qx=Ft({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Bd(t,e){if(e){if(qx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(le(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(le(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(le(61))}if(e.style!=null&&typeof e.style!="object")throw Error(le(62))}}function zd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Hd=null;function wh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Gd=null,ua=null,da=null;function Vp(t){if(t=Yo(t)){if(typeof Gd!="function")throw Error(le(280));var e=t.stateNode;e&&(e=ru(e),Gd(t.stateNode,t.type,e))}}function A0(t){ua?da?da.push(t):da=[t]:ua=t}function R0(){if(ua){var t=ua,e=da;if(da=ua=null,Vp(t),e)for(t=0;t<e.length;t++)Vp(e[t])}}function C0(t,e){return t(e)}function P0(){}var wu=!1;function N0(t,e,n){if(wu)return t(e,n);wu=!0;try{return C0(t,e,n)}finally{wu=!1,(ua!==null||da!==null)&&(P0(),R0())}}function Eo(t,e){var n=t.stateNode;if(n===null)return null;var i=ru(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(le(231,e,typeof n));return n}var Vd=!1;if(or)try{var Ba={};Object.defineProperty(Ba,"passive",{get:function(){Vd=!0}}),window.addEventListener("test",Ba,Ba),window.removeEventListener("test",Ba,Ba)}catch{Vd=!1}function Yx(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var ao=!1,mc=null,gc=!1,Wd=null,$x={onError:function(t){ao=!0,mc=t}};function Kx(t,e,n,i,r,s,a,o,l){ao=!1,mc=null,Yx.apply($x,arguments)}function Jx(t,e,n,i,r,s,a,o,l){if(Kx.apply(this,arguments),ao){if(ao){var c=mc;ao=!1,mc=null}else throw Error(le(198));gc||(gc=!0,Wd=c)}}function Ds(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function L0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Wp(t){if(Ds(t)!==t)throw Error(le(188))}function Zx(t){var e=t.alternate;if(!e){if(e=Ds(t),e===null)throw Error(le(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Wp(r),t;if(s===i)return Wp(r),e;s=s.sibling}throw Error(le(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(le(189))}}if(n.alternate!==i)throw Error(le(190))}if(n.tag!==3)throw Error(le(188));return n.stateNode.current===n?t:e}function D0(t){return t=Zx(t),t!==null?I0(t):null}function I0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=I0(t);if(e!==null)return e;t=t.sibling}return null}var U0=$n.unstable_scheduleCallback,jp=$n.unstable_cancelCallback,Qx=$n.unstable_shouldYield,ey=$n.unstable_requestPaint,zt=$n.unstable_now,ty=$n.unstable_getCurrentPriorityLevel,Th=$n.unstable_ImmediatePriority,F0=$n.unstable_UserBlockingPriority,vc=$n.unstable_NormalPriority,ny=$n.unstable_LowPriority,O0=$n.unstable_IdlePriority,eu=null,Ui=null;function iy(t){if(Ui&&typeof Ui.onCommitFiberRoot=="function")try{Ui.onCommitFiberRoot(eu,t,void 0,(t.current.flags&128)===128)}catch{}}var Mi=Math.clz32?Math.clz32:ay,ry=Math.log,sy=Math.LN2;function ay(t){return t>>>=0,t===0?32:31-(ry(t)/sy|0)|0}var al=64,ol=4194304;function eo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function _c(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=eo(o):(s&=a,s!==0&&(i=eo(s)))}else a=n&~r,a!==0?i=eo(a):s!==0&&(i=eo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Mi(e),r=1<<n,i|=t[n],e&=~r;return i}function oy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ly(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-Mi(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=oy(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function jd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function k0(){var t=al;return al<<=1,!(al&4194240)&&(al=64),t}function Tu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Xo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Mi(e),t[e]=n}function cy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Mi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function bh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Mi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var St=0;function B0(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var z0,Ah,H0,G0,V0,Xd=!1,ll=[],kr=null,Br=null,zr=null,wo=new Map,To=new Map,Cr=[],uy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xp(t,e){switch(t){case"focusin":case"focusout":kr=null;break;case"dragenter":case"dragleave":Br=null;break;case"mouseover":case"mouseout":zr=null;break;case"pointerover":case"pointerout":wo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":To.delete(e.pointerId)}}function za(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Yo(e),e!==null&&Ah(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function dy(t,e,n,i,r){switch(e){case"focusin":return kr=za(kr,t,e,n,i,r),!0;case"dragenter":return Br=za(Br,t,e,n,i,r),!0;case"mouseover":return zr=za(zr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return wo.set(s,za(wo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,To.set(s,za(To.get(s)||null,t,e,n,i,r)),!0}return!1}function W0(t){var e=ps(t.target);if(e!==null){var n=Ds(e);if(n!==null){if(e=n.tag,e===13){if(e=L0(n),e!==null){t.blockedOn=e,V0(t.priority,function(){H0(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function $l(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=qd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Hd=i,n.target.dispatchEvent(i),Hd=null}else return e=Yo(n),e!==null&&Ah(e),t.blockedOn=n,!1;e.shift()}return!0}function qp(t,e,n){$l(t)&&n.delete(e)}function fy(){Xd=!1,kr!==null&&$l(kr)&&(kr=null),Br!==null&&$l(Br)&&(Br=null),zr!==null&&$l(zr)&&(zr=null),wo.forEach(qp),To.forEach(qp)}function Ha(t,e){t.blockedOn===e&&(t.blockedOn=null,Xd||(Xd=!0,$n.unstable_scheduleCallback($n.unstable_NormalPriority,fy)))}function bo(t){function e(r){return Ha(r,t)}if(0<ll.length){Ha(ll[0],t);for(var n=1;n<ll.length;n++){var i=ll[n];i.blockedOn===t&&(i.blockedOn=null)}}for(kr!==null&&Ha(kr,t),Br!==null&&Ha(Br,t),zr!==null&&Ha(zr,t),wo.forEach(e),To.forEach(e),n=0;n<Cr.length;n++)i=Cr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Cr.length&&(n=Cr[0],n.blockedOn===null);)W0(n),n.blockedOn===null&&Cr.shift()}var fa=fr.ReactCurrentBatchConfig,xc=!0;function hy(t,e,n,i){var r=St,s=fa.transition;fa.transition=null;try{St=1,Rh(t,e,n,i)}finally{St=r,fa.transition=s}}function py(t,e,n,i){var r=St,s=fa.transition;fa.transition=null;try{St=4,Rh(t,e,n,i)}finally{St=r,fa.transition=s}}function Rh(t,e,n,i){if(xc){var r=qd(t,e,n,i);if(r===null)Uu(t,e,i,yc,n),Xp(t,i);else if(dy(r,t,e,n,i))i.stopPropagation();else if(Xp(t,i),e&4&&-1<uy.indexOf(t)){for(;r!==null;){var s=Yo(r);if(s!==null&&z0(s),s=qd(t,e,n,i),s===null&&Uu(t,e,i,yc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Uu(t,e,i,null,n)}}var yc=null;function qd(t,e,n,i){if(yc=null,t=wh(i),t=ps(t),t!==null)if(e=Ds(t),e===null)t=null;else if(n=e.tag,n===13){if(t=L0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return yc=t,null}function j0(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ty()){case Th:return 1;case F0:return 4;case vc:case ny:return 16;case O0:return 536870912;default:return 16}default:return 16}}var Lr=null,Ch=null,Kl=null;function X0(){if(Kl)return Kl;var t,e=Ch,n=e.length,i,r="value"in Lr?Lr.value:Lr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return Kl=r.slice(t,1<i?1-i:void 0)}function Jl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function cl(){return!0}function Yp(){return!1}function Jn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?cl:Yp,this.isPropagationStopped=Yp,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=cl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=cl)},persist:function(){},isPersistent:cl}),e}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ph=Jn(La),qo=Ft({},La,{view:0,detail:0}),my=Jn(qo),bu,Au,Ga,tu=Ft({},qo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ga&&(Ga&&t.type==="mousemove"?(bu=t.screenX-Ga.screenX,Au=t.screenY-Ga.screenY):Au=bu=0,Ga=t),bu)},movementY:function(t){return"movementY"in t?t.movementY:Au}}),$p=Jn(tu),gy=Ft({},tu,{dataTransfer:0}),vy=Jn(gy),_y=Ft({},qo,{relatedTarget:0}),Ru=Jn(_y),xy=Ft({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),yy=Jn(xy),Sy=Ft({},La,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),My=Jn(Sy),Ey=Ft({},La,{data:0}),Kp=Jn(Ey),wy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ty={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},by={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ay(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=by[t])?!!e[t]:!1}function Nh(){return Ay}var Ry=Ft({},qo,{key:function(t){if(t.key){var e=wy[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Jl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ty[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nh,charCode:function(t){return t.type==="keypress"?Jl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Jl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Cy=Jn(Ry),Py=Ft({},tu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jp=Jn(Py),Ny=Ft({},qo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nh}),Ly=Jn(Ny),Dy=Ft({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),Iy=Jn(Dy),Uy=Ft({},tu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Fy=Jn(Uy),Oy=[9,13,27,32],Lh=or&&"CompositionEvent"in window,oo=null;or&&"documentMode"in document&&(oo=document.documentMode);var ky=or&&"TextEvent"in window&&!oo,q0=or&&(!Lh||oo&&8<oo&&11>=oo),Zp=" ",Qp=!1;function Y0(t,e){switch(t){case"keyup":return Oy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Zs=!1;function By(t,e){switch(t){case"compositionend":return $0(e);case"keypress":return e.which!==32?null:(Qp=!0,Zp);case"textInput":return t=e.data,t===Zp&&Qp?null:t;default:return null}}function zy(t,e){if(Zs)return t==="compositionend"||!Lh&&Y0(t,e)?(t=X0(),Kl=Ch=Lr=null,Zs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return q0&&e.locale!=="ko"?null:e.data;default:return null}}var Hy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function em(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Hy[t.type]:e==="textarea"}function K0(t,e,n,i){A0(i),e=Sc(e,"onChange"),0<e.length&&(n=new Ph("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var lo=null,Ao=null;function Gy(t){ov(t,0)}function nu(t){var e=ta(t);if(y0(e))return t}function Vy(t,e){if(t==="change")return e}var J0=!1;if(or){var Cu;if(or){var Pu="oninput"in document;if(!Pu){var tm=document.createElement("div");tm.setAttribute("oninput","return;"),Pu=typeof tm.oninput=="function"}Cu=Pu}else Cu=!1;J0=Cu&&(!document.documentMode||9<document.documentMode)}function nm(){lo&&(lo.detachEvent("onpropertychange",Z0),Ao=lo=null)}function Z0(t){if(t.propertyName==="value"&&nu(Ao)){var e=[];K0(e,Ao,t,wh(t)),N0(Gy,e)}}function Wy(t,e,n){t==="focusin"?(nm(),lo=e,Ao=n,lo.attachEvent("onpropertychange",Z0)):t==="focusout"&&nm()}function jy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return nu(Ao)}function Xy(t,e){if(t==="click")return nu(e)}function qy(t,e){if(t==="input"||t==="change")return nu(e)}function Yy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var wi=typeof Object.is=="function"?Object.is:Yy;function Ro(t,e){if(wi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Cd.call(e,r)||!wi(t[r],e[r]))return!1}return!0}function im(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function rm(t,e){var n=im(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=im(n)}}function Q0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Q0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function ev(){for(var t=window,e=pc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=pc(t.document)}return e}function Dh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function $y(t){var e=ev(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Q0(n.ownerDocument.documentElement,n)){if(i!==null&&Dh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=rm(n,s);var a=rm(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Ky=or&&"documentMode"in document&&11>=document.documentMode,Qs=null,Yd=null,co=null,$d=!1;function sm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;$d||Qs==null||Qs!==pc(i)||(i=Qs,"selectionStart"in i&&Dh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),co&&Ro(co,i)||(co=i,i=Sc(Yd,"onSelect"),0<i.length&&(e=new Ph("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Qs)))}function ul(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ea={animationend:ul("Animation","AnimationEnd"),animationiteration:ul("Animation","AnimationIteration"),animationstart:ul("Animation","AnimationStart"),transitionend:ul("Transition","TransitionEnd")},Nu={},tv={};or&&(tv=document.createElement("div").style,"AnimationEvent"in window||(delete ea.animationend.animation,delete ea.animationiteration.animation,delete ea.animationstart.animation),"TransitionEvent"in window||delete ea.transitionend.transition);function iu(t){if(Nu[t])return Nu[t];if(!ea[t])return t;var e=ea[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in tv)return Nu[t]=e[n];return t}var nv=iu("animationend"),iv=iu("animationiteration"),rv=iu("animationstart"),sv=iu("transitionend"),av=new Map,am="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Jr(t,e){av.set(t,e),Ls(e,[t])}for(var Lu=0;Lu<am.length;Lu++){var Du=am[Lu],Jy=Du.toLowerCase(),Zy=Du[0].toUpperCase()+Du.slice(1);Jr(Jy,"on"+Zy)}Jr(nv,"onAnimationEnd");Jr(iv,"onAnimationIteration");Jr(rv,"onAnimationStart");Jr("dblclick","onDoubleClick");Jr("focusin","onFocus");Jr("focusout","onBlur");Jr(sv,"onTransitionEnd");_a("onMouseEnter",["mouseout","mouseover"]);_a("onMouseLeave",["mouseout","mouseover"]);_a("onPointerEnter",["pointerout","pointerover"]);_a("onPointerLeave",["pointerout","pointerover"]);Ls("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ls("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ls("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ls("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var to="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qy=new Set("cancel close invalid load scroll toggle".split(" ").concat(to));function om(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,Jx(i,e,void 0,t),t.currentTarget=null}function ov(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;om(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;om(r,o,c),s=l}}}if(gc)throw t=Wd,gc=!1,Wd=null,t}function At(t,e){var n=e[ef];n===void 0&&(n=e[ef]=new Set);var i=t+"__bubble";n.has(i)||(lv(e,t,2,!1),n.add(i))}function Iu(t,e,n){var i=0;e&&(i|=4),lv(n,t,i,e)}var dl="_reactListening"+Math.random().toString(36).slice(2);function Co(t){if(!t[dl]){t[dl]=!0,m0.forEach(function(n){n!=="selectionchange"&&(Qy.has(n)||Iu(n,!1,t),Iu(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[dl]||(e[dl]=!0,Iu("selectionchange",!1,e))}}function lv(t,e,n,i){switch(j0(e)){case 1:var r=hy;break;case 4:r=py;break;default:r=Rh}n=r.bind(null,e,n,t),r=void 0,!Vd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Uu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ps(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}N0(function(){var c=s,h=wh(n),p=[];e:{var d=av.get(t);if(d!==void 0){var m=Ph,_=t;switch(t){case"keypress":if(Jl(n)===0)break e;case"keydown":case"keyup":m=Cy;break;case"focusin":_="focus",m=Ru;break;case"focusout":_="blur",m=Ru;break;case"beforeblur":case"afterblur":m=Ru;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=$p;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=vy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Ly;break;case nv:case iv:case rv:m=yy;break;case sv:m=Iy;break;case"scroll":m=my;break;case"wheel":m=Fy;break;case"copy":case"cut":case"paste":m=My;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Jp}var M=(e&4)!==0,v=!M&&t==="scroll",f=M?d!==null?d+"Capture":null:d;M=[];for(var g=c,y;g!==null;){y=g;var S=y.stateNode;if(y.tag===5&&S!==null&&(y=S,f!==null&&(S=Eo(g,f),S!=null&&M.push(Po(g,S,y)))),v)break;g=g.return}0<M.length&&(d=new m(d,_,null,n,h),p.push({event:d,listeners:M}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",d&&n!==Hd&&(_=n.relatedTarget||n.fromElement)&&(ps(_)||_[lr]))break e;if((m||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,m?(_=n.relatedTarget||n.toElement,m=c,_=_?ps(_):null,_!==null&&(v=Ds(_),_!==v||_.tag!==5&&_.tag!==6)&&(_=null)):(m=null,_=c),m!==_)){if(M=$p,S="onMouseLeave",f="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(M=Jp,S="onPointerLeave",f="onPointerEnter",g="pointer"),v=m==null?d:ta(m),y=_==null?d:ta(_),d=new M(S,g+"leave",m,n,h),d.target=v,d.relatedTarget=y,S=null,ps(h)===c&&(M=new M(f,g+"enter",_,n,h),M.target=y,M.relatedTarget=v,S=M),v=S,m&&_)t:{for(M=m,f=_,g=0,y=M;y;y=Fs(y))g++;for(y=0,S=f;S;S=Fs(S))y++;for(;0<g-y;)M=Fs(M),g--;for(;0<y-g;)f=Fs(f),y--;for(;g--;){if(M===f||f!==null&&M===f.alternate)break t;M=Fs(M),f=Fs(f)}M=null}else M=null;m!==null&&lm(p,d,m,M,!1),_!==null&&v!==null&&lm(p,v,_,M,!0)}}e:{if(d=c?ta(c):window,m=d.nodeName&&d.nodeName.toLowerCase(),m==="select"||m==="input"&&d.type==="file")var A=Vy;else if(em(d))if(J0)A=qy;else{A=jy;var b=Wy}else(m=d.nodeName)&&m.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(A=Xy);if(A&&(A=A(t,c))){K0(p,A,n,h);break e}b&&b(t,d,c),t==="focusout"&&(b=d._wrapperState)&&b.controlled&&d.type==="number"&&Fd(d,"number",d.value)}switch(b=c?ta(c):window,t){case"focusin":(em(b)||b.contentEditable==="true")&&(Qs=b,Yd=c,co=null);break;case"focusout":co=Yd=Qs=null;break;case"mousedown":$d=!0;break;case"contextmenu":case"mouseup":case"dragend":$d=!1,sm(p,n,h);break;case"selectionchange":if(Ky)break;case"keydown":case"keyup":sm(p,n,h)}var x;if(Lh)e:{switch(t){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else Zs?Y0(t,n)&&(E="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(q0&&n.locale!=="ko"&&(Zs||E!=="onCompositionStart"?E==="onCompositionEnd"&&Zs&&(x=X0()):(Lr=h,Ch="value"in Lr?Lr.value:Lr.textContent,Zs=!0)),b=Sc(c,E),0<b.length&&(E=new Kp(E,t,null,n,h),p.push({event:E,listeners:b}),x?E.data=x:(x=$0(n),x!==null&&(E.data=x)))),(x=ky?By(t,n):zy(t,n))&&(c=Sc(c,"onBeforeInput"),0<c.length&&(h=new Kp("onBeforeInput","beforeinput",null,n,h),p.push({event:h,listeners:c}),h.data=x))}ov(p,e)})}function Po(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Sc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Eo(t,n),s!=null&&i.unshift(Po(t,s,r)),s=Eo(t,e),s!=null&&i.push(Po(t,s,r))),t=t.return}return i}function Fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function lm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=Eo(n,s),l!=null&&a.unshift(Po(n,l,o))):r||(l=Eo(n,s),l!=null&&a.push(Po(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var eS=/\r\n?/g,tS=/\u0000|\uFFFD/g;function cm(t){return(typeof t=="string"?t:""+t).replace(eS,`
`).replace(tS,"")}function fl(t,e,n){if(e=cm(e),cm(t)!==e&&n)throw Error(le(425))}function Mc(){}var Kd=null,Jd=null;function Zd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Qd=typeof setTimeout=="function"?setTimeout:void 0,nS=typeof clearTimeout=="function"?clearTimeout:void 0,um=typeof Promise=="function"?Promise:void 0,iS=typeof queueMicrotask=="function"?queueMicrotask:typeof um<"u"?function(t){return um.resolve(null).then(t).catch(rS)}:Qd;function rS(t){setTimeout(function(){throw t})}function Fu(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),bo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);bo(e)}function Hr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function dm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Da=Math.random().toString(36).slice(2),Li="__reactFiber$"+Da,No="__reactProps$"+Da,lr="__reactContainer$"+Da,ef="__reactEvents$"+Da,sS="__reactListeners$"+Da,aS="__reactHandles$"+Da;function ps(t){var e=t[Li];if(e)return e;for(var n=t.parentNode;n;){if(e=n[lr]||n[Li]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=dm(t);t!==null;){if(n=t[Li])return n;t=dm(t)}return e}t=n,n=t.parentNode}return null}function Yo(t){return t=t[Li]||t[lr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ta(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(le(33))}function ru(t){return t[No]||null}var tf=[],na=-1;function Zr(t){return{current:t}}function Rt(t){0>na||(t.current=tf[na],tf[na]=null,na--)}function Tt(t,e){na++,tf[na]=t.current,t.current=e}var Yr={},wn=Zr(Yr),On=Zr(!1),ws=Yr;function xa(t,e){var n=t.type.contextTypes;if(!n)return Yr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function kn(t){return t=t.childContextTypes,t!=null}function Ec(){Rt(On),Rt(wn)}function fm(t,e,n){if(wn.current!==Yr)throw Error(le(168));Tt(wn,e),Tt(On,n)}function cv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(le(108,Wx(t)||"Unknown",r));return Ft({},n,i)}function wc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Yr,ws=wn.current,Tt(wn,t),Tt(On,On.current),!0}function hm(t,e,n){var i=t.stateNode;if(!i)throw Error(le(169));n?(t=cv(t,e,ws),i.__reactInternalMemoizedMergedChildContext=t,Rt(On),Rt(wn),Tt(wn,t)):Rt(On),Tt(On,n)}var Zi=null,su=!1,Ou=!1;function uv(t){Zi===null?Zi=[t]:Zi.push(t)}function oS(t){su=!0,uv(t)}function Qr(){if(!Ou&&Zi!==null){Ou=!0;var t=0,e=St;try{var n=Zi;for(St=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Zi=null,su=!1}catch(r){throw Zi!==null&&(Zi=Zi.slice(t+1)),U0(Th,Qr),r}finally{St=e,Ou=!1}}return null}var ia=[],ra=0,Tc=null,bc=0,ti=[],ni=0,Ts=null,er=1,tr="";function cs(t,e){ia[ra++]=bc,ia[ra++]=Tc,Tc=t,bc=e}function dv(t,e,n){ti[ni++]=er,ti[ni++]=tr,ti[ni++]=Ts,Ts=t;var i=er;t=tr;var r=32-Mi(i)-1;i&=~(1<<r),n+=1;var s=32-Mi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,er=1<<32-Mi(e)+r|n<<r|i,tr=s+t}else er=1<<s|n<<r|i,tr=t}function Ih(t){t.return!==null&&(cs(t,1),dv(t,1,0))}function Uh(t){for(;t===Tc;)Tc=ia[--ra],ia[ra]=null,bc=ia[--ra],ia[ra]=null;for(;t===Ts;)Ts=ti[--ni],ti[ni]=null,tr=ti[--ni],ti[ni]=null,er=ti[--ni],ti[ni]=null}var qn=null,Xn=null,Pt=!1,_i=null;function fv(t,e){var n=si(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function pm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,qn=t,Xn=Hr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,qn=t,Xn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ts!==null?{id:er,overflow:tr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=si(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,qn=t,Xn=null,!0):!1;default:return!1}}function nf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function rf(t){if(Pt){var e=Xn;if(e){var n=e;if(!pm(t,e)){if(nf(t))throw Error(le(418));e=Hr(n.nextSibling);var i=qn;e&&pm(t,e)?fv(i,n):(t.flags=t.flags&-4097|2,Pt=!1,qn=t)}}else{if(nf(t))throw Error(le(418));t.flags=t.flags&-4097|2,Pt=!1,qn=t}}}function mm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;qn=t}function hl(t){if(t!==qn)return!1;if(!Pt)return mm(t),Pt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Zd(t.type,t.memoizedProps)),e&&(e=Xn)){if(nf(t))throw hv(),Error(le(418));for(;e;)fv(t,e),e=Hr(e.nextSibling)}if(mm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(le(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Xn=Hr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Xn=null}}else Xn=qn?Hr(t.stateNode.nextSibling):null;return!0}function hv(){for(var t=Xn;t;)t=Hr(t.nextSibling)}function ya(){Xn=qn=null,Pt=!1}function Fh(t){_i===null?_i=[t]:_i.push(t)}var lS=fr.ReactCurrentBatchConfig;function Va(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(le(309));var i=n.stateNode}if(!i)throw Error(le(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(le(284));if(!n._owner)throw Error(le(290,t))}return t}function pl(t,e){throw t=Object.prototype.toString.call(e),Error(le(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function gm(t){var e=t._init;return e(t._payload)}function pv(t){function e(f,g){if(t){var y=f.deletions;y===null?(f.deletions=[g],f.flags|=16):y.push(g)}}function n(f,g){if(!t)return null;for(;g!==null;)e(f,g),g=g.sibling;return null}function i(f,g){for(f=new Map;g!==null;)g.key!==null?f.set(g.key,g):f.set(g.index,g),g=g.sibling;return f}function r(f,g){return f=jr(f,g),f.index=0,f.sibling=null,f}function s(f,g,y){return f.index=y,t?(y=f.alternate,y!==null?(y=y.index,y<g?(f.flags|=2,g):y):(f.flags|=2,g)):(f.flags|=1048576,g)}function a(f){return t&&f.alternate===null&&(f.flags|=2),f}function o(f,g,y,S){return g===null||g.tag!==6?(g=Wu(y,f.mode,S),g.return=f,g):(g=r(g,y),g.return=f,g)}function l(f,g,y,S){var A=y.type;return A===Js?h(f,g,y.props.children,S,y.key):g!==null&&(g.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Tr&&gm(A)===g.type)?(S=r(g,y.props),S.ref=Va(f,g,y),S.return=f,S):(S=rc(y.type,y.key,y.props,null,f.mode,S),S.ref=Va(f,g,y),S.return=f,S)}function c(f,g,y,S){return g===null||g.tag!==4||g.stateNode.containerInfo!==y.containerInfo||g.stateNode.implementation!==y.implementation?(g=ju(y,f.mode,S),g.return=f,g):(g=r(g,y.children||[]),g.return=f,g)}function h(f,g,y,S,A){return g===null||g.tag!==7?(g=ys(y,f.mode,S,A),g.return=f,g):(g=r(g,y),g.return=f,g)}function p(f,g,y){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Wu(""+g,f.mode,y),g.return=f,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case il:return y=rc(g.type,g.key,g.props,null,f.mode,y),y.ref=Va(f,null,g),y.return=f,y;case Ks:return g=ju(g,f.mode,y),g.return=f,g;case Tr:var S=g._init;return p(f,S(g._payload),y)}if(Qa(g)||ka(g))return g=ys(g,f.mode,y,null),g.return=f,g;pl(f,g)}return null}function d(f,g,y,S){var A=g!==null?g.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return A!==null?null:o(f,g,""+y,S);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case il:return y.key===A?l(f,g,y,S):null;case Ks:return y.key===A?c(f,g,y,S):null;case Tr:return A=y._init,d(f,g,A(y._payload),S)}if(Qa(y)||ka(y))return A!==null?null:h(f,g,y,S,null);pl(f,y)}return null}function m(f,g,y,S,A){if(typeof S=="string"&&S!==""||typeof S=="number")return f=f.get(y)||null,o(g,f,""+S,A);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case il:return f=f.get(S.key===null?y:S.key)||null,l(g,f,S,A);case Ks:return f=f.get(S.key===null?y:S.key)||null,c(g,f,S,A);case Tr:var b=S._init;return m(f,g,y,b(S._payload),A)}if(Qa(S)||ka(S))return f=f.get(y)||null,h(g,f,S,A,null);pl(g,S)}return null}function _(f,g,y,S){for(var A=null,b=null,x=g,E=g=0,I=null;x!==null&&E<y.length;E++){x.index>E?(I=x,x=null):I=x.sibling;var R=d(f,x,y[E],S);if(R===null){x===null&&(x=I);break}t&&x&&R.alternate===null&&e(f,x),g=s(R,g,E),b===null?A=R:b.sibling=R,b=R,x=I}if(E===y.length)return n(f,x),Pt&&cs(f,E),A;if(x===null){for(;E<y.length;E++)x=p(f,y[E],S),x!==null&&(g=s(x,g,E),b===null?A=x:b.sibling=x,b=x);return Pt&&cs(f,E),A}for(x=i(f,x);E<y.length;E++)I=m(x,f,E,y[E],S),I!==null&&(t&&I.alternate!==null&&x.delete(I.key===null?E:I.key),g=s(I,g,E),b===null?A=I:b.sibling=I,b=I);return t&&x.forEach(function(L){return e(f,L)}),Pt&&cs(f,E),A}function M(f,g,y,S){var A=ka(y);if(typeof A!="function")throw Error(le(150));if(y=A.call(y),y==null)throw Error(le(151));for(var b=A=null,x=g,E=g=0,I=null,R=y.next();x!==null&&!R.done;E++,R=y.next()){x.index>E?(I=x,x=null):I=x.sibling;var L=d(f,x,R.value,S);if(L===null){x===null&&(x=I);break}t&&x&&L.alternate===null&&e(f,x),g=s(L,g,E),b===null?A=L:b.sibling=L,b=L,x=I}if(R.done)return n(f,x),Pt&&cs(f,E),A;if(x===null){for(;!R.done;E++,R=y.next())R=p(f,R.value,S),R!==null&&(g=s(R,g,E),b===null?A=R:b.sibling=R,b=R);return Pt&&cs(f,E),A}for(x=i(f,x);!R.done;E++,R=y.next())R=m(x,f,E,R.value,S),R!==null&&(t&&R.alternate!==null&&x.delete(R.key===null?E:R.key),g=s(R,g,E),b===null?A=R:b.sibling=R,b=R);return t&&x.forEach(function(z){return e(f,z)}),Pt&&cs(f,E),A}function v(f,g,y,S){if(typeof y=="object"&&y!==null&&y.type===Js&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case il:e:{for(var A=y.key,b=g;b!==null;){if(b.key===A){if(A=y.type,A===Js){if(b.tag===7){n(f,b.sibling),g=r(b,y.props.children),g.return=f,f=g;break e}}else if(b.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Tr&&gm(A)===b.type){n(f,b.sibling),g=r(b,y.props),g.ref=Va(f,b,y),g.return=f,f=g;break e}n(f,b);break}else e(f,b);b=b.sibling}y.type===Js?(g=ys(y.props.children,f.mode,S,y.key),g.return=f,f=g):(S=rc(y.type,y.key,y.props,null,f.mode,S),S.ref=Va(f,g,y),S.return=f,f=S)}return a(f);case Ks:e:{for(b=y.key;g!==null;){if(g.key===b)if(g.tag===4&&g.stateNode.containerInfo===y.containerInfo&&g.stateNode.implementation===y.implementation){n(f,g.sibling),g=r(g,y.children||[]),g.return=f,f=g;break e}else{n(f,g);break}else e(f,g);g=g.sibling}g=ju(y,f.mode,S),g.return=f,f=g}return a(f);case Tr:return b=y._init,v(f,g,b(y._payload),S)}if(Qa(y))return _(f,g,y,S);if(ka(y))return M(f,g,y,S);pl(f,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,g!==null&&g.tag===6?(n(f,g.sibling),g=r(g,y),g.return=f,f=g):(n(f,g),g=Wu(y,f.mode,S),g.return=f,f=g),a(f)):n(f,g)}return v}var Sa=pv(!0),mv=pv(!1),Ac=Zr(null),Rc=null,sa=null,Oh=null;function kh(){Oh=sa=Rc=null}function Bh(t){var e=Ac.current;Rt(Ac),t._currentValue=e}function sf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ha(t,e){Rc=t,Oh=sa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Un=!0),t.firstContext=null)}function oi(t){var e=t._currentValue;if(Oh!==t)if(t={context:t,memoizedValue:e,next:null},sa===null){if(Rc===null)throw Error(le(308));sa=t,Rc.dependencies={lanes:0,firstContext:t}}else sa=sa.next=t;return e}var ms=null;function zh(t){ms===null?ms=[t]:ms.push(t)}function gv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,zh(e)):(n.next=r.next,r.next=n),e.interleaved=n,cr(t,i)}function cr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var br=!1;function Hh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function vv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ir(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Gr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ht&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,cr(t,n)}return r=i.interleaved,r===null?(e.next=e,zh(i)):(e.next=r.next,r.next=e),i.interleaved=e,cr(t,n)}function Zl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,bh(t,n)}}function vm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Cc(t,e,n,i){var r=t.updateQueue;br=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var h=t.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==a&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;a=0,h=c=l=null,o=s;do{var d=o.lane,m=o.eventTime;if((i&d)===d){h!==null&&(h=h.next={eventTime:m,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var _=t,M=o;switch(d=e,m=n,M.tag){case 1:if(_=M.payload,typeof _=="function"){p=_.call(m,p,d);break e}p=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,d=typeof _=="function"?_.call(m,p,d):_,d==null)break e;p=Ft({},p,d);break e;case 2:br=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[o]:d.push(o))}else m={eventTime:m,lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=m,l=p):h=h.next=m,a|=d;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;d=o,o=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(h===null&&(l=p),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);As|=a,t.lanes=a,t.memoizedState=p}}function _m(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(le(191,r));r.call(i)}}}var $o={},Fi=Zr($o),Lo=Zr($o),Do=Zr($o);function gs(t){if(t===$o)throw Error(le(174));return t}function Gh(t,e){switch(Tt(Do,e),Tt(Lo,t),Tt(Fi,$o),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:kd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=kd(e,t)}Rt(Fi),Tt(Fi,e)}function Ma(){Rt(Fi),Rt(Lo),Rt(Do)}function _v(t){gs(Do.current);var e=gs(Fi.current),n=kd(e,t.type);e!==n&&(Tt(Lo,t),Tt(Fi,n))}function Vh(t){Lo.current===t&&(Rt(Fi),Rt(Lo))}var Dt=Zr(0);function Pc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ku=[];function Wh(){for(var t=0;t<ku.length;t++)ku[t]._workInProgressVersionPrimary=null;ku.length=0}var Ql=fr.ReactCurrentDispatcher,Bu=fr.ReactCurrentBatchConfig,bs=0,Ut=null,Kt=null,rn=null,Nc=!1,uo=!1,Io=0,cS=0;function vn(){throw Error(le(321))}function jh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!wi(t[n],e[n]))return!1;return!0}function Xh(t,e,n,i,r,s){if(bs=s,Ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ql.current=t===null||t.memoizedState===null?hS:pS,t=n(i,r),uo){s=0;do{if(uo=!1,Io=0,25<=s)throw Error(le(301));s+=1,rn=Kt=null,e.updateQueue=null,Ql.current=mS,t=n(i,r)}while(uo)}if(Ql.current=Lc,e=Kt!==null&&Kt.next!==null,bs=0,rn=Kt=Ut=null,Nc=!1,e)throw Error(le(300));return t}function qh(){var t=Io!==0;return Io=0,t}function Pi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return rn===null?Ut.memoizedState=rn=t:rn=rn.next=t,rn}function li(){if(Kt===null){var t=Ut.alternate;t=t!==null?t.memoizedState:null}else t=Kt.next;var e=rn===null?Ut.memoizedState:rn.next;if(e!==null)rn=e,Kt=t;else{if(t===null)throw Error(le(310));Kt=t,t={memoizedState:Kt.memoizedState,baseState:Kt.baseState,baseQueue:Kt.baseQueue,queue:Kt.queue,next:null},rn===null?Ut.memoizedState=rn=t:rn=rn.next=t}return rn}function Uo(t,e){return typeof e=="function"?e(t):e}function zu(t){var e=li(),n=e.queue;if(n===null)throw Error(le(311));n.lastRenderedReducer=t;var i=Kt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var h=c.lane;if((bs&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var p={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=p,a=i):l=l.next=p,Ut.lanes|=h,As|=h}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,wi(i,e.memoizedState)||(Un=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Ut.lanes|=s,As|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Hu(t){var e=li(),n=e.queue;if(n===null)throw Error(le(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);wi(s,e.memoizedState)||(Un=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function xv(){}function yv(t,e){var n=Ut,i=li(),r=e(),s=!wi(i.memoizedState,r);if(s&&(i.memoizedState=r,Un=!0),i=i.queue,Yh(Ev.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||rn!==null&&rn.memoizedState.tag&1){if(n.flags|=2048,Fo(9,Mv.bind(null,n,i,r,e),void 0,null),on===null)throw Error(le(349));bs&30||Sv(n,e,r)}return r}function Sv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Mv(t,e,n,i){e.value=n,e.getSnapshot=i,wv(e)&&Tv(t)}function Ev(t,e,n){return n(function(){wv(e)&&Tv(t)})}function wv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!wi(t,n)}catch{return!0}}function Tv(t){var e=cr(t,1);e!==null&&Ei(e,t,1,-1)}function xm(t){var e=Pi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Uo,lastRenderedState:t},e.queue=t,t=t.dispatch=fS.bind(null,Ut,t),[e.memoizedState,t]}function Fo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Ut.updateQueue,e===null?(e={lastEffect:null,stores:null},Ut.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function bv(){return li().memoizedState}function ec(t,e,n,i){var r=Pi();Ut.flags|=t,r.memoizedState=Fo(1|e,n,void 0,i===void 0?null:i)}function au(t,e,n,i){var r=li();i=i===void 0?null:i;var s=void 0;if(Kt!==null){var a=Kt.memoizedState;if(s=a.destroy,i!==null&&jh(i,a.deps)){r.memoizedState=Fo(e,n,s,i);return}}Ut.flags|=t,r.memoizedState=Fo(1|e,n,s,i)}function ym(t,e){return ec(8390656,8,t,e)}function Yh(t,e){return au(2048,8,t,e)}function Av(t,e){return au(4,2,t,e)}function Rv(t,e){return au(4,4,t,e)}function Cv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Pv(t,e,n){return n=n!=null?n.concat([t]):null,au(4,4,Cv.bind(null,e,t),n)}function $h(){}function Nv(t,e){var n=li();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&jh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Lv(t,e){var n=li();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&jh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Dv(t,e,n){return bs&21?(wi(n,e)||(n=k0(),Ut.lanes|=n,As|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Un=!0),t.memoizedState=n)}function uS(t,e){var n=St;St=n!==0&&4>n?n:4,t(!0);var i=Bu.transition;Bu.transition={};try{t(!1),e()}finally{St=n,Bu.transition=i}}function Iv(){return li().memoizedState}function dS(t,e,n){var i=Wr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Uv(t))Fv(e,n);else if(n=gv(t,e,n,i),n!==null){var r=Cn();Ei(n,t,i,r),Ov(n,e,i)}}function fS(t,e,n){var i=Wr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Uv(t))Fv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,wi(o,a)){var l=e.interleaved;l===null?(r.next=r,zh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=gv(t,e,r,i),n!==null&&(r=Cn(),Ei(n,t,i,r),Ov(n,e,i))}}function Uv(t){var e=t.alternate;return t===Ut||e!==null&&e===Ut}function Fv(t,e){uo=Nc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Ov(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,bh(t,n)}}var Lc={readContext:oi,useCallback:vn,useContext:vn,useEffect:vn,useImperativeHandle:vn,useInsertionEffect:vn,useLayoutEffect:vn,useMemo:vn,useReducer:vn,useRef:vn,useState:vn,useDebugValue:vn,useDeferredValue:vn,useTransition:vn,useMutableSource:vn,useSyncExternalStore:vn,useId:vn,unstable_isNewReconciler:!1},hS={readContext:oi,useCallback:function(t,e){return Pi().memoizedState=[t,e===void 0?null:e],t},useContext:oi,useEffect:ym,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,ec(4194308,4,Cv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ec(4194308,4,t,e)},useInsertionEffect:function(t,e){return ec(4,2,t,e)},useMemo:function(t,e){var n=Pi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Pi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=dS.bind(null,Ut,t),[i.memoizedState,t]},useRef:function(t){var e=Pi();return t={current:t},e.memoizedState=t},useState:xm,useDebugValue:$h,useDeferredValue:function(t){return Pi().memoizedState=t},useTransition:function(){var t=xm(!1),e=t[0];return t=uS.bind(null,t[1]),Pi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Ut,r=Pi();if(Pt){if(n===void 0)throw Error(le(407));n=n()}else{if(n=e(),on===null)throw Error(le(349));bs&30||Sv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,ym(Ev.bind(null,i,s,t),[t]),i.flags|=2048,Fo(9,Mv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Pi(),e=on.identifierPrefix;if(Pt){var n=tr,i=er;n=(i&~(1<<32-Mi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Io++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=cS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},pS={readContext:oi,useCallback:Nv,useContext:oi,useEffect:Yh,useImperativeHandle:Pv,useInsertionEffect:Av,useLayoutEffect:Rv,useMemo:Lv,useReducer:zu,useRef:bv,useState:function(){return zu(Uo)},useDebugValue:$h,useDeferredValue:function(t){var e=li();return Dv(e,Kt.memoizedState,t)},useTransition:function(){var t=zu(Uo)[0],e=li().memoizedState;return[t,e]},useMutableSource:xv,useSyncExternalStore:yv,useId:Iv,unstable_isNewReconciler:!1},mS={readContext:oi,useCallback:Nv,useContext:oi,useEffect:Yh,useImperativeHandle:Pv,useInsertionEffect:Av,useLayoutEffect:Rv,useMemo:Lv,useReducer:Hu,useRef:bv,useState:function(){return Hu(Uo)},useDebugValue:$h,useDeferredValue:function(t){var e=li();return Kt===null?e.memoizedState=t:Dv(e,Kt.memoizedState,t)},useTransition:function(){var t=Hu(Uo)[0],e=li().memoizedState;return[t,e]},useMutableSource:xv,useSyncExternalStore:yv,useId:Iv,unstable_isNewReconciler:!1};function gi(t,e){if(t&&t.defaultProps){e=Ft({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function af(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ft({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var ou={isMounted:function(t){return(t=t._reactInternals)?Ds(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Wr(t),s=ir(i,r);s.payload=e,n!=null&&(s.callback=n),e=Gr(t,s,r),e!==null&&(Ei(e,t,r,i),Zl(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Wr(t),s=ir(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Gr(t,s,r),e!==null&&(Ei(e,t,r,i),Zl(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Cn(),i=Wr(t),r=ir(n,i);r.tag=2,e!=null&&(r.callback=e),e=Gr(t,r,i),e!==null&&(Ei(e,t,i,n),Zl(e,t,i))}};function Sm(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Ro(n,i)||!Ro(r,s):!0}function kv(t,e,n){var i=!1,r=Yr,s=e.contextType;return typeof s=="object"&&s!==null?s=oi(s):(r=kn(e)?ws:wn.current,i=e.contextTypes,s=(i=i!=null)?xa(t,r):Yr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ou,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function Mm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&ou.enqueueReplaceState(e,e.state,null)}function of(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Hh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=oi(s):(s=kn(e)?ws:wn.current,r.context=xa(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(af(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&ou.enqueueReplaceState(r,r.state,null),Cc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Ea(t,e){try{var n="",i=e;do n+=Vx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Gu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function lf(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var gS=typeof WeakMap=="function"?WeakMap:Map;function Bv(t,e,n){n=ir(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Ic||(Ic=!0,_f=i),lf(t,e)},n}function zv(t,e,n){n=ir(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){lf(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){lf(t,e),typeof i!="function"&&(Vr===null?Vr=new Set([this]):Vr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function Em(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new gS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=PS.bind(null,t,e,n),e.then(t,t))}function wm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Tm(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ir(-1,1),e.tag=2,Gr(n,e,1))),n.lanes|=1),t)}var vS=fr.ReactCurrentOwner,Un=!1;function Rn(t,e,n,i){e.child=t===null?mv(e,null,n,i):Sa(e,t.child,n,i)}function bm(t,e,n,i,r){n=n.render;var s=e.ref;return ha(e,r),i=Xh(t,e,n,i,s,r),n=qh(),t!==null&&!Un?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ur(t,e,r)):(Pt&&n&&Ih(e),e.flags|=1,Rn(t,e,i,r),e.child)}function Am(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!ip(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Hv(t,e,s,i,r)):(t=rc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ro,n(a,i)&&t.ref===e.ref)return ur(t,e,r)}return e.flags|=1,t=jr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Hv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Ro(s,i)&&t.ref===e.ref)if(Un=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Un=!0);else return e.lanes=t.lanes,ur(t,e,r)}return cf(t,e,n,i,r)}function Gv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Tt(oa,Vn),Vn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Tt(oa,Vn),Vn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Tt(oa,Vn),Vn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Tt(oa,Vn),Vn|=i;return Rn(t,e,r,n),e.child}function Vv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function cf(t,e,n,i,r){var s=kn(n)?ws:wn.current;return s=xa(e,s),ha(e,r),n=Xh(t,e,n,i,s,r),i=qh(),t!==null&&!Un?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ur(t,e,r)):(Pt&&i&&Ih(e),e.flags|=1,Rn(t,e,n,r),e.child)}function Rm(t,e,n,i,r){if(kn(n)){var s=!0;wc(e)}else s=!1;if(ha(e,r),e.stateNode===null)tc(t,e),kv(e,n,i),of(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=oi(c):(c=kn(n)?ws:wn.current,c=xa(e,c));var h=n.getDerivedStateFromProps,p=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Mm(e,a,i,c),br=!1;var d=e.memoizedState;a.state=d,Cc(e,i,a,r),l=e.memoizedState,o!==i||d!==l||On.current||br?(typeof h=="function"&&(af(e,n,h,i),l=e.memoizedState),(o=br||Sm(e,n,o,i,d,l,c))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,vv(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:gi(e.type,o),a.props=c,p=e.pendingProps,d=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=oi(l):(l=kn(n)?ws:wn.current,l=xa(e,l));var m=n.getDerivedStateFromProps;(h=typeof m=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==p||d!==l)&&Mm(e,a,i,l),br=!1,d=e.memoizedState,a.state=d,Cc(e,i,a,r);var _=e.memoizedState;o!==p||d!==_||On.current||br?(typeof m=="function"&&(af(e,n,m,i),_=e.memoizedState),(c=br||Sm(e,n,c,i,d,_,l)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,_,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,_,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),a.props=i,a.state=_,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return uf(t,e,n,i,s,r)}function uf(t,e,n,i,r,s){Vv(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&hm(e,n,!1),ur(t,e,s);i=e.stateNode,vS.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Sa(e,t.child,null,s),e.child=Sa(e,null,o,s)):Rn(t,e,o,s),e.memoizedState=i.state,r&&hm(e,n,!0),e.child}function Wv(t){var e=t.stateNode;e.pendingContext?fm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&fm(t,e.context,!1),Gh(t,e.containerInfo)}function Cm(t,e,n,i,r){return ya(),Fh(r),e.flags|=256,Rn(t,e,n,i),e.child}var df={dehydrated:null,treeContext:null,retryLane:0};function ff(t){return{baseLanes:t,cachePool:null,transitions:null}}function jv(t,e,n){var i=e.pendingProps,r=Dt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Tt(Dt,r&1),t===null)return rf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=uu(a,i,0,null),t=ys(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=ff(n),e.memoizedState=df,t):Kh(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return _S(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=jr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=jr(o,s):(s=ys(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?ff(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=df,i}return s=t.child,t=s.sibling,i=jr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Kh(t,e){return e=uu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function ml(t,e,n,i){return i!==null&&Fh(i),Sa(e,t.child,null,n),t=Kh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function _S(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Gu(Error(le(422))),ml(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=uu({mode:"visible",children:i.children},r,0,null),s=ys(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Sa(e,t.child,null,a),e.child.memoizedState=ff(a),e.memoizedState=df,s);if(!(e.mode&1))return ml(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(le(419)),i=Gu(s,i,void 0),ml(t,e,a,i)}if(o=(a&t.childLanes)!==0,Un||o){if(i=on,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,cr(t,r),Ei(i,t,r,-1))}return np(),i=Gu(Error(le(421))),ml(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=NS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Xn=Hr(r.nextSibling),qn=e,Pt=!0,_i=null,t!==null&&(ti[ni++]=er,ti[ni++]=tr,ti[ni++]=Ts,er=t.id,tr=t.overflow,Ts=e),e=Kh(e,i.children),e.flags|=4096,e)}function Pm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),sf(t.return,e,n)}function Vu(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Xv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Rn(t,e,i.children,n),i=Dt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Pm(t,n,e);else if(t.tag===19)Pm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Tt(Dt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Pc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Vu(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Pc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Vu(e,!0,n,null,s);break;case"together":Vu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function tc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ur(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),As|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(le(153));if(e.child!==null){for(t=e.child,n=jr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=jr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function xS(t,e,n){switch(e.tag){case 3:Wv(e),ya();break;case 5:_v(e);break;case 1:kn(e.type)&&wc(e);break;case 4:Gh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Tt(Ac,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Tt(Dt,Dt.current&1),e.flags|=128,null):n&e.child.childLanes?jv(t,e,n):(Tt(Dt,Dt.current&1),t=ur(t,e,n),t!==null?t.sibling:null);Tt(Dt,Dt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Xv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Tt(Dt,Dt.current),i)break;return null;case 22:case 23:return e.lanes=0,Gv(t,e,n)}return ur(t,e,n)}var qv,hf,Yv,$v;qv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};hf=function(){};Yv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,gs(Fi.current);var s=null;switch(n){case"input":r=Id(t,r),i=Id(t,i),s=[];break;case"select":r=Ft({},r,{value:void 0}),i=Ft({},i,{value:void 0}),s=[];break;case"textarea":r=Od(t,r),i=Od(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Mc)}Bd(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(So.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(So.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&At("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};$v=function(t,e,n,i){n!==i&&(e.flags|=4)};function Wa(t,e){if(!Pt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function _n(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function yS(t,e,n){var i=e.pendingProps;switch(Uh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _n(e),null;case 1:return kn(e.type)&&Ec(),_n(e),null;case 3:return i=e.stateNode,Ma(),Rt(On),Rt(wn),Wh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(hl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,_i!==null&&(Sf(_i),_i=null))),hf(t,e),_n(e),null;case 5:Vh(e);var r=gs(Do.current);if(n=e.type,t!==null&&e.stateNode!=null)Yv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(le(166));return _n(e),null}if(t=gs(Fi.current),hl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Li]=e,i[No]=s,t=(e.mode&1)!==0,n){case"dialog":At("cancel",i),At("close",i);break;case"iframe":case"object":case"embed":At("load",i);break;case"video":case"audio":for(r=0;r<to.length;r++)At(to[r],i);break;case"source":At("error",i);break;case"img":case"image":case"link":At("error",i),At("load",i);break;case"details":At("toggle",i);break;case"input":Bp(i,s),At("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},At("invalid",i);break;case"textarea":Hp(i,s),At("invalid",i)}Bd(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&fl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&fl(i.textContent,o,t),r=["children",""+o]):So.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&At("scroll",i)}switch(n){case"input":rl(i),zp(i,s,!0);break;case"textarea":rl(i),Gp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Mc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=E0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Li]=e,t[No]=i,qv(t,e,!1,!1),e.stateNode=t;e:{switch(a=zd(n,i),n){case"dialog":At("cancel",t),At("close",t),r=i;break;case"iframe":case"object":case"embed":At("load",t),r=i;break;case"video":case"audio":for(r=0;r<to.length;r++)At(to[r],t);r=i;break;case"source":At("error",t),r=i;break;case"img":case"image":case"link":At("error",t),At("load",t),r=i;break;case"details":At("toggle",t),r=i;break;case"input":Bp(t,i),r=Id(t,i),At("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Ft({},i,{value:void 0}),At("invalid",t);break;case"textarea":Hp(t,i),r=Od(t,i),At("invalid",t);break;default:r=i}Bd(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?b0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&w0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Mo(t,l):typeof l=="number"&&Mo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(So.hasOwnProperty(s)?l!=null&&s==="onScroll"&&At("scroll",t):l!=null&&yh(t,s,l,a))}switch(n){case"input":rl(t),zp(t,i,!1);break;case"textarea":rl(t),Gp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+qr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ca(t,!!i.multiple,s,!1):i.defaultValue!=null&&ca(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Mc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return _n(e),null;case 6:if(t&&e.stateNode!=null)$v(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(le(166));if(n=gs(Do.current),gs(Fi.current),hl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Li]=e,(s=i.nodeValue!==n)&&(t=qn,t!==null))switch(t.tag){case 3:fl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&fl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Li]=e,e.stateNode=i}return _n(e),null;case 13:if(Rt(Dt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Pt&&Xn!==null&&e.mode&1&&!(e.flags&128))hv(),ya(),e.flags|=98560,s=!1;else if(s=hl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(le(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(le(317));s[Li]=e}else ya(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;_n(e),s=!1}else _i!==null&&(Sf(_i),_i=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Dt.current&1?Jt===0&&(Jt=3):np())),e.updateQueue!==null&&(e.flags|=4),_n(e),null);case 4:return Ma(),hf(t,e),t===null&&Co(e.stateNode.containerInfo),_n(e),null;case 10:return Bh(e.type._context),_n(e),null;case 17:return kn(e.type)&&Ec(),_n(e),null;case 19:if(Rt(Dt),s=e.memoizedState,s===null)return _n(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Wa(s,!1);else{if(Jt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Pc(t),a!==null){for(e.flags|=128,Wa(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Tt(Dt,Dt.current&1|2),e.child}t=t.sibling}s.tail!==null&&zt()>wa&&(e.flags|=128,i=!0,Wa(s,!1),e.lanes=4194304)}else{if(!i)if(t=Pc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Wa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Pt)return _n(e),null}else 2*zt()-s.renderingStartTime>wa&&n!==1073741824&&(e.flags|=128,i=!0,Wa(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=zt(),e.sibling=null,n=Dt.current,Tt(Dt,i?n&1|2:n&1),e):(_n(e),null);case 22:case 23:return tp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Vn&1073741824&&(_n(e),e.subtreeFlags&6&&(e.flags|=8192)):_n(e),null;case 24:return null;case 25:return null}throw Error(le(156,e.tag))}function SS(t,e){switch(Uh(e),e.tag){case 1:return kn(e.type)&&Ec(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ma(),Rt(On),Rt(wn),Wh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Vh(e),null;case 13:if(Rt(Dt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(le(340));ya()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Rt(Dt),null;case 4:return Ma(),null;case 10:return Bh(e.type._context),null;case 22:case 23:return tp(),null;case 24:return null;default:return null}}var gl=!1,Mn=!1,MS=typeof WeakSet=="function"?WeakSet:Set,we=null;function aa(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){kt(t,e,i)}else n.current=null}function pf(t,e,n){try{n()}catch(i){kt(t,e,i)}}var Nm=!1;function ES(t,e){if(Kd=xc,t=ev(),Dh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,h=0,p=t,d=null;t:for(;;){for(var m;p!==n||r!==0&&p.nodeType!==3||(o=a+r),p!==s||i!==0&&p.nodeType!==3||(l=a+i),p.nodeType===3&&(a+=p.nodeValue.length),(m=p.firstChild)!==null;)d=p,p=m;for(;;){if(p===t)break t;if(d===n&&++c===r&&(o=a),d===s&&++h===i&&(l=a),(m=p.nextSibling)!==null)break;p=d,d=p.parentNode}p=m}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Jd={focusedElem:t,selectionRange:n},xc=!1,we=e;we!==null;)if(e=we,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,we=t;else for(;we!==null;){e=we;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var M=_.memoizedProps,v=_.memoizedState,f=e.stateNode,g=f.getSnapshotBeforeUpdate(e.elementType===e.type?M:gi(e.type,M),v);f.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(le(163))}}catch(S){kt(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,we=t;break}we=e.return}return _=Nm,Nm=!1,_}function fo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&pf(e,n,s)}r=r.next}while(r!==i)}}function lu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function mf(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Kv(t){var e=t.alternate;e!==null&&(t.alternate=null,Kv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Li],delete e[No],delete e[ef],delete e[sS],delete e[aS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Jv(t){return t.tag===5||t.tag===3||t.tag===4}function Lm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Jv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function gf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Mc));else if(i!==4&&(t=t.child,t!==null))for(gf(t,e,n),t=t.sibling;t!==null;)gf(t,e,n),t=t.sibling}function vf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(vf(t,e,n),t=t.sibling;t!==null;)vf(t,e,n),t=t.sibling}var dn=null,vi=!1;function vr(t,e,n){for(n=n.child;n!==null;)Zv(t,e,n),n=n.sibling}function Zv(t,e,n){if(Ui&&typeof Ui.onCommitFiberUnmount=="function")try{Ui.onCommitFiberUnmount(eu,n)}catch{}switch(n.tag){case 5:Mn||aa(n,e);case 6:var i=dn,r=vi;dn=null,vr(t,e,n),dn=i,vi=r,dn!==null&&(vi?(t=dn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):dn.removeChild(n.stateNode));break;case 18:dn!==null&&(vi?(t=dn,n=n.stateNode,t.nodeType===8?Fu(t.parentNode,n):t.nodeType===1&&Fu(t,n),bo(t)):Fu(dn,n.stateNode));break;case 4:i=dn,r=vi,dn=n.stateNode.containerInfo,vi=!0,vr(t,e,n),dn=i,vi=r;break;case 0:case 11:case 14:case 15:if(!Mn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&pf(n,e,a),r=r.next}while(r!==i)}vr(t,e,n);break;case 1:if(!Mn&&(aa(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){kt(n,e,o)}vr(t,e,n);break;case 21:vr(t,e,n);break;case 22:n.mode&1?(Mn=(i=Mn)||n.memoizedState!==null,vr(t,e,n),Mn=i):vr(t,e,n);break;default:vr(t,e,n)}}function Dm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new MS),e.forEach(function(i){var r=LS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function di(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:dn=o.stateNode,vi=!1;break e;case 3:dn=o.stateNode.containerInfo,vi=!0;break e;case 4:dn=o.stateNode.containerInfo,vi=!0;break e}o=o.return}if(dn===null)throw Error(le(160));Zv(s,a,r),dn=null,vi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){kt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Qv(e,t),e=e.sibling}function Qv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(di(e,t),Ai(t),i&4){try{fo(3,t,t.return),lu(3,t)}catch(M){kt(t,t.return,M)}try{fo(5,t,t.return)}catch(M){kt(t,t.return,M)}}break;case 1:di(e,t),Ai(t),i&512&&n!==null&&aa(n,n.return);break;case 5:if(di(e,t),Ai(t),i&512&&n!==null&&aa(n,n.return),t.flags&32){var r=t.stateNode;try{Mo(r,"")}catch(M){kt(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&S0(r,s),zd(o,a);var c=zd(o,s);for(a=0;a<l.length;a+=2){var h=l[a],p=l[a+1];h==="style"?b0(r,p):h==="dangerouslySetInnerHTML"?w0(r,p):h==="children"?Mo(r,p):yh(r,h,p,c)}switch(o){case"input":Ud(r,s);break;case"textarea":M0(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?ca(r,!!s.multiple,m,!1):d!==!!s.multiple&&(s.defaultValue!=null?ca(r,!!s.multiple,s.defaultValue,!0):ca(r,!!s.multiple,s.multiple?[]:"",!1))}r[No]=s}catch(M){kt(t,t.return,M)}}break;case 6:if(di(e,t),Ai(t),i&4){if(t.stateNode===null)throw Error(le(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){kt(t,t.return,M)}}break;case 3:if(di(e,t),Ai(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{bo(e.containerInfo)}catch(M){kt(t,t.return,M)}break;case 4:di(e,t),Ai(t);break;case 13:di(e,t),Ai(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Qh=zt())),i&4&&Dm(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Mn=(c=Mn)||h,di(e,t),Mn=c):di(e,t),Ai(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&t.mode&1)for(we=t,h=t.child;h!==null;){for(p=we=h;we!==null;){switch(d=we,m=d.child,d.tag){case 0:case 11:case 14:case 15:fo(4,d,d.return);break;case 1:aa(d,d.return);var _=d.stateNode;if(typeof _.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(M){kt(i,n,M)}}break;case 5:aa(d,d.return);break;case 22:if(d.memoizedState!==null){Um(p);continue}}m!==null?(m.return=d,we=m):Um(p)}h=h.sibling}e:for(h=null,p=t;;){if(p.tag===5){if(h===null){h=p;try{r=p.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=p.stateNode,l=p.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=T0("display",a))}catch(M){kt(t,t.return,M)}}}else if(p.tag===6){if(h===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(M){kt(t,t.return,M)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;h===p&&(h=null),p=p.return}h===p&&(h=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:di(e,t),Ai(t),i&4&&Dm(t);break;case 21:break;default:di(e,t),Ai(t)}}function Ai(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Jv(n)){var i=n;break e}n=n.return}throw Error(le(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Mo(r,""),i.flags&=-33);var s=Lm(t);vf(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Lm(t);gf(t,o,a);break;default:throw Error(le(161))}}catch(l){kt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function wS(t,e,n){we=t,e_(t)}function e_(t,e,n){for(var i=(t.mode&1)!==0;we!==null;){var r=we,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||gl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Mn;o=gl;var c=Mn;if(gl=a,(Mn=l)&&!c)for(we=r;we!==null;)a=we,l=a.child,a.tag===22&&a.memoizedState!==null?Fm(r):l!==null?(l.return=a,we=l):Fm(r);for(;s!==null;)we=s,e_(s),s=s.sibling;we=r,gl=o,Mn=c}Im(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,we=s):Im(t)}}function Im(t){for(;we!==null;){var e=we;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Mn||lu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Mn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:gi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&_m(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}_m(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var p=h.dehydrated;p!==null&&bo(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(le(163))}Mn||e.flags&512&&mf(e)}catch(d){kt(e,e.return,d)}}if(e===t){we=null;break}if(n=e.sibling,n!==null){n.return=e.return,we=n;break}we=e.return}}function Um(t){for(;we!==null;){var e=we;if(e===t){we=null;break}var n=e.sibling;if(n!==null){n.return=e.return,we=n;break}we=e.return}}function Fm(t){for(;we!==null;){var e=we;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{lu(4,e)}catch(l){kt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){kt(e,r,l)}}var s=e.return;try{mf(e)}catch(l){kt(e,s,l)}break;case 5:var a=e.return;try{mf(e)}catch(l){kt(e,a,l)}}}catch(l){kt(e,e.return,l)}if(e===t){we=null;break}var o=e.sibling;if(o!==null){o.return=e.return,we=o;break}we=e.return}}var TS=Math.ceil,Dc=fr.ReactCurrentDispatcher,Jh=fr.ReactCurrentOwner,ai=fr.ReactCurrentBatchConfig,ht=0,on=null,jt=null,hn=0,Vn=0,oa=Zr(0),Jt=0,Oo=null,As=0,cu=0,Zh=0,ho=null,In=null,Qh=0,wa=1/0,Ki=null,Ic=!1,_f=null,Vr=null,vl=!1,Dr=null,Uc=0,po=0,xf=null,nc=-1,ic=0;function Cn(){return ht&6?zt():nc!==-1?nc:nc=zt()}function Wr(t){return t.mode&1?ht&2&&hn!==0?hn&-hn:lS.transition!==null?(ic===0&&(ic=k0()),ic):(t=St,t!==0||(t=window.event,t=t===void 0?16:j0(t.type)),t):1}function Ei(t,e,n,i){if(50<po)throw po=0,xf=null,Error(le(185));Xo(t,n,i),(!(ht&2)||t!==on)&&(t===on&&(!(ht&2)&&(cu|=n),Jt===4&&Pr(t,hn)),Bn(t,i),n===1&&ht===0&&!(e.mode&1)&&(wa=zt()+500,su&&Qr()))}function Bn(t,e){var n=t.callbackNode;ly(t,e);var i=_c(t,t===on?hn:0);if(i===0)n!==null&&jp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&jp(n),e===1)t.tag===0?oS(Om.bind(null,t)):uv(Om.bind(null,t)),iS(function(){!(ht&6)&&Qr()}),n=null;else{switch(B0(i)){case 1:n=Th;break;case 4:n=F0;break;case 16:n=vc;break;case 536870912:n=O0;break;default:n=vc}n=l_(n,t_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function t_(t,e){if(nc=-1,ic=0,ht&6)throw Error(le(327));var n=t.callbackNode;if(pa()&&t.callbackNode!==n)return null;var i=_c(t,t===on?hn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Fc(t,i);else{e=i;var r=ht;ht|=2;var s=i_();(on!==t||hn!==e)&&(Ki=null,wa=zt()+500,xs(t,e));do try{RS();break}catch(o){n_(t,o)}while(!0);kh(),Dc.current=s,ht=r,jt!==null?e=0:(on=null,hn=0,e=Jt)}if(e!==0){if(e===2&&(r=jd(t),r!==0&&(i=r,e=yf(t,r))),e===1)throw n=Oo,xs(t,0),Pr(t,i),Bn(t,zt()),n;if(e===6)Pr(t,i);else{if(r=t.current.alternate,!(i&30)&&!bS(r)&&(e=Fc(t,i),e===2&&(s=jd(t),s!==0&&(i=s,e=yf(t,s))),e===1))throw n=Oo,xs(t,0),Pr(t,i),Bn(t,zt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(le(345));case 2:us(t,In,Ki);break;case 3:if(Pr(t,i),(i&130023424)===i&&(e=Qh+500-zt(),10<e)){if(_c(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Cn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Qd(us.bind(null,t,In,Ki),e);break}us(t,In,Ki);break;case 4:if(Pr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-Mi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=zt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*TS(i/1960))-i,10<i){t.timeoutHandle=Qd(us.bind(null,t,In,Ki),i);break}us(t,In,Ki);break;case 5:us(t,In,Ki);break;default:throw Error(le(329))}}}return Bn(t,zt()),t.callbackNode===n?t_.bind(null,t):null}function yf(t,e){var n=ho;return t.current.memoizedState.isDehydrated&&(xs(t,e).flags|=256),t=Fc(t,e),t!==2&&(e=In,In=n,e!==null&&Sf(e)),t}function Sf(t){In===null?In=t:In.push.apply(In,t)}function bS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!wi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pr(t,e){for(e&=~Zh,e&=~cu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Mi(e),i=1<<n;t[n]=-1,e&=~i}}function Om(t){if(ht&6)throw Error(le(327));pa();var e=_c(t,0);if(!(e&1))return Bn(t,zt()),null;var n=Fc(t,e);if(t.tag!==0&&n===2){var i=jd(t);i!==0&&(e=i,n=yf(t,i))}if(n===1)throw n=Oo,xs(t,0),Pr(t,e),Bn(t,zt()),n;if(n===6)throw Error(le(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,us(t,In,Ki),Bn(t,zt()),null}function ep(t,e){var n=ht;ht|=1;try{return t(e)}finally{ht=n,ht===0&&(wa=zt()+500,su&&Qr())}}function Rs(t){Dr!==null&&Dr.tag===0&&!(ht&6)&&pa();var e=ht;ht|=1;var n=ai.transition,i=St;try{if(ai.transition=null,St=1,t)return t()}finally{St=i,ai.transition=n,ht=e,!(ht&6)&&Qr()}}function tp(){Vn=oa.current,Rt(oa)}function xs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,nS(n)),jt!==null)for(n=jt.return;n!==null;){var i=n;switch(Uh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ec();break;case 3:Ma(),Rt(On),Rt(wn),Wh();break;case 5:Vh(i);break;case 4:Ma();break;case 13:Rt(Dt);break;case 19:Rt(Dt);break;case 10:Bh(i.type._context);break;case 22:case 23:tp()}n=n.return}if(on=t,jt=t=jr(t.current,null),hn=Vn=e,Jt=0,Oo=null,Zh=cu=As=0,In=ho=null,ms!==null){for(e=0;e<ms.length;e++)if(n=ms[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}ms=null}return t}function n_(t,e){do{var n=jt;try{if(kh(),Ql.current=Lc,Nc){for(var i=Ut.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Nc=!1}if(bs=0,rn=Kt=Ut=null,uo=!1,Io=0,Jh.current=null,n===null||n.return===null){Jt=1,Oo=e,jt=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=hn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=o,p=h.tag;if(!(h.mode&1)&&(p===0||p===11||p===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var m=wm(a);if(m!==null){m.flags&=-257,Tm(m,a,o,s,e),m.mode&1&&Em(s,c,e),e=m,l=c;var _=e.updateQueue;if(_===null){var M=new Set;M.add(l),e.updateQueue=M}else _.add(l);break e}else{if(!(e&1)){Em(s,c,e),np();break e}l=Error(le(426))}}else if(Pt&&o.mode&1){var v=wm(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Tm(v,a,o,s,e),Fh(Ea(l,o));break e}}s=l=Ea(l,o),Jt!==4&&(Jt=2),ho===null?ho=[s]:ho.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Bv(s,l,e);vm(s,f);break e;case 1:o=l;var g=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Vr===null||!Vr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=zv(s,o,e);vm(s,S);break e}}s=s.return}while(s!==null)}s_(n)}catch(A){e=A,jt===n&&n!==null&&(jt=n=n.return);continue}break}while(!0)}function i_(){var t=Dc.current;return Dc.current=Lc,t===null?Lc:t}function np(){(Jt===0||Jt===3||Jt===2)&&(Jt=4),on===null||!(As&268435455)&&!(cu&268435455)||Pr(on,hn)}function Fc(t,e){var n=ht;ht|=2;var i=i_();(on!==t||hn!==e)&&(Ki=null,xs(t,e));do try{AS();break}catch(r){n_(t,r)}while(!0);if(kh(),ht=n,Dc.current=i,jt!==null)throw Error(le(261));return on=null,hn=0,Jt}function AS(){for(;jt!==null;)r_(jt)}function RS(){for(;jt!==null&&!Qx();)r_(jt)}function r_(t){var e=o_(t.alternate,t,Vn);t.memoizedProps=t.pendingProps,e===null?s_(t):jt=e,Jh.current=null}function s_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=SS(n,e),n!==null){n.flags&=32767,jt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Jt=6,jt=null;return}}else if(n=yS(n,e,Vn),n!==null){jt=n;return}if(e=e.sibling,e!==null){jt=e;return}jt=e=t}while(e!==null);Jt===0&&(Jt=5)}function us(t,e,n){var i=St,r=ai.transition;try{ai.transition=null,St=1,CS(t,e,n,i)}finally{ai.transition=r,St=i}return null}function CS(t,e,n,i){do pa();while(Dr!==null);if(ht&6)throw Error(le(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(le(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(cy(t,s),t===on&&(jt=on=null,hn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||vl||(vl=!0,l_(vc,function(){return pa(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ai.transition,ai.transition=null;var a=St;St=1;var o=ht;ht|=4,Jh.current=null,ES(t,n),Qv(n,t),$y(Jd),xc=!!Kd,Jd=Kd=null,t.current=n,wS(n),ey(),ht=o,St=a,ai.transition=s}else t.current=n;if(vl&&(vl=!1,Dr=t,Uc=r),s=t.pendingLanes,s===0&&(Vr=null),iy(n.stateNode),Bn(t,zt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ic)throw Ic=!1,t=_f,_f=null,t;return Uc&1&&t.tag!==0&&pa(),s=t.pendingLanes,s&1?t===xf?po++:(po=0,xf=t):po=0,Qr(),null}function pa(){if(Dr!==null){var t=B0(Uc),e=ai.transition,n=St;try{if(ai.transition=null,St=16>t?16:t,Dr===null)var i=!1;else{if(t=Dr,Dr=null,Uc=0,ht&6)throw Error(le(331));var r=ht;for(ht|=4,we=t.current;we!==null;){var s=we,a=s.child;if(we.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(we=c;we!==null;){var h=we;switch(h.tag){case 0:case 11:case 15:fo(8,h,s)}var p=h.child;if(p!==null)p.return=h,we=p;else for(;we!==null;){h=we;var d=h.sibling,m=h.return;if(Kv(h),h===c){we=null;break}if(d!==null){d.return=m,we=d;break}we=m}}}var _=s.alternate;if(_!==null){var M=_.child;if(M!==null){_.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}we=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,we=a;else e:for(;we!==null;){if(s=we,s.flags&2048)switch(s.tag){case 0:case 11:case 15:fo(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,we=f;break e}we=s.return}}var g=t.current;for(we=g;we!==null;){a=we;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,we=y;else e:for(a=g;we!==null;){if(o=we,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:lu(9,o)}}catch(A){kt(o,o.return,A)}if(o===a){we=null;break e}var S=o.sibling;if(S!==null){S.return=o.return,we=S;break e}we=o.return}}if(ht=r,Qr(),Ui&&typeof Ui.onPostCommitFiberRoot=="function")try{Ui.onPostCommitFiberRoot(eu,t)}catch{}i=!0}return i}finally{St=n,ai.transition=e}}return!1}function km(t,e,n){e=Ea(n,e),e=Bv(t,e,1),t=Gr(t,e,1),e=Cn(),t!==null&&(Xo(t,1,e),Bn(t,e))}function kt(t,e,n){if(t.tag===3)km(t,t,n);else for(;e!==null;){if(e.tag===3){km(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Vr===null||!Vr.has(i))){t=Ea(n,t),t=zv(e,t,1),e=Gr(e,t,1),t=Cn(),e!==null&&(Xo(e,1,t),Bn(e,t));break}}e=e.return}}function PS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Cn(),t.pingedLanes|=t.suspendedLanes&n,on===t&&(hn&n)===n&&(Jt===4||Jt===3&&(hn&130023424)===hn&&500>zt()-Qh?xs(t,0):Zh|=n),Bn(t,e)}function a_(t,e){e===0&&(t.mode&1?(e=ol,ol<<=1,!(ol&130023424)&&(ol=4194304)):e=1);var n=Cn();t=cr(t,e),t!==null&&(Xo(t,e,n),Bn(t,n))}function NS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),a_(t,n)}function LS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(le(314))}i!==null&&i.delete(e),a_(t,n)}var o_;o_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||On.current)Un=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Un=!1,xS(t,e,n);Un=!!(t.flags&131072)}else Un=!1,Pt&&e.flags&1048576&&dv(e,bc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;tc(t,e),t=e.pendingProps;var r=xa(e,wn.current);ha(e,n),r=Xh(null,e,i,t,r,n);var s=qh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,kn(i)?(s=!0,wc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Hh(e),r.updater=ou,e.stateNode=r,r._reactInternals=e,of(e,i,t,n),e=uf(null,e,i,!0,s,n)):(e.tag=0,Pt&&s&&Ih(e),Rn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(tc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=IS(i),t=gi(i,t),r){case 0:e=cf(null,e,i,t,n);break e;case 1:e=Rm(null,e,i,t,n);break e;case 11:e=bm(null,e,i,t,n);break e;case 14:e=Am(null,e,i,gi(i.type,t),n);break e}throw Error(le(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),cf(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),Rm(t,e,i,r,n);case 3:e:{if(Wv(e),t===null)throw Error(le(387));i=e.pendingProps,s=e.memoizedState,r=s.element,vv(t,e),Cc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ea(Error(le(423)),e),e=Cm(t,e,i,n,r);break e}else if(i!==r){r=Ea(Error(le(424)),e),e=Cm(t,e,i,n,r);break e}else for(Xn=Hr(e.stateNode.containerInfo.firstChild),qn=e,Pt=!0,_i=null,n=mv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ya(),i===r){e=ur(t,e,n);break e}Rn(t,e,i,n)}e=e.child}return e;case 5:return _v(e),t===null&&rf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Zd(i,r)?a=null:s!==null&&Zd(i,s)&&(e.flags|=32),Vv(t,e),Rn(t,e,a,n),e.child;case 6:return t===null&&rf(e),null;case 13:return jv(t,e,n);case 4:return Gh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Sa(e,null,i,n):Rn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),bm(t,e,i,r,n);case 7:return Rn(t,e,e.pendingProps,n),e.child;case 8:return Rn(t,e,e.pendingProps.children,n),e.child;case 12:return Rn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Tt(Ac,i._currentValue),i._currentValue=a,s!==null)if(wi(s.value,a)){if(s.children===r.children&&!On.current){e=ur(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=ir(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),sf(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(le(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),sf(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Rn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ha(e,n),r=oi(r),i=i(r),e.flags|=1,Rn(t,e,i,n),e.child;case 14:return i=e.type,r=gi(i,e.pendingProps),r=gi(i.type,r),Am(t,e,i,r,n);case 15:return Hv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),tc(t,e),e.tag=1,kn(i)?(t=!0,wc(e)):t=!1,ha(e,n),kv(e,i,r),of(e,i,r,n),uf(null,e,i,!0,t,n);case 19:return Xv(t,e,n);case 22:return Gv(t,e,n)}throw Error(le(156,e.tag))};function l_(t,e){return U0(t,e)}function DS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(t,e,n,i){return new DS(t,e,n,i)}function ip(t){return t=t.prototype,!(!t||!t.isReactComponent)}function IS(t){if(typeof t=="function")return ip(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Mh)return 11;if(t===Eh)return 14}return 2}function jr(t,e){var n=t.alternate;return n===null?(n=si(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function rc(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")ip(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Js:return ys(n.children,r,s,e);case Sh:a=8,r|=8;break;case Pd:return t=si(12,n,e,r|2),t.elementType=Pd,t.lanes=s,t;case Nd:return t=si(13,n,e,r),t.elementType=Nd,t.lanes=s,t;case Ld:return t=si(19,n,e,r),t.elementType=Ld,t.lanes=s,t;case _0:return uu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case g0:a=10;break e;case v0:a=9;break e;case Mh:a=11;break e;case Eh:a=14;break e;case Tr:a=16,i=null;break e}throw Error(le(130,t==null?t:typeof t,""))}return e=si(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ys(t,e,n,i){return t=si(7,t,i,e),t.lanes=n,t}function uu(t,e,n,i){return t=si(22,t,i,e),t.elementType=_0,t.lanes=n,t.stateNode={isHidden:!1},t}function Wu(t,e,n){return t=si(6,t,null,e),t.lanes=n,t}function ju(t,e,n){return e=si(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function US(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Tu(0),this.expirationTimes=Tu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function rp(t,e,n,i,r,s,a,o,l){return t=new US(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=si(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Hh(s),t}function FS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ks,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function c_(t){if(!t)return Yr;t=t._reactInternals;e:{if(Ds(t)!==t||t.tag!==1)throw Error(le(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(kn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(le(171))}if(t.tag===1){var n=t.type;if(kn(n))return cv(t,n,e)}return e}function u_(t,e,n,i,r,s,a,o,l){return t=rp(n,i,!0,t,r,s,a,o,l),t.context=c_(null),n=t.current,i=Cn(),r=Wr(n),s=ir(i,r),s.callback=e??null,Gr(n,s,r),t.current.lanes=r,Xo(t,r,i),Bn(t,i),t}function du(t,e,n,i){var r=e.current,s=Cn(),a=Wr(r);return n=c_(n),e.context===null?e.context=n:e.pendingContext=n,e=ir(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Gr(r,e,a),t!==null&&(Ei(t,r,a,s),Zl(t,r,a)),a}function Oc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Bm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function sp(t,e){Bm(t,e),(t=t.alternate)&&Bm(t,e)}function OS(){return null}var d_=typeof reportError=="function"?reportError:function(t){console.error(t)};function ap(t){this._internalRoot=t}fu.prototype.render=ap.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(le(409));du(t,e,null,null)};fu.prototype.unmount=ap.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Rs(function(){du(null,t,null,null)}),e[lr]=null}};function fu(t){this._internalRoot=t}fu.prototype.unstable_scheduleHydration=function(t){if(t){var e=G0();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Cr.length&&e!==0&&e<Cr[n].priority;n++);Cr.splice(n,0,t),n===0&&W0(t)}};function op(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function hu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function zm(){}function kS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Oc(a);s.call(c)}}var a=u_(e,i,t,0,null,!1,!1,"",zm);return t._reactRootContainer=a,t[lr]=a.current,Co(t.nodeType===8?t.parentNode:t),Rs(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Oc(l);o.call(c)}}var l=rp(t,0,!1,null,null,!1,!1,"",zm);return t._reactRootContainer=l,t[lr]=l.current,Co(t.nodeType===8?t.parentNode:t),Rs(function(){du(e,l,n,i)}),l}function pu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Oc(a);o.call(l)}}du(e,a,t,r)}else a=kS(n,e,t,r,i);return Oc(a)}z0=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=eo(e.pendingLanes);n!==0&&(bh(e,n|1),Bn(e,zt()),!(ht&6)&&(wa=zt()+500,Qr()))}break;case 13:Rs(function(){var i=cr(t,1);if(i!==null){var r=Cn();Ei(i,t,1,r)}}),sp(t,1)}};Ah=function(t){if(t.tag===13){var e=cr(t,134217728);if(e!==null){var n=Cn();Ei(e,t,134217728,n)}sp(t,134217728)}};H0=function(t){if(t.tag===13){var e=Wr(t),n=cr(t,e);if(n!==null){var i=Cn();Ei(n,t,e,i)}sp(t,e)}};G0=function(){return St};V0=function(t,e){var n=St;try{return St=t,e()}finally{St=n}};Gd=function(t,e,n){switch(e){case"input":if(Ud(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=ru(i);if(!r)throw Error(le(90));y0(i),Ud(i,r)}}}break;case"textarea":M0(t,n);break;case"select":e=n.value,e!=null&&ca(t,!!n.multiple,e,!1)}};C0=ep;P0=Rs;var BS={usingClientEntryPoint:!1,Events:[Yo,ta,ru,A0,R0,ep]},ja={findFiberByHostInstance:ps,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},zS={bundleType:ja.bundleType,version:ja.version,rendererPackageName:ja.rendererPackageName,rendererConfig:ja.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=D0(t),t===null?null:t.stateNode},findFiberByHostInstance:ja.findFiberByHostInstance||OS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var _l=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!_l.isDisabled&&_l.supportsFiber)try{eu=_l.inject(zS),Ui=_l}catch{}}Kn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=BS;Kn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!op(e))throw Error(le(200));return FS(t,e,null,n)};Kn.createRoot=function(t,e){if(!op(t))throw Error(le(299));var n=!1,i="",r=d_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=rp(t,1,!1,null,null,n,!1,i,r),t[lr]=e.current,Co(t.nodeType===8?t.parentNode:t),new ap(e)};Kn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(le(188)):(t=Object.keys(t).join(","),Error(le(268,t)));return t=D0(e),t=t===null?null:t.stateNode,t};Kn.flushSync=function(t){return Rs(t)};Kn.hydrate=function(t,e,n){if(!hu(e))throw Error(le(200));return pu(null,t,e,!0,n)};Kn.hydrateRoot=function(t,e,n){if(!op(t))throw Error(le(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=d_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=u_(e,null,t,1,n??null,r,!1,s,a),t[lr]=e.current,Co(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new fu(e)};Kn.render=function(t,e,n){if(!hu(e))throw Error(le(200));return pu(null,t,e,!1,n)};Kn.unmountComponentAtNode=function(t){if(!hu(t))throw Error(le(40));return t._reactRootContainer?(Rs(function(){pu(null,null,t,!1,function(){t._reactRootContainer=null,t[lr]=null})}),!0):!1};Kn.unstable_batchedUpdates=ep;Kn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!hu(n))throw Error(le(200));if(t==null||t._reactInternals===void 0)throw Error(le(38));return pu(t,e,n,!1,i)};Kn.version="18.3.1-next-f1338f8080-20240426";function f_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(f_)}catch(t){console.error(t)}}f_(),f0.exports=Kn;var HS=f0.exports,h_,Hm=HS;h_=Hm.createRoot,Hm.hydrateRoot;const p_="cm_static_sim_v1",Mf="0".repeat(64),Gm="402402";let Wn=null,Oe=null;const ii=t=>JSON.parse(JSON.stringify(t)),Ji=(t=Date.now())=>{const e=new Date(t),n=-e.getTimezoneOffset(),i=s=>String(Math.floor(Math.abs(s))).padStart(2,"0");return new Date(t+n*6e4).toISOString().slice(0,19)+(n>=0?"+":"-")+i(n/60)+":"+i(n%60)},Ar=()=>Date.now()+(Oe?Oe.clockDays:0)*864e5,hs=t=>Ji(t).slice(0,10);async function kc(t){const e=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return[...new Uint8Array(e)].map(n=>n.toString(16).padStart(2,"0")).join("")}async function m_(t){if(Wn)return;const e=["consent_user_402","ledger","lineage_user_402","vendor_status","hold_status","erasure","legal_hold","certificate","erasure_summary","dpdp_readiness"],n=await Promise.all(e.map(i=>fetch(t(i+".json")).then(r=>r.json())));Wn=Object.fromEntries(e.map((i,r)=>[i,n[r]]));try{Oe=JSON.parse(sessionStorage.getItem(p_)||"null")}catch{Oe=null}Oe||(Oe={consent:Object.fromEntries(Wn.consent_user_402.purposes.map(i=>[i.purpose,{state:i.state,at:i.updated_at}])),events:ii(Wn.ledger.events),erased:!1,outage:!1,vendor:ii(Wn.vendor_status),cert:null,requests:[],rule83:"auto",clockDays:0,holds:[]})}const Er=()=>{try{sessionStorage.setItem(p_,JSON.stringify(Oe))}catch{}};async function no(t,e,n){const i=Oe.events.length?Oe.events[Oe.events.length-1]:null,r=i?i.seq+1:1,s=i&&i.subject_ref||Wn.ledger.events[0]&&Wn.ledger.events[0].subject_ref||"",a=Ji(),o={actor:"data_principal",details:n||{},purpose:e||null,sim_ts:a.slice(0,19),subject_ref:s,ts:a,type:t},l=JSON.stringify(o),c=i?i.hash:Mf,h=await kc(c+l),p={...o,seq:r,payload_json:l,prev_hash:c,hash:h};return Oe.events.push(p),p}async function GS(){let t=Mf,e=Mf;for(const n of Oe.events){if(n.prev_hash!==t||await kc(t+n.payload_json)!==n.hash)return{ok:!1,length:Oe.events.length,head:e,broken_at:n.seq};t=e=n.hash}return{ok:!0,length:Oe.events.length,head:e,broken_at:null}}function Xu(t,e,n){const i=new Error(t);return i.status=e,i.data={},i}function VS(){const t=ii(Wn.consent_user_402);return t.purposes.forEach(e=>{const n=Oe.consent[e.purpose];n&&(e.state=n.state,e.updated_at=n.at)}),t}function WS(){const t=ii(Wn.lineage_user_402);return Oe.erased&&(t.summary.forEach(e=>{if(e.action!=="retain"){if(e.layer==="third_party"){e.found=Oe.vendor.status==="acknowledged"?0:e.found;return}e.found=0}}),t.findings=t.findings.filter(e=>e.location.startsWith("logs/access")||e.layer==="third_party"&&Oe.vendor.status!=="acknowledged")),t}function Vm(){const t=ii(Wn.hold_status),e=Oe.rule83==="on";return t.rule_8_3={...t.rule_8_3,mode:Oe.rule83,override:e?"on":null,active:e||hs(Ar())>=t.rule_8_3.effective_from,as_of:hs(Ar())},t.holds=ii(Oe.holds),t}async function jS(t,e,n){await m_(n);const i=e&&e.method||"GET",r=t.split("?")[0],s=new URLSearchParams(t.split("?")[1]||"");let a={};try{a=e&&e.body?JSON.parse(e.body):{}}catch{a={}}const o=l=>r.match(l);if(i==="POST"){if(o(/^\/gov\/api\/consent\//)){const l=a.purpose,c=a.action==="grant";Oe.consent[l]={state:c?"granted":"withdrawn",at:Ji()};const h=await no(c?"consent.granted":"consent.withdrawn",l);return Er(),{ok:!0,seq:h.seq,purpose:l,state:Oe.consent[l].state}}if(r==="/gov/api/otp/request")return{demo_code:Gm,expires_in_s:300,mock:!0};if(o(/^\/gov\/api\/erasure\/[^/]+\/vendor-retry$/))return Oe.outage=!1,Oe.vendor={...Oe.vendor,status:"acknowledged",attempts:(Oe.vendor.attempts||0)+1,last_error:null,next_retry_at:null,fail_next:0},Oe.requests.forEach(l=>{l.vendor_status="acknowledged"}),await no("vendor.acknowledged",null),Er(),Oe.vendor;if(o(/^\/gov\/api\/erasure\/[^/]+$/)){if(String(a.otp||"")!==Gm)throw Xu("one-time code not accepted",403);if(Oe.erased)throw Xu("this person was already erased in this demo",409);Oe.erased=!0;let l=null;if(Oe.rule83==="on"){const p=hs(Ar()+31536e6);Oe.holds=[{sealed_at:Ji(Ar()),categories:{db:5,log:9},items_total:14,items_remaining:14,next_delete_after:p,last_delete_after:p,status:"held",purged_at:null,integrity_ok:!0}],l={items:14,first_delete_after:p,last_delete_after:p}}Oe.vendor=Oe.outage?{...Oe.vendor,status:"pending",attempts:1,last_error:"HTTP 503 from sms_provider (mock)",next_retry_at:Ji(),fail_next:0}:{...Oe.vendor,status:"acknowledged",attempts:1,last_error:null,next_retry_at:null};const c="req_"+(await kc(Ji())).slice(0,10),h="cert_"+(await kc(c)).slice(0,12);return Oe.cert=h,Oe.requests.unshift({request_id:c,subject_ref:Oe.events[0].subject_ref,trigger:"on_demand",status:"completed",vendor_status:Oe.vendor.status,requested_at:Ji(),completed_at:Ji(),cert_id:h}),await no("erasure.completed",null,{request_id:c}),Er(),{request_id:c,cert_id:h,duration_ms:1100+Math.round(Math.random()*400),hold:l,status:Oe.requests[0].status}}if(r==="/gov/api/demo/rule-8-3")return Oe.rule83=a.mode==="on"?"on":"auto",Er(),Vm().rule_8_3;if(r==="/gov/api/demo/vendor-fault")return Oe.outage=!!a.fail_next,Er(),{fail_next:Oe.outage?1:0};if(r==="/gov/api/clock")return Oe.clockDays=a.reset?0:Oe.clockDays+(a.advance_days||0),Er(),{sim_now:Ji(Ar())};if(r==="/gov/api/hold/purge"){let l=0;return Oe.holds.forEach(c=>{c.status==="held"&&hs(Ar())>=c.last_delete_after&&(l+=c.items_remaining,c.items_remaining=0,c.status="purged",c.purged_at=hs(Ar()),c.integrity_ok=null)}),l&&await no("hold.purged",null,{items:l}),Er(),{purged_items:l,as_of:hs(Ar())}}throw Xu("This action is not available in the sample site: "+t,400)}if(o(/^\/gov\/api\/consent\//))return VS();if(r==="/gov/api/ledger/verify")return GS();if(r==="/gov/api/ledger")return{events:ii(Oe.events)};if(o(/^\/gov\/api\/lineage\//))return WS();if(o(/^\/gov\/api\/vendor\//))return ii(Oe.vendor);if(o(/^\/gov\/api\/hold\//))return Vm();if(r==="/gov/api/erasure")return{requests:ii(Oe.requests)};if(r==="/gov/api/dpdp-readiness"){const l=ii(Wn.dpdp_readiness),c=s.get("as_of")||hs(Date.now());return l.as_of=c,l.days_left=Math.max(0,Math.round((Date.parse(l.deadline)-Date.parse(c))/864e5)),l.deadline_passed=c>=l.deadline,l}if(o(/^\/gov\/api\/erasure\/[^/]+\/summary$/)){const l=ii(Wn.erasure_summary);return l.vendor_status=Oe.vendor.status,l}if(o(/^\/gov\/api\/certificates\//)){const l=ii(Wn.certificate);return Oe.cert&&(l.body.cert_id=Oe.cert),l}return null}async function XS(t,e,n){await m_(n);const i=(s,a)=>({ok:s>=200&&s<300,status:s,statusText:String(s),json:async()=>a});if(t.match(/^\/api\/marketing\/send\//)){const s=Oe.consent.marketing_sms&&Oe.consent.marketing_sms.state;if(s==="granted")return i(200,{status:"queued (mock provider)"});const a=await no("send.blocked","marketing_sms",{reason:s||"not_recorded"});return Er(),i(403,{blocked:!0,reason:s==="withdrawn"?"consent_withdrawn":"not_recorded",ledger_seq:a.seq})}return t.startsWith("/api/admin/export")?i(200,{ok:!0,rows:500,note:"sample incident already listed"}):i(404,{error:"not available in the sample site"})}const dr="user_402",g_=new URLSearchParams(location.search),Wm=(g_.get("api")||"").trim().replace(/\/+$/,""),Ta=/^https?:\/\/[^/\s]+/i.test(Wm)?Wm:"",Yn=!!g_.has("fixtures"),qS=t=>Ta+t,v_=(()=>{const t="/story/";return Ta?t+"?api="+encodeURIComponent(Ta):t})(),Bc=t=>"/gov/".replace(/\/?$/,"/")+"fixtures/"+t,ba="Guidance only. This tool helps with privacy tasks; it does not make any organisation legally compliant and is not legal advice.",YS=[[/^\/gov\/api\/datamap$/,"datamap"],[/^\/gov\/api\/consent\//,"consent_user_402"],[/^\/gov\/api\/ledger\/verify/,"ledger_verify"],[/^\/gov\/api\/ledger/,"ledger"],[/^\/gov\/api\/lineage\//,"lineage_user_402"],[/^\/gov\/api\/erasure\/[^/]+\/summary/,"erasure_summary"],[/^\/gov\/api\/legal-hold\//,"legal_hold"],[/^\/gov\/api\/vendor\//,"vendor_status"],[/^\/gov\/api\/dpdp-readiness/,"dpdp_readiness"],[/^\/gov\/api\/hold\//,"hold_status"],[/^\/gov\/api\/notice$/,"notice"],[/^\/gov\/api\/erasure$/,"erasure"],[/^\/gov\/api\/certificates\/[^/]+\/verify$/,"cert_verify"],[/^\/gov\/api\/minors$/,"minors"],[/^\/gov\/api\/at-rest-scan$/,"at_rest_scan"],[/^\/gov\/api\/certificates\//,"certificate"],[/^\/gov\/api\/incidents\/[^/]+\/alerts/,"alerts_user_402"],[/^\/gov\/api\/incidents\/[^/]+\/regulator-draft/,"regulator_draft"],[/^\/gov\/api\/incidents/,"incidents"],[/^\/gov\/api\/outbox/,"outbox"]],Ko=t=>t&&t.subjectId||dr,__=t=>t&&t.verifiedBy||"demo_pin";async function Ct(t,e){if(Yn){const r=await jS(t,e,Bc);if(r!==null)return r;const s=t.split("?")[0];if(s==="/gov/api/health")return{ok:!0,guidance:ba};if(s==="/gov/api/pubkey")return{algorithm:"Ed25519",fingerprint:"fixture-demo-key",public_key_b64:""};const a=YS.find(([o])=>o.test(s));if(!a)throw new Error("No sample data for "+t);return(await fetch(Bc(a[1]+".json"))).json()}const n=await fetch(Ta+t,e),i=await n.json().catch(()=>({}));if(!n.ok){const r=new Error((i.error||"returned "+n.status)+(i.detail?": "+i.detail:""));throw r.status=n.status,r.data=i,r}return i}const ds=(t,e)=>Ct(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)}),x_=(t,e)=>Yn?XS(t,e,Bc):fetch(Ta+t,e),lp="cm_session_v1",Qi="demo_pin",wr="402402",qu=[{id:"user_402",name:"Ananya Kulkarni",contact:"ananya.kulkarni402@example.com",tag:"Primary judge account"},{id:"user_401",name:"Divya Naik",contact:"divya.naik401@example.com",tag:"Synthetic seed account"},{id:"user_403",name:"Meera Kamat",contact:"meera.kamat403@example.com",tag:"Synthetic seed account"}];function jm(t){const e=String(t||"").trim();return e===Qi||e===wr}function $S(){try{const t=sessionStorage.getItem(lp);if(!t)return null;const e=JSON.parse(t);return!e||e.role!=="principal"&&e.role!=="operator"?null:{role:e.role,actorId:e.actorId||(e.role==="operator"?"staff_1":"data_principal"),subjectId:e.subjectId||"user_402",displayName:e.displayName||(e.role==="operator"?"Privacy Operator":"Data Principal"),roleLabel:e.role==="operator"?"Engineer / Auditor":"Data Principal",verifiedBy:Qi,signedInAt:e.signedInAt||new Date().toISOString()}}catch{return null}}function Ir(t){const e={role:t.role==="operator"?"operator":"principal",actorId:t.actorId||(t.role==="operator"?"staff_1":"data_principal"),subjectId:t.subjectId||"user_402",displayName:t.displayName||(t.role==="operator"?"Privacy Operator":"Ananya Kulkarni"),roleLabel:t.role==="operator"?"Engineer / Auditor":"Data Principal",verifiedBy:Qi,signedInAt:new Date().toISOString()};try{sessionStorage.setItem(lp,JSON.stringify(e))}catch{}return e}function KS(){try{sessionStorage.removeItem(lp)}catch{}}const vs={en:{tab_consent:"Consent & Ledger",tab_data:"Data Footprint",tab_topology:"3D Live Topology",tab_incidents:"Incidents & Alerts",tab_readiness:"DPDP Readiness",ptab_consent:"My Consents",ptab_data:"My Data & Erasure",ptab_topology:"3D Data Flow",ptab_incidents:"My Alerts",ptab_readiness:"DPDP Readiness",sub_consent:"Purpose permissions, API enforcement, and tamper-evident audit log",sub_data:"Live lineage scan, atomic erasure, locked store, and Ed25519 certificates",sub_topology:"Interactive Before vs After 3D architectural diorama wired to live lineage",sub_incidents:"Rule-scored access anomalies, principal alerts, and report drafts",sub_readiness:"DPDP Rules 2025 countdown, rule status, and gap tracker",title:t=>"Consent preferences · "+t,intro:"Each purpose is independent. Granting or withdrawing updates enforcement immediately in one click.",allow:"Allow",stop:"Stop",granted:"Allowed",withdrawn:"Withdrawn",not_recorded:"Not recorded",controls:"Enforced route",tryit:"Test SMS Gate",draft:""},hi:{tab_consent:"सहमति और लॉग",tab_data:"डेटा और मिटाना",tab_topology:"3D डेटा मानचित्र",tab_incidents:"घटनाएँ और अलर्ट",tab_readiness:"DPDP तैयारी",ptab_consent:"मेरी सहमति",ptab_data:"मेरा डेटा और मिटाना",ptab_topology:"3D डेटा प्रवाह",ptab_incidents:"मेरे अलर्ट",ptab_readiness:"DPDP तैयारी",sub_consent:"उद्देश्य-वार अनुमति, API रोक और हैश-श्रृंखला लॉग",sub_data:"10 स्टोरेज स्थानों की लाइव जाँच और मिटाने का प्रमाणपत्र",sub_topology:"लाइव डेटा स्थिति से जुड़ा इंटरैक्टिव पहले बनाम बाद 3D दृश्य",sub_incidents:"संदिग्ध पहुँच नियम और सूचना मसौदे",sub_readiness:"DPDP नियम 2025 समय-सीमा, स्थिति और अंतर सूची",title:t=>t+" की सहमति प्राथमिकताएँ",intro:"प्रत्येक उद्देश्य स्वतंत्र है। एक क्लिक में अनुमति दें या वापस लें।",allow:"अनुमति दें",stop:"रोकें",granted:"अनुमति दी गई",withdrawn:"रोका गया",not_recorded:"दर्ज नहीं",controls:"नियंत्रित मार्ग",tryit:"SMS गेट जाँचें",draft:"हिंदी पाठ पहला मसौदा है और समीक्षा के लिए है।"},kn:{tab_consent:"ಒಪ್ಪಿಗೆ ಮತ್ತು ಲಾಗ್",tab_data:"ಡೇಟಾ ಮತ್ತು ಅಳಿಸುವಿಕೆ",tab_topology:"3D ಲೈವ್ ನಕ್ಷೆ",tab_incidents:"ಘಟನೆಗಳು",tab_readiness:"DPDP ಸಿದ್ಧತೆ",ptab_consent:"ನನ್ನ ಒಪ್ಪಿಗೆಗಳು",ptab_data:"ನನ್ನ ಡೇಟಾ ಮತ್ತು ಅಳಿಸುವಿಕೆ",ptab_topology:"3D ಡೇಟಾ ಹರಿವು",ptab_incidents:"ನನ್ನ ಎಚ್ಚರಿಕೆಗಳು",ptab_readiness:"DPDP ಸಿದ್ಧತೆ",sub_consent:"ಉದ್ದೇಶದ ಅನುಮತಿಗಳು, API ನಿರ್ಬಂಧ ಮತ್ತು ಲೆಡ್ಜರ್",sub_data:"10 ಸ್ಥಳಗಳ ಲೈವ್ ಸ್ಕ್ಯಾನ್ ಮತ್ತು ಅಳಿಸುವಿಕೆ ಪ್ರಮಾಣಪತ್ರ",sub_topology:"ಲೈವ್ ಲೀನಿಯೇಜ್‌ಗೆ ಸಂಪರ್ಕಿಸಿದ 3D ಮೊದಲು ಮತ್ತು ನಂತರ ದೃಶ್ಯ",sub_incidents:"ಅನಧಿಕೃತ ಪ್ರವೇಶ ಪತ್ತೆ ಮತ್ತು ಎಚ್ಚರಿಕೆ ಕರಡುಗಳು",sub_readiness:"DPDP ನಿಯಮಗಳು 2025 ಗಡುವು, ಸ್ಥಿತಿ ಮತ್ತು ಕೊರತೆ ಪಟ್ಟಿ",title:t=>t+" ಒಪ್ಪಿಗೆ ಆದ್ಯತೆಗಳು",intro:"ಪ್ರತಿ ಉದ್ದೇಶವೂ ಪ್ರತ್ಯೇಕವಾಗಿದೆ. ಒಂದೇ ಕ್ಲಿಕ್‌ನಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಹಿಂಪಡೆಯಿರಿ.",allow:"ಅನುಮತಿಸಿ",stop:"ನಿಲ್ಲಿಸಿ",granted:"ಅನುಮತಿಸಲಾಗಿದೆ",withdrawn:"ನಿಲ್ಲಿಸಲಾಗಿದೆ",not_recorded:"ದಾಖಲಾಗಿಲ್ಲ",controls:"ನಿಯಂತ್ರಿತ ಕ್ರಿಯೆ",tryit:"SMS ಗೇಟ್ ಪರೀಕ್ಷಿಸಿ",draft:"ಕನ್ನಡ ಪಠ್ಯ ಮೊದಲ ಕರಡು, ಪರಿಶೀಲನೆಗಾಗಿ."}},Xm={marketing_sms:{en:"Promotional SMS",hi:"मार्केटिंग SMS",kn:"ಮಾರ್ಕೆಟಿಂಗ್ SMS"},marketing_email:{en:"Marketing Email",hi:"मार्केटिंग ईमेल",kn:"ಮಾರ್ಕೆಟಿಂಗ್ ಇಮೇಲ್"},analytics:{en:"Usage Analytics",hi:"उपयोग एनालिटिक्स",kn:"ಬಳಕೆಯ ಅನಾಲಿಟಿಕ್ಸ್"}},sc=re.createContext({lang:"en",setLang:()=>{}});function JS(){const{lang:t}=re.useContext(sc);return{t:i=>vs[t]&&vs[t][i]!=null?vs[t][i]:vs.en[i],lang:t,purposeName:i=>Xm[i]&&Xm[i][t]||i}}const ZS={shield:"M12 2L4 5v6c0 5.5 3.4 10.6 8 12 4.6-1.4 8-6.5 8-12V5l-8-3z",sliders:"M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6",database:"M12 5c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",alert:"M10.3 3.9L1.8 18a2 2 0 001.7 3h17a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0zM12 9v4M12 17h.01",check:"M20 6L9 17l-5-5",copy:"M9 9h11v11H9zM5 15H4a1 1 0 01-1-1V4a1 1 0 011-1h10a1 1 0 011 1v1",refresh:"M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0114.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0020.5 15",external:"M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3",info:"M12 16v-4M12 8h.01M22 12a10 10 0 11-20 0 10 10 0 0120 0z",trash:"M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14",lock:"M5 11h14v10H5zM8 11V7a4 4 0 018 0v4",user:"M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z",users:"M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",cube:"M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16zM3.27 6.96L12 12.01l8.73-5.05M12 22.08V12",arrowRight:"M5 12h14M13 6l6 6-6 6",arrowLeft:"M19 12H5M11 18l-6-6 6-6",logOut:"M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9",layers:"M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",key:"M21 2l-2 2m-7.61 7.61a5.5 5.5 0 11-7.778 7.778 5.5 5.5 0 017.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4",eye:"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8zM12 15a3 3 0 100-6 3 3 0 000 6z",rotateCcw:"M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8M3 3v5h5",plus:"M12 5v14M5 12h14",minus:"M5 12h14",play:"M6 4l14 8-14 8V4z",activity:"M22 12h-4l-3 9L9 3l-3 9H2",fileCheck:"M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6M9 15l2 2 4-4",globe:"M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z",swap:"M16 3l4 4-4 4M20 7H4M8 21l-4-4 4-4M4 17h16"};function ke({name:t,size:e=15}){const n=ZS[t];return n?u.jsx("svg",{width:e,height:e,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",style:{flexShrink:0},children:u.jsx("path",{d:n})}):null}const Ke=({tone:t="neutral",children:e})=>u.jsx("span",{className:"badge "+t,children:e});function Sn({title:t,subtitle:e,aside:n,children:i,tone:r}){return u.jsxs("section",{className:"card"+(r?" "+r:""),children:[(t||n||e)&&u.jsxs("header",{className:"card-h",children:[u.jsxs("div",{children:[t&&u.jsx("h3",{className:"card-title",children:t}),e&&u.jsx("p",{className:"card-sub",children:e})]}),n]}),i]})}const sn=({value:t,label:e,tone:n})=>u.jsxs("div",{className:"tile",children:[u.jsx("div",{className:"tile-val "+(n||""),children:t}),u.jsx("div",{className:"tile-lbl",children:e})]});function mo({value:t,head:e=8,tail:n=6}){const[i,r]=re.useState(!1);if(!t)return u.jsx("span",{className:"muted",children:"-"});const s=t.length>e+n+3?t.slice(0,e)+"…"+t.slice(-n):t,a=async()=>{try{await navigator.clipboard.writeText(t),r(!0),setTimeout(()=>r(!1),1400)}catch{}};return u.jsxs("span",{className:"hash-pill",title:t,children:[u.jsx("span",{children:s}),u.jsxs("button",{type:"button",className:"copy-btn",onClick:a,"aria-label":"Copy hash",children:[u.jsx(ke,{name:i?"check":"copy",size:12}),i?"Copied":""]})]})}function y_({checked:t,disabled:e,busy:n,label:i,onChange:r}){return u.jsxs("span",{className:"switch-wrap",children:[u.jsx("button",{type:"button",role:"switch",className:"switch","aria-checked":t,"aria-label":i,disabled:e||n,onClick:r,children:u.jsx("span",{className:"switch-thumb"})}),n&&u.jsx(En,{})]})}function rr({head:t,rows:e,caption:n}){return u.jsx("div",{className:"table-wrap",children:u.jsxs("table",{children:[n&&u.jsx("caption",{className:"sr",children:n}),u.jsx("thead",{children:u.jsx("tr",{children:t.map((i,r)=>u.jsx("th",{scope:"col",children:i},r))})}),u.jsx("tbody",{children:e.map((i,r)=>u.jsx("tr",{children:i.map((s,a)=>u.jsx("td",{children:s},a))},r))})]})})}const Ss=({summary:t,children:e})=>u.jsxs("details",{className:"details",children:[u.jsx("summary",{children:t}),e]}),Wt=({tone:t="info",children:e,role:n})=>u.jsx("div",{className:"notice "+t,role:n,children:e});function QS({title:t,children:e,actions:n,onClose:i}){const r=re.useRef(null);return re.useEffect(()=>{const s=document.activeElement;r.current&&r.current.focus();const a=o=>{o.key==="Escape"&&i()};return window.addEventListener("keydown",a),()=>{window.removeEventListener("keydown",a),s&&s.focus&&s.focus()}},[i]),u.jsx("div",{className:"modal-back",onMouseDown:s=>{s.target===s.currentTarget&&i()},children:u.jsxs("div",{className:"modal",role:"dialog","aria-modal":"true","aria-label":t,tabIndex:-1,ref:r,children:[u.jsx("h3",{children:t}),e,u.jsx("div",{className:"modal-actions",children:n})]})})}const En=()=>u.jsx("span",{className:"spin","aria-hidden":"true"});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const cp="187",eM=0,qm=1,tM=2,ac=1,S_=2,io=3,Cs=0,zn=1,yi=2,ma=0,go=1,Ym=2,$m=3,Km=4,nM=5,$s=100,iM=101,rM=102,sM=103,aM=104,oM=200,lM=201,cM=202,uM=203,M_=204,E_=205,dM=206,fM=207,hM=208,pM=209,mM=210,gM=211,vM=212,_M=213,xM=214,Ef=0,wf=1,Tf=2,ko=3,bf=4,Af=5,Rf=6,Cf=7,w_=0,yM=1,SM=2,sr=0,T_=1,b_=2,A_=3,up=4,R_=5,C_=6,P_=7,N_=300,Aa=301,Bo=302,Yu=303,$u=304,Pf=1e3,nr=1001,Nf=1002,fn=1003,MM=1004,xl=1005,Fn=1006,Ku=1007,Ur=1008,jn=1009,L_=1010,D_=1011,zo=1012,dp=1013,ki=1014,Di=1015,Bi=1016,fp=1017,hp=1018,Ra=1020,I_=35902,U_=35899,F_=1021,O_=1022,Ii=1023,$r=1026,Fr=1027,k_=1028,pp=1029,Ps=1030,mp=1031,gp=1033,oc=33776,lc=33777,cc=33778,uc=33779,Lf=35840,Df=35841,If=35842,Uf=35843,Ff=36196,Of=37492,kf=37496,Bf=37488,zf=37489,zc=37490,Hf=37491,Gf=37808,Vf=37809,Wf=37810,jf=37811,Xf=37812,qf=37813,Yf=37814,$f=37815,Kf=37816,Jf=37817,Zf=37818,Qf=37819,eh=37820,th=37821,nh=36492,ih=36494,rh=36495,sh=36283,ah=36284,Hc=36285,oh=36286,EM=3200,lh=0,wM=1,Nr="",ei="srgb",Gc="srgb-linear",Vc="linear",yt="srgb",Ju=7680,TM=519,bM=512,AM=513,RM=514,B_=515,CM=516,PM=517,z_=518,H_=519,NM=35044,Jm="300 es",Si=2e3,Ho=2001;function LM(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Wc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function DM(){const t=Wc("canvas");return t.style.display="block",t}const Zm={};function Qm(...t){const e="THREE."+t.shift();console.log(e,...t)}function G_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Ge(...t){t=G_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function pt(...t){t=G_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function ga(...t){const e=t.join(" ");e in Zm||(Zm[e]=!0,Ge(...t))}function IM(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const UM={[Ef]:Ef,[Tf]:Rf,[bf]:bf,[ko]:Af,[wf]:wf,[Rf]:Tf,[Cf]:Cf,[Af]:ko};class Is{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dc=Math.PI/180,ch=180/Math.PI;function Jo(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[t&255]+xn[t>>8&255]+xn[t>>16&255]+xn[t>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[n&63|128]+xn[n>>8&255]+"-"+xn[n>>16&255]+xn[n>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function Ze(t,e,n){return Math.max(e,Math.min(n,t))}function FM(t,e){return(t%e+e)%e}function Zu(t,e,n){return(1-n)*t+n*e}function OM(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function vp(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kM(t,e){if(e.constructor===Float32Array)return t;const n=vp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function BM(t,e){if(e.constructor===Float32Array)return t;const n=vp(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Rp=class Rp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rp.prototype.isVector2=!0;let De=Rp;class Ia{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],p=i[r+3],d=s[a+0],m=s[a+1],_=s[a+2],M=s[a+3];if(p!==M||l!==d||c!==m||h!==_){let v=l*d+c*m+h*_+p*M;v<0&&(d=-d,m=-m,_=-_,M=-M,v=-v);let f=1-o;if(v<.9995){const g=Math.acos(v),y=Math.sin(g);f=Math.sin(f*g)/y,o=Math.sin(o*g)/y,l=l*f+d*o,c=c*f+m*o,h=h*f+_*o,p=p*f+M*o}else{l=l*f+d*o,c=c*f+m*o,h=h*f+_*o,p=p*f+M*o;const g=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=g,c*=g,h*=g,p*=g}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],p=s[a],d=s[a+1],m=s[a+2],_=s[a+3];return e[n]=o*_+h*p+l*m-c*d,e[n+1]=l*_+h*d+c*p-o*m,e[n+2]=c*_+h*m+o*d-l*p,e[n+3]=h*_-o*p-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),p=o(s/2),d=l(i/2),m=l(r/2),_=l(s/2);switch(a){case"XYZ":this._x=d*h*p+c*m*_,this._y=c*m*p-d*h*_,this._z=c*h*_+d*m*p,this._w=c*h*p-d*m*_;break;case"YXZ":this._x=d*h*p+c*m*_,this._y=c*m*p-d*h*_,this._z=c*h*_-d*m*p,this._w=c*h*p+d*m*_;break;case"ZXY":this._x=d*h*p-c*m*_,this._y=c*m*p+d*h*_,this._z=c*h*_+d*m*p,this._w=c*h*p-d*m*_;break;case"ZYX":this._x=d*h*p-c*m*_,this._y=c*m*p+d*h*_,this._z=c*h*_-d*m*p,this._w=c*h*p+d*m*_;break;case"YZX":this._x=d*h*p+c*m*_,this._y=c*m*p+d*h*_,this._z=c*h*_-d*m*p,this._w=c*h*p-d*m*_;break;case"XZY":this._x=d*h*p-c*m*_,this._y=c*m*p-d*h*_,this._z=c*h*_+d*m*p,this._w=c*h*p+d*m*_;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],p=n[10],d=i+o+p;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(h-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>p){const m=2*Math.sqrt(1+i-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>p){const m=2*Math.sqrt(1+o-i-p);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+p-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Cp=class Cp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(eg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(eg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*n-s*r),p=2*(s*i-a*n);return this.x=n+l*c+a*p-o*h,this.y=i+l*h+o*c-s*p,this.z=r+l*p+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qu.copy(this).projectOnVector(e),this.sub(Qu)}reflect(e){return this.sub(Qu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Cp.prototype.isVector3=!0;let F=Cp;const Qu=new F,eg=new Ia,Pp=class Pp{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],d=i[2],m=i[5],_=i[8],M=r[0],v=r[3],f=r[6],g=r[1],y=r[4],S=r[7],A=r[2],b=r[5],x=r[8];return s[0]=a*M+o*g+l*A,s[3]=a*v+o*y+l*b,s[6]=a*f+o*S+l*x,s[1]=c*M+h*g+p*A,s[4]=c*v+h*y+p*b,s[7]=c*f+h*S+p*x,s[2]=d*M+m*g+_*A,s[5]=d*v+m*y+_*b,s[8]=d*f+m*S+_*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=h*a-o*c,d=o*l-h*s,m=c*s-a*l,_=n*p+i*d+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=p*M,e[1]=(r*c-h*i)*M,e[2]=(o*i-r*a)*M,e[3]=d*M,e[4]=(h*n-r*l)*M,e[5]=(r*s-o*n)*M,e[6]=m*M,e[7]=(i*l-c*n)*M,e[8]=(a*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return ga("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ed.makeScale(e,n)),this}rotate(e){return ga("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ed.makeRotation(-e)),this}translate(e,n){return ga("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ed.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pp.prototype.isMatrix3=!0;let We=Pp;const ed=new We,tg=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ng=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zM(){const t={enabled:!0,workingColorSpace:Gc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===yt&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===yt&&(r.r=va(r.r),r.g=va(r.g),r.b=va(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nr?Vc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Gc]:{primaries:e,whitePoint:i,transfer:Vc,toXYZ:tg,fromXYZ:ng,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:e,whitePoint:i,transfer:yt,toXYZ:tg,fromXYZ:ng,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),t}const at=zM();function ar(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function va(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Os;class HM{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Os===void 0&&(Os=Wc("canvas")),Os.width=e.width,Os.height=e.height;const r=Os.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Os}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Wc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ar(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ar(n[i]/255)*255):n[i]=ar(n[i]);return{data:n,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let GM=0;class _p{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:GM++}),this.uuid=Jo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(td(r[a].image)):s.push(td(r[a]))}else s=td(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function td(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?HM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}let VM=0;const nd=new F;class Pn extends Is{constructor(e=Pn.DEFAULT_IMAGE,n=Pn.DEFAULT_MAPPING,i=nr,r=nr,s=Fn,a=Ur,o=Ii,l=jn,c=Pn.DEFAULT_ANISOTROPY,h=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:VM++}),this.uuid=Jo(),this.name="",this.source=new _p(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nd).x}get height(){return this.source.getSize(nd).y}get depth(){return this.source.getSize(nd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Ge(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ge(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==N_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pf:e.x=e.x-Math.floor(e.x);break;case nr:e.x=e.x<0?0:1;break;case Nf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pf:e.y=e.y-Math.floor(e.y);break;case nr:e.y=e.y<0?0:1;break;case Nf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=N_;Pn.DEFAULT_ANISOTROPY=1;const Np=class Np{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],h=l[4],p=l[8],d=l[1],m=l[5],_=l[9],M=l[2],v=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(p-M)<.01&&Math.abs(_-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(p+M)<.1&&Math.abs(_+v)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(c+1)/2,S=(m+1)/2,A=(f+1)/2,b=(h+d)/4,x=(p+M)/4,E=(_+v)/4;return y>S&&y>A?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=b/i,s=x/i):S>A?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=b/r,s=E/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=x/s,r=E/s),this.set(i,r,s,n),this}let g=Math.sqrt((v-_)*(v-_)+(p-M)*(p-M)+(d-h)*(d-h));return Math.abs(g)<.001&&(g=1),this.x=(v-_)/g,this.y=(p-M)/g,this.z=(d-h)/g,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ze(this.x,e.x,n.x),this.y=Ze(this.y,e.y,n.y),this.z=Ze(this.z,e.z,n.z),this.w=Ze(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ze(this.x,e,n),this.y=Ze(this.y,e,n),this.z=Ze(this.z,e,n),this.w=Ze(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Np.prototype.isVector4=!0;let It=Np;class WM extends Is{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new It(0,0,e,n),this.scissorTest=!1,this.viewport=new It(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Pn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new _p(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends WM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class V_ extends Pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jM extends Pn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Zc=class Zc{constructor(e,n,i,r,s,a,o,l,c,h,p,d,m,_,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,h,p,d,m,_,M,v)}set(e,n,i,r,s,a,o,l,c,h,p,d,m,_,M,v){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=p,f[14]=d,f[3]=m,f[7]=_,f[11]=M,f[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zc().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/ks.setFromMatrixColumn(e,0).length(),s=1/ks.setFromMatrixColumn(e,1).length(),a=1/ks.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const d=a*h,m=a*p,_=o*h,M=o*p;n[0]=l*h,n[4]=-l*p,n[8]=c,n[1]=m+_*c,n[5]=d-M*c,n[9]=-o*l,n[2]=M-d*c,n[6]=_+m*c,n[10]=a*l}else if(e.order==="YXZ"){const d=l*h,m=l*p,_=c*h,M=c*p;n[0]=d+M*o,n[4]=_*o-m,n[8]=a*c,n[1]=a*p,n[5]=a*h,n[9]=-o,n[2]=m*o-_,n[6]=M+d*o,n[10]=a*l}else if(e.order==="ZXY"){const d=l*h,m=l*p,_=c*h,M=c*p;n[0]=d-M*o,n[4]=-a*p,n[8]=_+m*o,n[1]=m+_*o,n[5]=a*h,n[9]=M-d*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const d=a*h,m=a*p,_=o*h,M=o*p;n[0]=l*h,n[4]=_*c-m,n[8]=d*c+M,n[1]=l*p,n[5]=M*c+d,n[9]=m*c-_,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const d=a*l,m=a*c,_=o*l,M=o*c;n[0]=l*h,n[4]=M-d*p,n[8]=_*p+m,n[1]=p,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=m*p+_,n[10]=d-M*p}else if(e.order==="XZY"){const d=a*l,m=a*c,_=o*l,M=o*c;n[0]=l*h,n[4]=-p,n[8]=c*h,n[1]=d*p+M,n[5]=a*h,n[9]=m*p-_,n[2]=_*p-m,n[6]=o*h,n[10]=M*p+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(XM,e,qM)}lookAt(e,n,i){const r=this.elements;return Hn.subVectors(e,n),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),_r.crossVectors(i,Hn),_r.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),_r.crossVectors(i,Hn)),_r.normalize(),yl.crossVectors(Hn,_r),r[0]=_r.x,r[4]=yl.x,r[8]=Hn.x,r[1]=_r.y,r[5]=yl.y,r[9]=Hn.y,r[2]=_r.z,r[6]=yl.z,r[10]=Hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],d=i[9],m=i[13],_=i[2],M=i[6],v=i[10],f=i[14],g=i[3],y=i[7],S=i[11],A=i[15],b=r[0],x=r[4],E=r[8],I=r[12],R=r[1],L=r[5],z=r[9],D=r[13],P=r[2],V=r[6],J=r[10],k=r[14],B=r[3],G=r[7],q=r[11],$=r[15];return s[0]=a*b+o*R+l*P+c*B,s[4]=a*x+o*L+l*V+c*G,s[8]=a*E+o*z+l*J+c*q,s[12]=a*I+o*D+l*k+c*$,s[1]=h*b+p*R+d*P+m*B,s[5]=h*x+p*L+d*V+m*G,s[9]=h*E+p*z+d*J+m*q,s[13]=h*I+p*D+d*k+m*$,s[2]=_*b+M*R+v*P+f*B,s[6]=_*x+M*L+v*V+f*G,s[10]=_*E+M*z+v*J+f*q,s[14]=_*I+M*D+v*k+f*$,s[3]=g*b+y*R+S*P+A*B,s[7]=g*x+y*L+S*V+A*G,s[11]=g*E+y*z+S*J+A*q,s[15]=g*I+y*D+S*k+A*$,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],p=e[6],d=e[10],m=e[14],_=e[3],M=e[7],v=e[11],f=e[15],g=l*m-c*d,y=o*m-c*p,S=o*d-l*p,A=a*m-c*h,b=a*d-l*h,x=a*p-o*h;return n*(M*g-v*y+f*S)-i*(_*g-v*A+f*b)+r*(_*y-M*A+f*x)-s*(_*S-M*b+v*x)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],p=e[9],d=e[10],m=e[11],_=e[12],M=e[13],v=e[14],f=e[15],g=n*o-i*a,y=n*l-r*a,S=n*c-s*a,A=i*l-r*o,b=i*c-s*o,x=r*c-s*l,E=h*M-p*_,I=h*v-d*_,R=h*f-m*_,L=p*v-d*M,z=p*f-m*M,D=d*f-m*v,P=g*D-y*z+S*L+A*R-b*I+x*E;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/P;return e[0]=(o*D-l*z+c*L)*V,e[1]=(r*z-i*D-s*L)*V,e[2]=(M*x-v*b+f*A)*V,e[3]=(d*b-p*x-m*A)*V,e[4]=(l*R-a*D-c*I)*V,e[5]=(n*D-r*R+s*I)*V,e[6]=(v*S-_*x-f*y)*V,e[7]=(h*x-d*S+m*y)*V,e[8]=(a*z-o*R+c*E)*V,e[9]=(i*R-n*z-s*E)*V,e[10]=(_*b-M*S+f*g)*V,e[11]=(p*S-h*b-m*g)*V,e[12]=(o*I-a*L-l*E)*V,e[13]=(n*L-i*I+r*E)*V,e[14]=(M*y-_*A-v*g)*V,e[15]=(h*A-p*y+d*g)*V,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,h=a+a,p=o+o,d=s*c,m=s*h,_=s*p,M=a*h,v=a*p,f=o*p,g=l*c,y=l*h,S=l*p,A=i.x,b=i.y,x=i.z;return r[0]=(1-(M+f))*A,r[1]=(m+S)*A,r[2]=(_-y)*A,r[3]=0,r[4]=(m-S)*b,r[5]=(1-(d+f))*b,r[6]=(v+g)*b,r[7]=0,r[8]=(_+y)*x,r[9]=(v-g)*x,r[10]=(1-(d+M))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=ks.set(r[0],r[1],r[2]).length();const o=ks.set(r[4],r[5],r[6]).length(),l=ks.set(r[8],r[9],r[10]).length();s<0&&(a=-a),fi.copy(this);const c=1/a,h=1/o,p=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=p,fi.elements[9]*=p,fi.elements[10]*=p,n.setFromRotationMatrix(fi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=Si,l=!1){const c=this.elements,h=2*s/(n-e),p=2*s/(i-r),d=(n+e)/(n-e),m=(i+r)/(i-r);let _,M;if(l)_=s/(a-s),M=a*s/(a-s);else if(o===Si)_=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Ho)_=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=p,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=Si,l=!1){const c=this.elements,h=2/(n-e),p=2/(i-r),d=-(n+e)/(n-e),m=-(i+r)/(i-r);let _,M;if(l)_=1/(a-s),M=a/(a-s);else if(o===Si)_=-2/(a-s),M=-(a+s)/(a-s);else if(o===Ho)_=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=p,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Zc.prototype.isMatrix4=!0;let bt=Zc;const ks=new F,fi=new bt,XM=new F(0,0,0),qM=new F(1,1,1),_r=new F,yl=new F,Hn=new F,ig=new bt,rg=new Ia;class Kr{constructor(e=0,n=0,i=0,r=Kr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],p=r[2],d=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ze(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return ig.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ig,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return rg.setFromEuler(this),this.setFromQuaternion(rg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Kr.DEFAULT_ORDER="XYZ";class xp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let YM=0;const sg=new F,Bs=new Ia,Wi=new bt,Sl=new F,Xa=new F,$M=new F,KM=new Ia,ag=new F(1,0,0),og=new F(0,1,0),lg=new F(0,0,1),cg={type:"added"},JM={type:"removed"},zs={type:"childadded",child:null},id={type:"childremoved",child:null};class ln extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:YM++}),this.uuid=Jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const e=new F,n=new Kr,i=new Ia,r=new F(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new We}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Bs.setFromAxisAngle(e,n),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,n){return Bs.setFromAxisAngle(e,n),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(ag,e)}rotateY(e){return this.rotateOnAxis(og,e)}rotateZ(e){return this.rotateOnAxis(lg,e)}translateOnAxis(e,n){return sg.copy(e).applyQuaternion(this.quaternion),this.position.add(sg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ag,e)}translateY(e){return this.translateOnAxis(og,e)}translateZ(e){return this.translateOnAxis(lg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Sl.copy(e):Sl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Xa,Sl,this.up):Wi.lookAt(Sl,Xa,this.up),this.quaternion.setFromRotationMatrix(Wi),r&&(Wi.extractRotation(r.matrixWorld),Bs.setFromRotationMatrix(Wi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cg),zs.child=e,this.dispatchEvent(zs),zs.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(JM),id.child=e,this.dispatchEvent(id),id.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cg),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,$M),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,KM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),p=a(e.shapes),d=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ln.DEFAULT_UP=new F(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Or extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ZM={type:"move"};class rd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Or,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Or,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Or,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const v=n.getJointPose(M,i),f=this._getHandJoint(c,M);v!==null&&(f.matrix.fromArray(v.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=v.radius),f.visible=v!==null}const h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],d=h.position.distanceTo(p.position),m=.02,_=.005;c.inputState.pinching&&d>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ZM)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Or;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const W_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function sd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ye{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=at.workingColorSpace){return this.r=e,this.g=n,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=at.workingColorSpace){if(e=FM(e,1),n=Ze(n,0,1),i=Ze(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=sd(a,s,e+1/3),this.g=sd(a,s,e),this.b=sd(a,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,n=ei){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=ei){const i=W_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return at.workingToColorSpace(yn.copy(this),e),Math.round(Ze(yn.r*255,0,255))*65536+Math.round(Ze(yn.g*255,0,255))*256+Math.round(Ze(yn.b*255,0,255))}getHexString(e=ei){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=at.workingColorSpace){at.workingToColorSpace(yn.copy(this),n);const i=yn.r,r=yn.g,s=yn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=at.workingColorSpace){return at.workingToColorSpace(yn.copy(this),n),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=ei){at.workingToColorSpace(yn.copy(this),e);const n=yn.r,i=yn.g,r=yn.b;return e!==ei?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+n,xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(xr),e.getHSL(Ml);const i=Zu(xr.h,Ml.h,n),r=Zu(xr.s,Ml.s,n),s=Zu(xr.l,Ml.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const yn=new Ye;Ye.NAMES=W_;class yp{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=n,this.far=i}clone(){return new yp(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class QM extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kr,this.environmentIntensity=1,this.environmentRotation=new Kr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const hi=new F,ji=new F,ad=new F,Xi=new F,Hs=new F,Gs=new F,ug=new F,od=new F,ld=new F,cd=new F,ud=new It,dd=new It,fd=new It;class ri{constructor(e=new F,n=new F,i=new F){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),hi.subVectors(e,n),r.cross(hi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){hi.subVectors(r,n),ji.subVectors(i,n),ad.subVectors(e,n);const a=hi.dot(hi),o=hi.dot(ji),l=hi.dot(ad),c=ji.dot(ji),h=ji.dot(ad),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;const d=1/p,m=(c*l-o*h)*d,_=(a*h-o*l)*d;return s.set(1-m-_,_,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Xi.x),l.addScaledVector(a,Xi.y),l.addScaledVector(o,Xi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return ud.setScalar(0),dd.setScalar(0),fd.setScalar(0),ud.fromBufferAttribute(e,n),dd.fromBufferAttribute(e,i),fd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ud,s.x),a.addScaledVector(dd,s.y),a.addScaledVector(fd,s.z),a}static isFrontFacing(e,n,i,r){return hi.subVectors(i,n),ji.subVectors(e,n),hi.cross(ji).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),hi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ri.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return ri.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Hs.subVectors(r,i),Gs.subVectors(s,i),od.subVectors(e,i);const l=Hs.dot(od),c=Gs.dot(od);if(l<=0&&c<=0)return n.copy(i);ld.subVectors(e,r);const h=Hs.dot(ld),p=Gs.dot(ld);if(h>=0&&p<=h)return n.copy(r);const d=l*p-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(Hs,a);cd.subVectors(e,s);const m=Hs.dot(cd),_=Gs.dot(cd);if(_>=0&&m<=_)return n.copy(s);const M=m*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(Gs,o);const v=h*_-m*p;if(v<=0&&p-h>=0&&m-_>=0)return ug.subVectors(s,r),o=(p-h)/(p-h+(m-_)),n.copy(r).addScaledVector(ug,o);const f=1/(v+M+d);return a=M*f,o=d*f,n.copy(i).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zo{constructor(e=new F(1/0,1/0,1/0),n=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(pi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(pi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=pi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(s,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),El.copy(i.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qa),wl.subVectors(this.max,qa),Vs.subVectors(e.a,qa),Ws.subVectors(e.b,qa),js.subVectors(e.c,qa),yr.subVectors(Ws,Vs),Sr.subVectors(js,Ws),rs.subVectors(Vs,js);let n=[0,-yr.z,yr.y,0,-Sr.z,Sr.y,0,-rs.z,rs.y,yr.z,0,-yr.x,Sr.z,0,-Sr.x,rs.z,0,-rs.x,-yr.y,yr.x,0,-Sr.y,Sr.x,0,-rs.y,rs.x,0];return!hd(n,Vs,Ws,js,wl)||(n=[1,0,0,0,1,0,0,0,1],!hd(n,Vs,Ws,js,wl))?!1:(Tl.crossVectors(yr,Sr),n=[Tl.x,Tl.y,Tl.z],hd(n,Vs,Ws,js,wl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const qi=[new F,new F,new F,new F,new F,new F,new F,new F],pi=new F,El=new Zo,Vs=new F,Ws=new F,js=new F,yr=new F,Sr=new F,rs=new F,qa=new F,wl=new F,Tl=new F,ss=new F;function hd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){ss.fromArray(t,s);const o=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),l=e.dot(ss),c=n.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Vt=new F,bl=new De;let eE=0;class Ms extends Is{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eE++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=NM,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=e!==void 0?vp(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)bl.fromBufferAttribute(this,n),bl.applyMatrix3(e),this.setXY(n,bl.x,bl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix3(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyMatrix4(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.applyNormalMatrix(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Vt.fromBufferAttribute(this,n),Vt.transformDirection(e),this.setXYZ(n,Vt.x,Vt.y,Vt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):kM(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):BM(e,this.array)}}class j_ extends Ms{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class X_ extends Ms{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class mt extends Ms{constructor(e,n,i){super(new Float32Array(e),n,i)}}const tE=new Zo,Ya=new F,pd=new F;class mu{constructor(e=new F,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):tE.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);const n=Ya.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ya,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(pd)),this.expandByPoint(Ya.copy(e.center).sub(pd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let nE=0;const Qn=new bt,md=new ln,Xs=new F,Gn=new Zo,$a=new Zo,tn=new F;class Tn extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nE++}),this.uuid=Jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(LM(e)?X_:j_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,i){return Qn.makeTranslation(e,n,i),this.applyMatrix4(Qn),this}scale(e,n,i){return Qn.makeScale(e,n,i),this.applyMatrix4(Qn),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Gn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mu);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Gn.min,$a.min),Gn.expandByPoint(tn),tn.addVectors(Gn.max,$a.max),Gn.expandByPoint(tn)):(Gn.expandByPoint($a.min),Gn.expandByPoint($a.max))}Gn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(tn));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)tn.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(e,c),tn.add(Xs)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ms(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new F,l[I]=new F;const h=new F,p=new F,d=new F,m=new De,_=new De,M=new De,v=new F,f=new F;function g(I,R,L){c[I]=c[R]=c[L]=1,h.fromBufferAttribute(i,I),p.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),m.fromBufferAttribute(s,I),_.fromBufferAttribute(s,R),M.fromBufferAttribute(s,L),p.sub(h),d.sub(h),_.sub(m),M.sub(m);const z=1/(_.x*M.y-M.x*_.y);isFinite(z)&&(v.copy(p).multiplyScalar(M.y).addScaledVector(d,-_.y).multiplyScalar(z),f.copy(d).multiplyScalar(_.x).addScaledVector(p,-M.x).multiplyScalar(z),o[I].add(v),o[R].add(v),o[L].add(v),l[I].add(f),l[R].add(f),l[L].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,R=y.length;I<R;++I){const L=y[I],z=L.start,D=L.count;for(let P=z,V=z+D;P<V;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const S=new F,A=new F,b=new F,x=new F;function E(I){b.fromBufferAttribute(r,I),x.copy(b);const R=o[I];S.copy(R),S.sub(b.multiplyScalar(b.dot(R))).normalize(),A.crossVectors(x,R);const z=A.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,z)}for(let I=0,R=i.count;I<R;++I)c[I]&&E(I);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Ms(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);const r=new F,s=new F,a=new F,o=new F,l=new F,c=new F,h=new F,p=new F;if(e)for(let d=0,m=e.count;d<m;d+=3){const _=e.getX(d+0),M=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),a.fromBufferAttribute(n,v),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,v),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,m=n.count;d<m;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),a.fromBufferAttribute(n,d+2),h.subVectors(a,s),p.subVectors(r,s),h.cross(p),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,p=o.normalized,d=new c.constructor(l.length*h);let m=0,_=0;for(let M=0,v=l.length;M<v;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*h;for(let f=0;f<h;f++)d[_++]=c[m++]}return new Ms(d,h,p)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Tn,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,p=c.length;h<p;h++){const d=c[h],m=e(d,i);l.push(m)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let p=0,d=c.length;p<d;p++){const m=c[p];h.push(m.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=e.morphAttributes;for(const c in s){const h=[],p=s[c];for(let d=0,m=p.length;d<m;d++)h.push(p[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gd=new F,iE=new F,rE=new We;class Rr{constructor(e=new F(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=gd.subVectors(i,n).cross(iE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(gd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||rE.getNormalMatrix(e),r=this.coplanarPoint(gd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let sE=0;class Ua extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sE++}),this.uuid=Jo(),this.name="",this.type="Material",this.blending=go,this.side=Cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=M_,this.blendDst=E_,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=TM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ju,this.stencilZFail=Ju,this.stencilZPass=Ju,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Ge(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Ge(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Rr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Yi=new F,vd=new F,Al=new F,Rl=new F;class Sp{constructor(e=new F,n=new F(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Yi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,n),Yi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){vd.copy(e).add(n).multiplyScalar(.5),Al.copy(n).sub(e).normalize(),Rl.copy(this.origin).sub(vd);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Al),o=Rl.dot(this.direction),l=-Rl.dot(Al),c=Rl.lengthSq(),h=Math.abs(1-a*a);let p,d,m,_;if(h>0)if(p=a*l-o,d=a*o-l,_=s*h,p>=0)if(d>=-_)if(d<=_){const M=1/h;p*=M,d*=M,m=p*(p+a*d+2*o)+d*(a*p+d+2*l)+c}else d=s,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d=-s,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;else d<=-_?(p=Math.max(0,-(-a*s+o)),d=p>0?-s:Math.min(Math.max(-s,-l),s),m=-p*p+d*(d+2*l)+c):d<=_?(p=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(p=Math.max(0,-(a*s+o)),d=p>0?s:Math.min(Math.max(-s,-l),s),m=-p*p+d*(d+2*l)+c);else d=a>0?-s:s,p=Math.max(0,-(a*d+o)),m=-p*p+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(vd).addScaledVector(Al,d),m}intersectSphere(e,n){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);const i=Yi.dot(this.direction),r=Yi.dot(Yi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-d.z)*p,l=(e.max.z-d.z)*p):(o=(e.max.z-d.z)*p,l=(e.min.z-d.z)*p),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=e.x-a.x,d=e.y-a.y,m=e.z-a.z,_=n.x-a.x,M=n.y-a.y,v=n.z-a.z,f=i.x-a.x,g=i.y-a.y,y=i.z-a.z,S=Math.abs(l),A=Math.abs(c),b=Math.abs(h);let x,E,I,R,L,z,D,P,V,J,k,B;if(S>=A&&S>=b?(I=l,z=p,V=_,B=f,l>=0?(x=c,E=h,R=d,L=m,D=M,P=v,J=g,k=y):(x=h,E=c,R=m,L=d,D=v,P=M,J=y,k=g)):A>=b?(I=c,z=d,V=M,B=g,c>=0?(x=h,E=l,R=m,L=p,D=v,P=_,J=y,k=f):(x=l,E=h,R=p,L=m,D=_,P=v,J=f,k=y)):(I=h,z=m,V=v,B=y,h>=0?(x=l,E=c,R=p,L=d,D=_,P=M,J=f,k=g):(x=c,E=l,R=d,L=p,D=M,P=_,J=g,k=f)),I===0)return null;const G=x/I,q=E/I,$=1/I,ue=R-G*z,Ie=L-q*z,ee=D-G*V,ae=P-q*V,xe=J-G*B,Ce=k-q*B,ge=xe*ae-Ce*ee,ze=ue*Ce-Ie*xe,_t=ee*Ie-ae*ue;if(r){if(ge<0||ze<0||_t<0)return null}else if((ge<0||ze<0||_t<0)&&(ge>0||ze>0||_t>0))return null;const Ue=ge+ze+_t;if(Ue===0)return null;const et=$*(ge*z+ze*V+_t*B);return(Ue>0?et<0:et>0)?null:this.at(et/Ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class la extends Ua{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kr,this.combine=w_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dg=new bt,as=new Sp,Cl=new mu,fg=new F,Pl=new F,Nl=new F,Ll=new F,_d=new F,Dl=new F,hg=new F,Il=new F;class Je extends ln{constructor(e=new Tn,n=new la){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Dl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],p=s[l];h!==0&&(_d.fromBufferAttribute(p,e),a?Dl.addScaledVector(_d,h):Dl.addScaledVector(_d.sub(n),h))}n.add(Dl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(Cl.containsPoint(as.origin)===!1&&(as.intersectSphere(Cl,fg)===null||as.origin.distanceToSquared(fg)>(e.far-e.near)**2))&&(dg.copy(s).invert(),as.copy(e.ray).applyMatrix4(dg),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,as)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,p=s.attributes.normal,d=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){const v=d[_],f=a[v.materialIndex],g=Math.max(v.start,m.start),y=Math.min(o.count,Math.min(v.start+v.count,m.start+m.count));for(let S=g,A=y;S<A;S+=3){const b=o.getX(S),x=o.getX(S+1),E=o.getX(S+2);r=Ul(this,f,e,i,c,h,p,b,x,E),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let v=_,f=M;v<f;v+=3){const g=o.getX(v),y=o.getX(v+1),S=o.getX(v+2);r=Ul(this,a,e,i,c,h,p,g,y,S),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=d.length;_<M;_++){const v=d[_],f=a[v.materialIndex],g=Math.max(v.start,m.start),y=Math.min(l.count,Math.min(v.start+v.count,m.start+m.count));for(let S=g,A=y;S<A;S+=3){const b=S,x=S+1,E=S+2;r=Ul(this,f,e,i,c,h,p,b,x,E),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let v=_,f=M;v<f;v+=3){const g=v,y=v+1,S=v+2;r=Ul(this,a,e,i,c,h,p,g,y,S),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function aE(t,e,n,i,r,s,a,o){let l;if(e.side===zn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Cs,o),l===null)return null;Il.copy(o),Il.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Il);return c<n.near||c>n.far?null:{distance:c,point:Il.clone(),object:t}}function Ul(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Pl),t.getVertexPosition(l,Nl),t.getVertexPosition(c,Ll);const h=aE(t,e,n,i,Pl,Nl,Ll,hg);if(h){const p=new F;ri.getBarycoord(hg,Pl,Nl,Ll,p),r&&(h.uv=ri.getInterpolatedAttribute(r,o,l,c,p,new De)),s&&(h.uv1=ri.getInterpolatedAttribute(s,o,l,c,p,new De)),a&&(h.normal=ri.getInterpolatedAttribute(a,o,l,c,p,new F),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new F,materialIndex:0};ri.getNormal(Pl,Nl,Ll,d.normal),h.face=d,h.barycoord=p}return h}class oE extends Pn{constructor(e=null,n=1,i=1,r,s,a,o,l,c=fn,h=fn,p,d){super(null,a,o,l,c,h,r,s,p,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const os=new mu,lE=new De(.5,.5),Fl=new F;class Go{constructor(e=new Rr,n=new Rr,i=new Rr,r=new Rr,s=new Rr,a=new Rr){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Si,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],p=s[5],d=s[6],m=s[7],_=s[8],M=s[9],v=s[10],f=s[11],g=s[12],y=s[13],S=s[14],A=s[15];if(r[0].setComponents(c-a,m-h,f-_,A-g).normalize(),r[1].setComponents(c+a,m+h,f+_,A+g).normalize(),r[2].setComponents(c+o,m+p,f+M,A+y).normalize(),r[3].setComponents(c-o,m-p,f-M,A-y).normalize(),i)r[4].setComponents(l,d,v,S).normalize(),r[5].setComponents(c-l,m-d,f-v,A-S).normalize();else if(r[4].setComponents(c-l,m-d,f-v,A-S).normalize(),n===Si)r[5].setComponents(c+l,m+d,f+v,A+S).normalize();else if(n===Ho)r[5].setComponents(l,d,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const n=lE.distanceTo(e.center);return os.radius=.7071067811865476+n,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Fl.x=r.normal.x>0?e.max.x:e.min.x,Fl.y=r.normal.y>0?e.max.y:e.min.y,Fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const pg=new bt;class Mp{constructor(){this.coordinateSystem=Si,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];pg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Go),i[r].setFromProjectionMatrix(pg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Go),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Mp().copy(this)}}class gu extends Ua{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const jc=new F,Xc=new F,mg=new bt,Ka=new Sp,Ol=new mu,xd=new F,gg=new F;class cE extends ln{constructor(e=new Tn,n=new gu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)jc.fromBufferAttribute(n,r-1),Xc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=jc.distanceTo(Xc);e.setAttribute("lineDistance",new mt(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(r),Ol.radius+=s,e.ray.intersectsSphere(Ol)===!1)return;mg.copy(r).invert(),Ka.copy(e.ray).applyMatrix4(mg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=m,v=_-1;M<v;M+=c){const f=h.getX(M),g=h.getX(M+1),y=kl(this,e,Ka,l,f,g,M);y&&n.push(y)}if(this.isLineLoop){const M=h.getX(_-1),v=h.getX(m),f=kl(this,e,Ka,l,M,v,_-1);f&&n.push(f)}}else{const m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let M=m,v=_-1;M<v;M+=c){const f=kl(this,e,Ka,l,M,M+1,M);f&&n.push(f)}if(this.isLineLoop){const M=kl(this,e,Ka,l,_-1,m,_-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function kl(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if(jc.fromBufferAttribute(o,r),Xc.fromBufferAttribute(o,s),n.distanceSqToSegment(jc,Xc,xd,gg)>i)return;xd.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(xd);if(!(c<e.near||c>e.far))return{distance:c,point:gg.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const vg=new F,_g=new F;class Ep extends cE{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)vg.fromBufferAttribute(n,r),_g.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+vg.distanceTo(_g);e.setAttribute("lineDistance",new mt(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class q_ extends Pn{constructor(e=[],n=Aa,i,r,s,a,o,l,c,h){super(e,n,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ca extends Pn{constructor(e,n,i=ki,r,s,a,o=fn,l=fn,c,h=$r,p=1){if(h!==$r&&h!==Fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:p};super(d,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _p(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Y_ extends Ca{constructor(e,n=ki,i=Aa,r,s,a=fn,o=fn,l,c=$r){const h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class $_ extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class an extends Tn{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],p=[];let d=0,m=0;_("z","y","x",-1,-1,i,n,e,a,s,0),_("z","y","x",1,-1,i,n,-e,a,s,1),_("x","z","y",1,1,e,i,n,r,a,2),_("x","z","y",1,-1,e,i,-n,r,a,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(p,2));function _(M,v,f,g,y,S,A,b,x,E,I){const R=S/x,L=A/E,z=S/2,D=A/2,P=b/2,V=x+1,J=E+1;let k=0,B=0;const G=new F;for(let q=0;q<J;q++){const $=q*L-D;for(let ue=0;ue<V;ue++){const Ie=ue*R-z;G[M]=Ie*g,G[v]=$*y,G[f]=P,c.push(G.x,G.y,G.z),G[M]=0,G[v]=0,G[f]=b>0?1:-1,h.push(G.x,G.y,G.z),p.push(ue/x),p.push(1-q/E),k+=1}}for(let q=0;q<E;q++)for(let $=0;$<x;$++){const ue=d+$+V*q,Ie=d+$+V*(q+1),ee=d+($+1)+V*(q+1),ae=d+($+1)+V*q;l.push(ue,Ie,ae),l.push(Ie,ee,ae),B+=6}o.addGroup(m,B,I),m+=B,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new an(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Es extends Tn{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],p=[],d=[],m=[];let _=0;const M=[],v=i/2;let f=0;g(),a===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(m,2));function g(){const S=new F,A=new F;let b=0;const x=(n-e)/i;for(let E=0;E<=s;E++){const I=[],R=E/s,L=R*(n-e)+e;for(let z=0;z<=r;z++){const D=z/r,P=D*l+o,V=Math.sin(P),J=Math.cos(P);A.x=L*V,A.y=-R*i+v,A.z=L*J,p.push(A.x,A.y,A.z),S.set(V,x,J).normalize(),d.push(S.x,S.y,S.z),m.push(D,1-R),I.push(_++)}M.push(I)}for(let E=0;E<r;E++)for(let I=0;I<s;I++){const R=M[I][E],L=M[I+1][E],z=M[I+1][E+1],D=M[I][E+1];(e>0||I!==0)&&(h.push(R,L,D),b+=3),(n>0||I!==s-1)&&(h.push(L,z,D),b+=3)}c.addGroup(f,b,0),f+=b}function y(S){const A=_,b=new De,x=new F;let E=0;const I=S===!0?e:n,R=S===!0?1:-1;for(let z=1;z<=r;z++)p.push(0,v*R,0),d.push(0,R,0),m.push(.5,.5),_++;const L=_;for(let z=0;z<=r;z++){const P=z/r*l+o,V=Math.cos(P),J=Math.sin(P);x.x=I*J,x.y=v*R,x.z=I*V,p.push(x.x,x.y,x.z),d.push(0,R,0),b.x=V*.5+.5,b.y=J*.5*R+.5,m.push(b.x,b.y),_++}for(let z=0;z<r;z++){const D=A+z,P=L+z;S===!0?h.push(P,P+1,D):h.push(P+1,P,D),E+=3}c.addGroup(f,E,S===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Es(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wp extends Tn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new mt(s,3)),this.setAttribute("normal",new mt(s.slice(),3)),this.setAttribute("uv",new mt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(g){const y=new F,S=new F,A=new F;for(let b=0;b<n.length;b+=3)m(n[b+0],y),m(n[b+1],S),m(n[b+2],A),l(y,S,A,g)}function l(g,y,S,A){const b=A+1,x=[];for(let E=0;E<=b;E++){x[E]=[];const I=g.clone().lerp(S,E/b),R=y.clone().lerp(S,E/b),L=b-E;for(let z=0;z<=L;z++)z===0&&E===b?x[E][z]=I:x[E][z]=I.clone().lerp(R,z/L)}for(let E=0;E<b;E++)for(let I=0;I<2*(b-E)-1;I++){const R=Math.floor(I/2);I%2===0?(d(x[E][R+1]),d(x[E+1][R]),d(x[E][R])):(d(x[E][R+1]),d(x[E+1][R+1]),d(x[E+1][R]))}}function c(g){const y=new F;for(let S=0;S<s.length;S+=3)y.x=s[S+0],y.y=s[S+1],y.z=s[S+2],y.normalize().multiplyScalar(g),s[S+0]=y.x,s[S+1]=y.y,s[S+2]=y.z}function h(){const g=new F;for(let y=0;y<s.length;y+=3){g.x=s[y+0],g.y=s[y+1],g.z=s[y+2];const S=v(g)/2/Math.PI+.5,A=f(g)/Math.PI+.5;a.push(S,1-A)}_(),p()}function p(){for(let g=0;g<a.length;g+=6){const y=a[g+0],S=a[g+2],A=a[g+4],b=Math.max(y,S,A),x=Math.min(y,S,A);b>.9&&x<.1&&(y<.2&&(a[g+0]+=1),S<.2&&(a[g+2]+=1),A<.2&&(a[g+4]+=1))}}function d(g){s.push(g.x,g.y,g.z)}function m(g,y){const S=g*3;y.x=e[S+0],y.y=e[S+1],y.z=e[S+2]}function _(){const g=new F,y=new F,S=new F,A=new F,b=new De,x=new De,E=new De;for(let I=0,R=0;I<s.length;I+=9,R+=6){g.set(s[I+0],s[I+1],s[I+2]),y.set(s[I+3],s[I+4],s[I+5]),S.set(s[I+6],s[I+7],s[I+8]),b.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),E.set(a[R+4],a[R+5]),A.copy(g).add(y).add(S).divideScalar(3);const L=v(A);M(b,R+0,g,L),M(x,R+2,y,L),M(E,R+4,S,L)}}function M(g,y,S,A){A<0&&g.x===1&&(a[y]=g.x-1),S.x===0&&S.z===0&&(a[y]=A/2/Math.PI+.5)}function v(g){return Math.atan2(g.z,-g.x)}function f(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wp(e.vertices,e.indices,e.radius,e.detail)}}const Bl=new F,zl=new F,yd=new F,Hl=new ri;class K_ extends Tn{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const r=Math.pow(10,4),s=Math.cos(dc*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],p=new Array(3),d=new Map,m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:M,b:v,c:f}=Hl;if(M.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),Hl.getNormal(yd),p[0]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,p[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,p[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(p[0]===p[1]||p[1]===p[2]||p[2]===p[0]))for(let g=0;g<3;g++){const y=(g+1)%3,S=p[g],A=p[y],b=Hl[h[g]],x=Hl[h[y]],E=`${S}_${A}`,I=`${A}_${S}`,R=d.get(I);R?(yd.dot(R.normal)<=s&&(m.push(b.x,b.y,b.z),m.push(x.x,x.y,x.z)),d.set(I,null)):d.has(E)||d.set(E,{index0:c[g],index1:c[y],normal:yd.clone()})}}for(const _ of d.values())if(_){const{index0:M,index1:v}=_;Bl.fromBufferAttribute(o,M),zl.fromBufferAttribute(o,v),m.push(Bl.x,Bl.y,Bl.z),m.push(zl.x,zl.y,zl.z)}this.setAttribute("position",new mt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class hr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let a;n?a=n:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const h=i[r],d=i[r+1]-h,m=(a-h)/d;return(r+m)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=n||(a.isVector2?new De:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new F,r=[],s=[],a=[],o=new F,l=new bt;for(let m=0;m<=e;m++){const _=m/e;r[m]=this.getTangentAt(_,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const h=Math.abs(r[0].x),p=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Ze(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(r[m],s[m])}if(n===!0){let m=Math.acos(Ze(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],m*_)),a[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class J_ extends hr{constructor(e=0,n=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,n=new De){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*h-m*p+this.aX,c=d*p+m*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class uE extends J_{constructor(e,n,i,r,s,a){super(e,n,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Tp(){let t=0,e=0,n=0,i=0;function r(s,a,o,l){t=s,e=o,n=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,h,p){let d=(a-s)/c-(o-s)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+p)+(l-o)/p;d*=h,m*=h,r(a,o,d,m)},calc:function(s){const a=s*s,o=a*s;return t+e*s+n*a+i*o}}}const xg=new F,yg=new F,Sd=new Tp,Md=new Tp,Ed=new Tp;class fc extends hr{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new F){const i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,h;this.closed||o>0?c=r[(o-1)%s]:(yg.subVectors(r[0],r[1]).add(r[0]),c=yg);const p=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?h=r[(o+2)%s]:(xg.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=xg),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(p),m),M=Math.pow(p.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(h),m);M<1e-4&&(M=1),_<1e-4&&(_=M),v<1e-4&&(v=M),Sd.initNonuniformCatmullRom(c.x,p.x,d.x,h.x,_,M,v),Md.initNonuniformCatmullRom(c.y,p.y,d.y,h.y,_,M,v),Ed.initNonuniformCatmullRom(c.z,p.z,d.z,h.z,_,M,v)}else this.curveType==="catmullrom"&&(Sd.initCatmullRom(c.x,p.x,d.x,h.x,this.tension),Md.initCatmullRom(c.y,p.y,d.y,h.y,this.tension),Ed.initCatmullRom(c.z,p.z,d.z,h.z,this.tension));return i.set(Sd.calc(l),Md.calc(l),Ed.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sg(t,e,n,i,r){const s=(i-e)*.5,a=(r-n)*.5,o=t*t,l=t*o;return(2*n-2*i+s+a)*l+(-3*n+3*i-2*s-a)*o+s*t+n}function dE(t,e){const n=1-t;return n*n*e}function fE(t,e){return 2*(1-t)*t*e}function hE(t,e){return t*t*e}function vo(t,e,n,i){return dE(t,e)+fE(t,n)+hE(t,i)}function pE(t,e){const n=1-t;return n*n*n*e}function mE(t,e){const n=1-t;return 3*n*n*t*e}function gE(t,e){return 3*(1-t)*t*t*e}function vE(t,e){return t*t*t*e}function _o(t,e,n,i,r){return pE(t,e)+mE(t,n)+gE(t,i)+vE(t,r)}class _E extends hr{constructor(e=new De,n=new De,i=new De,r=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new De){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(_o(e,r.x,s.x,a.x,o.x),_o(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class xE extends hr{constructor(e=new F,n=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new F){const i=n,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(_o(e,r.x,s.x,a.x,o.x),_o(e,r.y,s.y,a.y,o.y),_o(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yE extends hr{constructor(e=new De,n=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new De){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new De){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class SE extends hr{constructor(e=new F,n=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new F){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new F){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ME extends hr{constructor(e=new De,n=new De,i=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new De){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(vo(e,r.x,s.x,a.x),vo(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Z_ extends hr{constructor(e=new F,n=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new F){const i=n,r=this.v0,s=this.v1,a=this.v2;return i.set(vo(e,r.x,s.x,a.x),vo(e,r.y,s.y,a.y),vo(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class EE extends hr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new De){const i=n,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],h=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return i.set(Sg(o,l.x,c.x,h.x,p.x),Sg(o,l.y,c.y,h.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new De().fromArray(r))}return this}}var wE=Object.freeze({__proto__:null,ArcCurve:uE,CatmullRomCurve3:fc,CubicBezierCurve:_E,CubicBezierCurve3:xE,EllipseCurve:J_,LineCurve:yE,LineCurve3:SE,QuadraticBezierCurve:ME,QuadraticBezierCurve3:Z_,SplineCurve:EE});class Vo extends wp{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Vo(e.radius,e.detail)}}class Qo extends Tn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,p=e/o,d=n/l,m=[],_=[],M=[],v=[];for(let f=0;f<h;f++){const g=f*d-a;for(let y=0;y<c;y++){const S=y*p-s;_.push(S,-g,0),M.push(0,0,1),v.push(y/o),v.push(1-f/l)}}for(let f=0;f<l;f++)for(let g=0;g<o;g++){const y=g+c*f,S=g+c*(f+1),A=g+1+c*(f+1),b=g+1+c*f;m.push(y,S,b),m.push(S,A,b)}this.setIndex(m),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(M,3)),this.setAttribute("uv",new mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qo(e.width,e.height,e.widthSegments,e.heightSegments)}}class vu extends Tn{constructor(e=.5,n=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],h=[];let p=e;const d=(n-e)/r,m=new F,_=new De;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const f=s+v/i*a;m.x=p*Math.cos(f),m.y=p*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/n+1)/2,_.y=(m.y/n+1)/2,h.push(_.x,_.y)}p+=d}for(let M=0;M<r;M++){const v=M*(i+1);for(let f=0;f<i;f++){const g=f+v,y=g,S=g+i+1,A=g+i+2,b=g+1;o.push(y,S,b),o.push(S,A,b)}}this.setIndex(o),this.setAttribute("position",new mt(l,3)),this.setAttribute("normal",new mt(c,3)),this.setAttribute("uv",new mt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qc extends Tn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],p=new F,d=new F,m=[],_=[],M=[],v=[];for(let f=0;f<=i;f++){const g=[],y=f/i,S=a+y*o,A=e*Math.cos(S),b=Math.sqrt(e*e-A*A);let x=0;f===0&&a===0?x=.5/n:f===i&&l===Math.PI&&(x=-.5/n);for(let E=0;E<=n;E++){const I=E/n,R=r+I*s;p.x=-b*Math.cos(R),p.y=A,p.z=b*Math.sin(R),_.push(p.x,p.y,p.z),d.copy(p).normalize(),M.push(d.x,d.y,d.z),v.push(I+x,1-y),g.push(c++)}h.push(g)}for(let f=0;f<i;f++)for(let g=0;g<n;g++){const y=h[f][g+1],S=h[f][g],A=h[f+1][g],b=h[f+1][g+1];(f!==0||a>0)&&m.push(y,S,b),(f!==i-1||l<Math.PI)&&m.push(S,A,b)}this.setIndex(m),this.setAttribute("position",new mt(_,3)),this.setAttribute("normal",new mt(M,3)),this.setAttribute("uv",new mt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Wo extends Tn{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],h=[],p=[],d=new F,m=new F,_=new F;for(let M=0;M<=i;M++){const v=a+M/i*o;for(let f=0;f<=r;f++){const g=f/r*s;m.x=(e+n*Math.cos(v))*Math.cos(g),m.y=(e+n*Math.cos(v))*Math.sin(g),m.z=n*Math.sin(v),c.push(m.x,m.y,m.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),_.subVectors(m,d).normalize(),h.push(_.x,_.y,_.z),p.push(f/r),p.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const f=(r+1)*M+v-1,g=(r+1)*(M-1)+v-1,y=(r+1)*(M-1)+v,S=(r+1)*M+v;l.push(f,g,S),l.push(g,y,S)}this.setIndex(l),this.setAttribute("position",new mt(c,3)),this.setAttribute("normal",new mt(h,3)),this.setAttribute("uv",new mt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wo(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class xo extends Tn{constructor(e=new Z_(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(n,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new F,l=new F,c=new De;let h=new F;const p=[],d=[],m=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new mt(p,3)),this.setAttribute("normal",new mt(d,3)),this.setAttribute("uv",new mt(m,2));function M(){for(let y=0;y<n;y++)v(y);v(s===!1?n:0),g(),f()}function v(y){h=e.getPointAt(y/n,h);const S=a.normals[y],A=a.binormals[y];for(let b=0;b<=r;b++){const x=b/r*Math.PI*2,E=Math.sin(x),I=-Math.cos(x);l.x=I*S.x+E*A.x,l.y=I*S.y+E*A.y,l.z=I*S.z+E*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,p.push(o.x,o.y,o.z)}}function f(){for(let y=1;y<=n;y++)for(let S=1;S<=r;S++){const A=(r+1)*(y-1)+(S-1),b=(r+1)*y+(S-1),x=(r+1)*y+S,E=(r+1)*(y-1)+S;_.push(A,b,E),_.push(b,x,E)}}function g(){for(let y=0;y<=n;y++)for(let S=0;S<=r;S++)c.x=y/n,c.y=S/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new xo(new wE[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Pa(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Mg(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Mg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function An(t){const e={};for(let n=0;n<t.length;n++){const i=Pa(t[n]);for(const r in i)e[r]=i[r]}return e}function Mg(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function TE(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Q_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const bE={clone:Pa,merge:An};var AE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ns extends Ua{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AE,this.fragmentShader=RE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pa(e.uniforms),this.uniformsGroups=TE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(r.value);break;case"v2":this.uniforms[i].value=new De().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new It().fromArray(r.value);break;case"m3":this.uniforms[i].value=new We().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class CE extends Ns{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nn extends Ua{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class PE extends nn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new De(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ze(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ga('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ga('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class NE extends Ua{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=EM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class LE extends Ua{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ex extends ln{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class DE extends ex{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const wd=new bt,Eg=new F,wg=new F;class IE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Eg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Eg),wg.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(wg),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){wd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(wd,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ho||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(wd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Gl=new F,Vl=new Ia,Ri=new F;class tx extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Gl,Vl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Gl,Vl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gl,Vl,Ri.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new F,Tg=new De,bg=new De;class xi extends tx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ch*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ch*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,n){return this.getViewBounds(e,Tg,bg),n.subVectors(bg,Tg)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(dc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class nx extends tx{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class UE extends IE{constructor(){super(new nx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ag extends ex{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new UE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const qs=-90,Ys=1;class uh extends ln{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new xi(qs,Ys,e,n);r.layers=this.layers,this.add(r);const s=new xi(qs,Ys,e,n);s.layers=this.layers,this.add(s);const a=new xi(qs,Ys,e,n);a.layers=this.layers,this.add(a);const o=new xi(qs,Ys,e,n);o.layers=this.layers,this.add(o);const l=new xi(qs,Ys,e,n);l.layers=this.layers,this.add(l);const c=new xi(qs,Ys,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,p=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(p,d,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class FE extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Rg=new bt;class OE{constructor(e,n,i=0,r=1/0){this.ray=new Sp(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new xp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):pt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return Rg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Rg),this}intersectObject(e,n=!0,i=[]){return dh(e,this,i,n),i.sort(Cg),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)dh(e[r],this,i,n);return i.sort(Cg),i}}function Cg(t,e){return t.distance-e.distance}function dh(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let a=0,o=s.length;a<o;a++)dh(s[a],e,n,!0)}}class kE extends Ep{constructor(e=10,n=10,i=4473924,r=8947848){i=new Ye(i),r=new Ye(r);const s=n/2,a=e/n,o=e/2,l=[],c=[];for(let d=0,m=0,_=-o;d<=n;d++,_+=a){l.push(-o,0,_,o,0,_),l.push(_,0,-o,_,0,o);const M=d===s?i:r;M.toArray(c,m),m+=3,M.toArray(c,m),m+=3,M.toArray(c,m),m+=3,M.toArray(c,m),m+=3}const h=new Tn;h.setAttribute("position",new mt(l,3)),h.setAttribute("color",new mt(c,3));const p=new gu({vertexColors:!0,toneMapped:!1});super(h,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}}function Pg(t,e,n,i){const r=BE(i);switch(n){case F_:return t*e;case k_:return t*e/r.components*r.byteLength;case pp:return t*e/r.components*r.byteLength;case Ps:return t*e*2/r.components*r.byteLength;case mp:return t*e*2/r.components*r.byteLength;case O_:return t*e*3/r.components*r.byteLength;case Ii:return t*e*4/r.components*r.byteLength;case gp:return t*e*4/r.components*r.byteLength;case oc:case lc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case cc:case uc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Df:case Uf:return Math.max(t,16)*Math.max(e,8)/4;case Lf:case If:return Math.max(t,8)*Math.max(e,8)/2;case Ff:case Of:case Bf:case zf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case kf:case zc:case Hf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Gf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Vf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Wf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case jf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Xf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case qf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Yf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case $f:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Kf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Jf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Zf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Qf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case eh:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case th:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case nh:case ih:case rh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case sh:case ah:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Hc:case oh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function BE(t){switch(t){case jn:case L_:return{byteLength:1,components:1};case zo:case D_:case Bi:return{byteLength:2,components:1};case fp:case hp:return{byteLength:2,components:4};case ki:case dp:case Di:return{byteLength:4,components:1};case I_:case U_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cp}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ix(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function zE(t){const e=new WeakMap;function n(o,l){const c=o.array,h=o.usage,p=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=t.SHORT;else if(c instanceof Uint32Array)m=t.UNSIGNED_INT;else if(c instanceof Int32Array)m=t.INT;else if(c instanceof Int8Array)m=t.BYTE;else if(c instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){const h=l.array,p=l.updateRanges;if(t.bindBuffer(c,o),p.length===0)t.bufferSubData(c,0,h);else{p.sort((m,_)=>m.start-_.start);let d=0;for(let m=1;m<p.length;m++){const _=p[d],M=p[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++d,p[d]=M)}p.length=d+1;for(let m=0,_=p.length;m<_;m++){const M=p[m];t.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var HE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,GE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,VE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,YE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$E=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,KE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,JE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QE=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,e1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,t1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,o1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,l1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,c1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,u1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,d1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g1="gl_FragColor = linearToOutputTexel( gl_FragColor );",v1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,x1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,y1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,S1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,E1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,R1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,N1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,L1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,D1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,I1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,U1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,F1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,k1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,B1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,H1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,V1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,K1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,J1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ew=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nw=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,iw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,sw=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,aw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ow=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cw=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,uw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_w=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ew=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,ww=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Tw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,bw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Aw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Rw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Pw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Nw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Uw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ow=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,kw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Bw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const zw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ww=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Yw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,$w=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Kw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Qw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eT=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tT=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nT=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iT=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rT=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,sT=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aT=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,oT=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lT=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cT=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,uT=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,dT=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fT=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_T=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:HE,alphahash_pars_fragment:GE,alphamap_fragment:VE,alphamap_pars_fragment:WE,alphatest_fragment:jE,alphatest_pars_fragment:XE,aomap_fragment:qE,aomap_pars_fragment:YE,batching_pars_vertex:$E,batching_vertex:KE,begin_vertex:JE,beginnormal_vertex:ZE,bsdfs:QE,iridescence_fragment:e1,bumpmap_pars_fragment:t1,clipping_planes_fragment:n1,clipping_planes_pars_fragment:i1,clipping_planes_pars_vertex:r1,clipping_planes_vertex:s1,color_fragment:a1,color_pars_fragment:o1,color_pars_vertex:l1,color_vertex:c1,common:u1,defaultnormal_vertex:d1,displacementmap_pars_vertex:f1,displacementmap_vertex:h1,emissivemap_fragment:p1,emissivemap_pars_fragment:m1,colorspace_fragment:g1,colorspace_pars_fragment:v1,envmap_fragment:_1,envmap_common_pars_fragment:x1,envmap_pars_fragment:y1,envmap_pars_vertex:S1,envmap_physical_pars_fragment:L1,envmap_vertex:M1,fog_vertex:E1,fog_pars_vertex:w1,fog_fragment:T1,fog_pars_fragment:b1,gradientmap_pars_fragment:A1,lightmap_pars_fragment:R1,lights_lambert_fragment:C1,lights_lambert_pars_fragment:P1,lights_pars_begin:N1,lights_toon_fragment:D1,lights_toon_pars_fragment:I1,lights_phong_fragment:U1,lights_phong_pars_fragment:F1,lights_physical_fragment:O1,lights_physical_pars_fragment:k1,lights_fragment_begin:B1,lights_fragment_maps:z1,lights_fragment_end:H1,lightprobes_pars_fragment:G1,logdepthbuf_fragment:V1,logdepthbuf_pars_fragment:W1,logdepthbuf_pars_vertex:j1,logdepthbuf_vertex:X1,map_fragment:q1,map_pars_fragment:Y1,map_particle_fragment:$1,map_particle_pars_fragment:K1,metalnessmap_fragment:J1,metalnessmap_pars_fragment:Z1,morphinstance_vertex:Q1,morphcolor_vertex:ew,morphnormal_vertex:tw,morphtarget_pars_vertex:nw,morphtarget_vertex:iw,normal_fragment_begin:rw,normal_fragment_maps:sw,normal_pars_fragment:aw,normal_pars_vertex:ow,normal_vertex:lw,normalmap_pars_fragment:cw,clearcoat_normal_fragment_begin:uw,clearcoat_normal_fragment_maps:dw,clearcoat_pars_fragment:fw,iridescence_pars_fragment:hw,opaque_fragment:pw,packing:mw,premultiplied_alpha_fragment:gw,project_vertex:vw,dithering_fragment:_w,dithering_pars_fragment:xw,roughnessmap_fragment:yw,roughnessmap_pars_fragment:Sw,shadowmap_pars_fragment:Mw,shadowmap_pars_vertex:Ew,shadowmap_vertex:ww,shadowmask_pars_fragment:Tw,skinbase_vertex:bw,skinning_pars_vertex:Aw,skinning_vertex:Rw,skinnormal_vertex:Cw,specularmap_fragment:Pw,specularmap_pars_fragment:Nw,tonemapping_fragment:Lw,tonemapping_pars_fragment:Dw,transmission_fragment:Iw,transmission_pars_fragment:Uw,uv_pars_fragment:Fw,uv_pars_vertex:Ow,uv_vertex:kw,worldpos_vertex:Bw,background_vert:zw,background_frag:Hw,backgroundCube_vert:Gw,backgroundCube_frag:Vw,cube_vert:Ww,cube_frag:jw,depth_vert:Xw,depth_frag:qw,distance_vert:Yw,distance_frag:$w,equirect_vert:Kw,equirect_frag:Jw,linedashed_vert:Zw,linedashed_frag:Qw,meshbasic_vert:eT,meshbasic_frag:tT,meshlambert_vert:nT,meshlambert_frag:iT,meshmatcap_vert:rT,meshmatcap_frag:sT,meshnormal_vert:aT,meshnormal_frag:oT,meshphong_vert:lT,meshphong_frag:cT,meshphysical_vert:uT,meshphysical_frag:dT,meshtoon_vert:fT,meshtoon_frag:hT,points_vert:pT,points_frag:mT,shadow_vert:gT,shadow_frag:vT,sprite_vert:_T,sprite_frag:xT},Me={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ni={basic:{uniforms:An([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:An([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:An([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:An([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:An([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ye(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:An([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:An([Me.points,Me.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:An([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:An([Me.common,Me.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:An([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:An([Me.sprite,Me.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:An([Me.common,Me.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:An([Me.lights,Me.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ni.physical={uniforms:An([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Wl={r:0,b:0,g:0},yT=new bt,rx=new We;rx.set(-1,0,0,0,1,0,0,0,1);function ST(t,e,n,i,r,s){const a=new Ye(0);let o=r===!0?0:1,l,c,h=null,p=0,d=null;function m(g){let y=g.isScene===!0?g.background:null;if(y&&y.isTexture){const S=g.backgroundBlurriness>0;y=e.get(y,S)}return y}function _(g){let y=!1;const S=m(g);S===null?v(a,o):S&&S.isColor&&(v(S,1),y=!0);const A=t.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(g,y){const S=m(y);S&&S.isCubeTexture?(c===void 0&&(c=new Je(new an(1,1,1),new Ns({name:"BackgroundCubeMaterial",uniforms:Pa(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,b,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yT.makeRotationFromEuler(y.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rx),c.material.toneMapped=at.getTransfer(S.colorSpace)!==yt,(h!==S||p!==S.version||d!==t.toneMapping)&&(c.material.needsUpdate=!0,h=S,p=S.version,d=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new Je(new Qo(2,2),new Ns({name:"BackgroundMaterial",uniforms:Pa(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(S.colorSpace)!==yt,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||p!==S.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,h=S,p=S.version,d=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function v(g,y){g.getRGB(Wl,Q_(t)),n.buffers.color.setClear(Wl.r,Wl.g,Wl.b,y,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,y=1){a.set(g),o=y,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,v(a,o)},render:_,addToRenderList:M,dispose:f}}function MT(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(L,z,D,P,V){let J=!1;const k=p(L,P,D,z);s!==k&&(s=k,c(s.object)),J=m(L,P,D,V),J&&_(L,P,D,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,S(L,z,D,P),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return t.createVertexArray()}function c(L){return t.bindVertexArray(L)}function h(L){return t.deleteVertexArray(L)}function p(L,z,D,P){const V=P.wireframe===!0;let J=i[z.id];J===void 0&&(J={},i[z.id]=J);const k=L.isInstancedMesh===!0?L.id:0;let B=J[k];B===void 0&&(B={},J[k]=B);let G=B[D.id];G===void 0&&(G={},B[D.id]=G);let q=G[V];return q===void 0&&(q=d(l()),G[V]=q),q}function d(L){const z=[],D=[],P=[];for(let V=0;V<n;V++)z[V]=0,D[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:P,object:L,attributes:{},index:null}}function m(L,z,D,P){const V=s.attributes,J=z.attributes;let k=0;const B=D.getAttributes();for(const G in B)if(B[G].location>=0){const $=V[G];let ue=J[G];if(ue===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(ue=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(ue=L.instanceColor)),$===void 0||$.attribute!==ue||ue&&$.data!==ue.data)return!0;k++}return s.attributesNum!==k||s.index!==P}function _(L,z,D,P){const V={},J=z.attributes;let k=0;const B=D.getAttributes();for(const G in B)if(B[G].location>=0){let $=J[G];$===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&($=L.instanceColor));const ue={};ue.attribute=$,$&&$.data&&(ue.data=$.data),V[G]=ue,k++}s.attributes=V,s.attributesNum=k,s.index=P}function M(){const L=s.newAttributes;for(let z=0,D=L.length;z<D;z++)L[z]=0}function v(L){f(L,0)}function f(L,z){const D=s.newAttributes,P=s.enabledAttributes,V=s.attributeDivisors;D[L]=1,P[L]===0&&(t.enableVertexAttribArray(L),P[L]=1),V[L]!==z&&(t.vertexAttribDivisor(L,z),V[L]=z)}function g(){const L=s.newAttributes,z=s.enabledAttributes;for(let D=0,P=z.length;D<P;D++)z[D]!==L[D]&&(t.disableVertexAttribArray(D),z[D]=0)}function y(L,z,D,P,V,J,k){k===!0?t.vertexAttribIPointer(L,z,D,V,J):t.vertexAttribPointer(L,z,D,P,V,J)}function S(L,z,D,P){M();const V=P.attributes,J=D.getAttributes(),k=z.defaultAttributeValues;for(const B in J){const G=J[B];if(G.location>=0){let q=V[B];if(q===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(q=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(q=L.instanceColor)),q!==void 0){const $=q.normalized,ue=q.itemSize,Ie=e.get(q);if(Ie===void 0)continue;const ee=Ie.buffer,ae=Ie.type,xe=Ie.bytesPerElement,Ce=ae===t.INT||ae===t.UNSIGNED_INT||q.gpuType===dp;if(q.isInterleavedBufferAttribute){const ge=q.data,ze=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,_t=q.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let Ue=0;Ue<G.locationSize;Ue++)f(G.location+Ue,ge.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let Ue=0;Ue<G.locationSize;Ue++)v(G.location+Ue);t.bindBuffer(t.ARRAY_BUFFER,ee);for(let Ue=0;Ue<G.locationSize;Ue++)y(G.location+Ue,ue/G.locationSize,ae,$,ze*xe,(_t+ue/G.locationSize*Ue)*xe,Ce)}else{if(q.isInstancedBufferAttribute){for(let ge=0;ge<G.locationSize;ge++)f(G.location+ge,q.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ge=0;ge<G.locationSize;ge++)v(G.location+ge);t.bindBuffer(t.ARRAY_BUFFER,ee);for(let ge=0;ge<G.locationSize;ge++)y(G.location+ge,ue/G.locationSize,ae,$,ue*xe,ue/G.locationSize*ge*xe,Ce)}}else if(k!==void 0){const $=k[B];if($!==void 0)switch($.length){case 2:t.vertexAttrib2fv(G.location,$);break;case 3:t.vertexAttrib3fv(G.location,$);break;case 4:t.vertexAttrib4fv(G.location,$);break;default:t.vertexAttrib1fv(G.location,$)}}}}g()}function A(){I();for(const L in i){const z=i[L];for(const D in z){const P=z[D];for(const V in P){const J=P[V];for(const k in J)h(J[k].object),delete J[k];delete P[V]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;const z=i[L.id];for(const D in z){const P=z[D];for(const V in P){const J=P[V];for(const k in J)h(J[k].object),delete J[k];delete P[V]}}delete i[L.id]}function x(L){for(const z in i){const D=i[z];for(const P in D){const V=D[P];if(V[L.id]===void 0)continue;const J=V[L.id];for(const k in J)h(J[k].object),delete J[k];delete V[L.id]}}}function E(L){for(const z in i){const D=i[z],P=L.isInstancedMesh===!0?L.id:0,V=D[P];if(V!==void 0){for(const J in V){const k=V[J];for(const B in k)h(k[B].object),delete k[B];delete V[J]}delete D[P],Object.keys(D).length===0&&delete i[z]}}}function I(){R(),a=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:M,enableAttribute:v,disableUnusedAttributes:g}}function ET(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let m=0;m<h;m++)d+=c[m];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function wT(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Ii&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const E=x===Bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==jn&&x!==Di&&!E&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(Ge("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),S=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),A=t.getParameter(t.MAX_SAMPLES),b=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:v,maxAttributes:f,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:S,maxSamples:A,samples:b}}function TT(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Rr,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,d){const m=p.length!==0||d||i!==0||r;return r=d,i=p.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,d){n=h(p,d,0)},this.setState=function(p,d,m){const _=p.clippingPlanes,M=p.clipIntersection,v=p.clipShadows,f=t.get(p);if(!r||_===null||_.length===0||s&&!v)s?h(null):c();else{const g=s?0:i,y=g*4;let S=f.clippingState||null;l.value=S,S=h(_,d,y,m);for(let A=0;A!==y;++A)S[A]=n[A];f.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(p,d,m,_){const M=p!==null?p.length:0;let v=null;if(M!==0){if(v=l.value,_!==!0||v===null){const f=m+M*4,g=d.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<f)&&(v=new Float32Array(f));for(let y=0,S=m;y!==M;++y,S+=4)a.copy(p[y]).applyMatrix4(g,o),a.normal.toArray(v,S),v[S+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class bp extends Oi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new q_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new an(5,5,5),s=new Ns({name:"CubemapFromEquirect",uniforms:Pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:ma});s.uniforms.tEquirect.value=n;const a=new Je(r,s),o=n.minFilter;return n.minFilter===Ur&&(n.minFilter=Fn),new uh(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const Ng=256,bT=3,AT=20,sx=256,ax=16,RT=3,CT=new F,PT=new Ye;class Yc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new uh(1,10,null),this._boxMesh=new Je(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=CT}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,d=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(PT));const v=new uh(i,r,h);return v.position.copy(o),v.update(l,e),l.autoClear=p,l.autoClearColor=d,l.autoClearDepth=m,l.autoClearStencil=_,e.background=M,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ig(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(Ng,OM(e))}_fromTexture(e,n){e.mapping===Aa||e.mapping===Bo?this._setSize(e.image.length===0?Ng:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=Lg(e,!1,!1),i=Math.log2(e)-bT;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Aa||e.mapping===Bo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ig()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=NT(),this._integrationMaterial=LT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/ax);for(let a=0;a<=i;a++){const o=Yc.lodToRoughness(a,i);if(a>i-RT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(sx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=DT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Lg(t,e,n){return new bp(t,{minFilter:Ur,generateMipmaps:e,type:Bi,colorSpace:Gc,depthBuffer:n})}function el(t,e,n){return new Ns({name:t,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:n,side:zn,blending:ma,depthTest:!1,depthWrite:!1})}function NT(){return el("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function LT(){return el("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ax}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function DT(){return el("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${AT}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Dg(){return el("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ig(){return el("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function IT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,m=!1){return d==null?null:m?a(d):s(d)}function s(d){if(d&&d.isTexture){const m=d.mapping;if(m===Yu||m===$u)if(e.has(d)){const _=e.get(d).texture;return o(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const M=new bp(_.height);return M.fromEquirectangularTexture(t,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const m=d.mapping,_=m===Yu||m===$u,M=m===Aa||m===Bo;if(_||M){let v=n.get(d);const f=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Yc(t)),v=_?i.fromEquirectangular(d,v):i.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),v.texture;if(v!==void 0)return v.texture;{const g=d.image;return _&&g&&g.height>0||M&&g&&l(g)?(i===null&&(i=new Yc(t)),v=_?i.fromEquirectangular(d):i.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,n.set(d,v),d.addEventListener("dispose",h),v.texture):null}}}return d}function o(d,m){return m===Yu?d.mapping=Aa:m===$u&&(d.mapping=Bo),d}function l(d){let m=0;const _=6;for(let M=0;M<_;M++)d[M]!==void 0&&m++;return m===_}function c(d){const m=d.target;m.removeEventListener("dispose",c);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function h(d){const m=d.target;m.removeEventListener("dispose",h);const _=n.get(m);_!==void 0&&(n.delete(m),_.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function UT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&ga("WebGLRenderer: "+i+" extension not supported."),r}}}function FT(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(_=>delete r[_]);function o(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const v in _.attributes)e.remove(_.attributes[v]);_.removeEventListener("dispose",o),delete r[_.id],a.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function c(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),n.memory.geometries++),M}function h(_){const M=_.attributes;for(const v in M)e.update(M[v],t.ARRAY_BUFFER)}function p(_){const M=_.index,v=_.attributes.position;let f=0;if(v===void 0)return;const g=M!==null?M.array.length:v.array.length/3-1,y=v.count>=65535?X_:j_,S=new y(Math.ceil(g/3)*6,1),A=S.array;if(M!==null){const x=M.array;f=M.version;for(let E=0,I=0;E<g;E+=3){const R=x[E+0],L=x[E+1],z=x[E+2];A[I++]=R,A[I++]=L,A[I++]=L,A[I++]=z,A[I++]=z,A[I++]=R}}else{f=v.version;for(let x=0,E=0;x<g;x+=3){const I=x+0,R=x+1,L=x+2;A[E++]=I,A[E++]=R,A[E++]=R,A[E++]=L,A[E++]=L,A[E++]=I}}S.version=f;const b=s.get(_);b&&e.remove(b),s.set(_,S)}function d(_){const M=s.get(_);if(M){const v=_.index;v!==null&&M.version<v.version&&p(_)}else p(_);return s.get(_)}function m(){for(const _ in r){const M=r[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:m}}function OT(t,e,n){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,d){t.drawElements(i,d,s,p*a),n.update(d,i,1)}function c(p,d,m){m!==0&&(t.drawElementsInstanced(i,d,s,p*a,m),n.update(d,i,m))}function h(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,p,0,m);let M=0;for(let v=0;v<m;v++)M+=d[v];n.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:pt("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function BT(t,e,n){const i=new WeakMap,r=new It;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==p){let R=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",R)};var m=R;d!==void 0&&d.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;_===!0&&(S=1),M===!0&&(S=2),v===!0&&(S=3);let A=o.attributes.position.count*S,b=1;A>e.maxTextureSize&&(b=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);const x=new Float32Array(A*b*4*p),E=new V_(x,A,b,p);E.type=Di,E.needsUpdate=!0;const I=S*4;for(let L=0;L<p;L++){const z=f[L],D=g[L],P=y[L],V=A*b*4*L;for(let J=0;J<z.count;J++){const k=J*I;_===!0&&(r.fromBufferAttribute(z,J),x[V+k+0]=r.x,x[V+k+1]=r.y,x[V+k+2]=r.z,x[V+k+3]=0),M===!0&&(r.fromBufferAttribute(D,J),x[V+k+4]=r.x,x[V+k+5]=r.y,x[V+k+6]=r.z,x[V+k+7]=0),v===!0&&(r.fromBufferAttribute(P,J),x[V+k+8]=r.x,x[V+k+9]=r.y,x[V+k+10]=r.z,x[V+k+11]=P.itemSize===4?r.w:1)}}d={count:p,texture:E,size:new De(A,b)},i.set(o,d),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let _=0;for(let v=0;v<c.length;v++)_+=c[v];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",M),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function zT(t,e,n,i,r){let s=new WeakMap;function a(c){const h=r.render.frame,p=c.geometry,d=e.get(c,p);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return d}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}const HT={[T_]:"LINEAR_TONE_MAPPING",[b_]:"REINHARD_TONE_MAPPING",[A_]:"CINEON_TONE_MAPPING",[up]:"ACES_FILMIC_TONE_MAPPING",[C_]:"AGX_TONE_MAPPING",[P_]:"NEUTRAL_TONE_MAPPING",[R_]:"CUSTOM_TONE_MAPPING"};function GT(t,e,n,i,r,s){const a=new Oi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Tn;h.setAttribute("position",new mt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mt([0,2,0,0,2,0],2));const p=new CE({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Je(h,p),m=new nx(-1,1,1,-1,0,1);let _=null,M=null,v=!1,f,g=null,y=[],S=!1;this.setSize=function(A,b){a.setSize(A,b),o!==null&&o.setSize(A,b),l!==null&&l.setSize(A,b);for(let x=0;x<y.length;x++){const E=y[x];E.setSize&&E.setSize(A,b)}},this.setEffects=function(A){y=A,S=y.length>0&&y[0].isRenderPass===!0;const b=a.width,x=a.height;y.length>0&&o===null&&(o=new Oi(b,x,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),l=new Oi(b,x,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));const E=r===!0&&y.some(I=>I.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Ca(b,x),s===!0&&(c.format=Fr,c.type=Ra)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let I=0;I<y.length;I++){const R=y[I];R.setSize&&R.setSize(b,x),E&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,b){if(v||A.toneMapping===sr&&y.length===0)return!1;if(g=b,b!==null){const x=b.width,E=b.height;(a.width!==x||a.height!==E)&&this.setSize(x,E)}return S===!1&&A.setRenderTarget(a),f=A.toneMapping,A.toneMapping=sr,!0},this.hasRenderPass=function(){return S},this.end=function(A,b){A.toneMapping=f,v=!0;let x=a,E=o;for(let I=0;I<y.length;I++){const R=y[I];R.enabled!==!1&&(R.render(A,E,x,b),R.needsSwap!==!1&&(x=E,E=E===o?l:o))}if(_!==A.outputColorSpace||M!==A.toneMapping){_=A.outputColorSpace,M=A.toneMapping,p.defines={},at.getTransfer(_)===yt&&(p.defines.SRGB_TRANSFER="");const I=HT[M];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=x.texture,A.setRenderTarget(g),A.render(d,m),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}const ox=new Pn,lx=new Ca(1,1),cx=new Y_(1),ux=new V_,dx=new jM,fx=new q_,Ug=[],Fg=[],Og=new Float32Array(16),kg=new Float32Array(9),Bg=new Float32Array(4);function Fa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Ug[r];if(s===void 0&&(s=new Float32Array(r),Ug[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Zt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function _u(t,e){let n=Fg[e];n===void 0&&(n=new Int32Array(e),Fg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function VT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function WT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Zt(n,e))return;t.uniform2fv(this.addr,e),Qt(n,e)}}function jT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Zt(n,e))return;t.uniform3fv(this.addr,e),Qt(n,e)}}function XT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Zt(n,e))return;t.uniform4fv(this.addr,e),Qt(n,e)}}function qT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Zt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qt(n,e)}else{if(Zt(n,i))return;Bg.set(i),t.uniformMatrix2fv(this.addr,!1,Bg),Qt(n,i)}}function YT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Zt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qt(n,e)}else{if(Zt(n,i))return;kg.set(i),t.uniformMatrix3fv(this.addr,!1,kg),Qt(n,i)}}function $T(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Zt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qt(n,e)}else{if(Zt(n,i))return;Og.set(i),t.uniformMatrix4fv(this.addr,!1,Og),Qt(n,i)}}function KT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function JT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Zt(n,e))return;t.uniform2iv(this.addr,e),Qt(n,e)}}function ZT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Zt(n,e))return;t.uniform3iv(this.addr,e),Qt(n,e)}}function QT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Zt(n,e))return;t.uniform4iv(this.addr,e),Qt(n,e)}}function eb(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function tb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Zt(n,e))return;t.uniform2uiv(this.addr,e),Qt(n,e)}}function nb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Zt(n,e))return;t.uniform3uiv(this.addr,e),Qt(n,e)}}function ib(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Zt(n,e))return;t.uniform4uiv(this.addr,e),Qt(n,e)}}function xu(t){return t.version===0&&(t.compareFunction=H_,t.needsUpdate=!0),t}function rb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=xu(lx):s=ox,n.setTexture2D(e||s,r)}function sb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||dx,r)}function ab(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=xu(cx):s=fx,n.setTextureCube(e||s,r)}function ob(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ux,r)}function lb(t){switch(t){case 5126:return VT;case 35664:return WT;case 35665:return jT;case 35666:return XT;case 35674:return qT;case 35675:return YT;case 35676:return $T;case 5124:case 35670:return KT;case 35667:case 35671:return JT;case 35668:case 35672:return ZT;case 35669:case 35673:return QT;case 5125:return eb;case 36294:return tb;case 36295:return nb;case 36296:return ib;case 35678:case 36198:case 36298:case 36306:case 35682:return rb;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return ob}}function cb(t,e){t.uniform1fv(this.addr,e)}function ub(t,e){const n=Fa(e,this.size,2);t.uniform2fv(this.addr,n)}function db(t,e){const n=Fa(e,this.size,3);t.uniform3fv(this.addr,n)}function fb(t,e){const n=Fa(e,this.size,4);t.uniform4fv(this.addr,n)}function hb(t,e){const n=Fa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function pb(t,e){const n=Fa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function mb(t,e){const n=Fa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function gb(t,e){t.uniform1iv(this.addr,e)}function vb(t,e){t.uniform2iv(this.addr,e)}function _b(t,e){t.uniform3iv(this.addr,e)}function xb(t,e){t.uniform4iv(this.addr,e)}function yb(t,e){t.uniform1uiv(this.addr,e)}function Sb(t,e){t.uniform2uiv(this.addr,e)}function Mb(t,e){t.uniform3uiv(this.addr,e)}function Eb(t,e){t.uniform4uiv(this.addr,e)}function wb(t,e,n){const i=this.cache,r=e.length,s=_u(n,r);Zt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=xu(lx):a=ox;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function Tb(t,e,n){const i=this.cache,r=e.length,s=_u(n,r);Zt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||dx,s[a])}function bb(t,e,n){const i=this.cache,r=e.length,s=_u(n,r);Zt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=xu(cx):a=fx;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function Ab(t,e,n){const i=this.cache,r=e.length,s=_u(n,r);Zt(i,s)||(t.uniform1iv(this.addr,s),Qt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||ux,s[a])}function Rb(t){switch(t){case 5126:return cb;case 35664:return ub;case 35665:return db;case 35666:return fb;case 35674:return hb;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return vb;case 35668:case 35672:return _b;case 35669:case 35673:return xb;case 5125:return yb;case 36294:return Sb;case 36295:return Mb;case 36296:return Eb;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Tb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return Ab}}class Cb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=lb(n.type)}}class Pb{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=Rb(n.type)}}class Nb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Td=/(\w+)(\])?(\[|\.)?/g;function zg(t,e){t.seq.push(e),t.map[e.id]=e}function Lb(t,e,n){const i=t.name,r=i.length;for(Td.lastIndex=0;;){const s=Td.exec(i),a=Td.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){zg(n,c===void 0?new Cb(o,t,e):new Pb(o,t,e));break}else{let p=n.map[o];p===void 0&&(p=new Nb(o),zg(n,p)),n=p}}}class hc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);Lb(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function Hg(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const Db=37297;let Ib=0;function Ub(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Gg=new We;function Fb(t){at._getMatrix(Gg,at.workingColorSpace,t);const e=`mat3( ${Gg.elements.map(n=>n.toFixed(4))} )`;switch(at.getTransfer(t)){case Vc:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Vg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+Ub(t.getShaderSource(e),o)}else return s}function Ob(t,e){const n=Fb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const kb={[T_]:"Linear",[b_]:"Reinhard",[A_]:"Cineon",[up]:"ACESFilmic",[C_]:"AgX",[P_]:"Neutral",[R_]:"Custom"};function Bb(t,e){const n=kb[e];return n===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const jl=new F;function zb(){at.getLuminanceCoefficients(jl);const t=jl.x.toFixed(4),e=jl.y.toFixed(4),n=jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hb(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ro).join(`
`)}function Gb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function Vb(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function ro(t){return t!==""}function Wg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(t){return t.replace(Wb,jb)}function jb(t,e){const n=$e[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fh(n)}const Xb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xg(t){return t.replace(Xb,qb)}function qb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function qg(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Yb={[ac]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function $b(t){return Yb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Kb={[Bo]:"ENVMAP_MODE_REFRACTION"};function Jb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":Kb[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Zb={[w_]:"ENVMAP_BLENDING_MULTIPLY",[yM]:"ENVMAP_BLENDING_MIX",[SM]:"ENVMAP_BLENDING_ADD"};function Qb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":Zb[t.combine]||"ENVMAP_BLENDING_NONE"}function eA(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=$b(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Jb(n),p=Qb(n),d=Hb(n),m=Gb(s),_=r.createProgram();let M,v,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ro).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ro).join(`
`),v.length>0&&(v+=`
`)):(M=[qg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ro).join(`
`),v=[qg(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==sr?"#define TONE_MAPPING":"",n.toneMapping!==sr?$e.tonemapping_pars_fragment:"",n.toneMapping!==sr?Bb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Ob("linearToOutputTexel",n.outputColorSpace),zb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ro).join(`
`)),a=fh(a),a=Wg(a,n),a=jg(a,n),o=fh(o),o=Wg(o,n),o=jg(o,n),a=Xg(a),o=Xg(o),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",n.glslVersion===Jm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Jm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const g=f+M+a,y=f+v+o,S=Hg(r,r.VERTEX_SHADER,g),A=Hg(r,r.FRAGMENT_SHADER,y);r.attachShader(_,S),r.attachShader(_,A),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function b(R){if(t.debug.checkShaderErrors){const L=r.getProgramInfoLog(_)||"",z=r.getShaderInfoLog(S)||"",D=r.getShaderInfoLog(A)||"",P=L.trim(),V=z.trim(),J=D.trim();let k=!0,B=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,S,A);else{const G=Vg(r,S,"vertex"),q=Vg(r,A,"fragment");pt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+G+`
`+q)}else P!==""?Ge("WebGLProgram: Program Info Log:",P):(V===""||J==="")&&(B=!1);B&&(R.diagnostics={runnable:k,programLog:P,vertexShader:{log:V,prefix:M},fragmentShader:{log:J,prefix:v}})}r.deleteShader(S),r.deleteShader(A),x=new hc(r,_),E=Vb(r,_)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(_,Db)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Ib++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=S,this.fragmentShader=A,this}let tA=0;class nA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new iA(e),n.set(e,i)),i}}class iA{constructor(e){this.id=tA++,this.code=e,this.usedTimes=0}}function rA(t){return t===Ps||t===zc||t===Hc}function sA(t,e,n,i,r,s){const a=new xp,o=new nA,l=new Set,c=[],h=new Map,p=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,E,I,R,L,z){const D=R.fog,P=L.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||V,J),B=d[x.type];let G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Ge("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));const q=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=q!==void 0?q.length:0;let ue=0;P.morphAttributes.position!==void 0&&(ue=1),P.morphAttributes.normal!==void 0&&(ue=2),P.morphAttributes.color!==void 0&&(ue=3);let Ie,ee,ae,xe;if(B){const Se=Ni[B];Ie=Se.vertexShader,ee=Se.fragmentShader}else{Ie=x.vertexShader,ee=x.fragmentShader;const Se=o.getVertexShaderStage(x),dt=o.getFragmentShaderStage(x);o.update(x,Se,dt),ae=Se.id,xe=dt.id}const Ce=t.getRenderTarget(),ge=t.state.buffers.depth.getReversed(),ze=L.isInstancedMesh===!0,_t=L.isBatchedMesh===!0,Ue=!!x.map,et=!!x.matcap,it=!!k,qe=it&&k.isPMREMTexture===!0,Ot=!!x.aoMap,rt=!!x.lightMap,Mt=!!x.bumpMap&&x.wireframe===!1,ot=!!x.normalMap,Xt=!!x.displacementMap,lt=!!x.emissiveMap,qt=!!x.metalnessMap,Nt=!!x.roughnessMap,cn=x.anisotropy>0,H=x.clearcoat>0,Yt=x.diffuseRoughness>0,ut=x.dispersion>0,xt=x.retroreflectivity>0,ve=x.iridescence>0,gt=x.sheen>0,Pe=x.transmission>0,Be=cn&&!!x.anisotropyMap,C=H&&!!x.clearcoatMap,w=H&&!!x.clearcoatNormalMap,W=H&&!!x.clearcoatRoughnessMap,O=Yt&&!!x.diffuseRoughnessMap,Y=ve&&!!x.iridescenceMap,ie=ve&&!!x.iridescenceThicknessMap,oe=gt&&!!x.sheenColorMap,te=gt&&!!x.sheenRoughnessMap,Q=!!x.specularMap,fe=!!x.specularColorMap,N=!!x.specularIntensityMap,ne=Pe&&!!x.transmissionMap,Z=Pe&&!!x.thicknessMap,me=!!x.gradientMap,ce=!!x.alphaMap,he=x.alphaTest>0,Ne=!!x.alphaHash,Xe=!!x.extensions;let se=sr;x.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(se=t.toneMapping);const Fe=qe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,je={shaderID:B,shaderType:x.type,shaderName:x.name,vertexShader:Ie,fragmentShader:ee,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:xe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:_t,batchingColor:_t&&L._colorsTexture!==null,instancing:ze,instancingColor:ze&&L.instanceColor!==null,instancingMorph:ze&&L.morphTexture!==null,outputColorSpace:Ce===null?t.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:et,envMap:it,envMapMode:it&&k.mapping,envMapPMREM:qe,envMapMaxLod:qe?Fe.length-1:null,envMapSize:qe?Fe[0].width:null,aoMap:Ot,lightMap:rt,bumpMap:Mt,normalMap:ot,displacementMap:Xt,emissiveMap:lt,normalMapObjectSpace:ot&&x.normalMapType===wM,normalMapTangentSpace:ot&&x.normalMapType===lh,packedNormalMap:ot&&x.normalMapType===lh&&rA(x.normalMap.format),metalnessMap:qt,roughnessMap:Nt,anisotropy:cn,anisotropyMap:Be,clearcoat:H,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:W,diffuseRoughness:Yt,diffuseRoughnessMap:O,dispersion:ut,retroreflection:xt,iridescence:ve,iridescenceMap:Y,iridescenceThicknessMap:ie,sheen:gt,sheenColorMap:oe,sheenRoughnessMap:te,specularMap:Q,specularColorMap:fe,specularIntensityMap:N,transmission:Pe,transmissionMap:ne,thicknessMap:Z,gradientMap:me,opaque:x.transparent===!1&&x.blending===go&&x.alphaToCoverage===!1,alphaMap:ce,alphaTest:he,alphaHash:Ne,combine:x.combine,mapUv:Ue&&m(x.map.channel),aoMapUv:Ot&&m(x.aoMap.channel),lightMapUv:rt&&m(x.lightMap.channel),bumpMapUv:Mt&&m(x.bumpMap.channel),normalMapUv:ot&&m(x.normalMap.channel),displacementMapUv:Xt&&m(x.displacementMap.channel),emissiveMapUv:lt&&m(x.emissiveMap.channel),metalnessMapUv:qt&&m(x.metalnessMap.channel),roughnessMapUv:Nt&&m(x.roughnessMap.channel),anisotropyMapUv:Be&&m(x.anisotropyMap.channel),clearcoatMapUv:C&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:O&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:oe&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&m(x.sheenRoughnessMap.channel),specularMapUv:Q&&m(x.specularMap.channel),specularColorMapUv:fe&&m(x.specularColorMap.channel),specularIntensityMapUv:N&&m(x.specularIntensityMap.channel),transmissionMapUv:ne&&m(x.transmissionMap.channel),thicknessMapUv:Z&&m(x.thicknessMap.channel),alphaMapUv:ce&&m(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ot||cn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Ue||ce),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ge,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ue,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:se,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&at.getTransfer(x.map.colorSpace)===yt,decodeVideoTextureEmissive:lt&&x.emissiveMap.isVideoTexture===!0&&at.getTransfer(x.emissiveMap.colorSpace)===yt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yi,flipSided:x.side===zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||_t)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function M(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)E.push(I),E.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(v(E,x),f(E,x),E.push(t.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function v(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function f(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function g(x){const E=d[x.type];let I;if(E){const R=Ni[E];I=bE.clone(R.uniforms)}else I=x.uniforms;return I}function y(x,E){let I=h.get(E);return I!==void 0?++I.usedTimes:(I=new eA(t,E,x,r),c.push(I),h.set(E,I)),I}function S(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:g,acquireProgram:y,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:b}}function aA(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function oA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Yg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function $g(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(d){let m=0;return d.isInstancedMesh&&(m+=2),d.isSkinnedMesh&&(m+=1),m}function o(d,m,_,M,v,f){let g=t[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:_,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:v,group:f},t[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=_,g.materialVariant=a(d),g.groupOrder=M,g.renderOrder=d.renderOrder,g.z=v,g.group=f),e++,g}function l(d,m,_,M,v,f,g){g.reversedDepth===!0&&(v=-v);const y=o(d,m,_,M,v,f);_.transmission>0?i.push(y):_.transparent===!0?r.push(y):n.push(y)}function c(d,m,_,M,v,f){const g=o(d,m,_,M,v,f);_.transmission>0?i.unshift(g):_.transparent===!0?r.unshift(g):n.unshift(g)}function h(d,m){n.length>1&&n.sort(d||oA),i.length>1&&i.sort(m||Yg),r.length>1&&r.sort(m||Yg)}function p(){for(let d=e,m=t.length;d<m;d++){const _=t[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:p,sort:h}}function lA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new $g,t.set(i,[a])):r>=s.length?(a=new $g,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function cA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new F,color:new Ye};break;case"SpotLight":n={position:new F,direction:new F,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new F,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":n={direction:new F,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":n={color:new Ye,position:new F,halfWidth:new F,halfHeight:new F};break}return t[e.id]=n,n}}}function uA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let dA=0;function fA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function hA(t){const e=new cA,n=uA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);const r=new F,s=new bt,a=new bt;function o(c){let h=0,p=0,d=0;for(let z=0;z<9;z++)i.probe[z].set(0,0,0);let m=0,_=0,M=0,v=0,f=0,g=0,y=0,S=0,A=0,b=0,x=0,E=0,I=0,R=0;c.sort(fA);for(let z=0,D=c.length;z<D;z++){const P=c[z],V=P.color,J=P.intensity,k=P.distance;let B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ps?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=V.r*J,p+=V.g*J,d+=V.b*J;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],J);R++}else if(P.isSunLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,$=n.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[_]=$,i.sunShadowMap[_]=B;const ue=q.getViewportCount();for(let Ie=0;Ie<ue;Ie++)i.sunShadowMatrix[M+Ie]=q.getMatrix(Ie),i.sunShadowCascade[M+Ie]=q._cascadeData[Ie];M+=ue,_++}i.sun[m]=G,m++}else if(P.isDirectionalLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,$=n.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.directionalShadow[v]=$,i.directionalShadowMap[v]=B,i.directionalShadowMatrix[v]=P.shadow.matrix,A++}i.directional[v]=G,v++}else if(P.isSpotLight){const G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(V).multiplyScalar(J),G.distance=k,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[g]=G;const q=P.shadow;if(P.map&&(i.spotLightMap[E]=P.map,E++,q.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[g]=q.matrix,P.castShadow){const $=n.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,i.spotShadow[g]=$,i.spotShadowMap[g]=B,x++}g++}else if(P.isRectAreaLight){const G=e.get(P);G.color.copy(V).multiplyScalar(J),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=G,y++}else if(P.isPointLight){const G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){const q=P.shadow,$=n.get(P);$.shadowIntensity=q.intensity,$.shadowBias=q.bias,$.shadowNormalBias=q.normalBias,$.shadowRadius=q.radius,$.shadowMapSize=q.mapSize,$.shadowCameraNear=q.camera.near,$.shadowCameraFar=q.camera.far,i.pointShadow[f]=$,i.pointShadowMap[f]=B,i.pointShadowMatrix[f]=P.shadow.matrix,b++}i.point[f]=G,f++}else if(P.isHemisphereLight){const G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(J),G.groundColor.copy(P.groundColor).multiplyScalar(J),i.hemi[S]=G,S++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=d;const L=i.hash;(L.sunLength!==m||L.directionalLength!==v||L.pointLength!==f||L.spotLength!==g||L.rectAreaLength!==y||L.hemiLength!==S||L.numSunShadows!==_||L.numDirectionalShadows!==A||L.numPointShadows!==b||L.numSpotShadows!==x||L.numSpotMaps!==E||L.numLightProbes!==R)&&(i.sun.length=m,i.directional.length=v,i.spot.length=g,i.rectArea.length=y,i.point.length=f,i.hemi.length=S,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+E-I,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,L.sunLength=m,L.directionalLength=v,L.pointLength=f,L.spotLength=g,L.rectAreaLength=y,L.hemiLength=S,L.numSunShadows=_,L.numDirectionalShadows=A,L.numPointShadows=b,L.numSpotShadows=x,L.numSpotMaps=E,L.numLightProbes=R,i.version=dA++)}function l(c,h){let p=0,d=0,m=0,_=0,M=0,v=0;const f=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){const S=c[g];if(S.isSunLight){const A=i.sun[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(f),p++}else if(S.isDirectionalLight){const A=i.directional[d];A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),d++}else if(S.isSpotLight){const A=i.spot[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(f),A.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(f),_++}else if(S.isRectAreaLight){const A=i.rectArea[M];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(f),a.identity(),s.copy(S.matrixWorld),s.premultiply(f),a.extractRotation(s),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const A=i.point[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(f),m++}else if(S.isHemisphereLight){const A=i.hemi[v];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(f),v++}}}return{setup:o,setupView:l,state:i}}function Kg(t){const e=new hA(t),n=[],i=[],r=[];function s(p){h.camera=p,n.length=0,i.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):n.push(p)}function o(p){i.push(p)}function l(){e.setup(n),r.sort((p,d)=>p.priority-d.priority||p.id-d.id)}function c(p){e.setupView(n,p)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function pA(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Kg(t),e.set(r,[o])):s>=a.length?(o=new Kg(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const mA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vA=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],_A=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Jg=new bt,Ja=new F,bd=new F;function xA(t,e,n){let i=new Go;const r=new De,s=new De,a=new It,o=new NE,l=new LE,c={},h=n.maxTextureSize,p={[Cs]:zn,[zn]:Cs,[yi]:yi},d=new Ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:mA,fragmentShader:gA}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const _=new Tn;_.setAttribute("position",new Ms(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Je(_,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let f=this.type;this.render=function(b,x,E){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;this.type===S_&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ac);const I=t.getRenderTarget(),R=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),z=t.state;z.setBlending(ma),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const D=f!==this.type;D&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(V=>V.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,V=b.length;P<V;P++){const J=b[P],k=J.shadow;if(k===void 0){Ge("WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const B=k.getFrameExtents();r.multiply(B),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/B.x),r.x=s.x*B.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/B.y),r.y=s.y*B.y,k.mapSize.y=s.y));const G=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||D===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===io){if(J.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Oi(r.x,r.y,{format:Ps,type:Bi,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),k.map.texture.name=J.name+".shadowMap",k.map.depthTexture=new Ca(r.x,r.y,Di),k.map.depthTexture.name=J.name+".shadowMapDepth",k.map.depthTexture.format=$r,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=fn,k.map.depthTexture.magFilter=fn}else J.isPointLight?(k.map=new bp(r.x),k.map.depthTexture=new Y_(r.x,ki)):(k.map=new Oi(r.x,r.y),k.map.depthTexture=new Ca(r.x,r.y,ki)),k.map.depthTexture.name=J.name+".shadowMap",k.map.depthTexture.format=$r,this.type===ac?(k.map.depthTexture.compareFunction=G?z_:B_,k.map.depthTexture.minFilter=Fn,k.map.depthTexture.magFilter=Fn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=fn,k.map.depthTexture.magFilter=fn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();J.isPointLight!==!0&&k.updateMatrices(J,E);const $=k.camera.layers.mask&4294967294?k.camera.layers:E.layers;for(let ue=0;ue<q;ue++){const Ie=k.getCamera(ue);if(J.isPointLight){const ee=k.camera,ae=k.matrix,xe=J.distance||ee.far;xe!==ee.far&&(ee.far=xe,ee.updateProjectionMatrix()),Ja.setFromMatrixPosition(J.matrixWorld),ee.position.copy(Ja),bd.copy(ee.position),bd.add(vA[ue]),ee.up.copy(_A[ue]),ee.lookAt(bd),ee.updateMatrixWorld(),ae.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Jg.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Jg,ee.coordinateSystem,ee.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,ue),t.clear();else{ue===0&&(t.setRenderTarget(k.map),t.clear());const ee=k.getViewport(ue);a.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),z.viewport(a)}i=k.getFrustum(ue),S(x,E,Ie,J,$,this.type)}k.isPointLightShadow!==!0&&this.type===io&&g(k,E),k.needsUpdate=!1}f=this.type,v.needsUpdate=!1,t.setRenderTarget(I,R,L)};function g(b,x){const E=e.update(M);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null?b.mapPass=new Oi(r.x,r.y,{format:Ps,type:Bi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(x,null,E,d,M,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value.set(b.map.width,b.map.height),m.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(x,null,E,m,M,null)}function y(b,x,E,I){let R=null;const L=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=E.isPointLight===!0?l:o,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const z=R.uuid,D=x.uuid;let P=c[z];P===void 0&&(P={},c[z]=P);let V=P[D];V===void 0&&(V=R.clone(),P[D]=V,x.addEventListener("dispose",A)),R=V}if(R.visible=x.visible,R.wireframe=x.wireframe,I===io?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:p[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,E.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const z=t.properties.get(R);z.light=E}return R}function S(b,x,E,I,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===io)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const P=e.update(b),V=b.material;if(Array.isArray(V)){const J=P.groups;for(let k=0,B=J.length;k<B;k++){const G=J[k],q=V[G.materialIndex];if(q&&q.visible){const $=y(b,q,I,L);b.onBeforeShadow(t,b,x,E,P,$,G),t.renderBufferDirect(E,null,P,$,b,G),b.onAfterShadow(t,b,x,E,P,$,G)}}}else if(V.visible){const J=y(b,V,I,L);b.onBeforeShadow(t,b,x,E,P,J,null),t.renderBufferDirect(E,null,P,J,b,null),b.onAfterShadow(t,b,x,E,P,J,null)}}const D=b.children;for(let P=0,V=D.length;P<V;P++)S(D[P],x,E,I,R,L)}function A(b){b.target.removeEventListener("dispose",A);for(const E in c){const I=c[E],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function yA(t,e){function n(){let N=!1;const ne=new It;let Z=null;const me=new It(0,0,0,0);return{setMask:function(ce){Z!==ce&&!N&&(t.colorMask(ce,ce,ce,ce),Z=ce)},setLocked:function(ce){N=ce},setClear:function(ce,he,Ne,Xe,se){se===!0&&(ce*=Xe,he*=Xe,Ne*=Xe),ne.set(ce,he,Ne,Xe),me.equals(ne)===!1&&(t.clearColor(ce,he,Ne,Xe),me.copy(ne))},reset:function(){N=!1,Z=null,me.set(-1,0,0,0)}}}function i(){let N=!1,ne=!1,Z=null,me=null,ce=null;return{setReversed:function(he){if(ne!==he){const Ne=e.get("EXT_clip_control");he?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),ne=he;const Xe=ce;ce=null,this.setClear(Xe)}},getReversed:function(){return ne},setTest:function(he){he?ge(t.DEPTH_TEST):ze(t.DEPTH_TEST)},setMask:function(he){Z!==he&&!N&&(t.depthMask(he),Z=he)},setFunc:function(he){if(ne&&(he=UM[he]),me!==he){switch(he){case Ef:t.depthFunc(t.NEVER);break;case wf:t.depthFunc(t.ALWAYS);break;case Tf:t.depthFunc(t.LESS);break;case ko:t.depthFunc(t.LEQUAL);break;case bf:t.depthFunc(t.EQUAL);break;case Af:t.depthFunc(t.GEQUAL);break;case Rf:t.depthFunc(t.GREATER);break;case Cf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}me=he}},setLocked:function(he){N=he},setClear:function(he){ce!==he&&(ce=he,ne&&(he=1-he),t.clearDepth(he))},reset:function(){N=!1,Z=null,me=null,ce=null,ne=!1}}}function r(){let N=!1,ne=null,Z=null,me=null,ce=null,he=null,Ne=null,Xe=null,se=null;return{setTest:function(Fe){N||(Fe?ge(t.STENCIL_TEST):ze(t.STENCIL_TEST))},setMask:function(Fe){ne!==Fe&&!N&&(t.stencilMask(Fe),ne=Fe)},setFunc:function(Fe,je,Se){(Z!==Fe||me!==je||ce!==Se)&&(t.stencilFunc(Fe,je,Se),Z=Fe,me=je,ce=Se)},setOp:function(Fe,je,Se){(he!==Fe||Ne!==je||Xe!==Se)&&(t.stencilOp(Fe,je,Se),he=Fe,Ne=je,Xe=Se)},setLocked:function(Fe){N=Fe},setClear:function(Fe){se!==Fe&&(t.clearStencil(Fe),se=Fe)},reset:function(){N=!1,ne=null,Z=null,me=null,ce=null,he=null,Ne=null,Xe=null,se=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let h={},p={},d={},m=new WeakMap,_=[],M=null,v=!1,f=null,g=null,y=null,S=null,A=null,b=null,x=null,E=new Ye(0,0,0),I=0,R=!1,L=null,z=null,D=null,P=null,V=null;const J=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,B=0;const G=t.getParameter(t.VERSION);G.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=B>=1):G.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=B>=2);let q=null,$={};const ue=t.getParameter(t.SCISSOR_BOX),Ie=t.getParameter(t.VIEWPORT),ee=new It().fromArray(ue),ae=new It().fromArray(Ie);function xe(N,ne,Z,me){const ce=new Uint8Array(4),he=t.createTexture();t.bindTexture(N,he),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ne=0;Ne<Z;Ne++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(ne,0,t.RGBA,1,1,me,0,t.RGBA,t.UNSIGNED_BYTE,ce):t.texImage2D(ne+Ne,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ce);return he}const Ce={};Ce[t.TEXTURE_2D]=xe(t.TEXTURE_2D,t.TEXTURE_2D,1),Ce[t.TEXTURE_CUBE_MAP]=xe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[t.TEXTURE_2D_ARRAY]=xe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ce[t.TEXTURE_3D]=xe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(t.DEPTH_TEST),a.setFunc(ko),Mt(!1),ot(qm),ge(t.CULL_FACE),Ot(ma);function ge(N){h[N]!==!0&&(t.enable(N),h[N]=!0)}function ze(N){h[N]!==!1&&(t.disable(N),h[N]=!1)}function _t(N,ne){return d[N]!==ne?(t.bindFramebuffer(N,ne),d[N]=ne,N===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=ne),N===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=ne),!0):!1}function Ue(N,ne){let Z=_,me=!1;if(N){Z=m.get(ne),Z===void 0&&(Z=[],m.set(ne,Z));const ce=N.textures;if(Z.length!==ce.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let he=0,Ne=ce.length;he<Ne;he++)Z[he]=t.COLOR_ATTACHMENT0+he;Z.length=ce.length,me=!0}}else Z[0]!==t.BACK&&(Z[0]=t.BACK,me=!0);me&&t.drawBuffers(Z)}function et(N){return M!==N?(t.useProgram(N),M=N,!0):!1}const it={[$s]:t.FUNC_ADD,[iM]:t.FUNC_SUBTRACT,[rM]:t.FUNC_REVERSE_SUBTRACT};it[sM]=t.MIN,it[aM]=t.MAX;const qe={[oM]:t.ZERO,[lM]:t.ONE,[cM]:t.SRC_COLOR,[M_]:t.SRC_ALPHA,[mM]:t.SRC_ALPHA_SATURATE,[hM]:t.DST_COLOR,[dM]:t.DST_ALPHA,[uM]:t.ONE_MINUS_SRC_COLOR,[E_]:t.ONE_MINUS_SRC_ALPHA,[pM]:t.ONE_MINUS_DST_COLOR,[fM]:t.ONE_MINUS_DST_ALPHA,[gM]:t.CONSTANT_COLOR,[vM]:t.ONE_MINUS_CONSTANT_COLOR,[_M]:t.CONSTANT_ALPHA,[xM]:t.ONE_MINUS_CONSTANT_ALPHA};function Ot(N,ne,Z,me,ce,he,Ne,Xe,se,Fe){if(N===ma){v===!0&&(ze(t.BLEND),v=!1);return}if(v===!1&&(ge(t.BLEND),v=!0),N!==nM){if(N!==f||Fe!==R){if((g!==$s||A!==$s)&&(t.blendEquation(t.FUNC_ADD),g=$s,A=$s),Fe)switch(N){case go:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ym:t.blendFunc(t.ONE,t.ONE);break;case $m:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Km:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:pt("WebGLState: Invalid blending: ",N);break}else switch(N){case go:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ym:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case $m:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Km:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",N);break}y=null,S=null,b=null,x=null,E.set(0,0,0),I=0,f=N,R=Fe}return}ce=ce||ne,he=he||Z,Ne=Ne||me,(ne!==g||ce!==A)&&(t.blendEquationSeparate(it[ne],it[ce]),g=ne,A=ce),(Z!==y||me!==S||he!==b||Ne!==x)&&(t.blendFuncSeparate(qe[Z],qe[me],qe[he],qe[Ne]),y=Z,S=me,b=he,x=Ne),(Xe.equals(E)===!1||se!==I)&&(t.blendColor(Xe.r,Xe.g,Xe.b,se),E.copy(Xe),I=se),f=N,R=!1}function rt(N,ne){N.side===yi?ze(t.CULL_FACE):ge(t.CULL_FACE);let Z=N.side===zn;ne&&(Z=!Z),Mt(Z),N.blending===go&&N.transparent===!1?Ot(ma):Ot(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),s.setMask(N.colorWrite);const me=N.stencilWrite;o.setTest(me),me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ge(t.SAMPLE_ALPHA_TO_COVERAGE):ze(t.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(N){L!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),L=N)}function ot(N){N!==eM?(ge(t.CULL_FACE),N!==z&&(N===qm?t.cullFace(t.BACK):N===tM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ze(t.CULL_FACE),z=N}function Xt(N){N!==D&&(k&&t.lineWidth(N),D=N)}function lt(N,ne,Z){N?(ge(t.POLYGON_OFFSET_FILL),(P!==ne||V!==Z)&&(P=ne,V=Z,a.getReversed()&&(ne=-ne,Z=-Z),t.polygonOffset(ne,Z))):ze(t.POLYGON_OFFSET_FILL)}function qt(N){N?ge(t.SCISSOR_TEST):ze(t.SCISSOR_TEST)}function Nt(N){N===void 0&&(N=t.TEXTURE0+J-1),q!==N&&(t.activeTexture(N),q=N)}function cn(N,ne,Z){Z===void 0&&(q===null?Z=t.TEXTURE0+J-1:Z=q);let me=$[Z];me===void 0&&(me={type:void 0,texture:void 0},$[Z]=me),(me.type!==N||me.texture!==ne)&&(q!==Z&&(t.activeTexture(Z),q=Z),t.bindTexture(N,ne||Ce[N]),me.type=N,me.texture=ne)}function H(){const N=$[q];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Yt(){try{t.compressedTexImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function ut(){try{t.compressedTexImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function xt(){try{t.texSubImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function ve(){try{t.texSubImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function gt(){try{t.compressedTexSubImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function Pe(){try{t.compressedTexSubImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function Be(){try{t.texStorage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function C(){try{t.texStorage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function w(){try{t.texImage2D(...arguments)}catch(N){pt("WebGLState:",N)}}function W(){try{t.texImage3D(...arguments)}catch(N){pt("WebGLState:",N)}}function O(N){return p[N]!==void 0?p[N]:t.getParameter(N)}function Y(N,ne){p[N]!==ne&&(t.pixelStorei(N,ne),p[N]=ne)}function ie(N){ee.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),ee.copy(N))}function oe(N){ae.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function te(N,ne){let Z=c.get(ne);Z===void 0&&(Z=new WeakMap,c.set(ne,Z));let me=Z.get(N);me===void 0&&(me=t.getUniformBlockIndex(ne,N.name),t.uniformBlockBinding(ne,me,me),Z.set(N,me))}function Q(N,ne,Z){const ce=c.get(ne).get(N);l[ce]!==Z&&(t.bindBufferBase(t.UNIFORM_BUFFER,ce,Z),l[ce]=Z)}function fe(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},p={},q=null,$={},d={},l={},m=new WeakMap,_=[],M=null,v=!1,f=null,g=null,y=null,S=null,A=null,b=null,x=null,E=new Ye(0,0,0),I=0,R=!1,L=null,z=null,D=null,P=null,V=null,ee.set(0,0,t.canvas.width,t.canvas.height),ae.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ge,disable:ze,bindFramebuffer:_t,drawBuffers:Ue,useProgram:et,setBlending:Ot,setMaterial:rt,setFlipSided:Mt,setCullFace:ot,setLineWidth:Xt,setPolygonOffset:lt,setScissorTest:qt,activeTexture:Nt,bindTexture:cn,unbindTexture:H,compressedTexImage2D:Yt,compressedTexImage3D:ut,texImage2D:w,texImage3D:W,pixelStorei:Y,getParameter:O,updateUBOMapping:te,uniformBlockBinding:Q,texStorage2D:Be,texStorage3D:C,texSubImage2D:xt,texSubImage3D:ve,compressedTexSubImage2D:gt,compressedTexSubImage3D:Pe,scissor:ie,viewport:oe,reset:fe}}function SA(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,p=new Set;let d;const m=new WeakMap,_=new Set,M=new FinalizationRegistry(C=>_.delete(C));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,w){return v?new OffscreenCanvas(C,w):Wc("canvas")}function g(C,w,W){let O=1;const Y=Be(C);if((Y.width>W||Y.height>W)&&(O=W/Math.max(Y.width,Y.height)),O<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ie=Math.floor(O*Y.width),oe=Math.floor(O*Y.height);d===void 0&&(d=f(ie,oe));const te=w?f(ie,oe):d;return te.width=ie,te.height=oe,te.getContext("2d").drawImage(C,0,0,ie,oe),Ge("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+ie+"x"+oe+")."),te}else return"data"in C&&Ge("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),C;return C}function y(C){return C.generateMipmaps}function S(C){t.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?t.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function b(C,w,W,O,Y,ie=!1){if(C!==null){if(t[C]!==void 0)return t[C];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let oe;O&&(oe=e.get("EXT_texture_norm16"),oe||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let te=w;if(w===t.RED&&(W===t.FLOAT&&(te=t.R32F),W===t.HALF_FLOAT&&(te=t.R16F),W===t.UNSIGNED_BYTE&&(te=t.R8),W===t.UNSIGNED_SHORT&&oe&&(te=oe.R16_EXT),W===t.SHORT&&oe&&(te=oe.R16_SNORM_EXT)),w===t.RED_INTEGER&&(W===t.UNSIGNED_BYTE&&(te=t.R8UI),W===t.UNSIGNED_SHORT&&(te=t.R16UI),W===t.UNSIGNED_INT&&(te=t.R32UI),W===t.BYTE&&(te=t.R8I),W===t.SHORT&&(te=t.R16I),W===t.INT&&(te=t.R32I)),w===t.RG&&(W===t.FLOAT&&(te=t.RG32F),W===t.HALF_FLOAT&&(te=t.RG16F),W===t.UNSIGNED_BYTE&&(te=t.RG8),W===t.UNSIGNED_SHORT&&oe&&(te=oe.RG16_EXT),W===t.SHORT&&oe&&(te=oe.RG16_SNORM_EXT)),w===t.RG_INTEGER&&(W===t.UNSIGNED_BYTE&&(te=t.RG8UI),W===t.UNSIGNED_SHORT&&(te=t.RG16UI),W===t.UNSIGNED_INT&&(te=t.RG32UI),W===t.BYTE&&(te=t.RG8I),W===t.SHORT&&(te=t.RG16I),W===t.INT&&(te=t.RG32I)),w===t.RGB_INTEGER&&(W===t.UNSIGNED_BYTE&&(te=t.RGB8UI),W===t.UNSIGNED_SHORT&&(te=t.RGB16UI),W===t.UNSIGNED_INT&&(te=t.RGB32UI),W===t.BYTE&&(te=t.RGB8I),W===t.SHORT&&(te=t.RGB16I),W===t.INT&&(te=t.RGB32I)),w===t.RGBA_INTEGER&&(W===t.UNSIGNED_BYTE&&(te=t.RGBA8UI),W===t.UNSIGNED_SHORT&&(te=t.RGBA16UI),W===t.UNSIGNED_INT&&(te=t.RGBA32UI),W===t.BYTE&&(te=t.RGBA8I),W===t.SHORT&&(te=t.RGBA16I),W===t.INT&&(te=t.RGBA32I)),w===t.RGB&&(W===t.UNSIGNED_SHORT&&oe&&(te=oe.RGB16_EXT),W===t.SHORT&&oe&&(te=oe.RGB16_SNORM_EXT),W===t.UNSIGNED_INT_5_9_9_9_REV&&(te=t.RGB9_E5),W===t.UNSIGNED_INT_10F_11F_11F_REV&&(te=t.R11F_G11F_B10F)),w===t.RGBA){const Q=ie?Vc:at.getTransfer(Y);W===t.FLOAT&&(te=t.RGBA32F),W===t.HALF_FLOAT&&(te=t.RGBA16F),W===t.UNSIGNED_BYTE&&(te=Q===yt?t.SRGB8_ALPHA8:t.RGBA8),W===t.UNSIGNED_SHORT&&oe&&(te=oe.RGBA16_EXT),W===t.SHORT&&oe&&(te=oe.RGBA16_SNORM_EXT),W===t.UNSIGNED_SHORT_4_4_4_4&&(te=t.RGBA4),W===t.UNSIGNED_SHORT_5_5_5_1&&(te=t.RGB5_A1)}return(te===t.R16F||te===t.R32F||te===t.RG16F||te===t.RG32F||te===t.RGBA16F||te===t.RGBA32F)&&e.get("EXT_color_buffer_float"),te}function x(C,w){let W;return C?w===null||w===ki||w===Ra?W=t.DEPTH24_STENCIL8:w===Di?W=t.DEPTH32F_STENCIL8:w===zo&&(W=t.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ki||w===Ra?W=t.DEPTH_COMPONENT24:w===Di?W=t.DEPTH_COMPONENT32F:w===zo&&(W=t.DEPTH_COMPONENT16),W}function E(C,w){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==Fn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function I(C){const w=new WeakRef(C);i.get(C).__ref=w,_.add(w),M.register(C,w,w)}function R(C){const w=i.get(C).__ref;w!==void 0&&(_.delete(w),M.unregister(w))}function L(C){D(C.target)}function z(C){P(C.target)}function D(C){C.removeEventListener("dispose",L),R(C),J(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&p.delete(C)}function P(C){C.removeEventListener("dispose",z),R(C),B(C)}function V(){for(const C of _){const w=C.deref();w!==void 0&&(w.isRenderTarget===!0?P(w):D(w))}_.clear(),p.clear()}function J(C){const w=i.get(C);if(w.__webglInit===void 0)return;const W=C.source,O=m.get(W);if(O){const Y=O[w.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&k(C),Object.keys(O).length===0&&m.delete(W)}i.remove(C)}function k(C){const w=i.get(C);t.deleteTexture(w.__webglTexture);const W=C.source,O=m.get(W);delete O[w.__cacheKey],a.memory.textures--}function B(C){const w=i.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();const W=C.depthTexture;if(W&&W.renderTarget===C&&D(W),C.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(w.__webglFramebuffer[Y]))for(let ie=0;ie<w.__webglFramebuffer[Y].length;ie++)t.deleteFramebuffer(w.__webglFramebuffer[Y][ie]);else t.deleteFramebuffer(w.__webglFramebuffer[Y]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[Y])}else{if(Array.isArray(w.__webglFramebuffer))for(let Y=0;Y<w.__webglFramebuffer.length;Y++)t.deleteFramebuffer(w.__webglFramebuffer[Y]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Y=0;Y<w.__webglColorRenderbuffer.length;Y++)w.__webglColorRenderbuffer[Y]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[Y]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const O=C.textures;for(let Y=0,ie=O.length;Y<ie;Y++){const oe=i.get(O[Y]);oe.__webglTexture&&(t.deleteTexture(oe.__webglTexture),a.memory.textures--),i.remove(O[Y])}i.remove(C)}let G=0;function q(){G=0}function $(){return G}function ue(C){G=C}function Ie(){const C=G;return C>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,C}function ee(C){const w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function ae(C,w){const W=i.get(C);if(C.isVideoTexture&&gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&W.__version!==C.version){const O=C.image;if(O===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(W,C,w);return}}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+w)}function xe(C,w){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){rt(W,C,w);return}else C.isExternalTexture&&(W.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+w)}function Ce(C,w){const W=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){rt(W,C,w);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+w)}function ge(C,w){const W=i.get(C);if(C.version>0&&W.__version!==C.version){Mt(W,C,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+w)}const ze={[Pf]:t.REPEAT,[nr]:t.CLAMP_TO_EDGE,[Nf]:t.MIRRORED_REPEAT},_t={[fn]:t.NEAREST,[MM]:t.NEAREST_MIPMAP_NEAREST,[xl]:t.NEAREST_MIPMAP_LINEAR,[Fn]:t.LINEAR,[Ku]:t.LINEAR_MIPMAP_NEAREST,[Ur]:t.LINEAR_MIPMAP_LINEAR},Ue={[bM]:t.NEVER,[H_]:t.ALWAYS,[AM]:t.LESS,[B_]:t.LEQUAL,[RM]:t.EQUAL,[z_]:t.GEQUAL,[CM]:t.GREATER,[PM]:t.NOTEQUAL};function et(C,w){if(w.type===Di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Fn||w.magFilter===Ku||w.magFilter===xl||w.magFilter===Ur||w.minFilter===Fn||w.minFilter===Ku||w.minFilter===xl||w.minFilter===Ur)&&Ge("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(C,t.TEXTURE_WRAP_S,ze[w.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,ze[w.wrapT]),(C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)&&t.texParameteri(C,t.TEXTURE_WRAP_R,ze[w.wrapR]),t.texParameteri(C,t.TEXTURE_MAG_FILTER,_t[w.magFilter]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,_t[w.minFilter]),w.compareFunction&&(t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Ue[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==xl&&w.minFilter!==Ur||w.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function it(C,w){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",L),I(w));const O=w.source;let Y=m.get(O);Y===void 0&&(Y={},m.set(O,Y));const ie=ee(w);if(ie!==C.__cacheKey){Y[ie]===void 0&&(Y[ie]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,W=!0),Y[ie].usedTimes++;const oe=Y[C.__cacheKey];oe!==void 0&&(Y[C.__cacheKey].usedTimes--,oe.usedTimes===0&&k(w)),C.__cacheKey=ie,C.__webglTexture=Y[ie].texture}return W}function qe(C,w,W){return Math.floor(Math.floor(C/W)/w)}function Ot(C,w,W,O){const ie=C.updateRanges;if(ie.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,W,O,w.data);else{ie.sort((N,ne)=>N.start-ne.start);let oe=0;for(let N=1;N<ie.length;N++){const ne=ie[oe],Z=ie[N],me=ne.start+ne.count,ce=qe(Z.start,w.width,4),he=qe(ne.start,w.width,4);Z.start<=me+1&&ce===he&&qe(Z.start+Z.count-1,w.width,4)===ce?ne.count=Math.max(ne.count,Z.start+Z.count-ne.start):(++oe,ie[oe]=Z)}ie.length=oe+1;const te=n.getParameter(t.UNPACK_ROW_LENGTH),Q=n.getParameter(t.UNPACK_SKIP_PIXELS),fe=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let N=0,ne=ie.length;N<ne;N++){const Z=ie[N],me=Math.floor(Z.start/4),ce=Math.ceil(Z.count/4),he=me%w.width,Ne=Math.floor(me/w.width),Xe=ce,se=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,he),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ne),n.texSubImage2D(t.TEXTURE_2D,0,he,Ne,Xe,se,W,O,w.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,te),n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,fe)}}function rt(C,w,W){let O=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(O=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(O=t.TEXTURE_3D);const Y=it(C,w),ie=w.source;n.bindTexture(O,C.__webglTexture,t.TEXTURE0+W);const oe=i.get(ie);if(ie.version!==oe.__version||Y===!0){if(n.activeTexture(t.TEXTURE0+W),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const se=at.getPrimaries(at.workingColorSpace),Fe=w.colorSpace===Nr?null:at.getPrimaries(w.colorSpace),je=w.colorSpace===Nr||se===Fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let Q=g(w.image,!1,r.maxTextureSize);Q=Pe(w,Q);const fe=s.convert(w.format,w.colorSpace),N=s.convert(w.type);let ne=b(w.internalFormat,fe,N,w.normalized,w.colorSpace,w.isVideoTexture);et(O,w);let Z;const me=w.mipmaps,ce=w.isVideoTexture!==!0,he=oe.__version===void 0||Y===!0,Ne=ie.dataReady,Xe=E(w,Q);if(w.isDepthTexture)ne=x(w.format===Fr,w.type),he&&(ce?n.texStorage2D(t.TEXTURE_2D,1,ne,Q.width,Q.height):n.texImage2D(t.TEXTURE_2D,0,ne,Q.width,Q.height,0,fe,N,null));else if(w.isDataTexture)if(me.length>0){ce&&he&&n.texStorage2D(t.TEXTURE_2D,Xe,ne,me[0].width,me[0].height);for(let se=0,Fe=me.length;se<Fe;se++)Z=me[se],ce?Ne&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,N,Z.data):n.texImage2D(t.TEXTURE_2D,se,ne,Z.width,Z.height,0,fe,N,Z.data);w.generateMipmaps=!1}else ce?(he&&n.texStorage2D(t.TEXTURE_2D,Xe,ne,Q.width,Q.height),Ne&&Ot(w,Q,fe,N)):n.texImage2D(t.TEXTURE_2D,0,ne,Q.width,Q.height,0,fe,N,Q.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ce&&he&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Xe,ne,me[0].width,me[0].height,Q.depth);for(let se=0,Fe=me.length;se<Fe;se++)if(Z=me[se],w.format!==Ii)if(fe!==null)if(ce){if(Ne)if(w.layerUpdates.size>0){const je=Pg(Z.width,Z.height,w.format,w.type);for(const Se of w.layerUpdates){const dt=Z.data.subarray(Se*je/Z.data.BYTES_PER_ELEMENT,(Se+1)*je/Z.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,Se,Z.width,Z.height,1,fe,dt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,Q.depth,fe,Z.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,se,ne,Z.width,Z.height,Q.depth,0,Z.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ne&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,se,0,0,0,Z.width,Z.height,Q.depth,fe,N,Z.data):n.texImage3D(t.TEXTURE_2D_ARRAY,se,ne,Z.width,Z.height,Q.depth,0,fe,N,Z.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{ce&&he&&n.texStorage2D(t.TEXTURE_2D,Xe,ne,me[0].width,me[0].height);for(let se=0,Fe=me.length;se<Fe;se++)Z=me[se],w.format!==Ii?fe!==null?ce?Ne&&n.compressedTexSubImage2D(t.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,Z.data):n.compressedTexImage2D(t.TEXTURE_2D,se,ne,Z.width,Z.height,0,Z.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ne&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,Z.width,Z.height,fe,N,Z.data):n.texImage2D(t.TEXTURE_2D,se,ne,Z.width,Z.height,0,fe,N,Z.data)}else if(w.isDataArrayTexture)if(ce){if(he&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Xe,ne,Q.width,Q.height,Q.depth),Ne)if(w.layerUpdates.size>0){const se=Pg(Q.width,Q.height,w.format,w.type);for(const Fe of w.layerUpdates){const je=Q.data.subarray(Fe*se/Q.data.BYTES_PER_ELEMENT,(Fe+1)*se/Q.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Fe,Q.width,Q.height,1,fe,N,je)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,fe,N,Q.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,ne,Q.width,Q.height,Q.depth,0,fe,N,Q.data);else if(w.isData3DTexture)ce?(he&&n.texStorage3D(t.TEXTURE_3D,Xe,ne,Q.width,Q.height,Q.depth),Ne&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,fe,N,Q.data)):n.texImage3D(t.TEXTURE_3D,0,ne,Q.width,Q.height,Q.depth,0,fe,N,Q.data);else if(w.isFramebufferTexture){if(he)if(ce)n.texStorage2D(t.TEXTURE_2D,Xe,ne,Q.width,Q.height);else{let se=Q.width,Fe=Q.height;for(let je=0;je<Xe;je++)n.texImage2D(t.TEXTURE_2D,je,ne,se,Fe,0,fe,N,null),se>>=1,Fe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in t){const se=t.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),Q.parentNode!==se){se.appendChild(Q),p.add(w),se.onpaint=Fe=>{const je=Fe.changedElements;for(const Se of p)je.includes(Se.image)&&(Se.needsUpdate=!0)},se.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,Q);else{const je=t.RGBA,Se=t.RGBA,dt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,je,Se,dt,Q)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(me.length>0){if(ce&&he){const se=Be(me[0]);n.texStorage2D(t.TEXTURE_2D,Xe,ne,se.width,se.height)}for(let se=0,Fe=me.length;se<Fe;se++)Z=me[se],ce?Ne&&n.texSubImage2D(t.TEXTURE_2D,se,0,0,fe,N,Z):n.texImage2D(t.TEXTURE_2D,se,ne,fe,N,Z);w.generateMipmaps=!1}else if(ce){if(he){const se=Be(Q);n.texStorage2D(t.TEXTURE_2D,Xe,ne,se.width,se.height)}Ne&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,fe,N,Q)}else n.texImage2D(t.TEXTURE_2D,0,ne,fe,N,Q);y(w)&&w.mipmapsAutoUpdate===!0&&S(O),oe.__version=ie.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Mt(C,w,W){if(w.image.length!==6)return;const O=it(C,w),Y=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+W);const ie=i.get(Y);if(Y.version!==ie.__version||O===!0){n.activeTexture(t.TEXTURE0+W);const oe=at.getPrimaries(at.workingColorSpace),te=w.colorSpace===Nr?null:at.getPrimaries(w.colorSpace),Q=w.colorSpace===Nr||oe===te?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const fe=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,ne=[];for(let Se=0;Se<6;Se++)!fe&&!N?ne[Se]=g(w.image[Se],!0,r.maxCubemapSize):ne[Se]=N?w.image[Se].image:w.image[Se],ne[Se]=Pe(w,ne[Se]);const Z=ne[0],me=s.convert(w.format,w.colorSpace),ce=s.convert(w.type);let he=b(w.internalFormat,me,ce,w.normalized,w.colorSpace);const Ne=w.isVideoTexture!==!0,Xe=ie.__version===void 0||O===!0,se=Y.dataReady;let Fe=E(w,Z);et(t.TEXTURE_CUBE_MAP,w);let je;if(w.isDepthTexture){if(he=x(w.format===Fr,w.type),Xe)if(Ne)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,he,Z.width,Z.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,he,Z.width,Z.height,0,me,ce,null)}else if(fe){Ne&&Xe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Fe,he,Z.width,Z.height);for(let Se=0;Se<6;Se++){je=ne[Se].mipmaps;for(let dt=0;dt<je.length;dt++){const Bt=je[dt];w.format!==Ii?me!==null?Ne?se&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,Bt.width,Bt.height,me,Bt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,he,Bt.width,Bt.height,0,Bt.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,0,0,Bt.width,Bt.height,me,ce,Bt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt,he,Bt.width,Bt.height,0,me,ce,Bt.data)}}}else{if(je=w.mipmaps,Ne&&Xe){je.length>0&&Fe++;const Se=Be(ne[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Fe,he,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(N){Ne?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne[Se].width,ne[Se].height,me,ce,ne[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,he,ne[Se].width,ne[Se].height,0,me,ce,ne[Se].data);for(let dt=0;dt<je.length;dt++){const Ht=je[dt].image[Se].image;Ne?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,Ht.width,Ht.height,me,ce,Ht.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,he,Ht.width,Ht.height,0,me,ce,Ht.data)}}else{Ne?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me,ce,ne[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,he,me,ce,ne[Se]);for(let dt=0;dt<je.length;dt++){const Bt=je[dt];Ne?se&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,0,0,me,ce,Bt.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,dt+1,he,me,ce,Bt.image[Se])}}}y(w)&&w.mipmapsAutoUpdate===!0&&S(t.TEXTURE_CUBE_MAP),ie.__version=Y.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function ot(C,w,W,O,Y,ie){const oe=s.convert(W.format,W.colorSpace),te=s.convert(W.type),Q=b(W.internalFormat,oe,te,W.normalized,W.colorSpace),fe=i.get(w),N=i.get(W);if(N.__renderTarget=w,!fe.__hasExternalTextures){const ne=Math.max(1,w.width>>ie),Z=Math.max(1,w.height>>ie);Y===t.TEXTURE_3D||Y===t.TEXTURE_2D_ARRAY?n.texImage3D(Y,ie,Q,ne,Z,w.depth,0,oe,te,null):n.texImage2D(Y,ie,Q,ne,Z,0,oe,te,null)}n.bindFramebuffer(t.FRAMEBUFFER,C),ve(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,O,Y,N.__webglTexture,0,xt(w)):(Y===t.TEXTURE_2D||Y>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,O,Y,N.__webglTexture,ie),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Xt(C,w,W){if(t.bindRenderbuffer(t.RENDERBUFFER,C),w.depthBuffer){const O=w.depthTexture,Y=O&&O.isDepthTexture?O.type:null,ie=x(w.stencilBuffer,Y),oe=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ve(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xt(w),ie,w.width,w.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,xt(w),ie,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,ie,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,oe,t.RENDERBUFFER,C)}else{const O=w.textures;for(let Y=0;Y<O.length;Y++){const ie=O[Y],oe=s.convert(ie.format,ie.colorSpace),te=s.convert(ie.type),Q=b(ie.internalFormat,oe,te,ie.normalized,ie.colorSpace);ve(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,xt(w),Q,w.width,w.height):W?t.renderbufferStorageMultisample(t.RENDERBUFFER,xt(w),Q,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,Q,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function lt(C,w,W){const O=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Y=i.get(w.depthTexture);Y.__renderTarget=w;const ie=O?w.depthTexture.image[0]:w.depthTexture.image;(!Y.__webglTexture||ie.width!==w.width||ie.height!==w.height)&&(ie.width=w.width,ie.height=w.height,w.depthTexture.needsUpdate=!0),O?ge(w.depthTexture,0):ae(w.depthTexture,0);const oe=Y.__webglTexture,te=xt(w),Q=O?t.TEXTURE_CUBE_MAP_POSITIVE_X+W:t.TEXTURE_2D,fe=w.depthTexture.format===Fr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===$r)ve(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,Q,oe,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,fe,Q,oe,0);else if(w.depthTexture.format===Fr)ve(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,Q,oe,0,te):t.framebufferTexture2D(t.FRAMEBUFFER,fe,Q,oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(C){const w=i.get(C),W=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){const O=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),O){const Y=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,O.removeEventListener("dispose",Y)};O.addEventListener("dispose",Y),w.__depthDisposeCallback=Y}w.__boundDepthTexture=O}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(W)for(let O=0;O<6;O++)lt(w.__webglFramebuffer[O],C,O);else C.texture.mipmaps.length>0?lt(w.__webglFramebuffer[0],C,0):lt(w.__webglFramebuffer,C,0);else if(W){w.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[O]),w.__webglDepthbuffer[O]===void 0)w.__webglDepthbuffer[O]=t.createRenderbuffer(),Xt(w.__webglDepthbuffer[O],C,!1);else{const Y=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer[O];t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,Y,t.RENDERBUFFER,ie)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),Xt(w.__webglDepthbuffer,C,!1);else{const Y=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ie),t.framebufferRenderbuffer(t.FRAMEBUFFER,Y,t.RENDERBUFFER,ie)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Nt(C,w,W){const O=i.get(C);w!==void 0&&ot(O.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),W!==void 0&&qt(C)}function cn(C){const w=C.texture,W=i.get(C),O=i.get(w);C.addEventListener("dispose",z),I(C);const Y=C.textures,ie=C.isWebGLCubeRenderTarget===!0,oe=Y.length>1;if(oe||(O.__webglTexture===void 0&&(O.__webglTexture=t.createTexture()),O.__version=w.version,a.memory.textures++),ie){W.__webglFramebuffer=[];for(let te=0;te<6;te++)if(w.mipmaps.length>0){W.__webglFramebuffer[te]=[];for(let Q=0;Q<w.mipmaps.length;Q++)W.__webglFramebuffer[te][Q]=t.createFramebuffer()}else W.__webglFramebuffer[te]=t.createFramebuffer()}else{if(w.mipmaps.length>0){W.__webglFramebuffer=[];for(let te=0;te<w.mipmaps.length;te++)W.__webglFramebuffer[te]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(oe)for(let te=0,Q=Y.length;te<Q;te++){const fe=i.get(Y[te]);fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture(),a.memory.textures++)}if(C.samples>0&&ve(C)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let te=0;te<Y.length;te++){const Q=Y[te];W.__webglColorRenderbuffer[te]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[te]);const fe=s.convert(Q.format,Q.colorSpace),N=s.convert(Q.type),ne=b(Q.internalFormat,fe,N,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),Z=xt(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,Z,ne,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+te,t.RENDERBUFFER,W.__webglColorRenderbuffer[te])}t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=t.createRenderbuffer(),Xt(W.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ie){n.bindTexture(t.TEXTURE_CUBE_MAP,O.__webglTexture),et(t.TEXTURE_CUBE_MAP,w);for(let te=0;te<6;te++)if(w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)ot(W.__webglFramebuffer[te][Q],C,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+te,Q);else ot(W.__webglFramebuffer[te],C,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);y(w)?S(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(oe){for(let te=0,Q=Y.length;te<Q;te++){const fe=Y[te],N=i.get(fe);let ne=t.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ne,N.__webglTexture),et(ne,fe),ot(W.__webglFramebuffer,C,fe,t.COLOR_ATTACHMENT0+te,ne,0),y(fe)&&S(ne)}n.unbindTexture()}else{let te=t.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(te=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,O.__webglTexture),et(te,w),w.mipmaps.length>0)for(let Q=0;Q<w.mipmaps.length;Q++)ot(W.__webglFramebuffer[Q],C,w,t.COLOR_ATTACHMENT0,te,Q);else ot(W.__webglFramebuffer,C,w,t.COLOR_ATTACHMENT0,te,0);y(w)?S(te):w.mipmaps.length>0&&t.texParameteri(te,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&qt(C)}function H(C){const w=C.textures;for(let W=0,O=w.length;W<O;W++){const Y=w[W];if(y(Y)&&Y.mipmapsAutoUpdate===!0){const ie=A(C),oe=i.get(Y).__webglTexture;n.bindTexture(ie,oe),S(ie),n.unbindTexture()}}}const Yt=[];function ut(C){if(C.samples>0){if(ve(C)===!1){const w=C.textures,W=C.width,O=C.height;let Y=t.COLOR_BUFFER_BIT;const ie=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,oe=i.get(C),te=w.length>1;if(te)for(let fe=0;fe<w.length;fe++)n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let fe=0;fe<w.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Y|=t.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Y|=t.STENCIL_BUFFER_BIT)),te){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,oe.__webglColorRenderbuffer[fe]);const N=i.get(w[fe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,W,O,0,0,W,O,Y,t.NEAREST),l===!0&&(Yt.length=0,Yt.push(t.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Yt.push(ie),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Yt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),te)for(let fe=0;fe<w.length;fe++){n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,oe.__webglColorRenderbuffer[fe]);const N=i.get(w[fe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,oe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const w=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function xt(C){return Math.min(r.maxSamples,C.samples)}function ve(C){const w=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function gt(C){const w=a.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function Pe(C,w){const W=C.colorSpace,O=C.format,Y=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==Gc&&W!==Nr&&(at.getTransfer(W)===yt?(O!==Ii||Y!==jn)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",W)),w}function Be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Ie,this.resetTextureUnits=q,this.getTextureUnits=$,this.setTextureUnits=ue,this.setTexture2D=ae,this.setTexture2DArray=xe,this.setTexture3D=Ce,this.setTextureCube=ge,this.rebindTextures=Nt,this.setupRenderTarget=cn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=ve,this.dispose=V}function MA(t,e){function n(i,r=Nr){let s;const a=at.getTransfer(r);if(i===jn)return t.UNSIGNED_BYTE;if(i===fp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===hp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===I_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===U_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===L_)return t.BYTE;if(i===D_)return t.SHORT;if(i===zo)return t.UNSIGNED_SHORT;if(i===dp)return t.INT;if(i===ki)return t.UNSIGNED_INT;if(i===Di)return t.FLOAT;if(i===Bi)return t.HALF_FLOAT;if(i===F_)return t.ALPHA;if(i===O_)return t.RGB;if(i===Ii)return t.RGBA;if(i===$r)return t.DEPTH_COMPONENT;if(i===Fr)return t.DEPTH_STENCIL;if(i===k_)return t.RED;if(i===pp)return t.RED_INTEGER;if(i===Ps)return t.RG;if(i===mp)return t.RG_INTEGER;if(i===gp)return t.RGBA_INTEGER;if(i===oc||i===lc||i===cc||i===uc)if(a===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===uc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===uc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lf||i===Df||i===If||i===Uf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Lf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Df)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===If)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ff||i===Of||i===kf||i===Bf||i===zf||i===zc||i===Hf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ff||i===Of)return a===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===kf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bf)return s.COMPRESSED_R11_EAC;if(i===zf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===zc)return s.COMPRESSED_RG11_EAC;if(i===Hf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gf||i===Vf||i===Wf||i===jf||i===Xf||i===qf||i===Yf||i===$f||i===Kf||i===Jf||i===Zf||i===Qf||i===eh||i===th)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$f)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qf)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===th)return a===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===nh||i===ih||i===rh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===nh)return a===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sh||i===ah||i===Hc||i===oh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===sh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ah)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Hc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ra?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const EA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class TA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new $_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Ns({vertexShader:EA,fragmentShader:wA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Je(new Qo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class bA extends Is{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,d=null,m=null,_=null;const M=typeof XRWebGLBinding<"u",v=new TA,f={},g=n.getContextAttributes();let y=null,S=null;const A=[],b=[],x=new De;let E=null,I=null;const R=new xi;R.viewport=new It;const L=new xi;L.viewport=new It;const z=[R,L],D=new FE;let P=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ae=A[ee];return ae===void 0&&(ae=new rd,A[ee]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(ee){let ae=A[ee];return ae===void 0&&(ae=new rd,A[ee]=ae),ae.getGripSpace()},this.getHand=function(ee){let ae=A[ee];return ae===void 0&&(ae=new rd,A[ee]=ae),ae.getHandSpace()};function J(ee){const ae=b.indexOf(ee.inputSource);if(ae===-1)return;const xe=A[ae];xe!==void 0&&(xe.update(ee.inputSource,ee.frame,c||a),xe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function k(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",B);for(let ee=0;ee<A.length;ee++){const ae=b[ee];ae!==null&&(b[ee]=null,A[ee].disconnect(ae))}P=null,V=null,v.reset();for(const ee in f)delete f[ee];if(e.setRenderTarget(y),m=null,d=null,p=null,r=null,S=null,Ie.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),I!==null){const ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",k),r.addEventListener("inputsourceschange",B),g.xrCompatible!==!0&&await n.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,Ce=null,ge=null;g.depth&&(ge=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,xe=g.stencil?Fr:$r,Ce=g.stencil?Ra:ki);const ze={colorFormat:n.RGBA8,depthFormat:ge,scaleFactor:s};p=this.getBinding(),d=p.createProjectionLayer(ze),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Oi(d.textureWidth,d.textureHeight,{format:Ii,type:jn,depthTexture:new Ca(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const xe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,xe),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new Oi(m.framebufferWidth,m.framebufferHeight,{format:Ii,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ie.setContext(r),Ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function B(ee){for(let ae=0;ae<ee.removed.length;ae++){const xe=ee.removed[ae],Ce=b.indexOf(xe);Ce>=0&&(b[Ce]=null,A[Ce].disconnect(xe))}for(let ae=0;ae<ee.added.length;ae++){const xe=ee.added[ae];let Ce=b.indexOf(xe);if(Ce===-1){for(let ze=0;ze<A.length;ze++)if(ze>=b.length){b.push(xe),Ce=ze;break}else if(b[ze]===null){b[ze]=xe,Ce=ze;break}if(Ce===-1)break}const ge=A[Ce];ge&&ge.connect(xe)}}function G(ee,ae){ae===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ae.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;let ae=ee.near,xe=ee.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(xe=v.depthFar)),D.near=L.near=R.near=ae,D.far=L.far=R.far=xe,(P!==D.near||V!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),P=D.near,V=D.far),D.layers.mask=ee.layers.mask|6,R.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;const Ce=ee.parent,ge=D.cameras;G(D,Ce);for(let ze=0;ze<ge.length;ze++)G(ge[ze],Ce);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),q(ee,D,Ce)};function q(ee,ae,xe){xe===null?ee.matrix.copy(ae.matrixWorld):(ee.matrix.copy(xe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ae.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ae.projectionMatrix),ee.projectionMatrixInverse.copy(ae.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ch*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ee)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(D)},this.getCameraTexture=function(ee){return f[ee]};let $=null;function ue(ee,ae){if(h=ae.getViewerPose(c||a),_=ae,h!==null){const xe=h.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Ce=!1;xe.length!==D.cameras.length&&(D.cameras.length=0,Ce=!0);for(let Ue=0;Ue<xe.length;Ue++){const et=xe[Ue];let it=null;if(m!==null)it=m.getViewport(et);else{const Ot=p.getViewSubImage(d,et);it=Ot.viewport,Ue===0&&(e.setRenderTargetTextures(S,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(S))}let qe=z[Ue];qe===void 0&&(qe=new xi,qe.layers.enable(Ue),qe.viewport=new It,z[Ue]=qe),qe.matrix.fromArray(et.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(et.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(it.x,it.y,it.width,it.height),Ue===0&&(D.matrix.copy(qe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ce===!0&&D.cameras.push(qe)}const ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const Ue=p.getDepthInformation(xe[0]);Ue&&Ue.isValid&&Ue.texture&&v.init(Ue,r.renderState)}if(ge&&ge.includes("camera-access")&&M){e.state.unbindTexture(),p=i.getBinding();for(let Ue=0;Ue<xe.length;Ue++){const et=xe[Ue].camera;if(et){let it=f[et];it||(it=new $_,f[et]=it);const qe=p.getCameraImage(et);it.sourceTexture=qe}}}}for(let xe=0;xe<A.length;xe++){const Ce=b[xe],ge=A[xe];Ce!==null&&ge!==void 0&&ge.update(Ce,ae,c||a)}$&&$(ee,ae),ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ae}),_=null}const Ie=new ix;Ie.setAnimationLoop(ue),this.setAnimationLoop=function(ee){$=ee},this.dispose=function(){}}}const AA=new bt,hx=new We;hx.set(-1,0,0,0,1,0,0,0,1);function RA(t,e){function n(v,f){v.matrixAutoUpdate===!0&&v.updateMatrix(),f.value.copy(v.matrix)}function i(v,f){f.color.getRGB(v.fogColor.value,Q_(t)),f.isFog?(v.fogNear.value=f.near,v.fogFar.value=f.far):f.isFogExp2&&(v.fogDensity.value=f.density)}function r(v,f,g,y,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(v,f):f.isMeshLambertMaterial?(s(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(v,f),p(v,f)):f.isMeshPhongMaterial?(s(v,f),h(v,f),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(v,f),d(v,f),f.isMeshPhysicalMaterial&&m(v,f,S)):f.isMeshMatcapMaterial?(s(v,f),_(v,f)):f.isMeshDepthMaterial?s(v,f):f.isMeshDistanceMaterial?(s(v,f),M(v,f)):f.isMeshNormalMaterial?s(v,f):f.isLineBasicMaterial?(a(v,f),f.isLineDashedMaterial&&o(v,f)):f.isPointsMaterial?l(v,f,g,y):f.isSpriteMaterial?c(v,f):f.isShadowMaterial?(v.color.value.copy(f.color),v.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(v,f){v.opacity.value=f.opacity,f.color&&v.diffuse.value.copy(f.color),f.emissive&&v.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.bumpMap&&(v.bumpMap.value=f.bumpMap,n(f.bumpMap,v.bumpMapTransform),v.bumpScale.value=f.bumpScale,f.side===zn&&(v.bumpScale.value*=-1)),f.normalMap&&(v.normalMap.value=f.normalMap,n(f.normalMap,v.normalMapTransform),v.normalScale.value.copy(f.normalScale),f.side===zn&&v.normalScale.value.negate()),f.displacementMap&&(v.displacementMap.value=f.displacementMap,n(f.displacementMap,v.displacementMapTransform),v.displacementScale.value=f.displacementScale,v.displacementBias.value=f.displacementBias),f.emissiveMap&&(v.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,v.emissiveMapTransform)),f.specularMap&&(v.specularMap.value=f.specularMap,n(f.specularMap,v.specularMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest);const g=e.get(f),y=g.envMap,S=g.envMapRotation;y&&(v.envMap.value=y,v.envMapRotation.value.setFromMatrix4(AA.makeRotationFromEuler(S)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(hx),v.reflectivity.value=f.reflectivity,v.ior.value=f.ior,v.refractionRatio.value=f.refractionRatio),f.lightMap&&(v.lightMap.value=f.lightMap,v.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,v.lightMapTransform)),f.aoMap&&(v.aoMap.value=f.aoMap,v.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,v.aoMapTransform))}function a(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform))}function o(v,f){v.dashSize.value=f.dashSize,v.totalSize.value=f.dashSize+f.gapSize,v.scale.value=f.scale}function l(v,f,g,y){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.size.value=f.size*g,v.scale.value=y*.5,f.map&&(v.map.value=f.map,n(f.map,v.uvTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function c(v,f){v.diffuse.value.copy(f.color),v.opacity.value=f.opacity,v.rotation.value=f.rotation,f.map&&(v.map.value=f.map,n(f.map,v.mapTransform)),f.alphaMap&&(v.alphaMap.value=f.alphaMap,n(f.alphaMap,v.alphaMapTransform)),f.alphaTest>0&&(v.alphaTest.value=f.alphaTest)}function h(v,f){v.specular.value.copy(f.specular),v.shininess.value=Math.max(f.shininess,1e-4)}function p(v,f){f.gradientMap&&(v.gradientMap.value=f.gradientMap)}function d(v,f){v.metalness.value=f.metalness,f.metalnessMap&&(v.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,v.metalnessMapTransform)),v.roughness.value=f.roughness,f.roughnessMap&&(v.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,v.roughnessMapTransform)),f.envMap&&(v.envMapIntensity.value=f.envMapIntensity)}function m(v,f,g){v.ior.value=f.ior,f.diffuseRoughness>0&&(v.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),f.sheen>0&&(v.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),v.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(v.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,v.sheenColorMapTransform)),f.sheenRoughnessMap&&(v.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,v.sheenRoughnessMapTransform))),f.clearcoat>0&&(v.clearcoat.value=f.clearcoat,v.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(v.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,v.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(v.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zn&&v.clearcoatNormalScale.value.negate())),f.dispersion>0&&(v.dispersion.value=f.dispersion),f.retroreflectivity>0&&(v.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(v.iridescence.value=f.iridescence,v.iridescenceIOR.value=f.iridescenceIOR,v.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(v.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,v.iridescenceMapTransform)),f.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),f.transmission>0&&(v.transmission.value=f.transmission,v.transmissionSamplerMap.value=g.texture,v.transmissionSamplerSize.value.set(g.width,g.height),f.transmissionMap&&(v.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,v.transmissionMapTransform)),v.thickness.value=f.thickness,f.thicknessMap&&(v.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=f.attenuationDistance,v.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(v.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(v.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=f.specularIntensity,v.specularColor.value.copy(f.specularColor),f.specularColorMap&&(v.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,v.specularColorMapTransform)),f.specularIntensityMap&&(v.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,v.specularIntensityMapTransform))}function _(v,f){f.matcap&&(v.matcap.value=f.matcap)}function M(v,f){const g=e.get(f).light;v.referencePosition.value.setFromMatrixPosition(g.matrixWorld),v.nearDistance.value=g.shadow.camera.near,v.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function CA(t,e,n,i){let r={},s={};function a(g,y){const S=y.program;i.uniformBlockBinding(g,S,r[g.id])}function o(g,y){let S=r[g.id];S===void 0&&(_(g),S=l(g),r[g.id]=S,g.addEventListener("dispose",v));const A=y.program;i.updateUBOMapping(g,A);const b=e.render.frame;s[g.id]!==b&&(c(g),s[g.id]=b)}function l(g){const y=t.createBuffer(),S=g.__size,A=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,S,A),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function c(g){const y=r[g.id],S=g.uniforms,A=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let b=0,x=S.length;b<x;b++){const E=S[b];if(Array.isArray(E))for(let I=0,R=E.length;I<R;I++)h(E[I],b,I,A);else h(E,b,0,A)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(g,y,S,A){if(d(g,y,S,A)===!0){const b=g.__offset,x=g.value;if(Array.isArray(x)){let E=0;for(let I=0;I<x.length;I++){const R=x[I],L=M(R,!0);p(R,g.__data,E),E+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,b,g.__data)}}function p(g,y,S){typeof g=="number"||typeof g=="boolean"?y[S]=g:g.isMatrix3?(y[S]=g.elements[0],y[S+1]=g.elements[1],y[S+2]=g.elements[2],y[S+3]=0,y[S+4]=g.elements[3],y[S+5]=g.elements[4],y[S+6]=g.elements[5],y[S+7]=0,y[S+8]=g.elements[6],y[S+9]=g.elements[7],y[S+10]=g.elements[8],y[S+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-S),S):g.toArray(y,S)}function d(g,y,S,A){const b=g.value,x=y+"_"+S;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);const E=A[x];let I=!1;for(let R=0;R<b.length;R++)m(b[R],E,R)===!0&&(I=!0);return I}return m(b,A,x)}function m(g,y,S){if(y[S]===void 0)return typeof g=="number"||typeof g=="boolean"?y[S]=g:ArrayBuffer.isView(g)?y[S]=g.slice():y[S]=g.clone(),!0;{const A=y[S];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return y[S]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(A.equals(g)===!1)return A.copy(g),!0}}return!1}function _(g){const y=g.uniforms;let S=0;const A=16;for(let x=0,E=y.length;x<E;x++){const I=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,L=I.length;R<L;R++){const z=I[R],D=Array.isArray(z.value)?z.value:[z.value],P=Array.isArray(y[x])||Array.isArray(z.value);let V=S;for(let k=0,B=D.length;k<B;k++){const G=D[k],q=M(G,P),$=S%A,ue=$%q.boundary,Ie=$+ue;S+=ue,Ie!==0&&A-Ie<q.storage&&(S+=A-Ie),k===0&&(V=S),S+=q.storage}const J=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new J((S-V)/Float32Array.BYTES_PER_ELEMENT),z.__offset=V}}const b=S%A;return b>0&&(S+=A-b),g.__size=S,g.__cache={},this}function M(g,y){const S={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(S.boundary=4,S.storage=4):g.isVector2?(S.boundary=8,S.storage=8):g.isVector3||g.isColor?(S.boundary=16,S.storage=12):g.isVector4?(S.boundary=16,S.storage=16):g.isMatrix3?(S.boundary=16,S.storage=48):g.isMatrix4?(S.boundary=16,S.storage=64):g.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(S.boundary=16,S.storage=g.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function v(g){const y=g.target;y.removeEventListener("dispose",v),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function f(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:f}}const PA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ci=null;function NA(){return Ci===null&&(Ci=new oE(PA,16,16,Ps,Bi),Ci.name="DFG_LUT",Ci.minFilter=Fn,Ci.magFilter=Fn,Ci.wrapS=nr,Ci.wrapT=nr,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}class LA{constructor(e={}){const{canvas:n=DM(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:d=!1,outputBufferType:m=jn}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=a;const M=m,v=new Set([gp,mp,pp]),f=new Set([jn,ki,zo,Ra,fp,hp]),g=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let A=null,b=null;const x=[],E=[];let I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let L=!1,z=null,D=null,P=null,V=null;this._outputColorSpace=ei;let J=0,k=0,B=null,G=-1,q=null;const $=new It,ue=new It;let Ie=null;const ee=new Ye(0);let ae=0,xe=n.width,Ce=n.height,ge=1,ze=null,_t=null;const Ue=new It(0,0,xe,Ce),et=new It(0,0,xe,Ce);let it=!1;const qe=new Go,Ot=new Mp;let rt=!1,Mt=!1;const ot=new bt,Xt=new F,lt=new It,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Nt=!1;function cn(){return B===null?ge:1}let H=i;function Yt(T,U){return n.getContext(T,U)}let ut,xt,ve,gt,Pe,Be,C,w,W,O,Y,ie,oe,te,Q,fe,N,ne,Z,me,ce,he,Ne;try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${cp}`),n.addEventListener("webglcontextlost",Fe,!1),n.addEventListener("webglcontextrestored",je,!1),n.addEventListener("webglcontextcreationerror",Se,!1),H===null){const U="webgl2";if(H=Yt(U,T),H===null)throw Yt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(T){throw n.removeEventListener("webglcontextlost",Fe,!1),n.removeEventListener("webglcontextrestored",je,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),pt("WebGLRenderer: "+T.message),T}function Xe(){ut=new UT(H),ut.init(),ce=new MA(H,ut),xt=new wT(H,ut,e,ce),ve=new yA(H,ut),xt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),D=H.createFramebuffer(),P=H.createFramebuffer(),V=H.createFramebuffer(),gt=new kT(H),Pe=new aA,Be=new SA(H,ut,ve,Pe,xt,ce,gt),C=new IT(R),w=new zE(H),he=new MT(H,w),W=new FT(H,w,gt,he),O=new zT(H,W,w,he,gt),ne=new BT(H,xt,Be),Q=new TT(Pe),Y=new sA(R,C,ut,xt,he,Q),ie=new RA(R,Pe),oe=new lA,te=new pA(ut),N=new ST(R,C,ve,O,_,l),fe=new xA(R,O,xt),Ne=new CA(H,gt,xt,ve),Z=new ET(H,ut,gt),me=new OT(H,ut,gt),gt.programs=Y.programs,R.capabilities=xt,R.extensions=ut,R.properties=Pe,R.renderLists=oe,R.shadowMap=fe,R.state=ve,R.info=gt}M!==jn&&(I=new GT(M,n.width,n.height,o,r,s));const se=new bA(R,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const T=ut.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ut.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(T){T!==void 0&&(ge=T,this.setSize(xe,Ce,!1))},this.getSize=function(T){return T.set(xe,Ce)},this.setSize=function(T,U,K=!0){if(se.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=T,Ce=U,n.width=Math.floor(T*ge),n.height=Math.floor(U*ge),K===!0&&(n.style.width=T+"px",n.style.height=U+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(xe*ge,Ce*ge).floor()},this.setDrawingBufferSize=function(T,U,K){xe=T,Ce=U,ge=K,n.width=Math.floor(T*K),n.height=Math.floor(U*K),this.setViewport(0,0,T,U)},this.setEffects=function(T){if(M===jn){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let U=0;U<T.length;U++)if(T[U].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy($)},this.getViewport=function(T){return T.copy(Ue)},this.setViewport=function(T,U,K,j){T.isVector4?Ue.set(T.x,T.y,T.z,T.w):Ue.set(T,U,K,j),ve.viewport($.copy(Ue).multiplyScalar(cn()).round())},this.getScissor=function(T){return T.copy(et)},this.setScissor=function(T,U,K,j){T.isVector4?et.set(T.x,T.y,T.z,T.w):et.set(T,U,K,j),ve.scissor(ue.copy(et).multiplyScalar(cn()).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(T){ve.setScissorTest(it=T)},this.setOpaqueSort=function(T){ze=T},this.setTransparentSort=function(T){_t=T},this.getClearColor=function(T){return T.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,K=!0){let j=0;if(T){let X=!1;if(B!==null){const de=B.texture.format;X=v.has(de)}if(X){const de=B.texture.type,Ee=f.has(de),pe=N.getClearColor(),_e=N.getClearAlpha(),be=pe.r,He=pe.g,tt=pe.b;Ee?(g[0]=be,g[1]=He,g[2]=tt,g[3]=_e,H.clearBufferuiv(H.COLOR,0,g)):(y[0]=be,y[1]=He,y[2]=tt,y[3]=_e,H.clearBufferiv(H.COLOR,0,y))}else j|=H.COLOR_BUFFER_BIT}U&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){n.removeEventListener("webglcontextlost",Fe,!1),n.removeEventListener("webglcontextrestored",je,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),N.dispose(),oe.dispose(),te.dispose(),Be.dispose(),Pe.dispose(),C.dispose(),O.dispose(),W.dispose(),he.dispose(),Ne.dispose(),Y.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ve),se.removeEventListener("sessionend",ye),st.stop()};function Fe(T){T.preventDefault(),Qm("WebGLRenderer: Context Lost."),L=!0}function je(){Qm("WebGLRenderer: Context Restored."),L=!1;const T=gt.autoReset,U=fe.enabled,K=fe.autoUpdate,j=fe.needsUpdate,X=fe.type;Xe(),gt.autoReset=T,fe.enabled=U,fe.autoUpdate=K,fe.needsUpdate=j,fe.type=X}function Se(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function dt(T){const U=T.target;U.removeEventListener("dispose",dt),Bt(U)}function Bt(T){Ht(T),Pe.remove(T)}function Ht(T){const U=Pe.get(T).programs;U!==void 0&&(U.forEach(function(K){Y.releaseProgram(K)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,K,j,X,de){U===null&&(U=qt);const Ee=X.isMesh&&X.matrixWorld.determinantAffine()<0,pe=Hi(T,U,K,j,X);ve.setMaterial(j,Ee);let _e=K.index,be=1;if(j.wireframe===!0){if(_e=W.getWireframeAttribute(K),_e===void 0)return;be=2}const He=K.drawRange,tt=K.attributes.position;let Ae=He.start*be,nt=(He.start+He.count)*be;de!==null&&(Ae=Math.max(Ae,de.start*be),nt=Math.min(nt,(de.start+de.count)*be)),_e!==null?(Ae=Math.max(Ae,0),nt=Math.min(nt,_e.count)):tt!=null&&(Ae=Math.max(Ae,0),nt=Math.min(nt,tt.count));const Gt=nt-Ae;if(Gt<0||Gt===1/0)return;he.setup(X,j,pe,K,_e);let wt,Et=Z;if(_e!==null&&(wt=w.get(_e),Et=me,Et.setIndex(wt)),X.isMesh)j.wireframe===!0?(ve.setLineWidth(j.wireframeLinewidth*cn()),Et.setMode(H.LINES)):Et.setMode(H.TRIANGLES);else if(X.isLine){let mn=j.linewidth;mn===void 0&&(mn=1),ve.setLineWidth(mn*cn()),X.isLineSegments?Et.setMode(H.LINES):X.isLineLoop?Et.setMode(H.LINE_LOOP):Et.setMode(H.LINE_STRIP)}else X.isPoints?Et.setMode(H.POINTS):X.isSprite&&Et.setMode(H.TRIANGLES);if(X.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))Et.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const mn=X._multiDrawStarts,Re=X._multiDrawCounts,bn=X._multiDrawCount,vt=_e?w.get(_e).bytesPerElement:1,ns=Pe.get(j).currentProgram.getUniforms();for(let gn=0;gn<bn;gn++)ns.setValue(H,"_gl_DrawID",gn),Et.render(mn[gn]/vt,Re[gn])}else if(X.isInstancedMesh)Et.renderInstances(Ae,Gt,X.count);else if(K.isInstancedBufferGeometry){const mn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Re=Math.min(K.instanceCount,mn);Et.renderInstances(Ae,Gt,Re)}else Et.render(Ae,Gt)};function ci(T,U,K,j){z!==null&&T.isNodeMaterial&&z.setObject(j,T),rt===!0&&Q.setState(T,K,!1),T.transparent===!0&&T.side===yi&&T.forceSinglePass===!1?(T.side=zn,T.needsUpdate=!0,bi(T,U,j),T.side=Cs,T.needsUpdate=!0,bi(T,U,j),T.side=yi):bi(T,U,j)}this.compile=function(T,U,K=null){K===null&&(K=T),z!==null&&z.renderStart(T,U,K),b=te.get(K),b.init(U),E.push(b),K.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),T!==K&&T.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Mt=this.localClippingEnabled,rt=Q.init(this.clippingPlanes,Mt),rt===!0&&Q.setGlobalState(this.clippingPlanes,U),z!==null&&fe.render(b.state.shadowsArray,K,U);const j=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const de=X.material;if(de)if(Array.isArray(de))for(let Ee=0;Ee<de.length;Ee++){const pe=de[Ee];ci(pe,K,U,X),j.add(pe)}else ci(de,K,U,X),j.add(de)}),b=E.pop(),z!==null&&z.renderEnd(),j},this.compileAsync=function(T,U,K=null){const j=this.compile(T,U,K);return new Promise(X=>{function de(){if(j.forEach(function(Ee){const _e=Pe.get(Ee).currentProgram;(_e===void 0||_e.isReady())&&j.delete(Ee)}),j.size===0){X(T);return}setTimeout(de,10)}ut.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Us=null;function Te(T){Us&&Us(T)}function Ve(){st.stop()}function ye(){st.start()}const st=new ix;st.setAnimationLoop(Te),typeof self<"u"&&st.setContext(self),this.setAnimationLoop=function(T){Us=T,se.setAnimationLoop(T),T===null?st.stop():st.start()},se.addEventListener("sessionstart",Ve),se.addEventListener("sessionend",ye),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;z!==null&&z.renderStart(T,U);const K=se.enabled===!0&&se.isPresenting===!0,j=I!==null&&(B===null||K)&&I.begin(R,B);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(U),U=se.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,U,B),b=te.get(T,E.length),b.init(U),b.state.textureUnits=Be.getTextureUnits(),E.push(b),ot.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ot.setFromArrayCamera(U):qe.setFromProjectionMatrix(ot,Si,U.reversedDepth),Mt=this.localClippingEnabled,rt=Q.init(this.clippingPlanes,Mt),A=oe.get(T,x.length),A.init(),x.push(A),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){const Ee=R.xr.getDepthSensingMesh();Ee!==null&&$t(Ee,U,-1/0,R.sortObjects)}$t(T,U,0,R.sortObjects),A.finish(),z!==null&&z.updateLights(b.state.lightsArray),R.sortObjects===!0&&A.sort(ze,_t),Nt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Nt&&N.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Q.beginShadows();const X=b.state.shadowsArray;if(fe.render(X,T,U),rt===!0&&Q.endShadows(),(j&&I.hasRenderPass())===!1){const Ee=A.opaque,pe=A.transmissive;if(b.setupLights(),U.isArrayCamera){const _e=U.cameras;if(pe.length>0)for(let be=0,He=_e.length;be<He;be++){const tt=_e[be];es(Ee,pe,T,tt)}Nt&&N.render(T);for(let be=0,He=_e.length;be<He;be++){const tt=_e[be];Ti(A,T,tt,tt.viewport)}}else pe.length>0&&es(Ee,pe,T,U),Nt&&N.render(T),Ti(A,T,U)}B!==null&&k===0&&(Be.updateMultisampleRenderTarget(B),Be.updateRenderTargetMipmap(B)),j&&I.end(R),T.isScene===!0&&T.onAfterRender(R,T,U),he.resetDefaultState(),G=-1,q=null,E.pop(),E.length>0?(b=E[E.length-1],Be.setTextureUnits(b.state.textureUnits),rt===!0&&Q.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,z!==null&&z.renderEnd()};function $t(T,U,K,j){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){const Ee=U.isArrayCamera?Ot:qe;if(!T.frustumCulled||T.intersectsFrustum(Ee)){j&&lt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ot);const pe=O.update(T),_e=T.material;_e.visible&&A.push(T,pe,_e,K,lt.z,null,U)}}else if(T.isMesh||T.isLine||T.isPoints){const Ee=U.isArrayCamera?Ot:qe;if(!T.frustumCulled||T.intersectsFrustum(Ee)){const pe=O.update(T),_e=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),lt.copy(T.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),lt.copy(pe.boundingSphere.center)),lt.applyMatrix4(T.matrixWorld).applyMatrix4(ot)),Array.isArray(_e)){const be=pe.groups;for(let He=0,tt=be.length;He<tt;He++){const Ae=be[He],nt=_e[Ae.materialIndex];nt&&nt.visible&&A.push(T,pe,nt,K,lt.z,Ae,U)}}else _e.visible&&A.push(T,pe,_e,K,lt.z,null,U)}}}const de=T.children;for(let Ee=0,pe=de.length;Ee<pe;Ee++)$t(de[Ee],U,K,j)}function Ti(T,U,K,j){const{opaque:X,transmissive:de,transparent:Ee}=T;b.setupLightsView(K),rt===!0&&Q.setGlobalState(R.clippingPlanes,K),j&&ve.viewport($.copy(j)),X.length>0&&Zn(X,U,K),de.length>0&&Zn(de,U,K),Ee.length>0&&Zn(Ee,U,K),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function es(T,U,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){const Ae=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Oi(1,1,{generateMipmaps:!0,type:Ae?Bi:jn,minFilter:Ur,samples:Math.max(4,xt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}const de=b.state.transmissionRenderTarget[j.id],Ee=j.viewport||$;de.setSize(Ee.z*R.transmissionResolutionScale,Ee.w*R.transmissionResolutionScale);const pe=R.getRenderTarget(),_e=R.getActiveCubeFace(),be=R.getActiveMipmapLevel();R.setRenderTarget(de),R.getClearColor(ee),ae=R.getClearAlpha(),ae<1&&R.setClearColor(16777215,.5),R.clear(),Nt&&N.render(K);const He=R.toneMapping;R.toneMapping=sr;const tt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),rt===!0&&Q.setGlobalState(R.clippingPlanes,j),Zn(T,K,j),Be.updateMultisampleRenderTarget(de),Be.updateRenderTargetMipmap(de),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let nt=0,Gt=U.length;nt<Gt;nt++){const wt=U[nt],{object:Et,geometry:mn,material:Re,group:bn}=wt;if(Re.side===yi&&Et.layers.test(j.layers)){const vt=Re.side;Re.side=zn,Re.needsUpdate=!0,zi(Et,K,j,mn,Re,bn),Re.side=vt,Re.needsUpdate=!0,Ae=!0}}Ae===!0&&(Be.updateMultisampleRenderTarget(de),Be.updateRenderTargetMipmap(de))}R.setRenderTarget(pe,_e,be),R.setClearColor(ee,ae),tt!==void 0&&(j.viewport=tt),R.toneMapping=He}function Zn(T,U,K){const j=U.isScene===!0?U.overrideMaterial:null;for(let X=0,de=T.length;X<de;X++){const Ee=T[X],{object:pe,geometry:_e,group:be}=Ee;let He=Ee.material;He.allowOverride===!0&&j!==null&&(He=j),pe.layers.test(K.layers)&&zi(pe,U,K,_e,He,be)}}function zi(T,U,K,j,X,de){z!==null&&X.isNodeMaterial&&z.setObject(T,X),T.onBeforeRender(R,U,K,j,X,de),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(R,U,K,j,T,de),X.transparent===!0&&X.side===yi&&X.forceSinglePass===!1?(X.side=zn,X.needsUpdate=!0,R.renderBufferDirect(K,U,j,X,T,de),X.side=Cs,X.needsUpdate=!0,R.renderBufferDirect(K,U,j,X,T,de),X.side=yi):R.renderBufferDirect(K,U,j,X,T,de),T.onAfterRender(R,U,K,j,X,de)}function ts(T){let U=0;for(const K of T)K.texture!==null&&U++;return U}function bi(T,U,K){U.isScene!==!0&&(U=qt);const j=Pe.get(T),X=b.state.lights,de=b.state.shadowsArray,Ee=X.state.version,pe=Y.getParameters(T,X.state,de,U,K,b.state.lightProbeGridArray),_e=Y.getProgramCacheKey(pe);let be=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?U.environment:null,j.fog=U.fog;const He=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=C.get(T.envMap||j.environment,He),j.envMapRotation=j.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,be===void 0&&(T.addEventListener("dispose",dt),be=new Map,j.programs=be,j.programVariants=new Map);let tt=be.get(_e);if(tt!==void 0){if(j.currentProgram===tt&&j.lightsStateVersion===Ee)return Dn(T,pe),tt}else pe.uniforms=Y.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,K,pe),T.onBeforeCompile(pe,R),tt=Y.acquireProgram(pe,_e),be.set(_e,tt),j.uniforms=pe.uniforms;const Ae=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ae.clippingPlanes=Q.uniform),Dn(T,pe),j.needsLights=mr(T),j.lightsStateVersion=Ee,j.needsLights&&(Ae.ambientLightColor.value=X.state.ambient,Ae.lightProbe.value=X.state.probe,Ae.sunLights.value=X.state.sun,Ae.sunLightShadows.value=X.state.sunShadow,Ae.directionalLights.value=X.state.directional,Ae.directionalLightShadows.value=X.state.directionalShadow,Ae.spotLights.value=X.state.spot,Ae.spotLightShadows.value=X.state.spotShadow,Ae.rectAreaLights.value=X.state.rectArea,Ae.ltc_1.value=X.state.rectAreaLTC1,Ae.ltc_2.value=X.state.rectAreaLTC2,Ae.pointLights.value=X.state.point,Ae.pointLightShadows.value=X.state.pointShadow,Ae.hemisphereLights.value=X.state.hemi,Ae.sunShadowMatrix.value=X.state.sunShadowMatrix,Ae.sunShadowCascade.value=X.state.sunShadowCascade,Ae.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ae.spotLightMatrix.value=X.state.spotLightMatrix,Ae.spotLightMap.value=X.state.spotLightMap,Ae.pointShadowMatrix.value=X.state.pointShadowMatrix),j.numLightProbeGrids=ts(b.state.lightProbeGridArray),j.currentProgram=tt,j.uniformsList=null,tt}function pr(T,U,K,j,X){const de=Pe.get(T),Ee=de.currentProgram.id+","+j+","+X;let pe=de.programVariants.get(Ee);return pe===void 0?(pe=bi(T,U,K),de.programVariants.set(Ee,pe)):(de.currentProgram=pe,de.uniformsList=null,de.outputColorSpace=j,de.toneMapping=X),pe}function ct(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=hc.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Dn(T,U){const K=Pe.get(T);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function Hi(T,U,K,j,X){U.isScene!==!0&&(U=qt),Be.resetTextureUnits();const de=U.fog,Ee=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?U.environment:null,pe=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:at.workingColorSpace,_e=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,be=C.get(j.envMap||Ee,_e),He=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,tt=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ae=!!K.morphAttributes.position,nt=!!K.morphAttributes.normal,Gt=!!K.morphAttributes.color;let wt=sr;j.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(wt=R.toneMapping);const Et=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,mn=Et!==void 0?Et.length:0,Re=Pe.get(j),bn=b.state.lights;if(rt===!0&&(Mt===!0||T!==q)){const Lt=T===q&&j.id===G;Q.setState(j,T,Lt)}let vt=!1,ns=!1;j.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==bn.state.version||X.isBatchedMesh&&Re.batching===!1||!X.isBatchedMesh&&Re.batching===!0||X.isBatchedMesh&&Re.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Re.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Re.instancing===!1||!X.isInstancedMesh&&Re.instancing===!0||X.isSkinnedMesh&&Re.skinning===!1||!X.isSkinnedMesh&&Re.skinning===!0||X.isInstancedMesh&&Re.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Re.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Re.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Re.instancingMorph===!1&&X.morphTexture!==null||Re.envMap!==be||j.fog===!0&&Re.fog!==de||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Q.numPlanes||Re.numIntersection!==Q.numIntersection)||Re.vertexAlphas!==He||Re.vertexTangents!==tt||Re.morphTargets!==Ae||Re.morphNormals!==nt||Re.morphColors!==Gt||Re.morphTargetsCount!==mn||Re.numLightProbeGrids!==ts(b.state.lightProbeGridArray)?vt=!0:(Re.outputColorSpace!==pe||Re.toneMapping!==wt)&&(ns=!0):(vt=!0,Re.__version=j.version);let gn=Re.currentProgram;(vt===!0||ns===!0)&&(gn=ns===!0?pr(j,U,X,pe,wt):bi(j,U,X),z&&j.isNodeMaterial&&z.onUpdateProgram(j,gn,Re));let tl=!1,gr=!1,is=!1;const ft=gn.getUniforms(),un=Re.uniforms;if(ve.useProgram(gn.program)&&(tl=!0,gr=!0,is=!0),j.id!==G&&(G=j.id,gr=!0),tl||q!==T){ve.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),ft.setValue(H,"projectionMatrix",T.projectionMatrix),ft.setValue(H,"viewMatrix",T.matrixWorldInverse);const en=ft.map.cameraPosition;en!==void 0&&en.setValue(H,Xt.setFromMatrixPosition(T.matrixWorld)),xt.logarithmicDepthBuffer&&ft.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ft.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),q!==T&&(q=T,gr=!0,is=!0)}if(Re.needsLights&&(bn.state.sunShadowMap.length>0&&ft.setValue(H,"sunShadowMap",bn.state.sunShadowMap,Be),bn.state.directionalShadowMap.length>0&&ft.setValue(H,"directionalShadowMap",bn.state.directionalShadowMap,Be),bn.state.spotShadowMap.length>0&&ft.setValue(H,"spotShadowMap",bn.state.spotShadowMap,Be),bn.state.pointShadowMap.length>0&&ft.setValue(H,"pointShadowMap",bn.state.pointShadowMap,Be)),X.isSkinnedMesh){ft.setOptional(H,X,"bindMatrix"),ft.setOptional(H,X,"bindMatrixInverse");const Lt=X.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),ft.setValue(H,"boneTexture",Lt.boneTexture,Be))}X.isBatchedMesh&&(ft.setOptional(H,X,"batchingTexture"),ft.setValue(H,"batchingTexture",X._matricesTexture,Be),ft.setOptional(H,X,"batchingIdTexture"),ft.setValue(H,"batchingIdTexture",X._indirectTexture,Be),ft.setOptional(H,X,"batchingColorTexture"),X._colorsTexture!==null&&ft.setValue(H,"batchingColorTexture",X._colorsTexture,Be));const ui=K.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&ne.update(X,K,gn),(gr||Re.receiveShadow!==X.receiveShadow)&&(Re.receiveShadow=X.receiveShadow,ft.setValue(H,"receiveShadow",X.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&U.environment!==null&&(un.envMapIntensity.value=U.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=NA()),gr){if(ft.setValue(H,"toneMappingExposure",R.toneMappingExposure),Re.needsLights&&Oa(un,is),de&&j.fog===!0&&ie.refreshFogUniforms(un,de),ie.refreshMaterialUniforms(un,j,ge,Ce,b.state.transmissionRenderTarget[T.id]),Re.needsLights&&Re.numLightProbeGrids>0){const Lt=S;let en=0;for(const Vi of b.state.lightProbeGridArray)Vi.texture!==null&&(Lt.textures[en]=Vi.texture,Lt.min[en]=Vi.boundingBox.min,Lt.max[en]=Vi.boundingBox.max,Lt.resolution[en]=Vi.resolution,en++);for(const Vi in Lt)Lt[Vi].length=en;un.probesSH.value=Lt.textures,un.probesMin.value=Lt.min,un.probesMax.value=Lt.max,un.probesResolution.value=Lt.resolution}hc.upload(H,ct(Re),un,Be)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(hc.upload(H,ct(Re),un,Be),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ft.setValue(H,"center",X.center),ft.setValue(H,"modelViewMatrix",X.modelViewMatrix),ft.setValue(H,"normalMatrix",X.normalMatrix),ft.setValue(H,"modelMatrix",X.matrixWorld),j.uniformsGroups!==void 0){const Lt=j.uniformsGroups;for(let en=0,Vi=Lt.length;en<Vi;en++){const Lp=Lt[en];Ne.update(Lp,gn),Ne.bind(Lp,gn)}}return gn}function Oa(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.sunLights.needsUpdate=U,T.sunLightShadows.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function mr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,U,K){const j=Pe.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Pe.get(T.texture).__webglTexture=U,Pe.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const K=Pe.get(T);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(T,U=0,K=0){B=T,J=U,k=K;let j=null,X=!1,de=!1;if(T){const pe=Pe.get(T);if(pe.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(H.FRAMEBUFFER,pe.__webglFramebuffer),$.copy(T.viewport),ue.copy(T.scissor),Ie=T.scissorTest,ve.viewport($),ve.scissor(ue),ve.setScissorTest(Ie),G=-1;return}else if(pe.__webglFramebuffer===void 0)Be.setupRenderTarget(T);else if(pe.__hasExternalTextures)Be.rebindTextures(T,Pe.get(T.texture).__webglTexture,Pe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const He=T.depthTexture;if(pe.__boundDepthTexture!==He){if(He!==null&&Pe.has(He)&&(T.width!==He.image.width||T.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(T)}}const _e=T.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(de=!0);const be=Pe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(be[U])?j=be[U][K]:j=be[U],X=!0):T.samples>0&&Be.useMultisampledRTT(T)===!1?j=Pe.get(T).__webglMultisampledFramebuffer:Array.isArray(be)?j=be[K]:j=be,$.copy(T.viewport),ue.copy(T.scissor),Ie=T.scissorTest}else $.copy(Ue).multiplyScalar(ge).floor(),ue.copy(et).multiplyScalar(ge).floor(),Ie=it;if(K!==0&&(j=D),ve.bindFramebuffer(H.FRAMEBUFFER,j)&&ve.drawBuffers(T,j),ve.viewport($),ve.scissor(ue),ve.setScissorTest(Ie),X){const pe=Pe.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,K)}else if(de){const pe=U;for(let _e=0;_e<T.textures.length;_e++){const be=Pe.get(T.textures[_e]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+_e,be.__webglTexture,K,pe)}}else if(T!==null&&K!==0){const pe=Pe.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,pe.__webglTexture,K)}G=-1};function Gi(T){const U=Pe.get(T);return(U.__readFormat!==T.format||U.__readType!==T.type)&&(U.__readFormat=T.format,U.__readType=T.type,U.__formatReadable=xt.textureFormatReadable(T.format),U.__typeReadable=xt.textureTypeReadable(T.type)),U}this.readRenderTargetPixels=function(T,U,K,j,X,de,Ee,pe=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee],Array.isArray(_e)&&(_e=_e[0])),_e){ve.bindFramebuffer(H.FRAMEBUFFER,_e);try{const be=T.textures[pe],He=be.format,tt=be.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);const Ae=Gi(be);if(Ae.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-j&&K>=0&&K<=T.height-X&&H.readPixels(U,K,j,X,ce.convert(He),ce.convert(tt),de)}finally{const be=B!==null?Pe.get(B).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(T,U,K,j,X,de,Ee,pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Pe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(_e=_e[Ee],Array.isArray(_e)&&(_e=_e[0])),_e)if(U>=0&&U<=T.width-j&&K>=0&&K<=T.height-X){ve.bindFramebuffer(H.FRAMEBUFFER,_e);const be=T.textures[pe],He=be.format,tt=be.type;T.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+pe);const Ae=Gi(be);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,nt),H.bufferData(H.PIXEL_PACK_BUFFER,de.byteLength,H.STREAM_READ),H.readPixels(U,K,j,X,ce.convert(He),ce.convert(tt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Gt=B!==null?Pe.get(B).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,Gt);const wt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await IM(H,wt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,nt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,de),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(nt),H.deleteSync(wt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,K=0){const j=Math.pow(2,-K),X=Math.floor(T.image.width*j),de=Math.floor(T.image.height*j),Ee=U!==null?U.x:0,pe=U!==null?U.y:0;Be.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,K,0,0,Ee,pe,X,de),ve.unbindTexture()},this.copyTextureToTexture=function(T,U,K=null,j=null,X=0,de=0){let Ee,pe,_e,be,He,tt,Ae,nt,Gt;const wt=T.isCompressedTexture?T.mipmaps[de]:T.image;if(K!==null)Ee=K.max.x-K.min.x,pe=K.max.y-K.min.y,_e=K.isBox3?K.max.z-K.min.z:1,be=K.min.x,He=K.min.y,tt=K.isBox3?K.min.z:0;else{const ft=Math.pow(2,-X);Ee=Math.floor(wt.width*ft),pe=Math.floor(wt.height*ft),T.isDataArrayTexture?_e=wt.depth:T.isData3DTexture?_e=Math.floor(wt.depth*ft):_e=1,be=0,He=0,tt=0}j!==null?(Ae=j.x,nt=j.y,Gt=j.z):(Ae=0,nt=0,Gt=0);const Et=ce.convert(U.format),mn=ce.convert(U.type);let Re;U.isData3DTexture?(Be.setTexture3D(U,0),Re=H.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Be.setTexture2DArray(U,0),Re=H.TEXTURE_2D_ARRAY):(Be.setTexture2D(U,0),Re=H.TEXTURE_2D),ve.activeTexture(H.TEXTURE0),ve.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(H.UNPACK_ALIGNMENT,U.unpackAlignment);const bn=ve.getParameter(H.UNPACK_ROW_LENGTH),vt=ve.getParameter(H.UNPACK_IMAGE_HEIGHT),ns=ve.getParameter(H.UNPACK_SKIP_PIXELS),gn=ve.getParameter(H.UNPACK_SKIP_ROWS),tl=ve.getParameter(H.UNPACK_SKIP_IMAGES);ve.pixelStorei(H.UNPACK_ROW_LENGTH,wt.width),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,wt.height),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,be),ve.pixelStorei(H.UNPACK_SKIP_ROWS,He),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,tt);const gr=T.isDataArrayTexture||T.isData3DTexture,is=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const ft=Pe.get(T),un=Pe.get(U),ui=Pe.get(ft.__renderTarget),Lt=Pe.get(un.__renderTarget);ve.bindFramebuffer(H.READ_FRAMEBUFFER,ui.__webglFramebuffer),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let en=0;en<_e;en++)gr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pe.get(T).__webglTexture,X,tt+en),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Pe.get(U).__webglTexture,de,Gt+en)),H.blitFramebuffer(be,He,be+Ee,He+pe,Ae,nt,Ae+Ee,nt+pe,H.DEPTH_BUFFER_BIT,H.NEAREST);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(X!==0||T.isRenderTargetTexture||Pe.has(T)){const ft=Pe.get(T),un=Pe.get(U);ve.bindFramebuffer(H.READ_FRAMEBUFFER,P),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let ui=0;ui<_e;ui++)gr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ft.__webglTexture,X,tt+ui):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ft.__webglTexture,X),is?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,un.__webglTexture,de,Gt+ui):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,un.__webglTexture,de),X!==0?H.blitFramebuffer(be,He,be+Ee,He+pe,Ae,nt,Ae+Ee,nt+pe,H.COLOR_BUFFER_BIT,H.NEAREST):is?H.copyTexSubImage3D(Re,de,Ae,nt,Gt+ui,be,He,Ee,pe):H.copyTexSubImage2D(Re,de,Ae,nt,be,He,Ee,pe);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else is?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(Re,de,Ae,nt,Gt,Ee,pe,_e,Et,mn,wt.data):U.isCompressedArrayTexture?H.compressedTexSubImage3D(Re,de,Ae,nt,Gt,Ee,pe,_e,Et,wt.data):H.texSubImage3D(Re,de,Ae,nt,Gt,Ee,pe,_e,Et,mn,wt):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,de,Ae,nt,Ee,pe,Et,mn,wt.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,de,Ae,nt,wt.width,wt.height,Et,wt.data):H.texSubImage2D(H.TEXTURE_2D,de,Ae,nt,Ee,pe,Et,mn,wt);ve.pixelStorei(H.UNPACK_ROW_LENGTH,bn),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,vt),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,ns),ve.pixelStorei(H.UNPACK_SKIP_ROWS,gn),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,tl),de===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&H.generateMipmap(Re),ve.unbindTexture()},this.initRenderTarget=function(T){Pe.get(T).__webglFramebuffer===void 0&&Be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Be.setTextureCube(T,0):T.isData3DTexture?Be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Be.setTexture2DArray(T,0):Be.setTexture2D(T,0),ve.unbindTexture()},this.resetState=function(){J=0,k=0,B=null,ve.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),n.unpackColorSpace=at._getUnpackColorSpace()}}const DA={"users.name":"Name","users.phone":"Phone","users.email":"Email","users.address":"Address","users.city":"City","users.dob":"Date of birth","users.pincode":"PIN code","marketing_list.name":"Marketing name","marketing_list.phone":"Marketing phone","marketing_list.email":"Marketing email",name:"Name",phone:"Phone",email:"Email",address:"Address",city:"City",dob:"Date of birth",pincode:"PIN code",ship_address:"Shipping address",ship_phone:"Shipping phone"},IA=/^data\/analytics\//,px=t=>IA.test(t)?"Event: "+t.split(".").pop().replace(/_/g," "):DA[t]||t,UA={marketing_sms:{name:"Promotional SMS",does:"Send promotional offers and sale reminders by text message."},marketing_email:{name:"Marketing Email",does:"Send product announcements and seasonal campaigns by email."},analytics:{name:"Usage Analytics",does:"Include browsing, cart, and checkout events in store telemetry."}},FA={"consent.granted":"Consent allowed","consent.withdrawn":"Consent withdrawn","action.blocked":"Delivery blocked","erasure.requested":"Erasure requested","erasure.completed":"Erasure completed","erasure.failed":"Erasure rolled back","erasure.notice_sent":"Retention notice sent","certificate.issued":"Certificate signed","incident.detected":"Incident opened","incident.alerts_drafted":"Alerts drafted","incident.regulator_draft":"Regulator draft prepared"},Zg=t=>FA[t]||t,OA={not_recorded:"no consent recorded",consent_withdrawn:"consent withdrawn",minor_no_guardian:"under 18 without guardian verification",minor_tracking_barred:"analytics tracking of anyone under 18 is not allowed, even with a guardian"},Qg=t=>OA[t]||t,$c={null_fields:"Blank PII fields",redact_text:"Scrub PII in text",delete_key:"Delete cache key",anonymise:"Anonymise row",delete_row:"Delete record",retain:"Retain (IDs only)",vendor_delete:"Request provider deletion (retryable)"},hh=["Database","Cache","Analytics","Logs","Third party","Files and backups"],Kc=t=>t.startsWith("shop.db:")?"Database":t.startsWith("data/cache/")?"Cache":t.startsWith("data/analytics/")?"Analytics":t.startsWith("logs/")?"Logs":t.startsWith("vendor:")?"Third party":"Files and backups",kA=t=>[...t].sort((e,n)=>hh.indexOf(Kc(e.location))-hh.indexOf(Kc(n.location))),Jc={"shop.db:users":{label:"Users table",group:"db"},"shop.db:orders":{label:"Orders table",group:"db"},"shop.db:tickets":{label:"Support tickets",group:"db"},"shop.db:marketing_list":{label:"Marketing list",group:"db"},"logs/app.log":{label:"App log",group:"logs"},"logs/access.log":{label:"Access log",group:"logs"},"vendor:sms_provider":{label:"SMS provider (mock)",group:"files"},"data/exports/orders_export_2026-11.json":{label:"Orders export",group:"files"},"data/cache/session_cache.json":{label:"Session cache",group:"files"},"data/backups/users_backup_2026-10-31.json":{label:"Users backup",group:"files"},"data/analytics/events_*.json":{label:"Analytics events",group:"files"}},yo=t=>Jc[t]&&Jc[t].label||t,BA=t=>Jc[t]&&Jc[t].group||"files",zA={"R-EXPORT":"Bulk export endpoint invoked by an actor not on the allowlist.","R-BULK":"Single response exceeded row threshold (>= 50 rows).","R-NEWACTOR":"Actor has no prior reads in the access-log baseline.","R-OFFHOURS":"Request executed outside Mon-Fri 09:00-18:00 window.","R-VELOCITY":"Actor read > 30 distinct customer records within 10 minutes."},HA={high:"High",med:"Medium",medium:"Medium",low:"Low"},Xr=t=>typeof t=="string"?t.replace("T"," ").replace(/\+\d\d:\d\d$/,""):t,fs=[{id:"shop.db:users",short:"users",zone:"db",pos:[2.35,0,-2.1],shape:"db",seedCount:1,action:"anonymise",beforeRisk:"Plaintext name, email, phone, DOB & address stay copied across tables and backups.",afterDetail:"Blanked to [erased] tombstone; user ID & created_at stay so orders never orphan."},{id:"shop.db:orders",short:"orders",zone:"db",pos:[2.35,0,-.7],shape:"db",seedCount:5,action:"null_fields",beforeRisk:"Shipping address & phone remain attached to business rows.",afterDetail:"Shipping PII nulled; item, amount & status preserved (1,037 total orders unchanged)."},{id:"shop.db:tickets",short:"tickets",zone:"db",pos:[2.35,0,.7],shape:"db",seedCount:2,action:"redact_text",beforeRisk:"Free-text support messages retain pasted phone numbers and contact details.",afterDetail:"Personal details scrubbed in place; ticket metadata stays for support history."},{id:"shop.db:marketing_list",short:"marketing_list",zone:"db",pos:[2.35,0,2.1],shape:"db",seedCount:1,action:"delete_row",beforeRisk:"No user_id foreign key — manual SQL misses orphaned email/phone rows.",afterDetail:"Matched by normalised email/phone and deleted cleanly."},{id:"logs/app.log",short:"app.log",zone:"logs",pos:[4.75,0,-1],shape:"slab",seedCount:8,action:"redact_text",beforeRisk:"8 unmasked log lines echo phone & email on every signup and marketing send.",afterDetail:"Existing lines scrubbed + wrapped write-path redacts future lines for erased IDs."},{id:"logs/access.log",short:"access.log",zone:"logs",pos:[4.75,0,1],shape:"slab",seedCount:1,action:"retain",beforeRisk:"Mixed with raw contact logs with no clear retention boundary.",afterDetail:"ID-only security traffic line retained (no phone/email/name stored)."},{id:"data/exports/orders_export_2026-11.json",short:"orders_export",zone:"files",pos:[7.1,0,-2.1],shape:"crate",seedCount:5,action:"null_fields",beforeRisk:"Bulk JSON export leaves shipping phone & address sitting at rest on disk.",afterDetail:"Shipping PII nulled; order columns match DB and pass the at-rest export monitor."},{id:"data/cache/session_cache.json",short:"session_cache",zone:"files",pos:[7.1,0,-.7],shape:"prism",seedCount:1,action:"delete_key",beforeRisk:"Stale cached profile survives primary DB deletes.",afterDetail:"Cache key removed atomically inside the rollback-protected erasure batch."},{id:"data/backups/users_backup_2026-10-31.json",short:"users_backup",zone:"files",pos:[7.1,0,.7],shape:"vault",seedCount:1,action:"anonymise",beforeRisk:"Restoring an old snapshot silently resurrects deleted user data.",afterDetail:"Backup anonymised in place + HMAC tombstone Restore Guard blocks resurrection."},{id:"data/analytics/events_*.json",short:"analytics",zone:"files",pos:[7.1,0,2.1],shape:"bars",seedCount:0,action:"delete_row",beforeRisk:"Raw phone hints slip into event dumps disguised as hashes.",afterDetail:"Event records matched and purged when present; 0 found for user_402 baseline."}],mi=new F(-4.2,0,0),$i=new F(-.75,0,0),Ad=new F(-4.2,0,-3.15),Le={bg:15921127,floor:15460317,gridMajor:13683389,gridMinor:14604749,zoneDb:15131092,zoneLogs:14869986,zoneFiles:14869736,navy:988970,ceramic:16645369,stone:14209989,teal:1011293,tealBright:1096065,cobalt:1920728,cobaltSoft:9684477,brass:11817737,brassBright:16096779,crimson:14427686,crimsonSoft:16281969,muted:9741240};function Xl(t,e,n,i,r){const s=new an(n,.04,i),a=new nn({color:r,roughness:.92,metalness:.02}),o=new Je(s,a);o.position.set(t,.02,e),o.receiveShadow=!0;const l=new Ep(new K_(s),new gu({color:13354165,transparent:!0,opacity:.7}));return o.add(l),o}function GA(t,e,n){const i=new Or,r=.06;if(t.shape==="db"){for(let o=0;o<3;o++){const l=new Je(new Es(.56,.56,.24,28),o===2?n:e);l.position.y=r+.16+o*.28,l.castShadow=!0,l.receiveShadow=!0,i.add(l)}const a=new Je(new Wo(.46,.032,10,28),n);a.rotation.x=Math.PI/2,a.position.y=r+.86,i.add(a)}else if(t.shape==="slab")for(let a=0;a<4;a++){const o=new Je(new an(1.12,.13,.76),a===3?n:e);o.position.set(a%2*.035-.017,r+.1+a*.175,0),o.castShadow=!0,o.receiveShadow=!0,i.add(o)}else if(t.shape==="crate"){const a=new Je(new an(1.06,.62,.84),e);a.position.y=r+.34,a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new Je(new an(1.12,.11,.9),n);o.position.y=r+.69,o.castShadow=!0,i.add(o)}else if(t.shape==="prism"){const a=new Je(new Es(.5,.56,.18,6),e);a.position.y=r+.11,a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new Je(new Vo(.38,0),n);o.position.y=r+.56,o.castShadow=!0,o.userData.spin=!0,i.add(o)}else if(t.shape==="vault"){const a=new Je(new an(.98,.78,.86),e);a.position.y=r+.42,a.castShadow=!0,a.receiveShadow=!0,i.add(a);const o=new Je(new Es(.24,.24,.08,24),n);o.rotation.z=Math.PI/2,o.position.set(-.51,r+.44,0),i.add(o)}else[.34,.58,.82].forEach((o,l)=>{const c=new Je(new an(.26,o,.62),l===2?n:e);c.position.set((l-1)*.34,r+o/2,0),c.castShadow=!0,c.receiveShadow=!0,i.add(c)});const s=new Je(new vu(.64,.74,32),new la({color:Le.muted,side:yi,transparent:!0,opacity:.45}));return s.rotation.x=-Math.PI/2,s.position.y=.055,i.add(s),i.userData.halo=s,i}function VA(t){switch(t){case"exposed":case"alert":return Le.crimson;case"cleared":case"guarded":return Le.tealBright;case"retained":case"fault":return Le.brassBright;case"scanning":return Le.cobalt;default:return Le.muted}}function WA(t){switch(t){case"exposed":return{label:"Raw PII",tone:"bad"};case"alert":return{label:"Orphaned Copy",tone:"bad"};case"cleared":return{label:"Cleared / Scrubbed",tone:"ok"};case"guarded":return{label:"Anonymised + Guard",tone:"ok"};case"retained":return{label:"IDs / Totals Kept",tone:"warn"};case"fault":return{label:"Rolled Back",tone:"warn"};case"scanning":return{label:"Scanning",tone:"info"};case"empty":return{label:"0 Matched",tone:"neutral"};default:return{label:"Mapped",tone:"info"}}}function jA({mode:t,summaryMap:e,onSelect:n,selectedId:i}){return u.jsxs("div",{className:"diorama-fallback",children:[u.jsxs("div",{className:"diorama-fallback-note",children:[u.jsx(ke,{name:"info",size:14}),"WebGL is unavailable in this browser; showing architectural 2D overview (",t.toUpperCase()," mode)."]}),u.jsx("div",{className:"diorama-fallback-grid",children:fs.map(r=>{const s=e[r.id],a=s?s.found:r.seedCount,o=i===r.id;return u.jsxs("button",{type:"button",className:"diorama-fallback-node"+(o?" on":""),onClick:()=>n(r.id),children:[u.jsx("strong",{children:r.short}),u.jsxs("span",{className:"mono",children:[a," rec"]}),u.jsx("span",{className:"muted",children:t==="before"&&a>0?"Exposed":$c[r.action]})]},r.id)})})]})}function Ap({initialMode:t="before",liveSummary:e=null,liveBefore:n=null,compact:i=!1,onTryLiveAction:r=null}){const[s,a]=re.useState(t),[o,l]=re.useState("idle"),[c,h]=re.useState(!1),[p,d]=re.useState(null),[m,_]=re.useState(!0),[M,v]=re.useState(t==="before"?"Unmanaged sprawl: raw PII flows straight from app.py into 9 populated stores with no policy gate.":"ConsentMesh sidecar active: all 10 stores mapped with Ed25519 receipts & SHA-256 hash chain."),f=re.useRef(null),g=re.useRef(null),y=re.useRef({}),S=re.useRef({mode:t,simPhase:"idle",simTimer:0,injectFault:!1,selectedId:null,summaryMap:{},beforeMap:{},targetYaw:t==="before"?-.46:-.34,targetPitch:t==="before"?.56:.52,targetDist:i?15.8:14.8}),A=re.useMemo(()=>{const k={};return Array.isArray(e)&&e.forEach(B=>{k[B.location]=B}),k},[e]),b=re.useMemo(()=>n&&typeof n=="object"?n:{},[n]);re.useEffect(()=>{S.current.mode=s,S.current.simPhase=o,S.current.injectFault=c,S.current.selectedId=p,S.current.summaryMap=A,S.current.beforeMap=b},[s,o,c,p,A,b]);const x=k=>{a(k),l("idle"),S.current.simTimer=0,k==="before"?(S.current.targetYaw=-.46,S.current.targetPitch=.56,v("Unmanaged sprawl: raw PII flows straight from app.py into 9 populated stores with no policy gate.")):(S.current.targetYaw=-.34,S.current.targetPitch=.52,v("ConsentMesh sidecar active: policy gate, 10-store atomic orchestration, restore guard & hash chain."))},E=()=>{l("manual_del"),S.current.simTimer=0,v("Manual delete cleared shop.db:users only. 8 other stores still hold copies, backup can resurrect PII, SMS sent unprotected.")},I=()=>{l("scanning"),S.current.simTimer=0,v(c?"Stage 1/4: Scanning all 10 locations… fault injection armed at logs/app.log.":"Stage 1/4: Scanning all 10 declared storage locations via data_map.json…")},R=()=>{l("blocked"),S.current.simTimer=0,v("POST /api/marketing/send/user_402 intercepted by Policy Gate → HTTP 403 Blocked (logged to SHA-256 chain).")},L=()=>{S.current.targetYaw=S.current.mode==="before"?-.46:-.34,S.current.targetPitch=S.current.mode==="before"?.56:.52,S.current.targetDist=i?15.8:14.8},z=k=>{S.current.targetDist=Math.max(9.5,Math.min(22,S.current.targetDist+k))};re.useEffect(()=>{const k=g.current;if(!k)return;let B;try{B=new LA({antialias:!0,alpha:!1,powerPreference:"high-performance"})}catch{_(!1);return}B.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),B.setClearColor(Le.bg,1),B.shadowMap.enabled=!0,B.shadowMap.type=S_,B.toneMapping=up,B.toneMappingExposure=1.02;const G=k.clientWidth||960,q=k.clientHeight||(i?420:520);B.setSize(G,q),k.appendChild(B.domElement);const $=new QM;$.background=new Ye(Le.bg),$.fog=new yp(Le.bg,22,42);const ue=new xi(36,G/q,.2,80),Ie=new F(1.5,.55,0),ee=new DE(16776696,14209989,1.15);$.add(ee);const ae=new Ag(16777215,1.25);ae.position.set(-7,15,11),ae.castShadow=!0,ae.shadow.mapSize.set(1024,1024),ae.shadow.camera.near=2,ae.shadow.camera.far=36;const xe=11;ae.shadow.camera.left=-xe,ae.shadow.camera.right=xe,ae.shadow.camera.top=xe,ae.shadow.camera.bottom=-xe,ae.shadow.bias=-5e-4,$.add(ae);const Ce=new Ag(13823976,.6);Ce.position.set(12,8,-10),$.add(Ce);const ge=new Je(new Qo(60,60),new nn({color:Le.floor,roughness:.96,metalness:0}));ge.rotation.x=-Math.PI/2,ge.position.y=0,ge.receiveShadow=!0,$.add(ge);const ze=new kE(32,32,Le.gridMajor,Le.gridMinor);ze.position.set(1.5,.006,0),ze.material.opacity=.55,ze.material.transparent=!0,$.add(ze),$.add(Xl(2.35,0,1.9,5.5,Le.zoneDb)),$.add(Xl(4.75,0,1.85,3.6,Le.zoneLogs)),$.add(Xl(7.1,0,1.95,5.5,Le.zoneFiles)),$.add(Xl(mi.x,mi.z,2.2,2.3,15000284));const _t=new Or;_t.position.copy(mi);const Ue=new Je(new an(1.55,1.25,1.55),new nn({color:Le.ceramic,roughness:.35,metalness:.06}));Ue.position.y=.68,Ue.castShadow=!0,Ue.receiveShadow=!0,_t.add(Ue);const et=new Je(new an(1.62,.16,1.62),new nn({color:Le.navy,roughness:.4,metalness:.25}));et.position.y=1.36,et.castShadow=!0,_t.add(et);for(let Te=0;Te<3;Te++){const Ve=new Je(new an(1.12,.07,.06),new nn({color:Te===0?Le.cobalt:Le.muted,emissive:Te===0?Le.cobalt:0,emissiveIntensity:.25}));Ve.position.set(0,.48+Te*.24,.78),_t.add(Ve)}$.add(_t);const it=new Or;it.position.copy(Ad);const qe=new Je(new Es(.16,.24,.75,16),new nn({color:Le.stone,roughness:.5}));qe.position.y=.4,qe.castShadow=!0,it.add(qe);const Ot=new Je(new Vo(.24,0),new nn({color:Le.crimson,emissive:Le.crimson,emissiveIntensity:.25,roughness:.3}));Ot.position.y=.98,it.add(Ot),$.add(it);const rt=new Or;rt.position.set($i.x,0,$i.z);const Mt=new Je(new an(1.9,.14,2.35),new nn({color:Le.teal,roughness:.42,metalness:.22}));Mt.position.y=.08,Mt.castShadow=!0,Mt.receiveShadow=!0,rt.add(Mt);const ot=new Je(new an(1.48,1.85,1.85),new PE({color:15135984,roughness:.14,metalness:.05,transmission:.45,transparent:!0,opacity:.86}));ot.position.y=1.08,ot.castShadow=!0,rt.add(ot);const Xt=new Ep(new K_(new an(1.5,1.87,1.87)),new gu({color:Le.teal,transparent:!0,opacity:.65}));Xt.position.y=1.08,rt.add(Xt);const lt=new Je(new Vo(.46,0),new nn({color:Le.tealBright,emissive:Le.teal,emissiveIntensity:.35,roughness:.22,metalness:.35}));lt.position.y=1.1,rt.add(lt);const qt=new Je(new Wo(1.18,.055,12,48),new nn({color:Le.teal,emissive:Le.tealBright,emissiveIntensity:.2,roughness:.3,metalness:.4}));qt.position.y=1.1,qt.rotation.x=Math.PI/2,rt.add(qt);const Nt=new Je(new vu(.65,.88,32),new la({color:Le.crimson,side:yi,transparent:!0,opacity:0}));Nt.position.set(-.92,1.1,-.55),Nt.rotation.y=Math.PI/2,rt.add(Nt);const cn=[];for(let Te=0;Te<6;Te++){const Ve=new Je(new an(.24,.24,.24),new nn({color:Te<4?Le.teal:Le.stone,emissive:Te<4?Le.tealBright:0,emissiveIntensity:Te<4?.2:0,roughness:.35,metalness:.25}));Ve.position.set(-.75+Te*.34,.2,1.52),Ve.castShadow=!0,rt.add(Ve),cn.push(Ve)}const H=new Je(new Es(.32,.32,.1,8),new nn({color:Le.brassBright,emissive:Le.brass,emissiveIntensity:.35,roughness:.25,metalness:.65}));H.position.set(1.18,.2,1.52),H.scale.setScalar(.01),rt.add(H),$.add(rt);const Yt=fs.find(Te=>Te.id==="data/backups/users_backup_2026-10-31.json"),ut=new Je(new Wo(.76,.055,12,36),new nn({color:Le.teal,emissive:Le.tealBright,emissiveIntensity:.3,roughness:.3,transparent:!0,opacity:0}));ut.rotation.x=Math.PI/2,ut.position.set(Yt.pos[0],.92,Yt.pos[2]),$.add(ut);const xt=fs.map(Te=>{const Ve=new nn({color:Le.ceramic,roughness:.42,metalness:.05}),ye=new nn({color:Le.stone,emissive:0,emissiveIntensity:0,roughness:.34,metalness:.2}),st=GA(Te,Ve,ye);return st.position.set(Te.pos[0],Te.pos[1],Te.pos[2]),st.userData.storeId=Te.id,$.add(st),{st:Te,group:st,baseMat:Ve,accentMat:ye}}),ve=[],gt=[],Pe=[],Be=[];fs.forEach((Te,Ve)=>{const ye=new F(Te.pos[0]-.45,.36,Te.pos[2]),st=new F(mi.x+.72,.52,mi.z+(Ve%3-1)*.28),$t=new F(-1.8,.12+Ve%4*.18,Te.pos[2]*.55+Math.sin(Ve*1.9)*.75),Ti=new F(.6,.95-Ve%3*.22,Te.pos[2]*1.05-Math.cos(Ve*1.5)*.45),es=new fc([st,$t,Ti,ye]);ve.push(es);const Zn=new Je(new xo(es,28,.028,6,!1),new la({color:Le.crimsonSoft,transparent:!0,opacity:.55}));$.add(Zn),gt.push(Zn);const zi=new F($i.x+.75,.75,$i.z+(Ve-4.5)*.12),ts=new F(.95,.45,Te.pos[2]),bi=new F(Te.pos[0]-1.2,.36,Te.pos[2]),pr=new fc([zi,ts,bi,ye]);Pe.push(pr);const ct=new Je(new xo(pr,28,.032,6,!1),new la({color:Le.cobaltSoft,transparent:!0,opacity:.72}));$.add(ct),Be.push(ct)});const C=new fc([new F(mi.x+.78,.8,0),new F(-2.5,.82,0),new F($i.x-.75,.8,0)]),w=new Je(new xo(C,18,.045,8,!1),new la({color:Le.teal,transparent:!0,opacity:.85}));$.add(w);const W=new qc(.11,14,14),O=fs.map((Te,Ve)=>{const ye=new nn({color:Le.crimson,emissive:Le.crimson,emissiveIntensity:.45,roughness:.2}),st=new Je(W,ye);return $.add(st),{mesh:st,mat:ye,t:Ve*.13%1,speed:.24+Ve%4*.04,st:Te}}),Y=new nn({color:Le.crimson,emissive:Le.crimson,emissiveIntensity:.6}),ie=new Je(new qc(.14,16,16),Y);ie.visible=!1,$.add(ie);let oe=S.current.targetYaw,te=S.current.targetPitch,Q=S.current.targetDist,fe=!1,N=0,ne=0,Z={x:0,y:0};const me=new OE,ce=new De,he=Te=>{fe=!0,N=Te.clientX,ne=Te.clientY,Z={x:Te.clientX,y:Te.clientY}},Ne=Te=>{if(!fe)return;const Ve=Te.clientX-N,ye=Te.clientY-ne;N=Te.clientX,ne=Te.clientY,S.current.targetYaw-=Ve*.006,S.current.targetPitch=Math.max(.24,Math.min(1.18,S.current.targetPitch+ye*.005))},Xe=Te=>{if(fe=!1,Math.hypot(Te.clientX-Z.x,Te.clientY-Z.y)<5){const ye=B.domElement.getBoundingClientRect();ce.x=(Te.clientX-ye.left)/ye.width*2-1,ce.y=-((Te.clientY-ye.top)/ye.height)*2+1,me.setFromCamera(ce,ue);const st=me.intersectObjects(xt.map($t=>$t.group),!0);if(st.length>0){let $t=st[0].object;for(;$t&&!$t.userData.storeId;)$t=$t.parent;$t&&$t.userData.storeId&&d(Ti=>Ti===$t.userData.storeId?null:$t.userData.storeId)}}};B.domElement.addEventListener("pointerdown",he),window.addEventListener("pointermove",Ne),window.addEventListener("pointerup",Xe);const se=()=>{if(!k)return;const Te=k.clientWidth||960,Ve=k.clientHeight||(i?420:520);ue.aspect=Te/Ve,ue.updateProjectionMatrix(),B.setSize(Te,Ve)},Fe=new ResizeObserver(se);Fe.observe(k);let je=!0;const Se=new IntersectionObserver(Te=>{je=Te.some(Ve=>Ve.isIntersecting)},{threshold:.05});Se.observe(k);let dt=0,Bt=performance.now();const Ht=new F;let ci=S.current.mode==="after"?1:0;const Us=Te=>{dt=requestAnimationFrame(Us);const Ve=Math.max(0,Math.min(.05,(Te-Bt)/1e3));if(Bt=Te,!je)return;const ye=S.current,st=ye.mode==="after";if(st&&(ye.simPhase==="scanning"||ye.simPhase==="purging"||ye.simPhase==="guarded"||ye.simPhase==="blocked"||ye.simPhase==="fault_rollback")&&(ye.simTimer+=Ve,ye.simPhase==="scanning"&&ye.simTimer>1.3?(ye.simPhase="purging",ye.simTimer=0,l("purging"),v(ye.injectFault?"Stage 2/4: Writing purge batch… fault injected at logs/app.log! Triggering atomic rollback.":"Stage 2/4: Atomic purge across 10 stores — blanking PII while keeping orders & security IDs intact.")):ye.simPhase==="purging"&&ye.injectFault&&ye.simTimer>1?(ye.simPhase="fault_rollback",ye.simTimer=0,l("fault_rollback"),v("Atomic rollback complete: snapshot restored cleanly, zero partial corruption, erasure.failed logged.")):ye.simPhase==="purging"&&!ye.injectFault&&ye.simTimer>1.7?(ye.simPhase="guarded",ye.simTimer=0,l("guarded"),v("Stage 3/4: HMAC tombstone sealed — Backup Restore Guard active on users_backup_2026-10-31.json.")):ye.simPhase==="guarded"&&ye.simTimer>1.4&&(ye.simPhase="certified",ye.simTimer=0,l("certified"),v("Stage 4/4: Ed25519 certificate issued & SHA-256 ledger head anchored. 0 orphans · Totals unchanged."))),oe+=(ye.targetYaw-oe)*Math.min(1,Ve*6),te+=(ye.targetPitch-te)*Math.min(1,Ve*6),Q+=(ye.targetDist-Q)*Math.min(1,Ve*6),ue.position.set(Ie.x+Math.sin(oe)*Math.cos(te)*Q,Ie.y+Math.sin(te)*Q,Ie.z+Math.cos(oe)*Math.cos(te)*Q),ue.lookAt(Ie),ci+=((st?1:0)-ci)*Math.min(1,Ve*5.2),rt.position.y=-2.35+ci*2.35,rt.visible=ci>.04,w.visible=ci>.15,lt.rotation.y+=Ve*(ye.simPhase==="purging"?2.4:.75),lt.rotation.x+=Ve*.25,qt.rotation.z+=Ve*(ye.simPhase==="blocked"?2.8:.45),ye.simPhase==="blocked"){const ct=Math.min(1,ye.simTimer/1.1);if(Nt.scale.setScalar(.8+ct*1.45),Nt.material.opacity=(1-ct)*.85,ie.visible=ye.simTimer<.9,ye.simTimer<.45){const Dn=ye.simTimer/.45;ie.position.lerpVectors(new F(mi.x+.4,.9,-.4),new F($i.x-.9,1.1,-.55),Dn),Y.color.setHex(Le.cobalt)}else{const Dn=Math.min(1,(ye.simTimer-.45)/.45);ie.position.lerpVectors(new F($i.x-.9,1.1,-.55),new F(mi.x-.4,1.5,-1.6),Dn),Y.color.setHex(Le.crimson)}}else if(!st&&ye.simPhase==="manual_del"){Nt.material.opacity=0;const ct=Te*85e-5%1;ie.visible=!0,ie.position.lerpVectors(new F(mi.x,.9,-.6),new F(Ad.x,.95,Ad.z),ct),Y.color.setHex(Le.crimson)}else Nt.material.opacity=0,ie.visible=!1;gt.forEach(ct=>{ct.visible=!st||ci<.35}),Be.forEach(ct=>{ct.visible=st&&ci>.2});const $t=st&&ye.simPhase==="certified";cn.forEach((ct,Dn)=>{const Hi=st&&(Dn<4||Dn===4&&ye.simPhase!=="idle"||Dn===5&&$t);ct.material.color.setHex(Hi?ye.simPhase==="fault_rollback"&&Dn===4?Le.brassBright:Le.tealBright:Le.stone),ct.material.emissive.setHex(Hi?Le.teal:0),ct.material.emissiveIntensity=Hi?.35:0});const Ti=$t?1:.01;H.scale.lerp(new F(Ti,Ti,Ti),Math.min(1,Ve*8)),H.rotation.y+=Ve*.9;const es=st&&(ye.simPhase==="guarded"||ye.simPhase==="certified")?.95:0;ut.material.opacity+=(es-ut.material.opacity)*Math.min(1,Ve*6),ut.rotation.z-=Ve*.6;const Zn=k.clientWidth||960,zi=k.clientHeight||(i?420:520),ts=.5+.5*Math.sin(Te*.0048);xt.forEach(({st:ct,group:Dn,accentMat:Hi},Oa)=>{const mr=ye.summaryMap[ct.id],Gi=mr?mr.found:ct.seedCount,T=ye.beforeMap[ct.id]||0;let U="mapped";st?ye.simPhase==="scanning"?U="scanning":ye.simPhase==="fault_rollback"?U=ct.id==="logs/app.log"?"fault":Gi>0?"retained":"empty":ye.simPhase==="purging"||ye.simPhase==="guarded"||ye.simPhase==="certified"?ct.action==="retain"?U="retained":ct.id==="data/backups/users_backup_2026-10-31.json"?U="guarded":Gi===0&&ct.seedCount===0?U="empty":ct.action==="null_fields"?U=ye.simPhase==="certified"?"retained":"cleared":U="cleared":mr?mr.found>0&&mr.action==="retain"?U="retained":mr.found>0?U="mapped":T>0?U="cleared":U="empty":U=Gi===0?"empty":ct.action==="retain"?"retained":"mapped":ye.simPhase==="manual_del"?U=ct.id==="shop.db:users"?"cleared":Gi>0?"alert":"empty":U=Gi>0?"exposed":"empty";const K=VA(U);Hi.color.setHex(K),Hi.emissive.setHex(U==="exposed"||U==="alert"?Le.crimson:U==="cleared"||U==="guarded"?Le.teal:0),Hi.emissiveIntensity=U==="exposed"||U==="alert"?.25+ts*.35:U==="cleared"||U==="guarded"?.22:.05;const j=Dn.userData.halo,X=ye.selectedId===ct.id;j.material.color.setHex(X?Le.navy:K),j.material.opacity=X?.95:U==="alert"?.5+ts*.4:.42,Dn.traverse(_e=>{_e.userData&&_e.userData.spin&&(_e.rotation.y+=Ve*1.1)});const de=O[Oa],Ee=!st&&Gi>0||st&&(ye.simPhase==="scanning"||ye.simPhase==="purging"||ye.simPhase==="idle");if(de.mesh.visible=Ee&&!(ye.simPhase==="manual_del"&&ct.id==="shop.db:users"),de.mesh.visible){const _e=ye.simPhase==="purging"?2.4:ye.simPhase==="scanning"?1.8:.85;de.t=(de.t+Ve*de.speed*_e)%1,(st?Pe[Oa]:ve[Oa]).getPointAt(de.t,de.mesh.position);const He=st?ye.simPhase==="purging"?Le.tealBright:Le.cobalt:Le.crimson;de.mat.color.setHex(He),de.mat.emissive.setHex(He)}const pe=y.current[ct.id];if(pe){Ht.set(ct.pos[0],1.18,ct.pos[2]).project(ue);const _e=(Ht.x*.5+.5)*Zn,be=(-Ht.y*.5+.5)*zi,He=Ht.z>-1&&Ht.z<1&&_e>-40&&_e<Zn+40&&be>-30&&be<zi+30;pe.style.transform=`translate3d(${_e.toFixed(1)}px, ${be.toFixed(1)}px, 0) translate(-50%, -50%)`,pe.style.opacity=He?"1":"0",pe.dataset.status=U}});const bi=y.current.__app;bi&&(Ht.set(mi.x,1.82,mi.z).project(ue),bi.style.transform=`translate3d(${((Ht.x*.5+.5)*Zn).toFixed(1)}px, ${((-Ht.y*.5+.5)*zi).toFixed(1)}px, 0) translate(-50%, -50%)`);const pr=y.current.__sidecar;pr&&(Ht.set($i.x,2.38,$i.z).project(ue),pr.style.transform=`translate3d(${((Ht.x*.5+.5)*Zn).toFixed(1)}px, ${((-Ht.y*.5+.5)*zi).toFixed(1)}px, 0) translate(-50%, -50%)`,pr.style.opacity=st&&ci>.65?"1":"0"),B.render($,ue)};return dt=requestAnimationFrame(Us),()=>{cancelAnimationFrame(dt),Fe.disconnect(),Se.disconnect(),B.domElement.removeEventListener("pointerdown",he),window.removeEventListener("pointermove",Ne),window.removeEventListener("pointerup",Xe),$.traverse(Te=>{Te.geometry&&Te.geometry.dispose(),Te.material&&(Array.isArray(Te.material)?Te.material.forEach(Ve=>Ve.dispose()):Te.material.dispose())}),B.dispose(),B.domElement.parentNode===k&&k.removeChild(B.domElement)}},[i]);const D=fs.find(k=>k.id===p)||null,P=D?A[D.id]:null,V=P?P.found:D?D.seedCount:0,J=re.useMemo(()=>s==="before"?o==="manual_del"?{badge:"bad",text:"1/9 cleared · 8 orphaned copies · No audit receipt"}:{badge:"bad",text:"9/10 stores exposed · Raw PII flows unguarded"}:o==="scanning"?{badge:"info",text:"Stage 1/4 · Scanning 10 stores"}:o==="purging"?{badge:"info",text:"Stage 2/4 · Atomic purge + business-record split"}:o==="fault_rollback"?{badge:"warn",text:"Fault rolled back · Snapshot intact · 0 partial edits"}:o==="guarded"?{badge:"ok",text:"Stage 3/4 · Restore Guard active on backup"}:o==="certified"?{badge:"ok",text:"Stage 4/4 · Ed25519 Signed · 0 orphans · Totals kept"}:o==="blocked"?{badge:"ok",text:"HTTP 403 Blocked · Recorded in SHA-256 ledger"}:{badge:"ok",text:"10/10 stores mapped · Sidecar active · 0 edits to app.py"},[s,o]);return u.jsxs("div",{className:"diorama-wrap"+(i?" compact":""),ref:f,children:[u.jsxs("div",{className:"diorama-toolbar",children:[u.jsxs("div",{className:"diorama-seg",role:"tablist","aria-label":"Architecture mode",children:[u.jsx("button",{type:"button",role:"tab","aria-selected":s==="before",className:s==="before"?"on before":"",onClick:()=>x("before"),children:"BEFORE: Raw PII Sprawl"}),u.jsx("button",{type:"button",role:"tab","aria-selected":s==="after",className:s==="after"?"on after":"",onClick:()=>x("after"),children:"AFTER: With ConsentMesh"})]}),u.jsxs("div",{className:"diorama-actions",children:[s==="before"?u.jsxs("button",{type:"button",className:"btn small danger",onClick:E,children:[u.jsx(ke,{name:"trash",size:13})," Simulate Manual Deletion"]}):u.jsxs(u.Fragment,{children:[u.jsxs("button",{type:"button",className:"btn small primary",onClick:I,children:[u.jsx(ke,{name:"play",size:12})," Run 1-Click Atomic Erasure"]}),u.jsxs("button",{type:"button",className:"btn small",onClick:R,children:[u.jsx(ke,{name:"shield",size:13})," Test Consent Gate (403)"]}),u.jsxs("label",{className:"check diorama-fault-check",children:[u.jsx("input",{type:"checkbox",checked:c,onChange:k=>h(k.target.checked)}),u.jsx("span",{children:"Inject Fault (Rollback)"})]})]}),r&&u.jsxs("button",{type:"button",className:"btn small",onClick:r,children:["Open Live Console ",u.jsx(ke,{name:"arrowRight",size:12})]})]})]}),u.jsxs("div",{className:"diorama-stage",children:[m?u.jsxs(u.Fragment,{children:[u.jsx("div",{className:"diorama-canvas-host",ref:g,"aria-label":"Interactive 3D visualization of ConsentMesh before and after across 10 storage locations"}),u.jsxs("div",{className:"diorama-labels","aria-hidden":"true",children:[u.jsxs("div",{className:"diorama-anchor source",ref:k=>{y.current.__app=k},children:[u.jsx("strong",{children:"Shop App"}),u.jsx("span",{children:"app.py (unmodified)"})]}),u.jsxs("div",{className:"diorama-anchor sidecar",ref:k=>{y.current.__sidecar=k},children:[u.jsx("strong",{children:"ConsentMesh Sidecar"}),u.jsx("span",{children:"Gate · Ledger · Ed25519"})]}),fs.map(k=>{const B=A[k.id],G=B?B.found:k.seedCount;return u.jsxs("button",{type:"button",className:"diorama-pin"+(p===k.id?" on":""),ref:q=>{y.current[k.id]=q},onClick:()=>d(q=>q===k.id?null:k.id),tabIndex:-1,children:[u.jsx("span",{className:"pin-dot"}),u.jsx("span",{className:"pin-name",children:k.short}),u.jsx("span",{className:"pin-cnt mono",children:G})]},k.id)})]}),u.jsxs("div",{className:"diorama-cam-controls","aria-label":"Camera controls",children:[u.jsx("button",{type:"button",onClick:()=>z(-2),title:"Zoom in","aria-label":"Zoom in",children:u.jsx(ke,{name:"plus",size:13})}),u.jsx("button",{type:"button",onClick:()=>z(2),title:"Zoom out","aria-label":"Zoom out",children:u.jsx(ke,{name:"minus",size:13})}),u.jsx("button",{type:"button",onClick:L,title:"Reset view","aria-label":"Reset camera view",children:u.jsx(ke,{name:"rotateCcw",size:13})})]}),u.jsx("div",{className:"diorama-hint",children:"Drag to orbit · Click any store to inspect"})]}):u.jsx(jA,{mode:s,summaryMap:A,onSelect:d,selectedId:p}),u.jsxs("div",{className:"diorama-hud-bottom",children:[u.jsx(Ke,{tone:J.badge,children:J.text}),u.jsx("span",{className:"diorama-hud-copy",children:M})]}),D&&u.jsxs("div",{className:"diorama-inspector",role:"dialog","aria-label":"Store details: "+D.id,children:[u.jsxs("div",{className:"diorama-insp-head",children:[u.jsxs("div",{children:[u.jsx("div",{className:"diorama-insp-title",children:yo(D.id)}),u.jsx("div",{className:"mono muted",style:{fontSize:11.5},children:D.id})]}),u.jsx("button",{type:"button",className:"copy-btn",onClick:()=>d(null),"aria-label":"Close inspector",children:"×"})]}),u.jsxs("div",{className:"row",style:{margin:"8px 0",gap:6},children:[u.jsxs(Ke,{tone:s==="before"&&V>0?"bad":WA(D.action==="retain"?"retained":"cleared").tone,children:[V," ",V===1?"record":"records"]}),u.jsx(Ke,{tone:"neutral",children:$c[D.action]||D.action})]}),u.jsxs("p",{className:"diorama-insp-copy",children:[u.jsx("strong",{children:"Before:"})," ",D.beforeRisk]}),u.jsxs("p",{className:"diorama-insp-copy",style:{marginTop:6},children:[u.jsx("strong",{children:"With ConsentMesh:"})," ",D.afterDetail]})]})]}),u.jsxs("div",{className:"diorama-legend",children:[u.jsxs("span",{children:[u.jsx("i",{className:"dl-sw crimson"})," Raw PII / Orphaned copy"]}),u.jsxs("span",{children:[u.jsx("i",{className:"dl-sw cobalt"})," Controlled scan / Conduit"]}),u.jsxs("span",{children:[u.jsx("i",{className:"dl-sw emerald"})," Cleared / Scrubbed / Restore Guard"]}),u.jsxs("span",{children:[u.jsx("i",{className:"dl-sw brass"})," Retained IDs / Rollback / Cert Seal"]})]})]})}const XA=[["en","EN"],["hi","हिन्दी"],["kn","ಕನ್ನಡ"]];function qA({lang:t,setLang:e,session:n,onNavigate:i,onQuickDemo:r}){const[s,a]=re.useState(null);return re.useEffect(()=>{let o=!0;const l=n&&n.subjectId||dr;return Ct("/gov/api/lineage/"+l).then(c=>{o&&c&&Array.isArray(c.summary)&&a(c.summary)}).catch(()=>{}),()=>{o=!1}},[n&&n.subjectId]),re.useEffect(()=>{if(!/^#(3d|diorama-3d)$/.test(location.hash))return;const o=setTimeout(()=>{var l;return(l=document.getElementById("diorama-3d"))==null?void 0:l.scrollIntoView({block:"start"})},400);return()=>clearTimeout(o)},[]),u.jsxs("div",{className:"landing-shell",children:[u.jsx("header",{className:"landing-nav",children:u.jsxs("div",{className:"landing-nav-inner",children:[u.jsxs("button",{type:"button",className:"landing-brand",onClick:()=>i("/"),children:[u.jsx("span",{className:"brand-mark",children:u.jsx(ke,{name:"shield",size:17})}),u.jsxs("div",{children:[u.jsx("div",{className:"brand-name",children:"ConsentMesh"}),u.jsx("div",{className:"brand-sub",children:"Privacy Governance Sidecar"})]})]}),u.jsxs("nav",{className:"landing-links","aria-label":"Pages",children:[u.jsx("a",{href:v_,children:"1 · The story"}),u.jsx("button",{type:"button",className:"step-on","aria-current":"page",children:"2 · 3D database tour"}),u.jsx("button",{type:"button",onClick:()=>i("/auth"),children:"3 · Sign in"})]}),u.jsxs("div",{className:"landing-nav-actions",children:[u.jsx("div",{className:"seg",role:"group","aria-label":"Language",children:XA.map(([o,l])=>u.jsx("button",{type:"button","aria-pressed":t===o,className:t===o?"on":"",onClick:()=>e(o),children:l},o))}),u.jsx("button",{type:"button",className:"btn small",onClick:()=>i("/auth"),children:n?"Switch Role":"Sign In"}),u.jsxs("button",{type:"button",className:"btn small primary",onClick:()=>i(n?"/app/consent":"/auth"),children:[n?"Open Workspace":"Launch Console",u.jsx(ke,{name:"arrowRight",size:13})]})]})]})}),u.jsxs("div",{className:"guidance-strip landing-guidance",role:"note",children:[u.jsx(ke,{name:"info",size:14}),u.jsxs("span",{children:[ba,Yn?" (Sample data: a synthetic server runs in your browser; nothing leaves this tab.)":""]}),u.jsx(Ke,{tone:Yn?"warn":"ok",children:Yn?"STATIC DEMO MODE":"LIVE BACKEND"})]}),u.jsxs("main",{children:[u.jsxs("section",{id:"diorama-3d",className:"landing-section",children:[u.jsxs("div",{className:"section-head",children:[u.jsx("div",{className:"section-eyebrow",children:"Interactive 3D Studio Diorama"}),u.jsx("h2",{children:"Before vs. After ConsentMesh — across all 10 real storage locations"}),u.jsx("p",{children:"Switch between unmanaged raw-PII sprawl and the ConsentMesh sidecar architecture. Run manual deletion to expose orphaned copies, or test 1-click atomic erasure, the HTTP 403 Policy Gate, and fault-injected rollback in real time."})]}),u.jsx(Ap,{initialMode:"before",liveSummary:s,onTryLiveAction:()=>i(n?"/app/data":"/auth?next=data")})]}),u.jsx("section",{className:"landing-section next-step","aria-label":"Next step",children:u.jsxs("div",{className:"footer-cta",children:[u.jsxs("div",{children:[u.jsx("h3",{children:"Next: sign in and try it live"}),u.jsx("p",{children:"Page 3 has the login, the two roles (customer and engineer), how the four stages work, and what is out of scope."})]}),u.jsx("div",{className:"row",children:u.jsxs("button",{type:"button",className:"btn primary",onClick:()=>i(n?"/app/consent":"/auth"),children:[n?"Open workspace":"Go to sign in (page 3)"," ",u.jsx(ke,{name:"arrowRight",size:14})]})})]})})]}),u.jsx("footer",{className:"landing-footer",children:u.jsxs("div",{className:"landing-footer-inner",children:[u.jsxs("div",{className:"row",style:{gap:8},children:[u.jsx("span",{className:"brand-mark small",children:u.jsx(ke,{name:"shield",size:13})}),u.jsx("span",{style:{fontWeight:600},children:"ConsentMesh"}),u.jsx("span",{className:"muted",children:"· CodeBharat 2026 · Team Bug Busters (CB26080)"})]}),u.jsx("p",{className:"muted",style:{fontSize:12},children:ba})]})})]})}const YA=[{step:"01",icon:"shield",title:"Non-Invasive Hook & Consent Gate",body:"Wraps the unmodified seed app (app.py SHA-256 verified) in-process. Withdrawing consent blocks POST /api/marketing/send/<id> immediately with HTTP 403 and logs the event."},{step:"02",icon:"layers",title:"10-Store Lineage Discovery",body:"Scans shop.db (users, orders, tickets, marketing_list), flat logs, JSON exports, session cache, analytics events, and backups using governance/config/data_map.json."},{step:"03",icon:"refresh",title:"Rollback-Safe Erasure & Restore Guard",body:"Snapshots files before erasing, keeps order totals and security IDs intact (0 orphans), scrubs new log writes for erased IDs, and prevents old backups from resurrecting erased people."},{step:"04",icon:"fileCheck",title:"Ed25519 Receipts & Breach Alerts",body:"Issues signed erasure certificates anchored to the append-only SHA-256 ledger. Flags bulk exports with rule scores, EN / HI / KN principal alerts, and Markdown regulator drafts."}],$A=["Third-party copies (such as an external SMS gateway) remain outside local erasure.","Manual exports, screenshots, or files copied outside runtime folders are not tracked.","Offline backup media outside data/backups is not scanned or modified.","Privileged OS users editing host files directly bypass application-layer hooks.","Identity verification uses a demo-grade local PIN/OTP gate rather than production SSO or MFA.","Hindi and Kannada templates are first drafts for fluent review; retention windows are configurable assumptions."];function KA({onQuickDemo:t}){return u.jsx("div",{className:"landing-shell info-sections",children:u.jsxs("main",{children:[u.jsxs("section",{id:"personas",className:"landing-section",children:[u.jsxs("div",{className:"section-head",children:[u.jsx("div",{className:"section-eyebrow",children:"Two Dedicated Portals"}),u.jsx("h2",{children:"Built for both the customer withdrawing consent and the engineer proving it"}),u.jsx("p",{children:"Each role enters a tailored Architectural Daylight workspace backed by the exact same live SQLite runtime and append-only audit ledger."})]}),u.jsxs("div",{className:"persona-grid",children:[u.jsxs("article",{className:"persona-card",children:[u.jsxs("div",{className:"persona-top",children:[u.jsx("span",{className:"persona-icon principal",children:u.jsx(ke,{name:"user",size:18})}),u.jsx(Ke,{tone:"info",children:"Data Principal · user_402"})]}),u.jsx("h3",{children:"Ananya Kulkarni (End Customer)"}),u.jsxs("p",{className:"persona-contrast",children:[u.jsx("strong",{children:"Before:"})," Granting takes one tap, withdrawing is buried, and copies survive in logs, exports, caches, and backups."]}),u.jsxs("ul",{className:"persona-list",children:[u.jsx("li",{children:"Symmetric 1-click Allow / Withdraw toggles per purpose"}),u.jsxs("li",{children:["Immediate live ",u.jsx("code",{children:"HTTP 403"})," test against the SMS route"]}),u.jsx("li",{children:"See all 10 scanned stores and trigger atomic erasure with a signed receipt"}),u.jsx("li",{children:"Read plain-language notices in English, Hindi, or Kannada"})]}),u.jsxs("button",{type:"button",className:"btn",onClick:()=>t("principal"),children:["Enter Customer Portal ",u.jsx(ke,{name:"arrowRight",size:13})]})]}),u.jsxs("article",{className:"persona-card featured",children:[u.jsxs("div",{className:"persona-top",children:[u.jsx("span",{className:"persona-icon operator",children:u.jsx(ke,{name:"shield",size:18})}),u.jsx(Ke,{tone:"ok",children:"Operator / Auditor · staff_1"})]}),u.jsx("h3",{children:"Privacy Engineer & Startup Auditor"}),u.jsxs("p",{className:"persona-contrast",children:[u.jsx("strong",{children:"Before:"})," Manual SQL deletes, grepped log files, accidental broken joins, stale backup resurrections, and no proof trail."]}),u.jsxs("ul",{className:"persona-list",children:[u.jsxs("li",{children:["Zero-edit sidecar wrapper with SHA-256 verification of ",u.jsx("code",{children:"app.py"})]}),u.jsx("li",{children:"Rollback-protected erasure preserving all 1,037 order totals & 0 orphans"}),u.jsx("li",{children:"Under-18 minor guardian gate monitor & at-rest export coverage meter"}),u.jsx("li",{children:"Rule-scored breach triage with Markdown regulator report drafts"})]}),u.jsxs("button",{type:"button",className:"btn primary",onClick:()=>t("operator"),children:["Enter Operator Console ",u.jsx(ke,{name:"arrowRight",size:13})]})]})]})]}),u.jsxs("section",{id:"how-it-works",className:"landing-section",children:[u.jsxs("div",{className:"section-head",children:[u.jsx("div",{className:"section-eyebrow",children:"Architecture Pipeline"}),u.jsx("h2",{children:"Four verifiable stages on a single offline Python process"}),u.jsx("p",{children:"No cloud services, no external databases, and no runtime LLMs — deterministic privacy operations executing directly against synthetic local data."})]}),u.jsx("div",{className:"pipeline-grid",children:YA.map(e=>u.jsxs("div",{className:"pipeline-card",children:[u.jsxs("div",{className:"pipeline-top",children:[u.jsx("span",{className:"pipeline-step mono",children:e.step}),u.jsx("span",{className:"pipeline-ico",children:u.jsx(ke,{name:e.icon,size:16})})]}),u.jsx("h3",{children:e.title}),u.jsx("p",{children:e.body})]},e.step))})]}),u.jsxs("section",{id:"scope",className:"landing-section",children:[u.jsxs("div",{className:"limits landing-limits",children:[u.jsxs("div",{className:"row",style:{justifyContent:"space-between",marginBottom:6},children:[u.jsx("h3",{style:{fontSize:15,fontWeight:700},children:"Transparent Scope & Boundaries"}),u.jsx(Ke,{tone:"warn",children:"Guidance Only"})]}),u.jsx("p",{className:"muted",style:{fontSize:13},children:"ConsentMesh discloses every mock, assumption, and boundary openly in both the dashboard and every signed erasure certificate."}),u.jsx("ul",{className:"limits-grid",children:$A.map(e=>u.jsx("li",{children:e},e))})]}),u.jsxs("div",{className:"footer-cta",children:[u.jsxs("div",{children:[u.jsx("h3",{children:"Ready to try it?"}),u.jsx("p",{children:"Pick a demo account at the top of this page, or jump straight into the workspace."})]}),u.jsx("div",{className:"row",children:u.jsxs("button",{type:"button",className:"btn primary",onClick:()=>t("operator"),children:["Launch Live Workspace ",u.jsx(ke,{name:"arrowRight",size:14})]})})]})]})]})})}function JA({onAuthenticated:t,onBack:e,nextTab:n="consent"}){const[i,r]=re.useState("principal"),[s,a]=re.useState("user_402"),[o,l]=re.useState("staff_1"),[c,h]=re.useState(""),[p,d]=re.useState(!1),[m,_]=re.useState(""),[M,v]=re.useState({ledger:null,pubkey:null});re.useEffect(()=>{let S=!0;return Promise.all([Ct("/gov/api/ledger/verify").catch(()=>null),Ct("/gov/api/pubkey").catch(()=>null)]).then(([A,b])=>{S&&v({ledger:A,pubkey:b})}),()=>{S=!1}},[]);const f=S=>{if(S.preventDefault(),_(""),!jm(c)){_(`Invalid demo verification code. Use offline OTP "${wr}" or "${Qi}".`);return}const A=qu.find(x=>x.id===s)||qu[0],b=Ir({role:"principal",actorId:"data_principal",subjectId:A.id,displayName:A.name});t(b,n)},g=S=>{if(S.preventDefault(),_(""),!o.trim()){_("Enter an operator ID (for example staff_1).");return}if(!jm(c)){_(`Invalid access PIN. Use "${Qi}" or offline OTP "${wr}".`);return}const A=Ir({role:"operator",actorId:o.trim(),subjectId:"user_402",displayName:"Privacy Operator ("+o.trim()+")"});t(A,n)},y=S=>{_("");const A=Ir(S==="operator"?{role:"operator",actorId:"staff_1",subjectId:"user_402",displayName:"Privacy Operator (staff_1)"}:{role:"principal",actorId:"data_principal",subjectId:"user_402",displayName:"Ananya Kulkarni"});t(A,n)};return u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"auth-shell",children:[u.jsxs("aside",{className:"auth-dossier","aria-label":"System trust telemetry",children:[u.jsxs("div",{children:[u.jsxs("button",{type:"button",className:"auth-back-link",onClick:e,children:[u.jsx(ke,{name:"arrowLeft",size:14})," Back to the 3D tour"]}),u.jsxs("div",{className:"auth-dossier-brand",children:[u.jsx("span",{className:"brand-mark",children:u.jsx(ke,{name:"shield",size:18})}),u.jsxs("div",{children:[u.jsx("div",{className:"brand-name",children:"ConsentMesh"}),u.jsx("div",{className:"brand-sub",children:"Role-Gated Local Governance"})]})]}),u.jsx("h1",{className:"auth-dossier-title",children:"Verified access before every consent or erasure change."}),u.jsx("p",{className:"auth-dossier-copy",children:"Preventing unverified callers from wiping another person’s records starts with role separation. Choose the Customer Privacy Portal or the Startup Operator Console."}),u.jsxs("div",{className:"telemetry-panel",children:[u.jsxs("div",{className:"telemetry-head",children:[u.jsx("span",{className:"mono",style:{fontSize:11.5,letterSpacing:"0.05em",textTransform:"uppercase"},children:"Live Runtime Telemetry"}),u.jsx(Ke,{tone:Yn?"warn":"ok",children:Yn?"STATIC DEMO MODE":"LIVE BACKEND"})]}),u.jsxs("div",{className:"telemetry-row",children:[u.jsx("span",{className:"muted",children:"Audit Hash Chain"}),M.ledger?u.jsx(Ke,{tone:M.ledger.ok?"ok":"bad",children:M.ledger.ok?`Intact · ${M.ledger.length} entries`:`Broken #${M.ledger.broken_at}`}):u.jsx("span",{className:"muted mono",style:{fontSize:12},children:"checking…"})]}),u.jsxs("div",{className:"telemetry-row",children:[u.jsx("span",{className:"muted",children:"Signing Key (Ed25519)"}),M.pubkey&&M.pubkey.fingerprint?u.jsx(mo,{value:M.pubkey.fingerprint,head:8,tail:6}):u.jsx("span",{className:"muted mono",style:{fontSize:12},children:"offline key"})]}),u.jsxs("div",{className:"telemetry-row",children:[u.jsx("span",{className:"muted",children:"Ledger Head"}),M.ledger&&M.ledger.head?u.jsx(mo,{value:M.ledger.head,head:8,tail:6}):u.jsx("span",{className:"muted mono",style:{fontSize:12},children:"genesis"})]})]})]}),u.jsxs("div",{className:"auth-disclosure",children:[u.jsx(ke,{name:"info",size:14}),u.jsxs("span",{children:[u.jsx("strong",{children:"Demo-grade stand-in:"})," As disclosed in ",u.jsx("code",{children:"docs/LIMITATIONS.md"}),", this offline prototype uses a local synthetic OTP/PIN gate (",u.jsx("code",{children:wr})," or"," ",u.jsx("code",{children:Qi}),") rather than production SSO/MFA."]})]})]}),u.jsx("main",{className:"auth-panel",children:u.jsxs("div",{className:"auth-card",children:[u.jsxs("div",{className:"auth-card-head",children:[u.jsx("h2",{children:"Sign in to ConsentMesh"}),u.jsx("p",{children:"Select a persona role to unlock the live governance workspace."})]}),u.jsxs("div",{className:"auth-role-tabs",role:"tablist","aria-label":"Account role",children:[u.jsxs("button",{type:"button",role:"tab","aria-selected":i==="principal",className:i==="principal"?"on":"",onClick:()=>{r("principal"),_(""),h("")},children:[u.jsx(ke,{name:"user",size:15}),u.jsx("span",{children:"Data Principal"})]}),u.jsxs("button",{type:"button",role:"tab","aria-selected":i==="operator",className:i==="operator"?"on":"",onClick:()=>{r("operator"),_(""),h("")},children:[u.jsx(ke,{name:"shield",size:15}),u.jsx("span",{children:"Operator / Auditor"})]})]}),m&&u.jsx("div",{style:{marginBottom:14},children:u.jsx(Wt,{tone:"bad",role:"alert",children:m})}),i==="principal"?u.jsxs("form",{className:"auth-form",onSubmit:f,children:[u.jsxs("label",{className:"field",children:[u.jsx("span",{children:"Synthetic customer account"}),u.jsx("select",{value:s,onChange:S=>a(S.target.value),children:qu.map(S=>u.jsxs("option",{value:S.id,children:[S.name," (",S.id,") — ",S.contact]},S.id))})]}),u.jsxs("div",{className:"field",children:[u.jsxs("div",{className:"row",style:{justifyContent:"space-between"},children:[u.jsx("label",{htmlFor:"otp-input",children:"6-digit verification OTP (offline)"}),u.jsxs("button",{type:"button",className:"btn small",onClick:()=>{d(!0),h(wr),_("")},children:[u.jsx(ke,{name:"key",size:12})," Send Demo OTP"]})]}),u.jsx("input",{id:"otp-input",type:"text",inputMode:"text",autoComplete:"one-time-code",placeholder:`Enter ${wr} or ${Qi}`,value:c,onChange:S=>h(S.target.value)}),p&&u.jsxs("div",{className:"otp-hint",children:[u.jsx(ke,{name:"check",size:13}),u.jsxs("span",{children:["Offline synthetic OTP generated: ",u.jsx("code",{className:"mono",children:wr})," (pre-filled)"]})]})]}),u.jsxs("button",{type:"submit",className:"btn primary auth-submit",children:["Verify & Open My Privacy Portal ",u.jsx(ke,{name:"arrowRight",size:14})]})]}):u.jsxs("form",{className:"auth-form",onSubmit:g,children:[u.jsxs("label",{className:"field",children:[u.jsx("span",{children:"Operator / Auditor ID"}),u.jsx("input",{type:"text",placeholder:"staff_1",value:o,onChange:S=>l(S.target.value)})]}),u.jsxs("label",{className:"field",children:[u.jsx("span",{children:"Workspace Access PIN"}),u.jsx("input",{type:"password",placeholder:`Enter ${Qi} (or ${wr})`,value:c,onChange:S=>h(S.target.value)})]}),u.jsxs("div",{className:"otp-hint neutral",children:[u.jsx(ke,{name:"lock",size:13}),u.jsxs("span",{children:["Offline demo access PIN: ",u.jsx("code",{children:Qi})]})]}),u.jsxs("button",{type:"submit",className:"btn primary auth-submit",children:["Open Compliance & Sidecar Console ",u.jsx(ke,{name:"arrowRight",size:14})]})]}),u.jsx("div",{className:"auth-divider",children:u.jsx("span",{children:"Instant Offline Demo Accounts"})}),u.jsxs("div",{className:"demo-quick-grid",children:[u.jsxs("button",{type:"button",className:"demo-quick-btn",onClick:()=>y("principal"),children:[u.jsx("span",{className:"dq-ico principal",children:u.jsx(ke,{name:"user",size:15})}),u.jsxs("div",{children:[u.jsx("strong",{children:"Enter as Ananya"}),u.jsx("span",{children:"user_402 · Customer Portal"})]})]}),u.jsxs("button",{type:"button",className:"demo-quick-btn",onClick:()=>y("operator"),children:[u.jsx("span",{className:"dq-ico operator",children:u.jsx(ke,{name:"shield",size:15})}),u.jsxs("div",{children:[u.jsx("strong",{children:"Enter as Operator"}),u.jsx("span",{children:"staff_1 · Full Console"})]})]})]}),u.jsx("p",{className:"auth-guidance",children:ba})]})})]}),u.jsx(KA,{onQuickDemo:y})]})}function ZA({session:t,onOpenData:e}){const n=Ko(t)||dr,[i,r]=re.useState(null),[s,a]=re.useState(null),o=re.useCallback(()=>{a(null),Ct("/gov/api/lineage/"+n).then(p=>r(p)).catch(p=>a(p.message))},[n]);re.useEffect(o,[o]);let l=null;try{l=JSON.parse(sessionStorage.getItem("cm_before_"+n)||"null")}catch{l=null}const c=i?i.summary.filter(p=>p.found>0&&p.action!=="retain"):[],h=i?i.summary.filter(p=>p.found>0&&p.action==="retain"):[];return u.jsxs("div",{className:"stack",children:[u.jsxs("div",{className:"page-head",children:[u.jsxs("div",{children:[u.jsxs("h1",{children:["3D Live Topology · ",n]}),u.jsx("p",{children:"Interactive Before vs After diorama hydrated with live 10-store lineage counts from the running server."})]}),u.jsxs("div",{className:"row",children:[u.jsxs("button",{type:"button",className:"btn",onClick:o,children:[u.jsx(ke,{name:"refresh",size:14})," Refresh Live Counts"]}),u.jsxs("button",{type:"button",className:"btn primary",onClick:e,children:[u.jsx(ke,{name:"database",size:14})," Manage Erasure"]})]})]}),s&&u.jsxs(Wt,{tone:"bad",role:"alert",children:["Could not load live lineage: ",s]}),i?u.jsxs(u.Fragment,{children:[u.jsxs("div",{className:"tiles",children:[u.jsx(sn,{value:i.summary.length,label:"Stores mapped"}),u.jsx(sn,{value:c.length,label:"Holding personal data",tone:c.length>0?"warn":"ok"}),u.jsx(sn,{value:h.length,label:"Retained (IDs / totals)"}),u.jsx(sn,{value:i.possible_total||0,label:"Name-only review hints"})]}),u.jsx(Sn,{title:"Live Architectural Light-Table",subtitle:"Click any 3D store node to inspect its risk profile, policy action, and live record count.",aside:u.jsx(Ke,{tone:"ok",children:"Live Data Bound"}),children:u.jsx(Ap,{initialMode:"after",liveSummary:i.summary,liveBefore:l,compact:!0})})]}):u.jsxs("p",{className:"row muted",children:[u.jsx(En,{})," Hydrating 3D topology from live lineage scan…"]})]})}function QA(){const[t,e]=re.useState(null);return re.useEffect(()=>{Ct("/gov/api/notice").then(e).catch(()=>e(!1))},[]),t===null?null:t===!1?u.jsx(Wt,{tone:"warn",children:"The privacy notice draft could not be loaded."}):u.jsx(Sn,{title:"Privacy notice (draft)",subtitle:t.status,aside:u.jsx(Ke,{tone:"info",children:"Shaped on DPDP Rule 3"}),children:u.jsx(Ss,{summary:t.title,children:u.jsxs("div",{className:"stack",style:{gap:10,marginTop:8},children:[u.jsx(rr,{caption:"What we use and why",head:["Use","Details involved","Why","Your choice"],rows:t.purposes.map(n=>[n.label,n.data.join(", "),n.why,n.optional?"Optional: you can stop it":"Needed to run the service"])}),u.jsxs("p",{style:{fontSize:13},children:[u.jsx("strong",{children:"Stopping a choice."})," ",t.withdraw]}),u.jsxs("p",{style:{fontSize:13},children:[u.jsx("strong",{children:"Your rights."})," ",t.rights]}),u.jsxs("p",{style:{fontSize:13},children:[u.jsx("strong",{children:"Questions and grievances."})," ",t.grievance]}),u.jsxs("p",{style:{fontSize:13},children:[u.jsx("strong",{children:"Complaints."})," ",t.complaint]}),u.jsxs("p",{style:{fontSize:13},children:[u.jsx("strong",{children:"What we keep by law."})," ",t.kept_by_law]}),u.jsx("p",{className:"muted",style:{fontSize:12},children:t.other_languages})]})})})}function eR({session:t}){const e=Ko(t)||dr,n=__(t),i=!t||t.role==="operator",{t:r,purposeName:s}=JS(),[a,o]=re.useState(null),[l,c]=re.useState(null),[h,p]=re.useState(null),[d,m]=re.useState(!1),[_,M]=re.useState(!1),[v,f]=re.useState(null),[g,y]=re.useState(null),S=re.useCallback(()=>{c(null),Promise.all([Ct("/gov/api/consent/"+e),Ct("/gov/api/ledger/verify"),Ct("/gov/api/ledger?subject="+e+"&limit=50"),Ct("/gov/api/minors")]).then(([D,P,V,J])=>o({c:D,v:P,l:V,m:J})).catch(D=>c(D.message))},[e]);re.useEffect(S,[S]);async function A(D,P){p(D.purpose),f(null);try{const V=await ds("/gov/api/consent/"+e,{purpose:D.purpose,action:P,actor:"data_principal",verified_by:n});f({tone:P==="grant"?"ok":"warn",text:s(D.purpose)+": "+r(P==="grant"?"granted":"withdrawn")+" (ledger #"+V.seq+")"}),S()}catch(V){f({tone:"bad",text:V.message})}finally{p(null)}}async function b(){m(!0),y(null);try{const D=await x_("/api/marketing/send/"+e,{method:"POST"}),P=await D.json().catch(()=>({}));if(D.ok){const V="HTTP 200 Allowed · Delivery permitted ("+(P.status||"sent")+")";y({tone:"ok",text:V}),f({tone:"ok",text:V})}else{const V=P.blocked?Qg(P.reason):P.error||D.statusText,J=P.ledger_seq?" · logged at #"+P.ledger_seq:"",k="HTTP "+D.status+" Blocked · "+V+J;y({tone:"bad",text:k}),f({tone:"warn",text:k})}S()}catch(D){y({tone:"bad",text:"Request failed: "+D.message})}finally{m(!1)}}async function x(){M(!0);try{const D=await Ct("/gov/api/ledger/verify");o(P=>P&&{...P,v:D}),f({tone:D.ok?"ok":"bad",text:D.ok?"Hash chain verified across all "+D.length+" ledger entries.":"Ledger integrity check failed at entry #"+D.broken_at+"."})}catch(D){f({tone:"bad",text:D.message})}finally{M(!1)}}if(l)return u.jsxs(Wt,{tone:"bad",role:"alert",children:["Could not load consent workspace: ",l]});if(!a)return u.jsxs("p",{className:"row muted",children:[u.jsx(En,{})," Loading consent controls…"]});const{c:E,v:I,l:R,m:L}=a,z=(R.events||[]).slice().reverse();return u.jsxs("div",{className:"stack",children:[u.jsxs("div",{className:"page-head",children:[u.jsxs("div",{children:[u.jsx("h1",{children:r("title")(e)}),u.jsx("p",{children:r("intro")})]}),u.jsxs("button",{type:"button",className:"btn",onClick:S,children:[u.jsx(ke,{name:"refresh",size:14})," Refresh"]})]}),r("draft")&&u.jsx(Wt,{tone:"info",children:r("draft")}),v&&u.jsxs(Wt,{tone:v.tone,role:"status",children:[v.text,u.jsx("button",{type:"button",className:"x","aria-label":"Dismiss",onClick:()=>f(null),children:"×"})]}),u.jsx("div",{className:"grid-3",children:E.purposes.map(D=>{const P=D.state==="granted",V=UA[D.purpose]||{name:D.purpose,does:""},J=P?"ok":D.state==="withdrawn"?"warn":"neutral";return u.jsxs(Sn,{title:s(D.purpose),subtitle:V.does,aside:u.jsx(Ke,{tone:J,children:r(D.state)}),children:[u.jsx("div",{className:"chips",children:D.fields.map(k=>u.jsx("span",{className:"chip",children:px(k)},k))}),u.jsxs("div",{className:"row",style:{justifyContent:"space-between",marginTop:12},children:[u.jsx("span",{className:"muted",style:{fontSize:12},children:D.updated_at?"Updated "+Xr(D.updated_at):"Never recorded"}),u.jsx(y_,{checked:P,busy:h===D.purpose,label:s(D.purpose)+" consent",onChange:()=>A(D,P?"withdraw":"grant")})]}),D.enforced_action&&u.jsxs("div",{className:"sandbox-bar",children:[u.jsxs("div",{style:{minWidth:0},children:[u.jsx("div",{style:{fontSize:11,fontWeight:700,color:"var(--muted)",textTransform:"uppercase",letterSpacing:"0.05em"},children:r("controls")}),u.jsx("div",{className:"mono",style:{fontSize:12,color:"var(--ink-2)"},children:D.enforced_action})]}),u.jsxs("button",{type:"button",className:"btn small",disabled:d,title:Yn?"Runs against the in-browser sample server":"Send live request to test enforcement",onClick:b,children:[d?u.jsx(En,{}):null,r("tryit")]}),g&&u.jsx("div",{style:{width:"100%",marginTop:2},children:u.jsx(Ke,{tone:g.tone,children:g.text})})]})]},D.purpose)})}),u.jsx(QA,{}),i?u.jsxs(Sn,{title:"Children's data protection (under 18)",subtitle:"Minor consent and verifiable guardian approval checks before marketing outreach",aside:u.jsxs(Ke,{tone:L.unverified_in_marketing_list>0?"bad":"ok",children:[u.jsx(ke,{name:L.unverified_in_marketing_list>0?"alert":"check",size:12}),L.unverified_in_marketing_list>0?L.unverified_in_marketing_list+" unverified in marketing":"No unverified minors"]}),children:[u.jsxs("div",{className:"tiles",children:[u.jsx(sn,{value:L.total_minors,label:"Under-18 accounts"}),u.jsx(sn,{value:L.in_marketing_list,label:"In marketing table",tone:L.in_marketing_list>0?"warn":"ok"}),u.jsx(sn,{value:L.unverified_in_marketing_list,label:"Unverified guardian check",tone:L.unverified_in_marketing_list>0?"bad":"ok"})]}),u.jsx(Ss,{summary:"Inspect "+L.minors.length+" under-18 account records",children:u.jsx("div",{style:{marginTop:8},children:u.jsx(rr,{caption:"Under-18 accounts and marketing gate status",head:["Account","Marketing List","Consent State","Guardian Check","SMS Gate"],rows:L.minors.map(D=>[u.jsx("span",{className:"mono",children:D.user_id}),D.in_marketing_list?u.jsx(Ke,{tone:"warn",children:"Present"}):u.jsx("span",{className:"muted",children:"Not present"}),r(D.consent_state),D.guardian_verified?u.jsx(Ke,{tone:"ok",children:"Verified"}):u.jsx(Ke,{tone:"bad",children:"Unverified"}),D.marketing_allowed?u.jsx(Ke,{tone:"ok",children:"Allowed"}):u.jsxs(Ke,{tone:"bad",children:["Blocked (",Qg(D.block_reason),")"]})])})})})]}):u.jsxs(Wt,{tone:"info",children:["Guardian safeguard active: under-18 accounts remain blocked from promotional outreach unless verifiable guardian approval is recorded. Switch to ",u.jsx("strong",{children:"Operator / Auditor"})," to inspect the full minor cohort report."]}),u.jsxs(Sn,{title:"Tamper-evident audit ledger",subtitle:"Append-only hash-chained consent and enforcement events",aside:u.jsxs("div",{className:"row",children:[u.jsxs(Ke,{tone:I.ok?"ok":"bad",children:[u.jsx(ke,{name:I.ok?"check":"alert",size:12}),I.ok?"Chain intact · "+I.length+" entries":"Broken at #"+I.broken_at]}),u.jsxs("button",{type:"button",className:"btn small",onClick:x,disabled:_,children:[_?u.jsx(En,{}):u.jsx(ke,{name:"refresh",size:13}),"Verify Chain"]})]}),children:[u.jsxs("div",{className:"row",style:{marginBottom:10,fontSize:12.5},children:[u.jsx("span",{className:"muted",children:"Head hash:"}),u.jsx(mo,{value:I.head})]}),u.jsx(rr,{caption:"Recent audit ledger events",head:["Seq","Timestamp","Event","Purpose","Entry Hash"],rows:z.slice(0,10).map(D=>[u.jsxs("span",{className:"mono num",children:["#",D.seq]}),u.jsx("span",{className:"num muted",children:Xr(D.ts)}),Zg(D.type),D.purpose?s(D.purpose):u.jsx("span",{className:"muted",children:"-"}),u.jsx(mo,{value:D.hash})])}),z.length>10&&u.jsx(Ss,{summary:"Show all "+z.length+" recorded entries",children:u.jsx("div",{style:{marginTop:8},children:u.jsx(rr,{caption:"Complete audit ledger events",head:["Seq","Timestamp","Event","Purpose","Entry Hash"],rows:z.map(D=>[u.jsxs("span",{className:"mono num",children:["#",D.seq]}),u.jsx("span",{className:"num muted",children:Xr(D.ts)}),Zg(D.type),D.purpose?s(D.purpose):u.jsx("span",{className:"muted",children:"-"}),u.jsx(mo,{value:D.hash})])})})})]})]})}function mx(t,e){const n=e?e[t.location]:null;return t.found>0&&t.action==="retain"?{key:"kept",label:t.found+" kept (IDs)"}:t.found>0?{key:"holds",label:t.found+(t.found===1?" record":" records")}:n>0?{key:"cleared",label:"Cleared (was "+n+")"}:{key:"none",label:"0 found"}}const tR=(t,e)=>t.length>e?t.slice(0,e-1)+"…":t,nR=[{key:"db",title:"Primary DB (SQLite)",x:224,w:182},{key:"logs",title:"Logs & Telemetry",x:422,w:182},{key:"files",title:"Exports, Cache & Backups",x:620,w:184}],iR=[["holds","Holds personal data"],["kept","Retained IDs only (tax/audit)"],["cleared","Cleared by erasure"],["none","Scanned, 0 found"]],rR=()=>u.jsx("ul",{className:"legend","aria-label":"Map legend",children:iR.map(([t,e])=>u.jsxs("li",{children:[u.jsx("span",{className:"sw "+t}),e]},t))});function sR({summary:t,before:e,subjectId:n=dr}){const s={x:18,y:146,w:150,h:78},a=s.x+s.w,o=s.y+s.h/2,l=nR.map(h=>{const p=t.filter(M=>BA(M.location)===h.key),d=p.length>4?46:54,m=p.length>4?10:16,_=p.map((M,v)=>({row:M,st:mx(M,e),x:h.x+12,y:50+v*(d+m),w:h.w-24,h:d}));return{...h,nodes:_}}),c=l.flatMap(h=>h.nodes);return u.jsxs("svg",{viewBox:"0 0 820 372",className:"lmap",role:"img","aria-label":"Architecture data map of "+t.length+" storage locations scanned for "+n,children:[l.map(h=>u.jsxs("g",{children:[u.jsx("rect",{x:h.x,y:14,width:h.w,height:344,rx:"10",className:"col-bg"}),u.jsx("text",{x:h.x+12,y:34,className:"col-hd",children:h.title})]},h.key)),u.jsx("g",{children:c.map(({row:h,st:p,x:d,y:m,h:_})=>{const M=m+_/2,v=d-a,f=a+v*.42,g=a+v*.58;return u.jsx("path",{d:`M ${a} ${o} C ${f.toFixed(1)} ${o}, ${g.toFixed(1)} ${M}, ${d} ${M}`,className:"edge "+p.key},"e-"+h.location)})}),u.jsxs("g",{children:[u.jsx("rect",{x:s.x,y:s.y,width:s.w,height:s.h,className:"hub-rect"}),u.jsx("text",{x:s.x+s.w/2,y:s.y+35,textAnchor:"middle",className:"hub1",children:n}),u.jsx("text",{x:s.x+s.w/2,y:s.y+54,textAnchor:"middle",className:"hub2",children:"Data Principal"})]}),u.jsx("g",{children:c.map(({row:h,st:p,x:d,y:m,w:_,h:M})=>u.jsxs("g",{className:"node "+p.key,transform:`translate(${d} ${m})`,children:[u.jsx("title",{children:h.location+": "+p.label}),u.jsx("rect",{width:_,height:M,rx:"7"}),u.jsx("text",{x:11,y:22,className:"n1",children:tR(yo(h.location),21)}),u.jsx("text",{x:11,y:39,className:"n2",children:p.label})]},h.location))})]})}const aR={holds:"warn",kept:"info",cleared:"ok",none:"neutral"},oR=[["en","English"],["hi","हिन्दी"],["kn","ಕನ್ನಡ"]],lR=t=>t<950?"under 1 second":(t/1e3).toFixed(1)+" seconds",cR=t=>{if(!t.completed_at||!t.requested_at)return"-";const e=(new Date(t.completed_at)-new Date(t.requested_at))/1e3;return e<1?"under 1 s":Math.round(e)+" s"};function e0(t){try{return JSON.parse(sessionStorage.getItem("cm_before_"+t)||"null")}catch{return null}}function uR(t,e,n){return hh.map(i=>{const r=t.filter(h=>Kc(h.location)===i);if(!r.length)return null;const s=r.filter(h=>h.found>0&&h.action!=="retain").length,a=r.filter(h=>h.found>0&&h.action==="retain").length,o=r.filter(h=>h.found===0&&e&&e[h.location]>0).length;let l="neutral",c="Nothing found";return s?(l="warn",c=s+(s===1?" holds data":" hold data")):o?(l="ok",c="Cleared"):a&&(l="info",c="Kept on purpose"),i==="Third party"&&n&&n.status==="pending"&&(l="warn",c="Pending acknowledgement"),{name:i,places:r.length,tone:l,text:c}}).filter(Boolean)}function dR({st:t,onAdvance:e,onReset:n,onPurge:i,fixtures:r,msg:s}){const a=t.rule_8_3,o=a.active?a.override==="on"?"On (demo switch)":"In force":"Starts "+a.effective_from;return u.jsxs(Sn,{title:"Locked store (DPDP Rule 8(3))",subtitle:`Encrypted holdbox retaining required transaction data & logs for at least ${a.min_days} days from ${a.effective_from}`,aside:u.jsx(Ke,{tone:a.active?"ok":"neutral",children:o}),children:[u.jsx("p",{className:"muted",style:{fontSize:13,marginBottom:10},children:"When active, erasure removes personal data from every working system at once and seals an encrypted copy here (key kept apart). Each item is deleted automatically on its own date; no screen or service can read it."}),t.holds.length===0?u.jsx("p",{className:"muted",style:{fontSize:13},children:"Nothing is sealed in the locked store for this person."}):u.jsx(rr,{caption:"Locked store items",head:["Sealed","What","Items left","Deleted between","Status","Intact"],rows:t.holds.map(l=>[u.jsx("span",{className:"num muted",children:Xr(l.sealed_at)}),Object.entries(l.categories).map(([c,h])=>h+(c==="db"?" DB rows":" log lines")).join(", "),u.jsxs("span",{className:"mono num",children:[l.items_remaining," / ",l.items_total]}),l.status==="purged"?"All deleted "+l.purged_at:(l.next_delete_after||"-")+" to "+(l.last_delete_after||"-"),u.jsx(Ke,{tone:l.status==="held"?"warn":"ok",children:l.status==="held"?"Locked":"Deleted"}),l.integrity_ok===null?"-":l.integrity_ok?u.jsx(Ke,{tone:"ok",children:"Yes"}):u.jsx(Ke,{tone:"bad",children:"NO"})])}),u.jsxs("div",{className:"row tight",style:{marginTop:12},children:[u.jsx("button",{type:"button",className:"btn small",onClick:i,children:"Run deletion check now"}),u.jsx("button",{type:"button",className:"btn small",onClick:e,children:"Demo: advance clock +400 days"}),u.jsx("button",{type:"button",className:"btn small",onClick:n,children:"Demo: reset clock"})]}),s&&u.jsx("p",{role:"status",className:"muted",style:{marginTop:8,fontSize:12.5},children:s})]})}function fR({session:t}){const e=Ko(t)||dr,n=__(t),i="cm_before_"+e,[r,s]=re.useState(null),[a,o]=re.useState(null),[l,c]=re.useState(null),[h,p]=re.useState(null),[d,m]=re.useState(null),[_,M]=re.useState(null),[v,f]=re.useState(null),[g,y]=re.useState(null),[S,A]=re.useState(""),[b,x]=re.useState(!1),[E,I]=re.useState("2d"),[R,L]=re.useState(null),[z,D]=re.useState(null),[P,V]=re.useState(""),[J,k]=re.useState(null),[B,G]=re.useState(!1),[q,$]=re.useState(null),[ue,Ie]=re.useState(!1),[ee,ae]=re.useState(!1),[xe,Ce]=re.useState(()=>e0(e)),[ge,ze]=re.useState("en"),[_t,Ue]=re.useState(null),[et,it]=re.useState(null),[qe,Ot]=re.useState({}),rt=re.useRef(null),Mt=re.useCallback(async()=>{try{const[O,Y,ie]=await Promise.all([Ct("/gov/api/lineage/"+e),Ct("/gov/api/vendor/"+e),Ct("/gov/api/hold/"+e)]);rt.current=O,s(O),m(Y),M(ie),Ce(e0(e)),A(new Date().toLocaleTimeString()),y(null)}catch(O){y(O.message)}},[e]),ot=re.useCallback(async()=>{try{const[O,Y,ie]=await Promise.all([Ct("/gov/api/erasure"),Ct("/gov/api/at-rest-scan"),Ct("/gov/api/legal-hold/"+e)]);o(O.requests||[]),c(Y),p(ie)}catch(O){y(O.message)}},[e]);re.useEffect(()=>{Mt(),ot()},[Mt,ot]),re.useEffect(()=>{if(!b)return;const O=setInterval(()=>{document.hidden||Mt()},5e3);return()=>clearInterval(O)},[b,Mt]);const Xt=a&&a.find(O=>O.status==="completed"),lt=!!Xt;re.useEffect(()=>{if(!Xt){Ue(null);return}let O=!0;return Ct("/gov/api/erasure/"+Xt.request_id+"/summary?lang="+ge).then(Y=>{O&&Ue(Y.text)}).catch(Y=>{O&&Ue("Could not load summary: "+Y.message)}),()=>{O=!1}},[Xt&&Xt.request_id,ge,d&&d.status]);const qt=()=>{L("review"),D(null),V(""),k(null)},Nt=async()=>{try{const O=await ds("/gov/api/otp/request",{user_id:e});D(O),L("code"),k(null)}catch(O){k(O.message)}},cn=async O=>{try{const Y=await ds("/gov/api/demo/rule-8-3",{mode:O?"on":"auto",verified_by:n});M(ie=>ie&&{...ie,rule_8_3:Y})}catch(Y){y(Y.message)}},H=async O=>{Ie(O);try{await ds("/gov/api/demo/vendor-fault",{fail_next:O?1:0,verified_by:n})}catch(Y){y(Y.message),Ie(!1)}},Yt=async(O,Y,ie)=>{try{const oe=await ds(O,{...Y,verified_by:n});f(ie(oe)),Mt(),ot()}catch(oe){f("Could not run action: "+oe.message)}},ut=async()=>{G(!0),$(null),k(null);const O=rt.current.summary,Y=Object.fromEntries(O.map(ie=>[ie.location,ie.found]));try{sessionStorage.setItem(i,JSON.stringify(Y))}catch{}Ce(Y);try{const ie=await ds("/gov/api/erasure/"+e,{trigger:"on_demand",dry_run:!1,otp:P});L(null),Ie(!1);const oe=O.filter(N=>N.found>0&&N.action!=="retain"&&N.layer!=="third_party"),te=oe.reduce((N,ne)=>N+ne.found,0),Q=ie.hold,fe=O.filter(N=>N.found>0&&N.action==="retain").reduce((N,ne)=>N+ne.found,0);$({tone:"ok",title:`Completed in ${lR(ie.duration_ms)}. ${te} records ${Q?"removed from every working system":"erased"} across ${oe.length} places.`,body:[Q?`${Q.items} item(s) holding transaction details under DPDP Rule 8(3) were sealed in the locked store and will be deleted automatically between ${Q.first_delete_after} and ${Q.last_delete_after}.`:"",fe?`${fe} traffic-log line was retained on purpose (IDs only, no name or phone).`:"",`Certificate ${ie.cert_id} issued. Checks passed: zero PII remaining on re-scan, zero orphaned orders or tickets, order totals unchanged.`].filter(Boolean)})}catch(ie){try{sessionStorage.removeItem(i)}catch{}ie.status===403?k("That one-time code was not accepted. Request a new code."):(L(null),$({tone:"bad",title:"Erasure did not complete; nothing was changed",body:[ie.message]}))}finally{G(!1),Mt(),ot()}},xt=async()=>{ae(!0);try{m(await ds("/gov/api/erasure/"+e+"/vendor-retry",{verified_by:n}))}catch(O){y(O.message)}finally{ae(!1),Mt(),ot()}},ve=async O=>{it(O);try{const Y=await Ct("/gov/api/certificates/"+O+"/verify");Ot(ie=>({...ie,[O]:Y}))}catch(Y){$({tone:"bad",title:"Verification failed for "+O,body:[Y.message]})}finally{it(null)}};if(g&&!r)return u.jsxs(Wt,{tone:"bad",role:"alert",children:["Could not load data footprint: ",g]});if(!r||!a||!l||!h||!d||!_)return u.jsxs("p",{className:"row muted",children:[u.jsx(En,{})," Scanning storage locations…"]});const gt=kA(r.summary),Pe=gt.filter(O=>O.found>0&&O.action!=="retain"),Be=gt.filter(O=>O.found>0&&O.action==="retain"),C=d.status==="pending",w=uR(gt,lt?xe:null,d),W=l.total_rows>0?Math.round(l.rows_without_pii/l.total_rows*100):100;return u.jsxs("div",{className:"stack",children:[u.jsxs("div",{className:"page-head",children:[u.jsxs("div",{children:[u.jsxs("h1",{children:["Data Footprint · ",e]}),u.jsx("p",{children:"Live lineage scan across all sinks, OTP-gated atomic erasure, Rule 8(3) locked store, and Ed25519 receipts."})]}),u.jsxs("div",{className:"row",children:[u.jsxs("div",{className:"row",style:{marginRight:4},children:[u.jsx(y_,{checked:b,label:"Auto-refresh every 5 seconds",onChange:()=>x(O=>!O)}),u.jsx("span",{className:"muted",style:{fontSize:12.5},children:"Live (5s)"})]}),u.jsxs("button",{type:"button",className:"btn",onClick:()=>{Mt(),ot()},children:[u.jsx(ke,{name:"refresh",size:14})," Refresh"]})]})]}),q&&u.jsxs(Wt,{tone:q.tone,role:"status",children:[u.jsx("button",{type:"button",className:"x",onClick:()=>$(null),"aria-label":"Dismiss",children:"×"}),u.jsx("strong",{children:q.title}),q.body.map((O,Y)=>u.jsx("div",{style:{marginTop:3},children:O},Y))]}),g&&u.jsx(Wt,{tone:"bad",role:"alert",children:g}),u.jsx("div",{className:"sinks","aria-label":"Status by sink group",children:w.map(O=>u.jsxs("div",{className:"sink "+O.tone,children:[u.jsx("b",{children:O.name}),u.jsxs("span",{children:[O.places," ",O.places===1?"place":"places"]}),u.jsx("em",{children:O.text})]},O.name))}),u.jsxs("div",{className:"tiles",children:[u.jsx(sn,{value:gt.length,label:"Stores scanned"}),u.jsx(sn,{value:Pe.length,label:"Holding personal data",tone:Pe.length>0?"warn":"ok"}),u.jsx(sn,{value:Be.length,label:"Retained (tax/audit)"}),u.jsx(sn,{value:a.length,label:"Erasure certificates",tone:a.length>0?"ok":""})]}),u.jsxs(Sn,{title:"Storage Architecture Flow",subtitle:"Discovery status across SQLite tables, logs, exports, caches, backups, and third-party hooks",aside:u.jsxs("div",{className:"row",children:[u.jsxs("div",{className:"seg",role:"group","aria-label":"Visualization mode",children:[u.jsx("button",{type:"button",className:E==="2d"?"on":"",onClick:()=>I("2d"),children:"2D Architecture Map"}),u.jsx("button",{type:"button",className:E==="3d"?"on":"",onClick:()=>I("3d"),children:"3D Live Topology"})]}),u.jsxs("span",{className:"muted num",style:{fontSize:12},children:["Last scan ",S]})]}),children:[E==="2d"?u.jsxs(u.Fragment,{children:[u.jsx(sR,{summary:gt,before:lt?xe:null,subjectId:e}),u.jsx(rR,{})]}):u.jsx(Ap,{initialMode:"after",liveSummary:gt,liveBefore:lt?xe:null,compact:!0}),u.jsx(Ss,{summary:"Store inventory ("+gt.length+" locations)",children:u.jsx("div",{style:{marginTop:8},children:u.jsx(rr,{caption:"Storage locations scanned for this principal",head:["Sink","Store","Status","Matched Records","Policy Action"],rows:gt.map(O=>{const Y=mx(O,lt?xe:null);return[Kc(O.location),u.jsxs("div",{children:[u.jsx("div",{style:{fontWeight:500},children:yo(O.location)}),u.jsx("div",{className:"mono muted",style:{fontSize:11.5},children:O.location})]}),u.jsx(Ke,{tone:aR[Y.key]||"neutral",children:Y.label}),u.jsx("span",{className:"num mono",children:O.found}),$c[O.action]||O.action]})})})}),(r.possible_matches||[]).length>0&&u.jsx(Ss,{summary:"Possible unverified matches ("+r.possible_matches.length+")",children:u.jsx("div",{style:{marginTop:8},children:u.jsx(Wt,{tone:"warn",children:"Matched by display name only — never erased automatically to prevent false positives."})})})]}),u.jsxs(Sn,{title:"Delete "+e+"'s personal data",subtitle:"Target under 60 seconds across internal sinks with rollback safety and a single-use 6-digit OTP",tone:lt?void 0:"danger",children:[u.jsx("p",{style:{fontSize:13.5,color:"var(--ink-2)"},children:"Erasing removes or blanks personal fields in every matching place above. Order amounts and totals remain unchanged so accounting records stay intact."}),!lt&&u.jsxs("div",{className:"stack",style:{gap:8,marginTop:12},children:[u.jsxs("label",{className:"check demo-ctl",children:[u.jsx("input",{type:"checkbox",checked:_.rule_8_3.override==="on",onChange:O=>cn(O.target.checked)}),u.jsxs("span",{children:["Demo control: apply ",u.jsx("strong",{children:"DPDP Rule 8(3)"})," now, as it applies from ",_.rule_8_3.effective_from," (seal transaction details for 1 year instead of deleting immediately)"]})]}),u.jsxs("label",{className:"check demo-ctl",children:[u.jsx("input",{type:"checkbox",checked:ue,onChange:O=>H(O.target.checked)}),u.jsxs("span",{children:["Demo control: simulate a ",u.jsx("strong",{children:"503 outage"})," on the mock SMS provider (to demonstrate retry queue handling)"]})]})]}),u.jsx("div",{className:"row",style:{marginTop:14},children:u.jsx("button",{type:"button",className:"btn danger",disabled:lt||B,onClick:qt,children:B?u.jsxs(u.Fragment,{children:[u.jsx(En,{})," Erasing…"]}):lt?"Already Erased":u.jsxs(u.Fragment,{children:[u.jsx(ke,{name:"trash",size:14})," Erase ",e,"'s Data"]})})}),B&&u.jsx("div",{style:{marginTop:12},children:u.jsxs(Wt,{role:"status",children:[u.jsx(En,{})," Atomic pass running: scan → snapshot → apply → re-scan → verify totals → sign Ed25519 receipt → notify SMS provider."]})})]}),(lt||C)&&u.jsxs(Sn,{title:"Did every place confirm?",tone:C?"warnbox":void 0,children:[u.jsxs("ul",{className:"gate",children:[u.jsxs("li",{children:[u.jsx(Ke,{tone:"ok",children:"Confirmed"})," Internal stores: re-scan found zero remaining PII, and a signed Ed25519 certificate was issued."]}),u.jsxs("li",{children:[d.status==="acknowledged"&&u.jsxs(u.Fragment,{children:[u.jsx(Ke,{tone:"ok",children:"Confirmed"})," SMS provider (mock): acknowledged the deletion."]}),d.status==="none"&&u.jsxs(u.Fragment,{children:[u.jsx(Ke,{children:"Not needed"})," SMS provider (mock): this person's number was never shared with it."]}),C&&u.jsxs(u.Fragment,{children:[u.jsx(Ke,{tone:"warn",children:"Pending acknowledgement"})," SMS provider (mock) returned ",u.jsx("code",{children:"503 Service Unavailable"})," (attempt ",d.attempts,"). Local erasure was not blocked."]})]})]}),C&&u.jsxs("div",{className:"row",style:{marginTop:10},children:[u.jsxs("span",{className:"muted",style:{fontSize:12.5},children:["Simulated retry queue next due: ",Xr(d.next_retry_at)]}),u.jsx("button",{type:"button",className:"btn primary small",onClick:xt,disabled:ee,children:ee?u.jsxs(u.Fragment,{children:[u.jsx(En,{})," Retrying…"]}):"Retry provider now"})]})]}),lt&&_t!==null&&u.jsx(Sn,{title:"Plain-language summary for the customer",subtitle:"Draft only — Hindi and Kannada templates are first drafts for fluent review.",aside:u.jsx("div",{className:"seg",role:"tablist","aria-label":"Message language",children:oR.map(([O,Y])=>u.jsx("button",{type:"button",role:"tab","aria-selected":ge===O,className:ge===O?"on":"",onClick:()=>ze(O),children:Y},O))}),children:u.jsx("pre",{lang:ge,children:_t})}),u.jsx(dR,{st:_,fixtures:Yn,msg:v,onAdvance:()=>Yt("/gov/api/clock",{advance_days:400},O=>"Demo clock moved forward to "+String(O.sim_now).slice(0,10)+". Run deletion check now."),onReset:()=>Yt("/gov/api/clock",{reset:!0},()=>"Demo clock reset to real time."),onPurge:()=>Yt("/gov/api/hold/purge",{},O=>O.purged_items+" sealed item(s) deleted as of "+O.as_of+".")}),u.jsxs(Sn,{title:"Kept for tax and accounting records",subtitle:h.basis,children:[u.jsxs("div",{className:"tiles",children:[u.jsx(sn,{value:h.count,label:"Orders kept"}),u.jsx(sn,{value:"₹"+h.total.toLocaleString("en-IN"),label:"Total order value"}),u.jsx(sn,{value:h.years+" years",label:"Retained from order date"})]}),h.logs&&u.jsxs("p",{className:"muted",style:{fontSize:12.8,marginTop:10},children:[u.jsx("strong",{children:"Logs:"})," ",h.logs.text]}),h.orders.length>0&&u.jsx(Ss,{summary:"Show the "+h.count+" kept orders",children:u.jsx("div",{style:{marginTop:8},children:u.jsx(rr,{caption:"Kept tax and accounting orders",head:["Order","Item","Amount","Status","Order Date","GST Minimum","Kept Until","Rule 8(3) Personal Data Until"],rows:h.orders.map(O=>[u.jsx("span",{className:"mono",children:O.id}),O.item,"₹"+(O.amount??0).toLocaleString("en-IN"),O.status,Xr(O.created_at).slice(0,10),O.gst_minimum_until||"-",O.keep_until||"-",O.rule_8_3_personal_data_until||"-"])})})})]}),u.jsxs("div",{className:"grid-2",children:[u.jsx(Sn,{title:"Erasure History & Signed Receipts",subtitle:"Ed25519 certificates anchored to the audit ledger",children:a.length===0?u.jsx("p",{className:"muted",children:"No erasure requests executed yet."}):u.jsx(rr,{caption:"Erasure requests and cryptographic receipts",head:["Request","Status","Took","Provider","Certificate"],rows:a.map(O=>{const Y=qe[O.cert_id],ie=Y&&Y.valid&&Y.ledger_ok;return[u.jsx("span",{className:"mono",children:O.request_id}),u.jsx(Ke,{tone:O.status==="completed"?"ok":"warn",children:O.status}),u.jsx("span",{className:"num muted",children:cR(O)}),O.vendor_status==="pending"?u.jsx(Ke,{tone:"warn",children:"pending"}):O.vendor_status||"-",O.cert_id?u.jsxs("div",{className:"row",children:[u.jsxs("a",{className:"btn small",href:Yn?Bc("certificate.json"):qS("/gov/api/certificates/"+O.cert_id+".html"),target:"_blank",rel:"noopener noreferrer",children:[u.jsx(ke,{name:"external",size:12})," View"]}),u.jsxs("button",{type:"button",className:"btn small",disabled:et===O.cert_id,onClick:()=>ve(O.cert_id),children:[et===O.cert_id?u.jsx(En,{}):u.jsx(ke,{name:"check",size:12}),"Verify"]}),Y&&u.jsx(Ke,{tone:ie?"ok":"bad",children:ie?Y.ledger_anchored?"Ed25519 + Anchored":"Ed25519 Valid":"Invalid"})]}):"-"]})})}),u.jsx(Sn,{title:"At-Rest Export Monitor",subtitle:l.location||"Export artifact scanner",aside:l.exists&&u.jsx(Ke,{tone:l.rows_with_pii>0?"warn":"ok",children:l.rows_with_pii>0?l.rows_with_pii+" rows hold PII":"Zero PII exposed"}),children:l.exists?u.jsxs("div",{className:"stack",style:{gap:12},children:[u.jsxs("div",{children:[u.jsxs("div",{className:"row",style:{justifyContent:"space-between",fontSize:12.5,marginBottom:6},children:[u.jsx("span",{children:"Anonymised row coverage"}),u.jsxs("span",{className:"mono num",children:[l.rows_without_pii," / ",l.total_rows," rows clean (",W,"%)"]})]}),u.jsx("div",{className:"meter-track",children:u.jsx("div",{className:"meter-fill "+(l.rows_with_pii===0?"ok":""),style:{width:W+"%"}})})]}),(l.pii_fields||[]).length>0&&u.jsxs("div",{children:[u.jsx("div",{className:"muted",style:{fontSize:12,marginBottom:4},children:"Detected PII fields in remaining rows"}),u.jsx("div",{className:"chips",children:l.pii_fields.map(O=>u.jsx("span",{className:"chip",children:O},O))})]})]}):u.jsx("p",{className:"muted",children:"No export artifact found at rest."})})]}),R&&u.jsx(QS,{title:R==="review"?"Erase all personal data for "+e+"?":"Confirm it is you",onClose:()=>{B||L(null)},actions:R==="review"?u.jsxs(u.Fragment,{children:[u.jsx("button",{type:"button",className:"btn",onClick:()=>L(null),children:"Cancel"}),u.jsx("button",{type:"button",className:"btn danger",onClick:Nt,children:"Send me a one-time code"})]}):u.jsxs(u.Fragment,{children:[u.jsx("button",{type:"button",className:"btn",onClick:()=>L(null),disabled:B,children:"Cancel"}),u.jsx("button",{type:"button",className:"btn danger",onClick:ut,disabled:B||!/^\d{6}$/.test(P),children:B?u.jsxs(u.Fragment,{children:[u.jsx(En,{})," Erasing…"]}):"Confirm and erase"})]}),children:R==="review"?u.jsxs("div",{className:"stack",style:{gap:10},children:[u.jsxs("p",{className:"muted",style:{fontSize:13},children:["This changes ",Pe.length," place(s) (",Pe.reduce((O,Y)=>O+Y.found,0)," matched records):"]}),u.jsx("ul",{style:{margin:0,paddingLeft:18,fontSize:13},children:Pe.map(O=>u.jsxs("li",{children:[u.jsx("strong",{children:yo(O.location)}),": ",$c[O.action]||O.action," (",O.found,")"]},O.location))}),Be.length>0&&u.jsxs("p",{className:"muted",style:{fontSize:12.5},children:["Kept on purpose: ",Be.map(O=>yo(O.location)).join(", ")," (IDs only). Order totals stay for tax and accounting."]}),_.rule_8_3.active&&u.jsxs(Wt,{tone:"warn",children:[u.jsx("strong",{children:"DPDP Rule 8(3) active."})," Personal details in the shop DB and application log are removed from working systems now and sealed in the locked store for 1 year before automatic deletion."]}),u.jsx("p",{className:"muted",style:{fontSize:12.5},children:"Expected time: under 60 seconds. If anything fails mid-way, working files roll back and no certificate is issued. Next you will enter a single-use 6-digit code."}),J&&u.jsx(Wt,{tone:"bad",role:"alert",children:J})]}):u.jsxs("div",{className:"stack",style:{gap:10},children:[u.jsxs(Wt,{tone:"warn",children:["Demo mode: no SMS is sent, so the single-use code is shown here: ",u.jsx("strong",{className:"code",children:z&&z.demo_code})," (valid for 5 minutes)."]}),u.jsx("label",{htmlFor:"otp-erase",style:{fontSize:13,fontWeight:600},children:"Enter the 6-digit code"}),u.jsx("input",{id:"otp-erase",className:"otp",inputMode:"numeric",autoComplete:"one-time-code",maxLength:6,value:P,onChange:O=>V(O.target.value.replace(/\D/g,"")),autoFocus:!0}),J&&u.jsx(Wt,{tone:"bad",role:"alert",children:J}),u.jsx("div",{children:u.jsx("button",{type:"button",className:"btn small",onClick:()=>{V(""),Nt()},disabled:B,children:"Send a new code"})})]})})]})}const hR=[["en","EN"],["hi","हिन्दी"],["kn","ಕನ್ನಡ"]],pR={high:"bad",medium:"warn",med:"warn",low:"info"};function mR({session:t}){const e=Ko(t)||dr,n=!t||t.role==="operator",[i,r]=re.useState(null),[s,a]=re.useState(null),[o,l]=re.useState({}),[c,h]=re.useState({}),[p,d]=re.useState({}),[m,_]=re.useState(null),[M,v]=re.useState(!1),[f,g]=re.useState(null),[y,S]=re.useState(null),A=re.useCallback(()=>{a(null),Ct("/gov/api/incidents").then(R=>r(R.incidents||[])).catch(R=>a(R.message))},[]);re.useEffect(A,[A]);async function b(){v(!0),g(null);try{const R=await x_("/api/admin/export?table=users",{headers:{"X-Actor":"staff_9"}});R.ok||R.status===403?(g({tone:"warn",text:"Sandbox bulk export invoked as staff_9 (HTTP "+R.status+"). Incident rules evaluated against live access logs."}),A()):g({tone:"bad",text:"Export simulation returned HTTP "+R.status})}catch(R){g({tone:"bad",text:"Simulation failed: "+R.message})}finally{v(!1)}}async function x(R,L){const z="alert:"+R.id;if(h(D=>({...D,[R.id]:L})),!(o[R.id]&&o[R.id][L])){_(z);try{const D=await Ct("/gov/api/incidents/"+R.id+"/alerts?lang="+L+"&user="+e),P=typeof D=="string"?{[L]:D}:{...o[R.id]||{},...D.en?{en:D.en}:{},...D.hi?{hi:D.hi}:{},...D.kn?{kn:D.kn}:{},...D.text&&!D[L]?{[L]:D.text}:{}};Object.keys(P).length===0&&(P[L]=JSON.stringify(D,null,2)),l(V=>({...V,[R.id]:P}))}catch(D){l(P=>({...P,[R.id]:{...P[R.id]||{},[L]:"Error: "+D.message}}))}finally{_(null)}}}async function E(R){const L="draft:"+R.id;_(L);try{const z=await Ct("/gov/api/incidents/"+R.id+"/regulator-draft");d(D=>({...D,[R.id]:typeof z=="string"?z:z.markdown||JSON.stringify(z,null,2)}))}catch(z){d(D=>({...D,[R.id]:"Error: "+z.message}))}finally{_(null)}}async function I(R,L){try{await navigator.clipboard.writeText(L),S(R),setTimeout(()=>S(z=>z===R?null:z),1400)}catch{}}return s?u.jsxs(Wt,{tone:"bad",role:"alert",children:["Could not load incidents: ",s]}):i?u.jsxs("div",{className:"stack",children:[u.jsxs("div",{className:"page-head",children:[u.jsxs("div",{children:[u.jsx("h1",{children:n?"Incident Triage":"Privacy Alerts · "+e}),u.jsx("p",{children:"Rule-scored access anomalies, principal alert previews (EN / HI / KN), and draft regulator notifications."})]}),u.jsxs("button",{type:"button",className:"btn",onClick:A,children:[u.jsx(ke,{name:"refresh",size:14})," Refresh"]})]}),f&&u.jsxs(Wt,{tone:f.tone,role:"status",children:[f.text,u.jsx("button",{type:"button",className:"x","aria-label":"Dismiss",onClick:()=>g(null),children:"×"})]}),i.length===0?u.jsxs(Sn,{title:"No open incidents",children:[u.jsx("p",{className:"muted",children:"All monitored API endpoints and access logs are currently within normal thresholds."}),n&&u.jsxs("div",{className:"sandbox-bar",style:{marginTop:14},children:[u.jsxs("div",{children:[u.jsx("div",{style:{fontSize:12,fontWeight:600,color:"var(--ink)"},children:"Live Sandbox Trigger"}),u.jsxs("div",{className:"muted",style:{fontSize:12},children:["Calls ",u.jsx("code",{children:"GET /api/admin/export?table=users"})," as ",u.jsx("code",{children:"staff_9"})," to trigger live breach rule evaluation."]})]}),u.jsxs("button",{type:"button",className:"btn small danger",disabled:M,onClick:b,children:[M?u.jsx(En,{}):u.jsx(ke,{name:"alert",size:13}),"Demo Trigger: Simulate staff_9 Bulk Export"]})]})]}):i.map(R=>{const L=R.rules_fired||[],z=L.reduce((B,G)=>B+(Number(G.score)||0),0),D=Math.min(100,Math.round(z/50*100)),P=c[R.id]||"en",V=o[R.id],J=V&&(V[P]||V.en),k=p[R.id];return u.jsxs(Sn,{tone:R.severity==="high"?"danger":void 0,title:u.jsx("span",{className:"mono",children:R.id}),subtitle:`${R.actor} invoked ${R.endpoint} · ${R.people_count} customer records · Detected ${Xr(R.detected_at)}`,aside:u.jsxs("div",{className:"row",children:[u.jsx(Ke,{tone:pR[R.severity]||"neutral",children:(HA[R.severity]||R.severity)+" severity"}),u.jsxs(Ke,{tone:"neutral",children:["Board due: ",Xr(R.board_report_due)]})]}),children:[u.jsxs("div",{children:[u.jsxs("div",{className:"row",style:{justifyContent:"space-between",fontSize:12.5,marginBottom:6},children:[u.jsx("span",{style:{fontWeight:600},children:"Anomaly Rule Score"}),u.jsxs("span",{className:"mono num",children:[z," / 50 trigger threshold"]})]}),u.jsx("div",{className:"meter-track",children:u.jsx("div",{className:"meter-fill "+(z>=50?"bad":""),style:{width:D+"%"}})})]}),u.jsx(Ss,{summary:"Triggered detection rules ("+L.length+")",children:u.jsx("div",{style:{marginTop:8},children:u.jsx(rr,{caption:"Rules fired for "+R.id,head:["Rule","Weight","Observation","Definition"],rows:L.map(B=>[u.jsx("span",{className:"mono",style:{fontWeight:600},children:B.rule}),u.jsxs("span",{className:"mono num",children:["+",B.score]}),B.why,u.jsx("span",{className:"muted",children:zA[B.rule]||"-"})])})})}),u.jsxs("div",{style:{marginTop:12},children:[u.jsx("div",{className:"muted",style:{fontSize:12,marginBottom:4},children:"Exposed personal data attributes"}),u.jsx("div",{className:"chips",children:(R.fields||[]).map(B=>u.jsx("span",{className:"chip",children:px(B)},B))})]}),u.jsxs("div",{className:"row",style:{marginTop:14},children:[u.jsxs("button",{type:"button",className:"btn small",disabled:m==="alert:"+R.id,onClick:()=>x(R,P),children:[m==="alert:"+R.id?u.jsx(En,{}):u.jsx(ke,{name:"alert",size:13}),"Preview Principal Alert (",e,")"]}),u.jsxs("button",{type:"button",className:"btn small",disabled:m==="draft:"+R.id,onClick:()=>E(R),children:[m==="draft:"+R.id?u.jsx(En,{}):u.jsx(ke,{name:"external",size:13}),"Prepare Regulator Draft"]})]}),V&&u.jsxs("div",{style:{marginTop:14},children:[u.jsxs("div",{className:"row",style:{justifyContent:"space-between",marginBottom:4},children:[u.jsxs("div",{className:"row",children:[u.jsx("span",{style:{fontSize:12.5,fontWeight:600},children:"Principal Notice Draft"}),u.jsx("div",{className:"seg",role:"group","aria-label":"Alert preview language",children:hR.map(([B,G])=>u.jsx("button",{type:"button",className:P===B?"on":"",onClick:()=>x(R,B),children:G},B))})]}),J&&u.jsxs("button",{type:"button",className:"btn small",onClick:()=>I("alert:"+R.id,J),children:[u.jsx(ke,{name:y==="alert:"+R.id?"check":"copy",size:12}),y==="alert:"+R.id?"Copied":"Copy"]})]}),u.jsx("pre",{children:J})]}),k&&u.jsxs("div",{style:{marginTop:14},children:[u.jsxs("div",{className:"row",style:{justifyContent:"space-between",marginBottom:4},children:[u.jsx("span",{style:{fontSize:12.5,fontWeight:600},children:"Regulator Report Draft (Markdown)"}),u.jsxs("button",{type:"button",className:"btn small",onClick:()=>I("draft:"+R.id,k),children:[u.jsx(ke,{name:y==="draft:"+R.id?"check":"copy",size:12}),y==="draft:"+R.id?"Copied":"Copy Markdown"]})]}),u.jsx("pre",{children:k})]})]},R.id)})]}):u.jsxs("p",{className:"row muted",children:[u.jsx(En,{})," Loading incident detections…"]})}const gR={built:["ok","Built"],partial:["warn","Partly built"],gap:["bad","Gap"],not_applicable:["neutral","Does not apply"]},vR=[["all","All"],["todo","Needs work"],["built","Built"],["not_applicable","Does not apply"]],ls=t=>new Date(t+"T00:00:00").toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"});function _R(){const[t,e]=re.useState(null),[n,i]=re.useState(null),[r,s]=re.useState(""),[a,o]=re.useState("all"),l=re.useCallback(async d=>{try{e(await Ct("/gov/api/dpdp-readiness"+(d?"?as_of="+d:""))),i(null)}catch(m){i(m.message)}},[]);re.useEffect(()=>{l("")},[l]);const c=d=>{s(d),l(d)};if(n&&!t)return u.jsxs(Wt,{tone:"bad",role:"alert",children:["Could not load this page: ",n]});if(!t)return u.jsxs("p",{className:"muted",children:[u.jsx(En,{})," Loading…"]});const h=t.rules.filter(d=>a==="all"||(a==="todo"?d.status==="gap"||d.status==="partial":d.status===a)),p=(t.counts.gap||0)+(t.counts.partial||0);return u.jsxs("div",{className:"stack",children:[u.jsxs("div",{children:[u.jsx("h2",{children:"DPDP readiness"}),u.jsx("p",{className:"muted",children:"India's Digital Personal Data Protection Rules, 2025 start binding the shop's own duties on a fixed date. This page shows what is already built, what is partly built and what is still missing, so the shop can prepare before then."})]}),u.jsxs(Sn,{title:"Countdown",aside:t.as_of!==new Date().toISOString().slice(0,10)&&u.jsxs(Ke,{tone:"info",children:["Showing ",ls(t.as_of)]}),children:[u.jsxs("div",{className:"countdown",children:[u.jsx("div",{className:"big","aria-live":"polite",children:t.deadline_passed?"In force":t.days_left}),u.jsxs("div",{children:[u.jsx("strong",{children:t.deadline_passed?"The shop's duties have started":"days until "+ls(t.deadline)}),u.jsx("div",{className:"muted",children:t.deadline_passed?"Rules 3, 5 to 16, 22 and 23 apply from "+ls(t.deadline)+".":"That is when Rules 3, 5 to 16, 22 and 23 start to apply."})]})]}),u.jsx("ol",{className:"timeline",children:t.timeline.map(d=>u.jsxs("li",{className:d.in_force?"on":"",children:[u.jsx("strong",{children:ls(d.date)})," ",u.jsx(Ke,{tone:d.in_force?"ok":"neutral",children:d.in_force?"in force":"not yet"}),u.jsx("div",{className:"muted",children:d.what})]},d.date))}),u.jsxs("div",{className:"row tight",children:[u.jsx("label",{htmlFor:"asof",children:"Check how ready we are on"}),u.jsx("input",{id:"asof",type:"date",value:r||t.as_of,onChange:d=>d.target.value&&c(d.target.value)}),u.jsxs("button",{className:"btn ghost small",onClick:()=>c(t.deadline),children:["Jump to ",ls(t.deadline)]}),u.jsx("button",{className:"btn ghost small",disabled:!r,onClick:()=>c(""),children:"Back to today"})]}),u.jsx("p",{className:"muted",children:t.date_note})]}),u.jsxs("div",{className:"tiles",children:[u.jsx(sn,{value:t.counts.built||0,tone:"ok",label:"built"}),u.jsx(sn,{value:t.counts.partial||0,label:"partly built"}),u.jsx(sn,{value:t.counts.gap||0,tone:t.counts.gap?"bad":"ok",label:"gaps"}),u.jsx(sn,{value:t.counts.not_applicable||0,label:"do not apply to a shop"})]}),p>0&&u.jsxs(Wt,{tone:"warn",children:[u.jsxs("strong",{children:[p," rules ",t.deadline_passed?"still need work.":"need work before "+ls(t.deadline)+"."]})," Each one below says what is missing and what the shop has to do."]}),u.jsx("div",{className:"seg",role:"tablist","aria-label":"Filter rules",children:vR.map(([d,m])=>u.jsx("button",{role:"tab","aria-selected":a===d,className:a===d?"on":"",onClick:()=>o(d),children:m},d))}),u.jsx("div",{className:"rules",children:h.map(d=>{const[m,_]=gR[d.status];return u.jsxs("section",{className:"rule "+d.status,"aria-label":"Rule "+d.rule,children:[u.jsxs("header",{children:[u.jsxs("h3",{children:["Rule ",d.rule,": ",d.title]}),u.jsxs("span",{children:[u.jsx(Ke,{tone:m,children:_})," ",u.jsx(Ke,{tone:d.in_force?"ok":"neutral",children:d.in_force?"in force":"from "+ls(d.in_force_from)})]})]}),d.build&&u.jsxs("p",{children:[u.jsx("strong",{children:"What the app does."})," ",d.build]}),d.gap&&u.jsxs("p",{children:[u.jsx("strong",{children:d.status==="not_applicable"?"Why it does not apply.":"What is missing."})," ",d.gap]}),d.status!=="not_applicable"&&u.jsxs("p",{children:[u.jsx("strong",{children:"What the shop must do."})," ",d.action]})]},d.rule)})}),u.jsxs("p",{className:"muted",children:[t.not_covered," Source: ",t.source]})]})}const _s=[["consent","sliders",eR],["data","database",fR],["topology","cube",ZA],["incidents","alert",mR],["readiness","fileCheck",_R]],xR=[["en","EN"],["hi","हिन्दी"],["kn","ಕನ್ನಡ"]],yR=["Third-party copies (for example, an external SMS gateway) sit outside local erasure.","Manual exports, screenshots, or files copied outside the workspace are not tracked.","Offline backup media outside data/backups is not scanned or modified.","Direct host filesystem edits by a privileged OS user bypass application interceptors.","Identity checks use a demo PIN/OTP gate rather than production SSO or MFA.","Hindi and Kannada translations are initial drafts for review; retention defaults are configurable assumptions."];function Rd(){const t=(location.hash||"").replace(/^#/,"");if(!t||t==="/")return{view:"landing",tab:"consent",next:"consent"};const[e,n]=t.split("?"),i=new URLSearchParams(n||"");if(e==="/auth"){const r=i.get("next");return{view:"auth",tab:"consent",next:_s.some(([s])=>s===r)?r:"consent"}}if(e.startsWith("/app/")){const r=e.slice(5),s=_s.some(([a])=>a===r)?r:"consent";return{view:"app",tab:s,next:s}}return _s.some(([r])=>r===e)?{view:"app",tab:e,next:e}:{view:"landing",tab:"consent",next:"consent"}}function SR(){const[t,e]=re.useState(Rd),[n,i]=re.useState($S),[r,s]=re.useState(()=>{try{return localStorage.getItem("cm_lang")||"en"}catch{return"en"}}),[a,o]=re.useState(0);vs[r]||s("en"),re.useEffect(()=>{document.documentElement.lang=r;try{localStorage.setItem("cm_lang",r)}catch{}},[r]),re.useEffect(()=>{const y=()=>e(Rd());return window.addEventListener("hashchange",y),()=>window.removeEventListener("hashchange",y)},[]);const l=y=>{const S=y.startsWith("#")?y:"#"+y;location.hash!==S&&(location.hash=S),e(Rd()),window.scrollTo({top:0,behavior:"auto"})};re.useEffect(()=>{t.view==="app"&&!n&&l("/auth?next="+t.tab)},[t.view,t.tab,n]),re.useEffect(()=>{if(t.view!=="app"||!n)return;let y=!0;return Ct("/gov/api/incidents").then(S=>{y&&S&&Array.isArray(S.incidents)&&o(S.incidents.length)}).catch(()=>{}),()=>{y=!1}},[t.view,t.tab,n]);const c=(y,S="consent")=>{i(y),l("/app/"+(_s.some(([A])=>A===S)?S:"consent"))},h=y=>{const S=Ir(y==="operator"?{role:"operator",actorId:"staff_1",subjectId:"user_402",displayName:"Privacy Operator (staff_1)"}:{role:"principal",actorId:"data_principal",subjectId:"user_402",displayName:"Ananya Kulkarni"});i(S),l("/app/consent")},p=()=>{if(!n)return;const y=n.role==="operator"?Ir({role:"principal",actorId:"data_principal",subjectId:n.subjectId||dr,displayName:"Ananya Kulkarni"}):Ir({role:"operator",actorId:"staff_1",subjectId:n.subjectId||dr,displayName:"Privacy Operator (staff_1)"});i(y)},d=()=>{KS(),i(null),l("/")},m=vs[r]||vs.en;if(t.view==="landing")return u.jsx(sc.Provider,{value:{lang:r,setLang:s},children:u.jsx(qA,{lang:r,setLang:s,session:n,onNavigate:l,onQuickDemo:h})});if(t.view==="auth"||!n)return u.jsx(sc.Provider,{value:{lang:r,setLang:s},children:u.jsx(JA,{onAuthenticated:c,onBack:()=>l("/"),nextTab:t.next||"consent"})});const _=_s.find(([y])=>y===t.tab)||_s[0],M=_[2],v=Ko(n),f=n.role==="principal",g=y=>f&&m["ptab_"+y]?m["ptab_"+y]:m["tab_"+y];return u.jsxs(sc.Provider,{value:{lang:r,setLang:s},children:[u.jsx("a",{className:"skip",href:"#main",children:"Skip to content"}),u.jsxs("div",{className:"shell",children:[u.jsxs("aside",{className:"sidebar","aria-label":"Workspace navigation",children:[u.jsxs("button",{type:"button",className:"brand brand-btn",onClick:()=>l("/"),children:[u.jsx("span",{className:"brand-mark",children:u.jsx(ke,{name:"shield",size:18})}),u.jsxs("div",{style:{textAlign:"left"},children:[u.jsx("div",{className:"brand-name",children:"ConsentMesh"}),u.jsx("div",{className:"brand-sub",children:f?"Customer Portal":"Operator Console"})]})]}),u.jsx("div",{className:"side-label",children:f?"Privacy Controls":"Governance"}),u.jsx("nav",{className:"side-nav",role:"tablist","aria-label":"Sections",children:_s.map(([y,S])=>u.jsxs("button",{type:"button",role:"tab","aria-selected":t.tab===y,className:"nav-item"+(t.tab===y?" on":""),onClick:()=>l("/app/"+y),children:[u.jsx(ke,{name:S,size:16}),u.jsx("span",{children:g(y)}),y==="incidents"&&a>0&&u.jsx("span",{className:"nav-count","aria-label":a+" open incidents",children:a})]},y))}),u.jsx("div",{className:"side-spacer"}),u.jsxs("div",{className:"side-foot-links",children:[u.jsxs("a",{className:"side-link",href:v_,children:[u.jsx(ke,{name:"arrowLeft",size:14})," 1 · The Story"]}),u.jsxs("button",{type:"button",className:"side-link",onClick:()=>l("/"),children:[u.jsx(ke,{name:"globe",size:14})," Overview & 3D Landing"]}),u.jsxs("button",{type:"button",className:"side-link",onClick:d,children:[u.jsx(ke,{name:"logOut",size:14})," Sign Out"]})]}),u.jsxs("div",{className:"subject-box",children:[u.jsxs("div",{className:"subject-top",children:[u.jsx("span",{className:"muted",style:{fontSize:11.5},children:"Active Subject"}),u.jsx("span",{className:"subject-id",children:v})]}),u.jsxs("div",{className:"subject-top",children:[u.jsx("span",{className:"muted",style:{fontSize:11.5},children:"Role"}),u.jsx(Ke,{tone:f?"info":"ok",children:n.roleLabel})]}),u.jsxs("div",{className:"status-dot",children:[u.jsx("span",{className:"dot"+(Yn?" warn":"")}),u.jsx("span",{children:Yn?"Static Demo Mode":"Live Backend"})]})]})]}),u.jsxs("div",{className:"workspace",children:[u.jsxs("header",{className:"topbar",children:[u.jsxs("div",{className:"topbar-left",children:[u.jsx("span",{className:"crumb",children:g(_[0])}),u.jsx("span",{className:"crumb-sep","aria-hidden":"true",children:"/"}),u.jsx("span",{className:"crumb-sub",children:m["sub_"+_[0]]})]}),u.jsxs("div",{className:"topbar-right",children:[u.jsxs("button",{type:"button",className:"btn small",onClick:p,title:"Switch between Data Principal and Operator / Auditor views",children:[u.jsx(ke,{name:"swap",size:13}),f?"Switch to Operator":"Switch to Customer"]}),u.jsx("div",{className:"seg",role:"group","aria-label":"Language",children:xR.map(([y,S])=>u.jsx("button",{type:"button","aria-pressed":r===y,className:r===y?"on":"",onClick:()=>s(y),children:S},y))}),u.jsx("button",{type:"button",className:"btn small mobile-only",onClick:d,"aria-label":"Sign out",children:u.jsx(ke,{name:"logOut",size:13})})]})]}),u.jsxs("div",{className:"guidance-strip",role:"note",children:[u.jsx(ke,{name:"info",size:14}),u.jsxs("span",{children:[ba,Yn?" (Sample data: a synthetic server runs in your browser; nothing leaves this tab.)":""]})]}),u.jsxs("main",{id:"main",className:"content",role:"tabpanel",children:[u.jsx(M,{session:n,onOpenData:()=>l("/app/data")},t.tab+"_"+v+"_"+n.role),u.jsxs("section",{className:"limits","aria-label":"Scope and boundaries",children:[u.jsx("h3",{style:{fontSize:13.5,fontWeight:600},children:"Scope & Boundaries"}),u.jsx("ul",{className:"limits-grid",children:yR.map(y=>u.jsx("li",{children:y},y))}),u.jsx("p",{className:"muted",children:ba})]})]})]})]})]})}h_(document.getElementById("root")).render(u.jsx(SR,{}));
