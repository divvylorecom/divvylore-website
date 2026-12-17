function yh(e,t){for(var n=0;n<t.length;n++){const r=t[n];if(typeof r!="string"&&!Array.isArray(r)){for(const o in r)if(o!=="default"&&!(o in e)){const i=Object.getOwnPropertyDescriptor(r,o);i&&Object.defineProperty(e,o,i.get?i:{enumerable:!0,get:()=>r[o]})}}}return Object.freeze(Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&r(l)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();function vh(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var id={exports:{}},Oi={},ld={exports:{}},A={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yo=Symbol.for("react.element"),xh=Symbol.for("react.portal"),wh=Symbol.for("react.fragment"),kh=Symbol.for("react.strict_mode"),Sh=Symbol.for("react.profiler"),Ch=Symbol.for("react.provider"),jh=Symbol.for("react.context"),Eh=Symbol.for("react.forward_ref"),bh=Symbol.for("react.suspense"),Ph=Symbol.for("react.memo"),_h=Symbol.for("react.lazy"),su=Symbol.iterator;function $h(e){return e===null||typeof e!="object"?null:(e=su&&e[su]||e["@@iterator"],typeof e=="function"?e:null)}var sd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ad=Object.assign,ud={};function fr(e,t,n){this.props=e,this.context=t,this.refs=ud,this.updater=n||sd}fr.prototype.isReactComponent={};fr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};fr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function cd(){}cd.prototype=fr.prototype;function Xs(e,t,n){this.props=e,this.context=t,this.refs=ud,this.updater=n||sd}var Zs=Xs.prototype=new cd;Zs.constructor=Xs;ad(Zs,fr.prototype);Zs.isPureReactComponent=!0;var au=Array.isArray,dd=Object.prototype.hasOwnProperty,Js={current:null},fd={key:!0,ref:!0,__self:!0,__source:!0};function pd(e,t,n){var r,o={},i=null,l=null;if(t!=null)for(r in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(i=""+t.key),t)dd.call(t,r)&&!fd.hasOwnProperty(r)&&(o[r]=t[r]);var s=arguments.length-2;if(s===1)o.children=n;else if(1<s){for(var a=Array(s),c=0;c<s;c++)a[c]=arguments[c+2];o.children=a}if(e&&e.defaultProps)for(r in s=e.defaultProps,s)o[r]===void 0&&(o[r]=s[r]);return{$$typeof:yo,type:e,key:i,ref:l,props:o,_owner:Js.current}}function zh(e,t){return{$$typeof:yo,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ea(e){return typeof e=="object"&&e!==null&&e.$$typeof===yo}function Nh(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var uu=/\/+/g;function ll(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Nh(""+e.key):t.toString(36)}function Go(e,t,n,r,o){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(i){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case yo:case xh:l=!0}}if(l)return l=e,o=o(l),e=r===""?"."+ll(l,0):r,au(o)?(n="",e!=null&&(n=e.replace(uu,"$&/")+"/"),Go(o,t,n,"",function(c){return c})):o!=null&&(ea(o)&&(o=zh(o,n+(!o.key||l&&l.key===o.key?"":(""+o.key).replace(uu,"$&/")+"/")+e)),t.push(o)),1;if(l=0,r=r===""?".":r+":",au(e))for(var s=0;s<e.length;s++){i=e[s];var a=r+ll(i,s);l+=Go(i,t,n,a,o)}else if(a=$h(e),typeof a=="function")for(e=a.call(e),s=0;!(i=e.next()).done;)i=i.value,a=r+ll(i,s++),l+=Go(i,t,n,a,o);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function _o(e,t,n){if(e==null)return e;var r=[],o=0;return Go(e,r,"","",function(i){return t.call(n,i,o++)}),r}function Th(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Re={current:null},Qo={transition:null},Ih={ReactCurrentDispatcher:Re,ReactCurrentBatchConfig:Qo,ReactCurrentOwner:Js};function hd(){throw Error("act(...) is not supported in production builds of React.")}A.Children={map:_o,forEach:function(e,t,n){_o(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return _o(e,function(){t++}),t},toArray:function(e){return _o(e,function(t){return t})||[]},only:function(e){if(!ea(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};A.Component=fr;A.Fragment=wh;A.Profiler=Sh;A.PureComponent=Xs;A.StrictMode=kh;A.Suspense=bh;A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ih;A.act=hd;A.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=ad({},e.props),o=e.key,i=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,l=Js.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(a in t)dd.call(t,a)&&!fd.hasOwnProperty(a)&&(r[a]=t[a]===void 0&&s!==void 0?s[a]:t[a])}var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){s=Array(a);for(var c=0;c<a;c++)s[c]=arguments[c+2];r.children=s}return{$$typeof:yo,type:e.type,key:o,ref:i,props:r,_owner:l}};A.createContext=function(e){return e={$$typeof:jh,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:Ch,_context:e},e.Consumer=e};A.createElement=pd;A.createFactory=function(e){var t=pd.bind(null,e);return t.type=e,t};A.createRef=function(){return{current:null}};A.forwardRef=function(e){return{$$typeof:Eh,render:e}};A.isValidElement=ea;A.lazy=function(e){return{$$typeof:_h,_payload:{_status:-1,_result:e},_init:Th}};A.memo=function(e,t){return{$$typeof:Ph,type:e,compare:t===void 0?null:t}};A.startTransition=function(e){var t=Qo.transition;Qo.transition={};try{e()}finally{Qo.transition=t}};A.unstable_act=hd;A.useCallback=function(e,t){return Re.current.useCallback(e,t)};A.useContext=function(e){return Re.current.useContext(e)};A.useDebugValue=function(){};A.useDeferredValue=function(e){return Re.current.useDeferredValue(e)};A.useEffect=function(e,t){return Re.current.useEffect(e,t)};A.useId=function(){return Re.current.useId()};A.useImperativeHandle=function(e,t,n){return Re.current.useImperativeHandle(e,t,n)};A.useInsertionEffect=function(e,t){return Re.current.useInsertionEffect(e,t)};A.useLayoutEffect=function(e,t){return Re.current.useLayoutEffect(e,t)};A.useMemo=function(e,t){return Re.current.useMemo(e,t)};A.useReducer=function(e,t,n){return Re.current.useReducer(e,t,n)};A.useRef=function(e){return Re.current.useRef(e)};A.useState=function(e){return Re.current.useState(e)};A.useSyncExternalStore=function(e,t,n){return Re.current.useSyncExternalStore(e,t,n)};A.useTransition=function(){return Re.current.useTransition()};A.version="18.3.1";ld.exports=A;var E=ld.exports;const Ve=vh(E),Rh=yh({__proto__:null,default:Ve},[E]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lh=E,Mh=Symbol.for("react.element"),Oh=Symbol.for("react.fragment"),Ah=Object.prototype.hasOwnProperty,Fh=Lh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Dh={key:!0,ref:!0,__self:!0,__source:!0};function md(e,t,n){var r,o={},i=null,l=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(l=t.ref);for(r in t)Ah.call(t,r)&&!Dh.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:Mh,type:e,key:i,ref:l,props:o,_owner:Fh.current}}Oi.Fragment=Oh;Oi.jsx=md;Oi.jsxs=md;id.exports=Oi;var u=id.exports,gd={exports:{}},Ke={},yd={exports:{}},vd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(z,I){var R=z.length;z.push(I);e:for(;0<R;){var F=R-1>>>1,O=z[F];if(0<o(O,I))z[F]=I,z[R]=O,R=F;else break e}}function n(z){return z.length===0?null:z[0]}function r(z){if(z.length===0)return null;var I=z[0],R=z.pop();if(R!==I){z[0]=R;e:for(var F=0,O=z.length,le=O>>>1;F<le;){var K=2*(F+1)-1,q=z[K],$e=K+1,Oe=z[$e];if(0>o(q,R))$e<O&&0>o(Oe,q)?(z[F]=Oe,z[$e]=R,F=$e):(z[F]=q,z[K]=R,F=K);else if($e<O&&0>o(Oe,R))z[F]=Oe,z[$e]=R,F=$e;else break e}}return I}function o(z,I){var R=z.sortIndex-I.sortIndex;return R!==0?R:z.id-I.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var l=Date,s=l.now();e.unstable_now=function(){return l.now()-s}}var a=[],c=[],f=1,p=null,y=3,S=!1,x=!1,w=!1,j=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(z){for(var I=n(c);I!==null;){if(I.callback===null)r(c);else if(I.startTime<=z)r(c),I.sortIndex=I.expirationTime,t(a,I);else break;I=n(c)}}function k(z){if(w=!1,g(z),!x)if(n(a)!==null)x=!0,yt(C);else{var I=n(c);I!==null&&it(k,I.startTime-z)}}function C(z,I){x=!1,w&&(w=!1,h(b),b=-1),S=!0;var R=y;try{for(g(I),p=n(a);p!==null&&(!(p.expirationTime>I)||z&&!Q());){var F=p.callback;if(typeof F=="function"){p.callback=null,y=p.priorityLevel;var O=F(p.expirationTime<=I);I=e.unstable_now(),typeof O=="function"?p.callback=O:p===n(a)&&r(a),g(I)}else r(a);p=n(a)}if(p!==null)var le=!0;else{var K=n(c);K!==null&&it(k,K.startTime-I),le=!1}return le}finally{p=null,y=R,S=!1}}var $=!1,P=null,b=-1,B=5,L=-1;function Q(){return!(e.unstable_now()-L<B)}function _e(){if(P!==null){var z=e.unstable_now();L=z;var I=!0;try{I=P(!0,z)}finally{I?ee():($=!1,P=null)}}else $=!1}var ee;if(typeof d=="function")ee=function(){d(_e)};else if(typeof MessageChannel<"u"){var Me=new MessageChannel,gt=Me.port2;Me.port1.onmessage=_e,ee=function(){gt.postMessage(null)}}else ee=function(){j(_e,0)};function yt(z){P=z,$||($=!0,ee())}function it(z,I){b=j(function(){z(e.unstable_now())},I)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(z){z.callback=null},e.unstable_continueExecution=function(){x||S||(x=!0,yt(C))},e.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<z?Math.floor(1e3/z):5},e.unstable_getCurrentPriorityLevel=function(){return y},e.unstable_getFirstCallbackNode=function(){return n(a)},e.unstable_next=function(z){switch(y){case 1:case 2:case 3:var I=3;break;default:I=y}var R=y;y=I;try{return z()}finally{y=R}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(z,I){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var R=y;y=z;try{return I()}finally{y=R}},e.unstable_scheduleCallback=function(z,I,R){var F=e.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?F+R:F):R=F,z){case 1:var O=-1;break;case 2:O=250;break;case 5:O=1073741823;break;case 4:O=1e4;break;default:O=5e3}return O=R+O,z={id:f++,callback:I,priorityLevel:z,startTime:R,expirationTime:O,sortIndex:-1},R>F?(z.sortIndex=R,t(c,z),n(a)===null&&z===n(c)&&(w?(h(b),b=-1):w=!0,it(k,R-F))):(z.sortIndex=O,t(a,z),x||S||(x=!0,yt(C))),z},e.unstable_shouldYield=Q,e.unstable_wrapCallback=function(z){var I=y;return function(){var R=y;y=I;try{return z.apply(this,arguments)}finally{y=R}}}})(vd);yd.exports=vd;var Uh=yd.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bh=E,Ye=Uh;function _(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var xd=new Set,Kr={};function $n(e,t){nr(e,t),nr(e+"Capture",t)}function nr(e,t){for(Kr[e]=t,e=0;e<t.length;e++)xd.add(t[e])}var It=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ql=Object.prototype.hasOwnProperty,Wh=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,cu={},du={};function Vh(e){return Ql.call(du,e)?!0:Ql.call(cu,e)?!1:Wh.test(e)?du[e]=!0:(cu[e]=!0,!1)}function Hh(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Gh(e,t,n,r){if(t===null||typeof t>"u"||Hh(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Le(e,t,n,r,o,i,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=l}var Se={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Se[e]=new Le(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Se[t]=new Le(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Se[e]=new Le(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Se[e]=new Le(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Se[e]=new Le(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Se[e]=new Le(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Se[e]=new Le(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Se[e]=new Le(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Se[e]=new Le(e,5,!1,e.toLowerCase(),null,!1,!1)});var ta=/[\-:]([a-z])/g;function na(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(ta,na);Se[t]=new Le(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(ta,na);Se[t]=new Le(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(ta,na);Se[t]=new Le(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Se[e]=new Le(e,1,!1,e.toLowerCase(),null,!1,!1)});Se.xlinkHref=new Le("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Se[e]=new Le(e,1,!1,e.toLowerCase(),null,!0,!0)});function ra(e,t,n,r){var o=Se.hasOwnProperty(t)?Se[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Gh(t,n,o,r)&&(n=null),r||o===null?Vh(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var Ot=Bh.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,$o=Symbol.for("react.element"),On=Symbol.for("react.portal"),An=Symbol.for("react.fragment"),oa=Symbol.for("react.strict_mode"),Yl=Symbol.for("react.profiler"),wd=Symbol.for("react.provider"),kd=Symbol.for("react.context"),ia=Symbol.for("react.forward_ref"),Kl=Symbol.for("react.suspense"),ql=Symbol.for("react.suspense_list"),la=Symbol.for("react.memo"),Bt=Symbol.for("react.lazy"),Sd=Symbol.for("react.offscreen"),fu=Symbol.iterator;function vr(e){return e===null||typeof e!="object"?null:(e=fu&&e[fu]||e["@@iterator"],typeof e=="function"?e:null)}var oe=Object.assign,sl;function Nr(e){if(sl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);sl=t&&t[1]||""}return`
`+sl+e}var al=!1;function ul(e,t){if(!e||al)return"";al=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var r=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){r=c}e.call(t.prototype)}else{try{throw Error()}catch(c){r=c}e()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var o=c.stack.split(`
`),i=r.stack.split(`
`),l=o.length-1,s=i.length-1;1<=l&&0<=s&&o[l]!==i[s];)s--;for(;1<=l&&0<=s;l--,s--)if(o[l]!==i[s]){if(l!==1||s!==1)do if(l--,s--,0>s||o[l]!==i[s]){var a=`
`+o[l].replace(" at new "," at ");return e.displayName&&a.includes("<anonymous>")&&(a=a.replace("<anonymous>",e.displayName)),a}while(1<=l&&0<=s);break}}}finally{al=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Nr(e):""}function Qh(e){switch(e.tag){case 5:return Nr(e.type);case 16:return Nr("Lazy");case 13:return Nr("Suspense");case 19:return Nr("SuspenseList");case 0:case 2:case 15:return e=ul(e.type,!1),e;case 11:return e=ul(e.type.render,!1),e;case 1:return e=ul(e.type,!0),e;default:return""}}function Xl(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case An:return"Fragment";case On:return"Portal";case Yl:return"Profiler";case oa:return"StrictMode";case Kl:return"Suspense";case ql:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case kd:return(e.displayName||"Context")+".Consumer";case wd:return(e._context.displayName||"Context")+".Provider";case ia:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case la:return t=e.displayName||null,t!==null?t:Xl(e.type)||"Memo";case Bt:t=e._payload,e=e._init;try{return Xl(e(t))}catch{}}return null}function Yh(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Xl(t);case 8:return t===oa?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ln(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Cd(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Kh(e){var t=Cd(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(l){r=""+l,i.call(this,l)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(l){r=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function zo(e){e._valueTracker||(e._valueTracker=Kh(e))}function jd(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Cd(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ci(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Zl(e,t){var n=t.checked;return oe({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function pu(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=ln(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Ed(e,t){t=t.checked,t!=null&&ra(e,"checked",t,!1)}function Jl(e,t){Ed(e,t);var n=ln(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?es(e,t.type,n):t.hasOwnProperty("defaultValue")&&es(e,t.type,ln(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function hu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function es(e,t,n){(t!=="number"||ci(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Tr=Array.isArray;function Kn(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+ln(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function ts(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(_(91));return oe({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function mu(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(_(92));if(Tr(n)){if(1<n.length)throw Error(_(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:ln(n)}}function bd(e,t){var n=ln(t.value),r=ln(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function gu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Pd(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ns(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Pd(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var No,_d=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(No=No||document.createElement("div"),No.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=No.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function qr(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Ar={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qh=["Webkit","ms","Moz","O"];Object.keys(Ar).forEach(function(e){qh.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Ar[t]=Ar[e]})});function $d(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Ar.hasOwnProperty(e)&&Ar[e]?(""+t).trim():t+"px"}function zd(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=$d(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Xh=oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function rs(e,t){if(t){if(Xh[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(_(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(_(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(_(61))}if(t.style!=null&&typeof t.style!="object")throw Error(_(62))}}function os(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var is=null;function sa(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ls=null,qn=null,Xn=null;function yu(e){if(e=wo(e)){if(typeof ls!="function")throw Error(_(280));var t=e.stateNode;t&&(t=Bi(t),ls(e.stateNode,e.type,t))}}function Nd(e){qn?Xn?Xn.push(e):Xn=[e]:qn=e}function Td(){if(qn){var e=qn,t=Xn;if(Xn=qn=null,yu(e),t)for(e=0;e<t.length;e++)yu(t[e])}}function Id(e,t){return e(t)}function Rd(){}var cl=!1;function Ld(e,t,n){if(cl)return e(t,n);cl=!0;try{return Id(e,t,n)}finally{cl=!1,(qn!==null||Xn!==null)&&(Rd(),Td())}}function Xr(e,t){var n=e.stateNode;if(n===null)return null;var r=Bi(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(_(231,t,typeof n));return n}var ss=!1;if(It)try{var xr={};Object.defineProperty(xr,"passive",{get:function(){ss=!0}}),window.addEventListener("test",xr,xr),window.removeEventListener("test",xr,xr)}catch{ss=!1}function Zh(e,t,n,r,o,i,l,s,a){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(f){this.onError(f)}}var Fr=!1,di=null,fi=!1,as=null,Jh={onError:function(e){Fr=!0,di=e}};function em(e,t,n,r,o,i,l,s,a){Fr=!1,di=null,Zh.apply(Jh,arguments)}function tm(e,t,n,r,o,i,l,s,a){if(em.apply(this,arguments),Fr){if(Fr){var c=di;Fr=!1,di=null}else throw Error(_(198));fi||(fi=!0,as=c)}}function zn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Md(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function vu(e){if(zn(e)!==e)throw Error(_(188))}function nm(e){var t=e.alternate;if(!t){if(t=zn(e),t===null)throw Error(_(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var i=o.alternate;if(i===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===n)return vu(o),e;if(i===r)return vu(o),t;i=i.sibling}throw Error(_(188))}if(n.return!==r.return)n=o,r=i;else{for(var l=!1,s=o.child;s;){if(s===n){l=!0,n=o,r=i;break}if(s===r){l=!0,r=o,n=i;break}s=s.sibling}if(!l){for(s=i.child;s;){if(s===n){l=!0,n=i,r=o;break}if(s===r){l=!0,r=i,n=o;break}s=s.sibling}if(!l)throw Error(_(189))}}if(n.alternate!==r)throw Error(_(190))}if(n.tag!==3)throw Error(_(188));return n.stateNode.current===n?e:t}function Od(e){return e=nm(e),e!==null?Ad(e):null}function Ad(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ad(e);if(t!==null)return t;e=e.sibling}return null}var Fd=Ye.unstable_scheduleCallback,xu=Ye.unstable_cancelCallback,rm=Ye.unstable_shouldYield,om=Ye.unstable_requestPaint,ae=Ye.unstable_now,im=Ye.unstable_getCurrentPriorityLevel,aa=Ye.unstable_ImmediatePriority,Dd=Ye.unstable_UserBlockingPriority,pi=Ye.unstable_NormalPriority,lm=Ye.unstable_LowPriority,Ud=Ye.unstable_IdlePriority,Ai=null,St=null;function sm(e){if(St&&typeof St.onCommitFiberRoot=="function")try{St.onCommitFiberRoot(Ai,e,void 0,(e.current.flags&128)===128)}catch{}}var ft=Math.clz32?Math.clz32:cm,am=Math.log,um=Math.LN2;function cm(e){return e>>>=0,e===0?32:31-(am(e)/um|0)|0}var To=64,Io=4194304;function Ir(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function hi(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes,l=n&268435455;if(l!==0){var s=l&~o;s!==0?r=Ir(s):(i&=l,i!==0&&(r=Ir(i)))}else l=n&~o,l!==0?r=Ir(l):i!==0&&(r=Ir(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&o)&&(o=r&-r,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-ft(t),o=1<<n,r|=e[n],t&=~o;return r}function dm(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function fm(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var l=31-ft(i),s=1<<l,a=o[l];a===-1?(!(s&n)||s&r)&&(o[l]=dm(s,t)):a<=t&&(e.expiredLanes|=s),i&=~s}}function us(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Bd(){var e=To;return To<<=1,!(To&4194240)&&(To=64),e}function dl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vo(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-ft(t),e[t]=n}function pm(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-ft(n),i=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~i}}function ua(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-ft(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var G=0;function Wd(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Vd,ca,Hd,Gd,Qd,cs=!1,Ro=[],qt=null,Xt=null,Zt=null,Zr=new Map,Jr=new Map,Vt=[],hm="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function wu(e,t){switch(e){case"focusin":case"focusout":qt=null;break;case"dragenter":case"dragleave":Xt=null;break;case"mouseover":case"mouseout":Zt=null;break;case"pointerover":case"pointerout":Zr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jr.delete(t.pointerId)}}function wr(e,t,n,r,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[o]},t!==null&&(t=wo(t),t!==null&&ca(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function mm(e,t,n,r,o){switch(t){case"focusin":return qt=wr(qt,e,t,n,r,o),!0;case"dragenter":return Xt=wr(Xt,e,t,n,r,o),!0;case"mouseover":return Zt=wr(Zt,e,t,n,r,o),!0;case"pointerover":var i=o.pointerId;return Zr.set(i,wr(Zr.get(i)||null,e,t,n,r,o)),!0;case"gotpointercapture":return i=o.pointerId,Jr.set(i,wr(Jr.get(i)||null,e,t,n,r,o)),!0}return!1}function Yd(e){var t=gn(e.target);if(t!==null){var n=zn(t);if(n!==null){if(t=n.tag,t===13){if(t=Md(n),t!==null){e.blockedOn=t,Qd(e.priority,function(){Hd(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Yo(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ds(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);is=r,n.target.dispatchEvent(r),is=null}else return t=wo(n),t!==null&&ca(t),e.blockedOn=n,!1;t.shift()}return!0}function ku(e,t,n){Yo(e)&&n.delete(t)}function gm(){cs=!1,qt!==null&&Yo(qt)&&(qt=null),Xt!==null&&Yo(Xt)&&(Xt=null),Zt!==null&&Yo(Zt)&&(Zt=null),Zr.forEach(ku),Jr.forEach(ku)}function kr(e,t){e.blockedOn===t&&(e.blockedOn=null,cs||(cs=!0,Ye.unstable_scheduleCallback(Ye.unstable_NormalPriority,gm)))}function eo(e){function t(o){return kr(o,e)}if(0<Ro.length){kr(Ro[0],e);for(var n=1;n<Ro.length;n++){var r=Ro[n];r.blockedOn===e&&(r.blockedOn=null)}}for(qt!==null&&kr(qt,e),Xt!==null&&kr(Xt,e),Zt!==null&&kr(Zt,e),Zr.forEach(t),Jr.forEach(t),n=0;n<Vt.length;n++)r=Vt[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Vt.length&&(n=Vt[0],n.blockedOn===null);)Yd(n),n.blockedOn===null&&Vt.shift()}var Zn=Ot.ReactCurrentBatchConfig,mi=!0;function ym(e,t,n,r){var o=G,i=Zn.transition;Zn.transition=null;try{G=1,da(e,t,n,r)}finally{G=o,Zn.transition=i}}function vm(e,t,n,r){var o=G,i=Zn.transition;Zn.transition=null;try{G=4,da(e,t,n,r)}finally{G=o,Zn.transition=i}}function da(e,t,n,r){if(mi){var o=ds(e,t,n,r);if(o===null)kl(e,t,r,gi,n),wu(e,r);else if(mm(o,e,t,n,r))r.stopPropagation();else if(wu(e,r),t&4&&-1<hm.indexOf(e)){for(;o!==null;){var i=wo(o);if(i!==null&&Vd(i),i=ds(e,t,n,r),i===null&&kl(e,t,r,gi,n),i===o)break;o=i}o!==null&&r.stopPropagation()}else kl(e,t,r,null,n)}}var gi=null;function ds(e,t,n,r){if(gi=null,e=sa(r),e=gn(e),e!==null)if(t=zn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Md(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return gi=e,null}function Kd(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(im()){case aa:return 1;case Dd:return 4;case pi:case lm:return 16;case Ud:return 536870912;default:return 16}default:return 16}}var Gt=null,fa=null,Ko=null;function qd(){if(Ko)return Ko;var e,t=fa,n=t.length,r,o="value"in Gt?Gt.value:Gt.textContent,i=o.length;for(e=0;e<n&&t[e]===o[e];e++);var l=n-e;for(r=1;r<=l&&t[n-r]===o[i-r];r++);return Ko=o.slice(e,1<r?1-r:void 0)}function qo(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Lo(){return!0}function Su(){return!1}function qe(e){function t(n,r,o,i,l){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=i,this.target=l,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(i):i[s]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Lo:Su,this.isPropagationStopped=Su,this}return oe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Lo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Lo)},persist:function(){},isPersistent:Lo}),t}var pr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pa=qe(pr),xo=oe({},pr,{view:0,detail:0}),xm=qe(xo),fl,pl,Sr,Fi=oe({},xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ha,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Sr&&(Sr&&e.type==="mousemove"?(fl=e.screenX-Sr.screenX,pl=e.screenY-Sr.screenY):pl=fl=0,Sr=e),fl)},movementY:function(e){return"movementY"in e?e.movementY:pl}}),Cu=qe(Fi),wm=oe({},Fi,{dataTransfer:0}),km=qe(wm),Sm=oe({},xo,{relatedTarget:0}),hl=qe(Sm),Cm=oe({},pr,{animationName:0,elapsedTime:0,pseudoElement:0}),jm=qe(Cm),Em=oe({},pr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),bm=qe(Em),Pm=oe({},pr,{data:0}),ju=qe(Pm),_m={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},$m={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},zm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Nm(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=zm[e])?!!t[e]:!1}function ha(){return Nm}var Tm=oe({},xo,{key:function(e){if(e.key){var t=_m[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=qo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?$m[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ha,charCode:function(e){return e.type==="keypress"?qo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?qo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Im=qe(Tm),Rm=oe({},Fi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Eu=qe(Rm),Lm=oe({},xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ha}),Mm=qe(Lm),Om=oe({},pr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Am=qe(Om),Fm=oe({},Fi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Dm=qe(Fm),Um=[9,13,27,32],ma=It&&"CompositionEvent"in window,Dr=null;It&&"documentMode"in document&&(Dr=document.documentMode);var Bm=It&&"TextEvent"in window&&!Dr,Xd=It&&(!ma||Dr&&8<Dr&&11>=Dr),bu=" ",Pu=!1;function Zd(e,t){switch(e){case"keyup":return Um.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Fn=!1;function Wm(e,t){switch(e){case"compositionend":return Jd(t);case"keypress":return t.which!==32?null:(Pu=!0,bu);case"textInput":return e=t.data,e===bu&&Pu?null:e;default:return null}}function Vm(e,t){if(Fn)return e==="compositionend"||!ma&&Zd(e,t)?(e=qd(),Ko=fa=Gt=null,Fn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Xd&&t.locale!=="ko"?null:t.data;default:return null}}var Hm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _u(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Hm[e.type]:t==="textarea"}function ef(e,t,n,r){Nd(r),t=yi(t,"onChange"),0<t.length&&(n=new pa("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Ur=null,to=null;function Gm(e){ff(e,0)}function Di(e){var t=Bn(e);if(jd(t))return e}function Qm(e,t){if(e==="change")return t}var tf=!1;if(It){var ml;if(It){var gl="oninput"in document;if(!gl){var $u=document.createElement("div");$u.setAttribute("oninput","return;"),gl=typeof $u.oninput=="function"}ml=gl}else ml=!1;tf=ml&&(!document.documentMode||9<document.documentMode)}function zu(){Ur&&(Ur.detachEvent("onpropertychange",nf),to=Ur=null)}function nf(e){if(e.propertyName==="value"&&Di(to)){var t=[];ef(t,to,e,sa(e)),Ld(Gm,t)}}function Ym(e,t,n){e==="focusin"?(zu(),Ur=t,to=n,Ur.attachEvent("onpropertychange",nf)):e==="focusout"&&zu()}function Km(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Di(to)}function qm(e,t){if(e==="click")return Di(t)}function Xm(e,t){if(e==="input"||e==="change")return Di(t)}function Zm(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var mt=typeof Object.is=="function"?Object.is:Zm;function no(e,t){if(mt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!Ql.call(t,o)||!mt(e[o],t[o]))return!1}return!0}function Nu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Tu(e,t){var n=Nu(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Nu(n)}}function rf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?rf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function of(){for(var e=window,t=ci();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ci(e.document)}return t}function ga(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Jm(e){var t=of(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&rf(n.ownerDocument.documentElement,n)){if(r!==null&&ga(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,i=Math.min(r.start,o);r=r.end===void 0?i:Math.min(r.end,o),!e.extend&&i>r&&(o=r,r=i,i=o),o=Tu(n,i);var l=Tu(n,r);o&&l&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var eg=It&&"documentMode"in document&&11>=document.documentMode,Dn=null,fs=null,Br=null,ps=!1;function Iu(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ps||Dn==null||Dn!==ci(r)||(r=Dn,"selectionStart"in r&&ga(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Br&&no(Br,r)||(Br=r,r=yi(fs,"onSelect"),0<r.length&&(t=new pa("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=Dn)))}function Mo(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Un={animationend:Mo("Animation","AnimationEnd"),animationiteration:Mo("Animation","AnimationIteration"),animationstart:Mo("Animation","AnimationStart"),transitionend:Mo("Transition","TransitionEnd")},yl={},lf={};It&&(lf=document.createElement("div").style,"AnimationEvent"in window||(delete Un.animationend.animation,delete Un.animationiteration.animation,delete Un.animationstart.animation),"TransitionEvent"in window||delete Un.transitionend.transition);function Ui(e){if(yl[e])return yl[e];if(!Un[e])return e;var t=Un[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in lf)return yl[e]=t[n];return e}var sf=Ui("animationend"),af=Ui("animationiteration"),uf=Ui("animationstart"),cf=Ui("transitionend"),df=new Map,Ru="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function an(e,t){df.set(e,t),$n(t,[e])}for(var vl=0;vl<Ru.length;vl++){var xl=Ru[vl],tg=xl.toLowerCase(),ng=xl[0].toUpperCase()+xl.slice(1);an(tg,"on"+ng)}an(sf,"onAnimationEnd");an(af,"onAnimationIteration");an(uf,"onAnimationStart");an("dblclick","onDoubleClick");an("focusin","onFocus");an("focusout","onBlur");an(cf,"onTransitionEnd");nr("onMouseEnter",["mouseout","mouseover"]);nr("onMouseLeave",["mouseout","mouseover"]);nr("onPointerEnter",["pointerout","pointerover"]);nr("onPointerLeave",["pointerout","pointerover"]);$n("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));$n("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));$n("onBeforeInput",["compositionend","keypress","textInput","paste"]);$n("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));$n("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));$n("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Rr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rg=new Set("cancel close invalid load scroll toggle".split(" ").concat(Rr));function Lu(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,tm(r,t,void 0,e),e.currentTarget=null}function ff(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var l=r.length-1;0<=l;l--){var s=r[l],a=s.instance,c=s.currentTarget;if(s=s.listener,a!==i&&o.isPropagationStopped())break e;Lu(o,s,c),i=a}else for(l=0;l<r.length;l++){if(s=r[l],a=s.instance,c=s.currentTarget,s=s.listener,a!==i&&o.isPropagationStopped())break e;Lu(o,s,c),i=a}}}if(fi)throw e=as,fi=!1,as=null,e}function X(e,t){var n=t[vs];n===void 0&&(n=t[vs]=new Set);var r=e+"__bubble";n.has(r)||(pf(t,e,2,!1),n.add(r))}function wl(e,t,n){var r=0;t&&(r|=4),pf(n,e,r,t)}var Oo="_reactListening"+Math.random().toString(36).slice(2);function ro(e){if(!e[Oo]){e[Oo]=!0,xd.forEach(function(n){n!=="selectionchange"&&(rg.has(n)||wl(n,!1,e),wl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Oo]||(t[Oo]=!0,wl("selectionchange",!1,t))}}function pf(e,t,n,r){switch(Kd(t)){case 1:var o=ym;break;case 4:o=vm;break;default:o=da}n=o.bind(null,t,n,e),o=void 0,!ss||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function kl(e,t,n,r,o){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var l=r.tag;if(l===3||l===4){var s=r.stateNode.containerInfo;if(s===o||s.nodeType===8&&s.parentNode===o)break;if(l===4)for(l=r.return;l!==null;){var a=l.tag;if((a===3||a===4)&&(a=l.stateNode.containerInfo,a===o||a.nodeType===8&&a.parentNode===o))return;l=l.return}for(;s!==null;){if(l=gn(s),l===null)return;if(a=l.tag,a===5||a===6){r=i=l;continue e}s=s.parentNode}}r=r.return}Ld(function(){var c=i,f=sa(n),p=[];e:{var y=df.get(e);if(y!==void 0){var S=pa,x=e;switch(e){case"keypress":if(qo(n)===0)break e;case"keydown":case"keyup":S=Im;break;case"focusin":x="focus",S=hl;break;case"focusout":x="blur",S=hl;break;case"beforeblur":case"afterblur":S=hl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=Cu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=km;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=Mm;break;case sf:case af:case uf:S=jm;break;case cf:S=Am;break;case"scroll":S=xm;break;case"wheel":S=Dm;break;case"copy":case"cut":case"paste":S=bm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=Eu}var w=(t&4)!==0,j=!w&&e==="scroll",h=w?y!==null?y+"Capture":null:y;w=[];for(var d=c,g;d!==null;){g=d;var k=g.stateNode;if(g.tag===5&&k!==null&&(g=k,h!==null&&(k=Xr(d,h),k!=null&&w.push(oo(d,k,g)))),j)break;d=d.return}0<w.length&&(y=new S(y,x,null,n,f),p.push({event:y,listeners:w}))}}if(!(t&7)){e:{if(y=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",y&&n!==is&&(x=n.relatedTarget||n.fromElement)&&(gn(x)||x[Rt]))break e;if((S||y)&&(y=f.window===f?f:(y=f.ownerDocument)?y.defaultView||y.parentWindow:window,S?(x=n.relatedTarget||n.toElement,S=c,x=x?gn(x):null,x!==null&&(j=zn(x),x!==j||x.tag!==5&&x.tag!==6)&&(x=null)):(S=null,x=c),S!==x)){if(w=Cu,k="onMouseLeave",h="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(w=Eu,k="onPointerLeave",h="onPointerEnter",d="pointer"),j=S==null?y:Bn(S),g=x==null?y:Bn(x),y=new w(k,d+"leave",S,n,f),y.target=j,y.relatedTarget=g,k=null,gn(f)===c&&(w=new w(h,d+"enter",x,n,f),w.target=g,w.relatedTarget=j,k=w),j=k,S&&x)t:{for(w=S,h=x,d=0,g=w;g;g=Tn(g))d++;for(g=0,k=h;k;k=Tn(k))g++;for(;0<d-g;)w=Tn(w),d--;for(;0<g-d;)h=Tn(h),g--;for(;d--;){if(w===h||h!==null&&w===h.alternate)break t;w=Tn(w),h=Tn(h)}w=null}else w=null;S!==null&&Mu(p,y,S,w,!1),x!==null&&j!==null&&Mu(p,j,x,w,!0)}}e:{if(y=c?Bn(c):window,S=y.nodeName&&y.nodeName.toLowerCase(),S==="select"||S==="input"&&y.type==="file")var C=Qm;else if(_u(y))if(tf)C=Xm;else{C=Km;var $=Ym}else(S=y.nodeName)&&S.toLowerCase()==="input"&&(y.type==="checkbox"||y.type==="radio")&&(C=qm);if(C&&(C=C(e,c))){ef(p,C,n,f);break e}$&&$(e,y,c),e==="focusout"&&($=y._wrapperState)&&$.controlled&&y.type==="number"&&es(y,"number",y.value)}switch($=c?Bn(c):window,e){case"focusin":(_u($)||$.contentEditable==="true")&&(Dn=$,fs=c,Br=null);break;case"focusout":Br=fs=Dn=null;break;case"mousedown":ps=!0;break;case"contextmenu":case"mouseup":case"dragend":ps=!1,Iu(p,n,f);break;case"selectionchange":if(eg)break;case"keydown":case"keyup":Iu(p,n,f)}var P;if(ma)e:{switch(e){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else Fn?Zd(e,n)&&(b="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(Xd&&n.locale!=="ko"&&(Fn||b!=="onCompositionStart"?b==="onCompositionEnd"&&Fn&&(P=qd()):(Gt=f,fa="value"in Gt?Gt.value:Gt.textContent,Fn=!0)),$=yi(c,b),0<$.length&&(b=new ju(b,e,null,n,f),p.push({event:b,listeners:$}),P?b.data=P:(P=Jd(n),P!==null&&(b.data=P)))),(P=Bm?Wm(e,n):Vm(e,n))&&(c=yi(c,"onBeforeInput"),0<c.length&&(f=new ju("onBeforeInput","beforeinput",null,n,f),p.push({event:f,listeners:c}),f.data=P))}ff(p,t)})}function oo(e,t,n){return{instance:e,listener:t,currentTarget:n}}function yi(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=Xr(e,n),i!=null&&r.unshift(oo(e,i,o)),i=Xr(e,t),i!=null&&r.push(oo(e,i,o))),e=e.return}return r}function Tn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Mu(e,t,n,r,o){for(var i=t._reactName,l=[];n!==null&&n!==r;){var s=n,a=s.alternate,c=s.stateNode;if(a!==null&&a===r)break;s.tag===5&&c!==null&&(s=c,o?(a=Xr(n,i),a!=null&&l.unshift(oo(n,a,s))):o||(a=Xr(n,i),a!=null&&l.push(oo(n,a,s)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var og=/\r\n?/g,ig=/\u0000|\uFFFD/g;function Ou(e){return(typeof e=="string"?e:""+e).replace(og,`
`).replace(ig,"")}function Ao(e,t,n){if(t=Ou(t),Ou(e)!==t&&n)throw Error(_(425))}function vi(){}var hs=null,ms=null;function gs(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ys=typeof setTimeout=="function"?setTimeout:void 0,lg=typeof clearTimeout=="function"?clearTimeout:void 0,Au=typeof Promise=="function"?Promise:void 0,sg=typeof queueMicrotask=="function"?queueMicrotask:typeof Au<"u"?function(e){return Au.resolve(null).then(e).catch(ag)}:ys;function ag(e){setTimeout(function(){throw e})}function Sl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),eo(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);eo(t)}function Jt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Fu(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var hr=Math.random().toString(36).slice(2),kt="__reactFiber$"+hr,io="__reactProps$"+hr,Rt="__reactContainer$"+hr,vs="__reactEvents$"+hr,ug="__reactListeners$"+hr,cg="__reactHandles$"+hr;function gn(e){var t=e[kt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[Rt]||n[kt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Fu(e);e!==null;){if(n=e[kt])return n;e=Fu(e)}return t}e=n,n=e.parentNode}return null}function wo(e){return e=e[kt]||e[Rt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Bn(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(_(33))}function Bi(e){return e[io]||null}var xs=[],Wn=-1;function un(e){return{current:e}}function J(e){0>Wn||(e.current=xs[Wn],xs[Wn]=null,Wn--)}function Y(e,t){Wn++,xs[Wn]=e.current,e.current=t}var sn={},Pe=un(sn),De=un(!1),Cn=sn;function rr(e,t){var n=e.type.contextTypes;if(!n)return sn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in n)o[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Ue(e){return e=e.childContextTypes,e!=null}function xi(){J(De),J(Pe)}function Du(e,t,n){if(Pe.current!==sn)throw Error(_(168));Y(Pe,t),Y(De,n)}function hf(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(_(108,Yh(e)||"Unknown",o));return oe({},n,r)}function wi(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||sn,Cn=Pe.current,Y(Pe,e),Y(De,De.current),!0}function Uu(e,t,n){var r=e.stateNode;if(!r)throw Error(_(169));n?(e=hf(e,t,Cn),r.__reactInternalMemoizedMergedChildContext=e,J(De),J(Pe),Y(Pe,e)):J(De),Y(De,n)}var $t=null,Wi=!1,Cl=!1;function mf(e){$t===null?$t=[e]:$t.push(e)}function dg(e){Wi=!0,mf(e)}function cn(){if(!Cl&&$t!==null){Cl=!0;var e=0,t=G;try{var n=$t;for(G=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}$t=null,Wi=!1}catch(o){throw $t!==null&&($t=$t.slice(e+1)),Fd(aa,cn),o}finally{G=t,Cl=!1}}return null}var Vn=[],Hn=0,ki=null,Si=0,Ze=[],Je=0,jn=null,zt=1,Nt="";function fn(e,t){Vn[Hn++]=Si,Vn[Hn++]=ki,ki=e,Si=t}function gf(e,t,n){Ze[Je++]=zt,Ze[Je++]=Nt,Ze[Je++]=jn,jn=e;var r=zt;e=Nt;var o=32-ft(r)-1;r&=~(1<<o),n+=1;var i=32-ft(t)+o;if(30<i){var l=o-o%5;i=(r&(1<<l)-1).toString(32),r>>=l,o-=l,zt=1<<32-ft(t)+o|n<<o|r,Nt=i+e}else zt=1<<i|n<<o|r,Nt=e}function ya(e){e.return!==null&&(fn(e,1),gf(e,1,0))}function va(e){for(;e===ki;)ki=Vn[--Hn],Vn[Hn]=null,Si=Vn[--Hn],Vn[Hn]=null;for(;e===jn;)jn=Ze[--Je],Ze[Je]=null,Nt=Ze[--Je],Ze[Je]=null,zt=Ze[--Je],Ze[Je]=null}var Ge=null,He=null,te=!1,dt=null;function yf(e,t){var n=et(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Bu(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ge=e,He=Jt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ge=e,He=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=jn!==null?{id:zt,overflow:Nt}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=et(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ge=e,He=null,!0):!1;default:return!1}}function ws(e){return(e.mode&1)!==0&&(e.flags&128)===0}function ks(e){if(te){var t=He;if(t){var n=t;if(!Bu(e,t)){if(ws(e))throw Error(_(418));t=Jt(n.nextSibling);var r=Ge;t&&Bu(e,t)?yf(r,n):(e.flags=e.flags&-4097|2,te=!1,Ge=e)}}else{if(ws(e))throw Error(_(418));e.flags=e.flags&-4097|2,te=!1,Ge=e}}}function Wu(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ge=e}function Fo(e){if(e!==Ge)return!1;if(!te)return Wu(e),te=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!gs(e.type,e.memoizedProps)),t&&(t=He)){if(ws(e))throw vf(),Error(_(418));for(;t;)yf(e,t),t=Jt(t.nextSibling)}if(Wu(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(_(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){He=Jt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}He=null}}else He=Ge?Jt(e.stateNode.nextSibling):null;return!0}function vf(){for(var e=He;e;)e=Jt(e.nextSibling)}function or(){He=Ge=null,te=!1}function xa(e){dt===null?dt=[e]:dt.push(e)}var fg=Ot.ReactCurrentBatchConfig;function Cr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(_(309));var r=n.stateNode}if(!r)throw Error(_(147,e));var o=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(l){var s=o.refs;l===null?delete s[i]:s[i]=l},t._stringRef=i,t)}if(typeof e!="string")throw Error(_(284));if(!n._owner)throw Error(_(290,e))}return e}function Do(e,t){throw e=Object.prototype.toString.call(t),Error(_(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Vu(e){var t=e._init;return t(e._payload)}function xf(e){function t(h,d){if(e){var g=h.deletions;g===null?(h.deletions=[d],h.flags|=16):g.push(d)}}function n(h,d){if(!e)return null;for(;d!==null;)t(h,d),d=d.sibling;return null}function r(h,d){for(h=new Map;d!==null;)d.key!==null?h.set(d.key,d):h.set(d.index,d),d=d.sibling;return h}function o(h,d){return h=rn(h,d),h.index=0,h.sibling=null,h}function i(h,d,g){return h.index=g,e?(g=h.alternate,g!==null?(g=g.index,g<d?(h.flags|=2,d):g):(h.flags|=2,d)):(h.flags|=1048576,d)}function l(h){return e&&h.alternate===null&&(h.flags|=2),h}function s(h,d,g,k){return d===null||d.tag!==6?(d=zl(g,h.mode,k),d.return=h,d):(d=o(d,g),d.return=h,d)}function a(h,d,g,k){var C=g.type;return C===An?f(h,d,g.props.children,k,g.key):d!==null&&(d.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Bt&&Vu(C)===d.type)?(k=o(d,g.props),k.ref=Cr(h,d,g),k.return=h,k):(k=ri(g.type,g.key,g.props,null,h.mode,k),k.ref=Cr(h,d,g),k.return=h,k)}function c(h,d,g,k){return d===null||d.tag!==4||d.stateNode.containerInfo!==g.containerInfo||d.stateNode.implementation!==g.implementation?(d=Nl(g,h.mode,k),d.return=h,d):(d=o(d,g.children||[]),d.return=h,d)}function f(h,d,g,k,C){return d===null||d.tag!==7?(d=wn(g,h.mode,k,C),d.return=h,d):(d=o(d,g),d.return=h,d)}function p(h,d,g){if(typeof d=="string"&&d!==""||typeof d=="number")return d=zl(""+d,h.mode,g),d.return=h,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case $o:return g=ri(d.type,d.key,d.props,null,h.mode,g),g.ref=Cr(h,null,d),g.return=h,g;case On:return d=Nl(d,h.mode,g),d.return=h,d;case Bt:var k=d._init;return p(h,k(d._payload),g)}if(Tr(d)||vr(d))return d=wn(d,h.mode,g,null),d.return=h,d;Do(h,d)}return null}function y(h,d,g,k){var C=d!==null?d.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return C!==null?null:s(h,d,""+g,k);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case $o:return g.key===C?a(h,d,g,k):null;case On:return g.key===C?c(h,d,g,k):null;case Bt:return C=g._init,y(h,d,C(g._payload),k)}if(Tr(g)||vr(g))return C!==null?null:f(h,d,g,k,null);Do(h,g)}return null}function S(h,d,g,k,C){if(typeof k=="string"&&k!==""||typeof k=="number")return h=h.get(g)||null,s(d,h,""+k,C);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case $o:return h=h.get(k.key===null?g:k.key)||null,a(d,h,k,C);case On:return h=h.get(k.key===null?g:k.key)||null,c(d,h,k,C);case Bt:var $=k._init;return S(h,d,g,$(k._payload),C)}if(Tr(k)||vr(k))return h=h.get(g)||null,f(d,h,k,C,null);Do(d,k)}return null}function x(h,d,g,k){for(var C=null,$=null,P=d,b=d=0,B=null;P!==null&&b<g.length;b++){P.index>b?(B=P,P=null):B=P.sibling;var L=y(h,P,g[b],k);if(L===null){P===null&&(P=B);break}e&&P&&L.alternate===null&&t(h,P),d=i(L,d,b),$===null?C=L:$.sibling=L,$=L,P=B}if(b===g.length)return n(h,P),te&&fn(h,b),C;if(P===null){for(;b<g.length;b++)P=p(h,g[b],k),P!==null&&(d=i(P,d,b),$===null?C=P:$.sibling=P,$=P);return te&&fn(h,b),C}for(P=r(h,P);b<g.length;b++)B=S(P,h,b,g[b],k),B!==null&&(e&&B.alternate!==null&&P.delete(B.key===null?b:B.key),d=i(B,d,b),$===null?C=B:$.sibling=B,$=B);return e&&P.forEach(function(Q){return t(h,Q)}),te&&fn(h,b),C}function w(h,d,g,k){var C=vr(g);if(typeof C!="function")throw Error(_(150));if(g=C.call(g),g==null)throw Error(_(151));for(var $=C=null,P=d,b=d=0,B=null,L=g.next();P!==null&&!L.done;b++,L=g.next()){P.index>b?(B=P,P=null):B=P.sibling;var Q=y(h,P,L.value,k);if(Q===null){P===null&&(P=B);break}e&&P&&Q.alternate===null&&t(h,P),d=i(Q,d,b),$===null?C=Q:$.sibling=Q,$=Q,P=B}if(L.done)return n(h,P),te&&fn(h,b),C;if(P===null){for(;!L.done;b++,L=g.next())L=p(h,L.value,k),L!==null&&(d=i(L,d,b),$===null?C=L:$.sibling=L,$=L);return te&&fn(h,b),C}for(P=r(h,P);!L.done;b++,L=g.next())L=S(P,h,b,L.value,k),L!==null&&(e&&L.alternate!==null&&P.delete(L.key===null?b:L.key),d=i(L,d,b),$===null?C=L:$.sibling=L,$=L);return e&&P.forEach(function(_e){return t(h,_e)}),te&&fn(h,b),C}function j(h,d,g,k){if(typeof g=="object"&&g!==null&&g.type===An&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case $o:e:{for(var C=g.key,$=d;$!==null;){if($.key===C){if(C=g.type,C===An){if($.tag===7){n(h,$.sibling),d=o($,g.props.children),d.return=h,h=d;break e}}else if($.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Bt&&Vu(C)===$.type){n(h,$.sibling),d=o($,g.props),d.ref=Cr(h,$,g),d.return=h,h=d;break e}n(h,$);break}else t(h,$);$=$.sibling}g.type===An?(d=wn(g.props.children,h.mode,k,g.key),d.return=h,h=d):(k=ri(g.type,g.key,g.props,null,h.mode,k),k.ref=Cr(h,d,g),k.return=h,h=k)}return l(h);case On:e:{for($=g.key;d!==null;){if(d.key===$)if(d.tag===4&&d.stateNode.containerInfo===g.containerInfo&&d.stateNode.implementation===g.implementation){n(h,d.sibling),d=o(d,g.children||[]),d.return=h,h=d;break e}else{n(h,d);break}else t(h,d);d=d.sibling}d=Nl(g,h.mode,k),d.return=h,h=d}return l(h);case Bt:return $=g._init,j(h,d,$(g._payload),k)}if(Tr(g))return x(h,d,g,k);if(vr(g))return w(h,d,g,k);Do(h,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,d!==null&&d.tag===6?(n(h,d.sibling),d=o(d,g),d.return=h,h=d):(n(h,d),d=zl(g,h.mode,k),d.return=h,h=d),l(h)):n(h,d)}return j}var ir=xf(!0),wf=xf(!1),Ci=un(null),ji=null,Gn=null,wa=null;function ka(){wa=Gn=ji=null}function Sa(e){var t=Ci.current;J(Ci),e._currentValue=t}function Ss(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Jn(e,t){ji=e,wa=Gn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Fe=!0),e.firstContext=null)}function nt(e){var t=e._currentValue;if(wa!==e)if(e={context:e,memoizedValue:t,next:null},Gn===null){if(ji===null)throw Error(_(308));Gn=e,ji.dependencies={lanes:0,firstContext:e}}else Gn=Gn.next=e;return t}var yn=null;function Ca(e){yn===null?yn=[e]:yn.push(e)}function kf(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Ca(t)):(n.next=o.next,o.next=n),t.interleaved=n,Lt(e,r)}function Lt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var Wt=!1;function ja(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Sf(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function Tt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function en(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,U&2){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,Lt(e,n)}return o=r.interleaved,o===null?(t.next=t,Ca(r)):(t.next=o.next,o.next=t),r.interleaved=t,Lt(e,n)}function Xo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ua(e,n)}}function Hu(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var l={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?o=i=l:i=i.next=l,n=n.next}while(n!==null);i===null?o=i=t:i=i.next=t}else o=i=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function Ei(e,t,n,r){var o=e.updateQueue;Wt=!1;var i=o.firstBaseUpdate,l=o.lastBaseUpdate,s=o.shared.pending;if(s!==null){o.shared.pending=null;var a=s,c=a.next;a.next=null,l===null?i=c:l.next=c,l=a;var f=e.alternate;f!==null&&(f=f.updateQueue,s=f.lastBaseUpdate,s!==l&&(s===null?f.firstBaseUpdate=c:s.next=c,f.lastBaseUpdate=a))}if(i!==null){var p=o.baseState;l=0,f=c=a=null,s=i;do{var y=s.lane,S=s.eventTime;if((r&y)===y){f!==null&&(f=f.next={eventTime:S,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var x=e,w=s;switch(y=t,S=n,w.tag){case 1:if(x=w.payload,typeof x=="function"){p=x.call(S,p,y);break e}p=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=w.payload,y=typeof x=="function"?x.call(S,p,y):x,y==null)break e;p=oe({},p,y);break e;case 2:Wt=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,y=o.effects,y===null?o.effects=[s]:y.push(s))}else S={eventTime:S,lane:y,tag:s.tag,payload:s.payload,callback:s.callback,next:null},f===null?(c=f=S,a=p):f=f.next=S,l|=y;if(s=s.next,s===null){if(s=o.shared.pending,s===null)break;y=s,s=y.next,y.next=null,o.lastBaseUpdate=y,o.shared.pending=null}}while(!0);if(f===null&&(a=p),o.baseState=a,o.firstBaseUpdate=c,o.lastBaseUpdate=f,t=o.shared.interleaved,t!==null){o=t;do l|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);bn|=l,e.lanes=l,e.memoizedState=p}}function Gu(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(_(191,o));o.call(r)}}}var ko={},Ct=un(ko),lo=un(ko),so=un(ko);function vn(e){if(e===ko)throw Error(_(174));return e}function Ea(e,t){switch(Y(so,t),Y(lo,e),Y(Ct,ko),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ns(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ns(t,e)}J(Ct),Y(Ct,t)}function lr(){J(Ct),J(lo),J(so)}function Cf(e){vn(so.current);var t=vn(Ct.current),n=ns(t,e.type);t!==n&&(Y(lo,e),Y(Ct,n))}function ba(e){lo.current===e&&(J(Ct),J(lo))}var ne=un(0);function bi(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var jl=[];function Pa(){for(var e=0;e<jl.length;e++)jl[e]._workInProgressVersionPrimary=null;jl.length=0}var Zo=Ot.ReactCurrentDispatcher,El=Ot.ReactCurrentBatchConfig,En=0,re=null,pe=null,ye=null,Pi=!1,Wr=!1,ao=0,pg=0;function je(){throw Error(_(321))}function _a(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!mt(e[n],t[n]))return!1;return!0}function $a(e,t,n,r,o,i){if(En=i,re=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Zo.current=e===null||e.memoizedState===null?yg:vg,e=n(r,o),Wr){i=0;do{if(Wr=!1,ao=0,25<=i)throw Error(_(301));i+=1,ye=pe=null,t.updateQueue=null,Zo.current=xg,e=n(r,o)}while(Wr)}if(Zo.current=_i,t=pe!==null&&pe.next!==null,En=0,ye=pe=re=null,Pi=!1,t)throw Error(_(300));return e}function za(){var e=ao!==0;return ao=0,e}function wt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ye===null?re.memoizedState=ye=e:ye=ye.next=e,ye}function rt(){if(pe===null){var e=re.alternate;e=e!==null?e.memoizedState:null}else e=pe.next;var t=ye===null?re.memoizedState:ye.next;if(t!==null)ye=t,pe=e;else{if(e===null)throw Error(_(310));pe=e,e={memoizedState:pe.memoizedState,baseState:pe.baseState,baseQueue:pe.baseQueue,queue:pe.queue,next:null},ye===null?re.memoizedState=ye=e:ye=ye.next=e}return ye}function uo(e,t){return typeof t=="function"?t(e):t}function bl(e){var t=rt(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=pe,o=r.baseQueue,i=n.pending;if(i!==null){if(o!==null){var l=o.next;o.next=i.next,i.next=l}r.baseQueue=o=i,n.pending=null}if(o!==null){i=o.next,r=r.baseState;var s=l=null,a=null,c=i;do{var f=c.lane;if((En&f)===f)a!==null&&(a=a.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:e(r,c.action);else{var p={lane:f,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};a===null?(s=a=p,l=r):a=a.next=p,re.lanes|=f,bn|=f}c=c.next}while(c!==null&&c!==i);a===null?l=r:a.next=s,mt(r,t.memoizedState)||(Fe=!0),t.memoizedState=r,t.baseState=l,t.baseQueue=a,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do i=o.lane,re.lanes|=i,bn|=i,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Pl(e){var t=rt(),n=t.queue;if(n===null)throw Error(_(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,i=t.memoizedState;if(o!==null){n.pending=null;var l=o=o.next;do i=e(i,l.action),l=l.next;while(l!==o);mt(i,t.memoizedState)||(Fe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function jf(){}function Ef(e,t){var n=re,r=rt(),o=t(),i=!mt(r.memoizedState,o);if(i&&(r.memoizedState=o,Fe=!0),r=r.queue,Na(_f.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||ye!==null&&ye.memoizedState.tag&1){if(n.flags|=2048,co(9,Pf.bind(null,n,r,o,t),void 0,null),ve===null)throw Error(_(349));En&30||bf(n,t,o)}return o}function bf(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=re.updateQueue,t===null?(t={lastEffect:null,stores:null},re.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Pf(e,t,n,r){t.value=n,t.getSnapshot=r,$f(t)&&zf(e)}function _f(e,t,n){return n(function(){$f(t)&&zf(e)})}function $f(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!mt(e,n)}catch{return!0}}function zf(e){var t=Lt(e,1);t!==null&&pt(t,e,1,-1)}function Qu(e){var t=wt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:uo,lastRenderedState:e},t.queue=e,e=e.dispatch=gg.bind(null,re,e),[t.memoizedState,e]}function co(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=re.updateQueue,t===null?(t={lastEffect:null,stores:null},re.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function Nf(){return rt().memoizedState}function Jo(e,t,n,r){var o=wt();re.flags|=e,o.memoizedState=co(1|t,n,void 0,r===void 0?null:r)}function Vi(e,t,n,r){var o=rt();r=r===void 0?null:r;var i=void 0;if(pe!==null){var l=pe.memoizedState;if(i=l.destroy,r!==null&&_a(r,l.deps)){o.memoizedState=co(t,n,i,r);return}}re.flags|=e,o.memoizedState=co(1|t,n,i,r)}function Yu(e,t){return Jo(8390656,8,e,t)}function Na(e,t){return Vi(2048,8,e,t)}function Tf(e,t){return Vi(4,2,e,t)}function If(e,t){return Vi(4,4,e,t)}function Rf(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Lf(e,t,n){return n=n!=null?n.concat([e]):null,Vi(4,4,Rf.bind(null,t,e),n)}function Ta(){}function Mf(e,t){var n=rt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&_a(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Of(e,t){var n=rt();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&_a(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function Af(e,t,n){return En&21?(mt(n,t)||(n=Bd(),re.lanes|=n,bn|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Fe=!0),e.memoizedState=n)}function hg(e,t){var n=G;G=n!==0&&4>n?n:4,e(!0);var r=El.transition;El.transition={};try{e(!1),t()}finally{G=n,El.transition=r}}function Ff(){return rt().memoizedState}function mg(e,t,n){var r=nn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},Df(e))Uf(t,n);else if(n=kf(e,t,n,r),n!==null){var o=Ie();pt(n,e,r,o),Bf(n,t,r)}}function gg(e,t,n){var r=nn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(Df(e))Uf(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var l=t.lastRenderedState,s=i(l,n);if(o.hasEagerState=!0,o.eagerState=s,mt(s,l)){var a=t.interleaved;a===null?(o.next=o,Ca(t)):(o.next=a.next,a.next=o),t.interleaved=o;return}}catch{}finally{}n=kf(e,t,o,r),n!==null&&(o=Ie(),pt(n,e,r,o),Bf(n,t,r))}}function Df(e){var t=e.alternate;return e===re||t!==null&&t===re}function Uf(e,t){Wr=Pi=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Bf(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ua(e,n)}}var _i={readContext:nt,useCallback:je,useContext:je,useEffect:je,useImperativeHandle:je,useInsertionEffect:je,useLayoutEffect:je,useMemo:je,useReducer:je,useRef:je,useState:je,useDebugValue:je,useDeferredValue:je,useTransition:je,useMutableSource:je,useSyncExternalStore:je,useId:je,unstable_isNewReconciler:!1},yg={readContext:nt,useCallback:function(e,t){return wt().memoizedState=[e,t===void 0?null:t],e},useContext:nt,useEffect:Yu,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Jo(4194308,4,Rf.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Jo(4194308,4,e,t)},useInsertionEffect:function(e,t){return Jo(4,2,e,t)},useMemo:function(e,t){var n=wt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=wt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=mg.bind(null,re,e),[r.memoizedState,e]},useRef:function(e){var t=wt();return e={current:e},t.memoizedState=e},useState:Qu,useDebugValue:Ta,useDeferredValue:function(e){return wt().memoizedState=e},useTransition:function(){var e=Qu(!1),t=e[0];return e=hg.bind(null,e[1]),wt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=re,o=wt();if(te){if(n===void 0)throw Error(_(407));n=n()}else{if(n=t(),ve===null)throw Error(_(349));En&30||bf(r,t,n)}o.memoizedState=n;var i={value:n,getSnapshot:t};return o.queue=i,Yu(_f.bind(null,r,i,e),[e]),r.flags|=2048,co(9,Pf.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=wt(),t=ve.identifierPrefix;if(te){var n=Nt,r=zt;n=(r&~(1<<32-ft(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=ao++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=pg++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},vg={readContext:nt,useCallback:Mf,useContext:nt,useEffect:Na,useImperativeHandle:Lf,useInsertionEffect:Tf,useLayoutEffect:If,useMemo:Of,useReducer:bl,useRef:Nf,useState:function(){return bl(uo)},useDebugValue:Ta,useDeferredValue:function(e){var t=rt();return Af(t,pe.memoizedState,e)},useTransition:function(){var e=bl(uo)[0],t=rt().memoizedState;return[e,t]},useMutableSource:jf,useSyncExternalStore:Ef,useId:Ff,unstable_isNewReconciler:!1},xg={readContext:nt,useCallback:Mf,useContext:nt,useEffect:Na,useImperativeHandle:Lf,useInsertionEffect:Tf,useLayoutEffect:If,useMemo:Of,useReducer:Pl,useRef:Nf,useState:function(){return Pl(uo)},useDebugValue:Ta,useDeferredValue:function(e){var t=rt();return pe===null?t.memoizedState=e:Af(t,pe.memoizedState,e)},useTransition:function(){var e=Pl(uo)[0],t=rt().memoizedState;return[e,t]},useMutableSource:jf,useSyncExternalStore:Ef,useId:Ff,unstable_isNewReconciler:!1};function at(e,t){if(e&&e.defaultProps){t=oe({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Cs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:oe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Hi={isMounted:function(e){return(e=e._reactInternals)?zn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=Ie(),o=nn(e),i=Tt(r,o);i.payload=t,n!=null&&(i.callback=n),t=en(e,i,o),t!==null&&(pt(t,e,o,r),Xo(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=Ie(),o=nn(e),i=Tt(r,o);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=en(e,i,o),t!==null&&(pt(t,e,o,r),Xo(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Ie(),r=nn(e),o=Tt(n,r);o.tag=2,t!=null&&(o.callback=t),t=en(e,o,r),t!==null&&(pt(t,e,r,n),Xo(t,e,r))}};function Ku(e,t,n,r,o,i,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,l):t.prototype&&t.prototype.isPureReactComponent?!no(n,r)||!no(o,i):!0}function Wf(e,t,n){var r=!1,o=sn,i=t.contextType;return typeof i=="object"&&i!==null?i=nt(i):(o=Ue(t)?Cn:Pe.current,r=t.contextTypes,i=(r=r!=null)?rr(e,o):sn),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Hi,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function qu(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Hi.enqueueReplaceState(t,t.state,null)}function js(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},ja(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=nt(i):(i=Ue(t)?Cn:Pe.current,o.context=rr(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Cs(e,t,i,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Hi.enqueueReplaceState(o,o.state,null),Ei(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function sr(e,t){try{var n="",r=t;do n+=Qh(r),r=r.return;while(r);var o=n}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function _l(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Es(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var wg=typeof WeakMap=="function"?WeakMap:Map;function Vf(e,t,n){n=Tt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){zi||(zi=!0,Ls=r),Es(e,t)},n}function Hf(e,t,n){n=Tt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Es(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Es(e,t),typeof r!="function"&&(tn===null?tn=new Set([this]):tn.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),n}function Xu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new wg;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Rg.bind(null,e,t,n),t.then(e,e))}function Zu(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Ju(e,t,n,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=Tt(-1,1),t.tag=2,en(n,t,1))),n.lanes|=1),e)}var kg=Ot.ReactCurrentOwner,Fe=!1;function Te(e,t,n,r){t.child=e===null?wf(t,null,n,r):ir(t,e.child,n,r)}function ec(e,t,n,r,o){n=n.render;var i=t.ref;return Jn(t,o),r=$a(e,t,n,r,i,o),n=za(),e!==null&&!Fe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Mt(e,t,o)):(te&&n&&ya(t),t.flags|=1,Te(e,t,r,o),t.child)}function tc(e,t,n,r,o){if(e===null){var i=n.type;return typeof i=="function"&&!Da(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,Gf(e,t,i,r,o)):(e=ri(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&o)){var l=i.memoizedProps;if(n=n.compare,n=n!==null?n:no,n(l,r)&&e.ref===t.ref)return Mt(e,t,o)}return t.flags|=1,e=rn(i,r),e.ref=t.ref,e.return=t,t.child=e}function Gf(e,t,n,r,o){if(e!==null){var i=e.memoizedProps;if(no(i,r)&&e.ref===t.ref)if(Fe=!1,t.pendingProps=r=i,(e.lanes&o)!==0)e.flags&131072&&(Fe=!0);else return t.lanes=e.lanes,Mt(e,t,o)}return bs(e,t,n,r,o)}function Qf(e,t,n){var r=t.pendingProps,o=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Y(Yn,We),We|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Y(Yn,We),We|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Y(Yn,We),We|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,Y(Yn,We),We|=r;return Te(e,t,o,n),t.child}function Yf(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function bs(e,t,n,r,o){var i=Ue(n)?Cn:Pe.current;return i=rr(t,i),Jn(t,o),n=$a(e,t,n,r,i,o),r=za(),e!==null&&!Fe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Mt(e,t,o)):(te&&r&&ya(t),t.flags|=1,Te(e,t,n,o),t.child)}function nc(e,t,n,r,o){if(Ue(n)){var i=!0;wi(t)}else i=!1;if(Jn(t,o),t.stateNode===null)ei(e,t),Wf(t,n,r),js(t,n,r,o),r=!0;else if(e===null){var l=t.stateNode,s=t.memoizedProps;l.props=s;var a=l.context,c=n.contextType;typeof c=="object"&&c!==null?c=nt(c):(c=Ue(n)?Cn:Pe.current,c=rr(t,c));var f=n.getDerivedStateFromProps,p=typeof f=="function"||typeof l.getSnapshotBeforeUpdate=="function";p||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==r||a!==c)&&qu(t,l,r,c),Wt=!1;var y=t.memoizedState;l.state=y,Ei(t,r,l,o),a=t.memoizedState,s!==r||y!==a||De.current||Wt?(typeof f=="function"&&(Cs(t,n,f,r),a=t.memoizedState),(s=Wt||Ku(t,n,s,r,y,a,c))?(p||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=a),l.props=r,l.state=a,l.context=c,r=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{l=t.stateNode,Sf(e,t),s=t.memoizedProps,c=t.type===t.elementType?s:at(t.type,s),l.props=c,p=t.pendingProps,y=l.context,a=n.contextType,typeof a=="object"&&a!==null?a=nt(a):(a=Ue(n)?Cn:Pe.current,a=rr(t,a));var S=n.getDerivedStateFromProps;(f=typeof S=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==p||y!==a)&&qu(t,l,r,a),Wt=!1,y=t.memoizedState,l.state=y,Ei(t,r,l,o);var x=t.memoizedState;s!==p||y!==x||De.current||Wt?(typeof S=="function"&&(Cs(t,n,S,r),x=t.memoizedState),(c=Wt||Ku(t,n,c,r,y,x,a)||!1)?(f||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(r,x,a),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(r,x,a)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=x),l.props=r,l.state=x,l.context=a,r=c):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&y===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&y===e.memoizedState||(t.flags|=1024),r=!1)}return Ps(e,t,n,r,i,o)}function Ps(e,t,n,r,o,i){Yf(e,t);var l=(t.flags&128)!==0;if(!r&&!l)return o&&Uu(t,n,!1),Mt(e,t,i);r=t.stateNode,kg.current=t;var s=l&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&l?(t.child=ir(t,e.child,null,i),t.child=ir(t,null,s,i)):Te(e,t,s,i),t.memoizedState=r.state,o&&Uu(t,n,!0),t.child}function Kf(e){var t=e.stateNode;t.pendingContext?Du(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Du(e,t.context,!1),Ea(e,t.containerInfo)}function rc(e,t,n,r,o){return or(),xa(o),t.flags|=256,Te(e,t,n,r),t.child}var _s={dehydrated:null,treeContext:null,retryLane:0};function $s(e){return{baseLanes:e,cachePool:null,transitions:null}}function qf(e,t,n){var r=t.pendingProps,o=ne.current,i=!1,l=(t.flags&128)!==0,s;if((s=l)||(s=e!==null&&e.memoizedState===null?!1:(o&2)!==0),s?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),Y(ne,o&1),e===null)return ks(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(l=r.children,e=r.fallback,i?(r=t.mode,i=t.child,l={mode:"hidden",children:l},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=l):i=Yi(l,r,0,null),e=wn(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=$s(n),t.memoizedState=_s,e):Ia(t,l));if(o=e.memoizedState,o!==null&&(s=o.dehydrated,s!==null))return Sg(e,t,l,r,s,o,n);if(i){i=r.fallback,l=t.mode,o=e.child,s=o.sibling;var a={mode:"hidden",children:r.children};return!(l&1)&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=a,t.deletions=null):(r=rn(o,a),r.subtreeFlags=o.subtreeFlags&14680064),s!==null?i=rn(s,i):(i=wn(i,l,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,l=e.child.memoizedState,l=l===null?$s(n):{baseLanes:l.baseLanes|n,cachePool:null,transitions:l.transitions},i.memoizedState=l,i.childLanes=e.childLanes&~n,t.memoizedState=_s,r}return i=e.child,e=i.sibling,r=rn(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ia(e,t){return t=Yi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Uo(e,t,n,r){return r!==null&&xa(r),ir(t,e.child,null,n),e=Ia(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Sg(e,t,n,r,o,i,l){if(n)return t.flags&256?(t.flags&=-257,r=_l(Error(_(422))),Uo(e,t,l,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,o=t.mode,r=Yi({mode:"visible",children:r.children},o,0,null),i=wn(i,o,l,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&ir(t,e.child,null,l),t.child.memoizedState=$s(l),t.memoizedState=_s,i);if(!(t.mode&1))return Uo(e,t,l,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var s=r.dgst;return r=s,i=Error(_(419)),r=_l(i,r,void 0),Uo(e,t,l,r)}if(s=(l&e.childLanes)!==0,Fe||s){if(r=ve,r!==null){switch(l&-l){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|l)?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,Lt(e,o),pt(r,e,o,-1))}return Fa(),r=_l(Error(_(421))),Uo(e,t,l,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Lg.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,He=Jt(o.nextSibling),Ge=t,te=!0,dt=null,e!==null&&(Ze[Je++]=zt,Ze[Je++]=Nt,Ze[Je++]=jn,zt=e.id,Nt=e.overflow,jn=t),t=Ia(t,r.children),t.flags|=4096,t)}function oc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ss(e.return,t,n)}function $l(e,t,n,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=o)}function Xf(e,t,n){var r=t.pendingProps,o=r.revealOrder,i=r.tail;if(Te(e,t,r.children,n),r=ne.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&oc(e,n,t);else if(e.tag===19)oc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(Y(ne,r),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&bi(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),$l(t,!1,o,n,i);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&bi(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}$l(t,!0,n,null,i);break;case"together":$l(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function ei(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Mt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),bn|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(_(153));if(t.child!==null){for(e=t.child,n=rn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=rn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Cg(e,t,n){switch(t.tag){case 3:Kf(t),or();break;case 5:Cf(t);break;case 1:Ue(t.type)&&wi(t);break;case 4:Ea(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;Y(Ci,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(Y(ne,ne.current&1),t.flags|=128,null):n&t.child.childLanes?qf(e,t,n):(Y(ne,ne.current&1),e=Mt(e,t,n),e!==null?e.sibling:null);Y(ne,ne.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return Xf(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Y(ne,ne.current),r)break;return null;case 22:case 23:return t.lanes=0,Qf(e,t,n)}return Mt(e,t,n)}var Zf,zs,Jf,ep;Zf=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};zs=function(){};Jf=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,vn(Ct.current);var i=null;switch(n){case"input":o=Zl(e,o),r=Zl(e,r),i=[];break;case"select":o=oe({},o,{value:void 0}),r=oe({},r,{value:void 0}),i=[];break;case"textarea":o=ts(e,o),r=ts(e,r),i=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=vi)}rs(n,r);var l;n=null;for(c in o)if(!r.hasOwnProperty(c)&&o.hasOwnProperty(c)&&o[c]!=null)if(c==="style"){var s=o[c];for(l in s)s.hasOwnProperty(l)&&(n||(n={}),n[l]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Kr.hasOwnProperty(c)?i||(i=[]):(i=i||[]).push(c,null));for(c in r){var a=r[c];if(s=o?.[c],r.hasOwnProperty(c)&&a!==s&&(a!=null||s!=null))if(c==="style")if(s){for(l in s)!s.hasOwnProperty(l)||a&&a.hasOwnProperty(l)||(n||(n={}),n[l]="");for(l in a)a.hasOwnProperty(l)&&s[l]!==a[l]&&(n||(n={}),n[l]=a[l])}else n||(i||(i=[]),i.push(c,n)),n=a;else c==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,s=s?s.__html:void 0,a!=null&&s!==a&&(i=i||[]).push(c,a)):c==="children"?typeof a!="string"&&typeof a!="number"||(i=i||[]).push(c,""+a):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Kr.hasOwnProperty(c)?(a!=null&&c==="onScroll"&&X("scroll",e),i||s===a||(i=[])):(i=i||[]).push(c,a))}n&&(i=i||[]).push("style",n);var c=i;(t.updateQueue=c)&&(t.flags|=4)}};ep=function(e,t,n,r){n!==r&&(t.flags|=4)};function jr(e,t){if(!te)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function Ee(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function jg(e,t,n){var r=t.pendingProps;switch(va(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ee(t),null;case 1:return Ue(t.type)&&xi(),Ee(t),null;case 3:return r=t.stateNode,lr(),J(De),J(Pe),Pa(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Fo(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,dt!==null&&(As(dt),dt=null))),zs(e,t),Ee(t),null;case 5:ba(t);var o=vn(so.current);if(n=t.type,e!==null&&t.stateNode!=null)Jf(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(_(166));return Ee(t),null}if(e=vn(Ct.current),Fo(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[kt]=t,r[io]=i,e=(t.mode&1)!==0,n){case"dialog":X("cancel",r),X("close",r);break;case"iframe":case"object":case"embed":X("load",r);break;case"video":case"audio":for(o=0;o<Rr.length;o++)X(Rr[o],r);break;case"source":X("error",r);break;case"img":case"image":case"link":X("error",r),X("load",r);break;case"details":X("toggle",r);break;case"input":pu(r,i),X("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},X("invalid",r);break;case"textarea":mu(r,i),X("invalid",r)}rs(n,i),o=null;for(var l in i)if(i.hasOwnProperty(l)){var s=i[l];l==="children"?typeof s=="string"?r.textContent!==s&&(i.suppressHydrationWarning!==!0&&Ao(r.textContent,s,e),o=["children",s]):typeof s=="number"&&r.textContent!==""+s&&(i.suppressHydrationWarning!==!0&&Ao(r.textContent,s,e),o=["children",""+s]):Kr.hasOwnProperty(l)&&s!=null&&l==="onScroll"&&X("scroll",r)}switch(n){case"input":zo(r),hu(r,i,!0);break;case"textarea":zo(r),gu(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=vi)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{l=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Pd(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=l.createElement(n,{is:r.is}):(e=l.createElement(n),n==="select"&&(l=e,r.multiple?l.multiple=!0:r.size&&(l.size=r.size))):e=l.createElementNS(e,n),e[kt]=t,e[io]=r,Zf(e,t,!1,!1),t.stateNode=e;e:{switch(l=os(n,r),n){case"dialog":X("cancel",e),X("close",e),o=r;break;case"iframe":case"object":case"embed":X("load",e),o=r;break;case"video":case"audio":for(o=0;o<Rr.length;o++)X(Rr[o],e);o=r;break;case"source":X("error",e),o=r;break;case"img":case"image":case"link":X("error",e),X("load",e),o=r;break;case"details":X("toggle",e),o=r;break;case"input":pu(e,r),o=Zl(e,r),X("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=oe({},r,{value:void 0}),X("invalid",e);break;case"textarea":mu(e,r),o=ts(e,r),X("invalid",e);break;default:o=r}rs(n,o),s=o;for(i in s)if(s.hasOwnProperty(i)){var a=s[i];i==="style"?zd(e,a):i==="dangerouslySetInnerHTML"?(a=a?a.__html:void 0,a!=null&&_d(e,a)):i==="children"?typeof a=="string"?(n!=="textarea"||a!=="")&&qr(e,a):typeof a=="number"&&qr(e,""+a):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Kr.hasOwnProperty(i)?a!=null&&i==="onScroll"&&X("scroll",e):a!=null&&ra(e,i,a,l))}switch(n){case"input":zo(e),hu(e,r,!1);break;case"textarea":zo(e),gu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+ln(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Kn(e,!!r.multiple,i,!1):r.defaultValue!=null&&Kn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=vi)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return Ee(t),null;case 6:if(e&&t.stateNode!=null)ep(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(_(166));if(n=vn(so.current),vn(Ct.current),Fo(t)){if(r=t.stateNode,n=t.memoizedProps,r[kt]=t,(i=r.nodeValue!==n)&&(e=Ge,e!==null))switch(e.tag){case 3:Ao(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ao(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[kt]=t,t.stateNode=r}return Ee(t),null;case 13:if(J(ne),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(te&&He!==null&&t.mode&1&&!(t.flags&128))vf(),or(),t.flags|=98560,i=!1;else if(i=Fo(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(_(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(_(317));i[kt]=t}else or(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Ee(t),i=!1}else dt!==null&&(As(dt),dt=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||ne.current&1?me===0&&(me=3):Fa())),t.updateQueue!==null&&(t.flags|=4),Ee(t),null);case 4:return lr(),zs(e,t),e===null&&ro(t.stateNode.containerInfo),Ee(t),null;case 10:return Sa(t.type._context),Ee(t),null;case 17:return Ue(t.type)&&xi(),Ee(t),null;case 19:if(J(ne),i=t.memoizedState,i===null)return Ee(t),null;if(r=(t.flags&128)!==0,l=i.rendering,l===null)if(r)jr(i,!1);else{if(me!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(l=bi(e),l!==null){for(t.flags|=128,jr(i,!1),r=l.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,l=i.alternate,l===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=l.childLanes,i.lanes=l.lanes,i.child=l.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=l.memoizedProps,i.memoizedState=l.memoizedState,i.updateQueue=l.updateQueue,i.type=l.type,e=l.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return Y(ne,ne.current&1|2),t.child}e=e.sibling}i.tail!==null&&ae()>ar&&(t.flags|=128,r=!0,jr(i,!1),t.lanes=4194304)}else{if(!r)if(e=bi(l),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),jr(i,!0),i.tail===null&&i.tailMode==="hidden"&&!l.alternate&&!te)return Ee(t),null}else 2*ae()-i.renderingStartTime>ar&&n!==1073741824&&(t.flags|=128,r=!0,jr(i,!1),t.lanes=4194304);i.isBackwards?(l.sibling=t.child,t.child=l):(n=i.last,n!==null?n.sibling=l:t.child=l,i.last=l)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=ae(),t.sibling=null,n=ne.current,Y(ne,r?n&1|2:n&1),t):(Ee(t),null);case 22:case 23:return Aa(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?We&1073741824&&(Ee(t),t.subtreeFlags&6&&(t.flags|=8192)):Ee(t),null;case 24:return null;case 25:return null}throw Error(_(156,t.tag))}function Eg(e,t){switch(va(t),t.tag){case 1:return Ue(t.type)&&xi(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return lr(),J(De),J(Pe),Pa(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return ba(t),null;case 13:if(J(ne),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(_(340));or()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return J(ne),null;case 4:return lr(),null;case 10:return Sa(t.type._context),null;case 22:case 23:return Aa(),null;case 24:return null;default:return null}}var Bo=!1,be=!1,bg=typeof WeakSet=="function"?WeakSet:Set,N=null;function Qn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ie(e,t,r)}else n.current=null}function Ns(e,t,n){try{n()}catch(r){ie(e,t,r)}}var ic=!1;function Pg(e,t){if(hs=mi,e=of(),ga(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var l=0,s=-1,a=-1,c=0,f=0,p=e,y=null;t:for(;;){for(var S;p!==n||o!==0&&p.nodeType!==3||(s=l+o),p!==i||r!==0&&p.nodeType!==3||(a=l+r),p.nodeType===3&&(l+=p.nodeValue.length),(S=p.firstChild)!==null;)y=p,p=S;for(;;){if(p===e)break t;if(y===n&&++c===o&&(s=l),y===i&&++f===r&&(a=l),(S=p.nextSibling)!==null)break;p=y,y=p.parentNode}p=S}n=s===-1||a===-1?null:{start:s,end:a}}else n=null}n=n||{start:0,end:0}}else n=null;for(ms={focusedElem:e,selectionRange:n},mi=!1,N=t;N!==null;)if(t=N,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,N=e;else for(;N!==null;){t=N;try{var x=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var w=x.memoizedProps,j=x.memoizedState,h=t.stateNode,d=h.getSnapshotBeforeUpdate(t.elementType===t.type?w:at(t.type,w),j);h.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_(163))}}catch(k){ie(t,t.return,k)}if(e=t.sibling,e!==null){e.return=t.return,N=e;break}N=t.return}return x=ic,ic=!1,x}function Vr(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&Ns(t,n,i)}o=o.next}while(o!==r)}}function Gi(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function Ts(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function tp(e){var t=e.alternate;t!==null&&(e.alternate=null,tp(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[kt],delete t[io],delete t[vs],delete t[ug],delete t[cg])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function np(e){return e.tag===5||e.tag===3||e.tag===4}function lc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||np(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Is(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=vi));else if(r!==4&&(e=e.child,e!==null))for(Is(e,t,n),e=e.sibling;e!==null;)Is(e,t,n),e=e.sibling}function Rs(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(Rs(e,t,n),e=e.sibling;e!==null;)Rs(e,t,n),e=e.sibling}var we=null,ut=!1;function Ft(e,t,n){for(n=n.child;n!==null;)rp(e,t,n),n=n.sibling}function rp(e,t,n){if(St&&typeof St.onCommitFiberUnmount=="function")try{St.onCommitFiberUnmount(Ai,n)}catch{}switch(n.tag){case 5:be||Qn(n,t);case 6:var r=we,o=ut;we=null,Ft(e,t,n),we=r,ut=o,we!==null&&(ut?(e=we,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):we.removeChild(n.stateNode));break;case 18:we!==null&&(ut?(e=we,n=n.stateNode,e.nodeType===8?Sl(e.parentNode,n):e.nodeType===1&&Sl(e,n),eo(e)):Sl(we,n.stateNode));break;case 4:r=we,o=ut,we=n.stateNode.containerInfo,ut=!0,Ft(e,t,n),we=r,ut=o;break;case 0:case 11:case 14:case 15:if(!be&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var i=o,l=i.destroy;i=i.tag,l!==void 0&&(i&2||i&4)&&Ns(n,t,l),o=o.next}while(o!==r)}Ft(e,t,n);break;case 1:if(!be&&(Qn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(s){ie(n,t,s)}Ft(e,t,n);break;case 21:Ft(e,t,n);break;case 22:n.mode&1?(be=(r=be)||n.memoizedState!==null,Ft(e,t,n),be=r):Ft(e,t,n);break;default:Ft(e,t,n)}}function sc(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new bg),t.forEach(function(r){var o=Mg.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function lt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var i=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 5:we=s.stateNode,ut=!1;break e;case 3:we=s.stateNode.containerInfo,ut=!0;break e;case 4:we=s.stateNode.containerInfo,ut=!0;break e}s=s.return}if(we===null)throw Error(_(160));rp(i,l,o),we=null,ut=!1;var a=o.alternate;a!==null&&(a.return=null),o.return=null}catch(c){ie(o,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)op(t,e),t=t.sibling}function op(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(lt(t,e),xt(e),r&4){try{Vr(3,e,e.return),Gi(3,e)}catch(w){ie(e,e.return,w)}try{Vr(5,e,e.return)}catch(w){ie(e,e.return,w)}}break;case 1:lt(t,e),xt(e),r&512&&n!==null&&Qn(n,n.return);break;case 5:if(lt(t,e),xt(e),r&512&&n!==null&&Qn(n,n.return),e.flags&32){var o=e.stateNode;try{qr(o,"")}catch(w){ie(e,e.return,w)}}if(r&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,l=n!==null?n.memoizedProps:i,s=e.type,a=e.updateQueue;if(e.updateQueue=null,a!==null)try{s==="input"&&i.type==="radio"&&i.name!=null&&Ed(o,i),os(s,l);var c=os(s,i);for(l=0;l<a.length;l+=2){var f=a[l],p=a[l+1];f==="style"?zd(o,p):f==="dangerouslySetInnerHTML"?_d(o,p):f==="children"?qr(o,p):ra(o,f,p,c)}switch(s){case"input":Jl(o,i);break;case"textarea":bd(o,i);break;case"select":var y=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var S=i.value;S!=null?Kn(o,!!i.multiple,S,!1):y!==!!i.multiple&&(i.defaultValue!=null?Kn(o,!!i.multiple,i.defaultValue,!0):Kn(o,!!i.multiple,i.multiple?[]:"",!1))}o[io]=i}catch(w){ie(e,e.return,w)}}break;case 6:if(lt(t,e),xt(e),r&4){if(e.stateNode===null)throw Error(_(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(w){ie(e,e.return,w)}}break;case 3:if(lt(t,e),xt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{eo(t.containerInfo)}catch(w){ie(e,e.return,w)}break;case 4:lt(t,e),xt(e);break;case 13:lt(t,e),xt(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(Ma=ae())),r&4&&sc(e);break;case 22:if(f=n!==null&&n.memoizedState!==null,e.mode&1?(be=(c=be)||f,lt(t,e),be=c):lt(t,e),xt(e),r&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!f&&e.mode&1)for(N=e,f=e.child;f!==null;){for(p=N=f;N!==null;){switch(y=N,S=y.child,y.tag){case 0:case 11:case 14:case 15:Vr(4,y,y.return);break;case 1:Qn(y,y.return);var x=y.stateNode;if(typeof x.componentWillUnmount=="function"){r=y,n=y.return;try{t=r,x.props=t.memoizedProps,x.state=t.memoizedState,x.componentWillUnmount()}catch(w){ie(r,n,w)}}break;case 5:Qn(y,y.return);break;case 22:if(y.memoizedState!==null){uc(p);continue}}S!==null?(S.return=y,N=S):uc(p)}f=f.sibling}e:for(f=null,p=e;;){if(p.tag===5){if(f===null){f=p;try{o=p.stateNode,c?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(s=p.stateNode,a=p.memoizedProps.style,l=a!=null&&a.hasOwnProperty("display")?a.display:null,s.style.display=$d("display",l))}catch(w){ie(e,e.return,w)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(w){ie(e,e.return,w)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:lt(t,e),xt(e),r&4&&sc(e);break;case 21:break;default:lt(t,e),xt(e)}}function xt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(np(n)){var r=n;break e}n=n.return}throw Error(_(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(qr(o,""),r.flags&=-33);var i=lc(e);Rs(e,i,o);break;case 3:case 4:var l=r.stateNode.containerInfo,s=lc(e);Is(e,s,l);break;default:throw Error(_(161))}}catch(a){ie(e,e.return,a)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function _g(e,t,n){N=e,ip(e)}function ip(e,t,n){for(var r=(e.mode&1)!==0;N!==null;){var o=N,i=o.child;if(o.tag===22&&r){var l=o.memoizedState!==null||Bo;if(!l){var s=o.alternate,a=s!==null&&s.memoizedState!==null||be;s=Bo;var c=be;if(Bo=l,(be=a)&&!c)for(N=o;N!==null;)l=N,a=l.child,l.tag===22&&l.memoizedState!==null?cc(o):a!==null?(a.return=l,N=a):cc(o);for(;i!==null;)N=i,ip(i),i=i.sibling;N=o,Bo=s,be=c}ac(e)}else o.subtreeFlags&8772&&i!==null?(i.return=o,N=i):ac(e)}}function ac(e){for(;N!==null;){var t=N;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:be||Gi(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!be)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:at(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Gu(t,i,r);break;case 3:var l=t.updateQueue;if(l!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Gu(t,l,n)}break;case 5:var s=t.stateNode;if(n===null&&t.flags&4){n=s;var a=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break;case"img":a.src&&(n.src=a.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var f=c.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&eo(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_(163))}be||t.flags&512&&Ts(t)}catch(y){ie(t,t.return,y)}}if(t===e){N=null;break}if(n=t.sibling,n!==null){n.return=t.return,N=n;break}N=t.return}}function uc(e){for(;N!==null;){var t=N;if(t===e){N=null;break}var n=t.sibling;if(n!==null){n.return=t.return,N=n;break}N=t.return}}function cc(e){for(;N!==null;){var t=N;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Gi(4,t)}catch(a){ie(t,n,a)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(a){ie(t,o,a)}}var i=t.return;try{Ts(t)}catch(a){ie(t,i,a)}break;case 5:var l=t.return;try{Ts(t)}catch(a){ie(t,l,a)}}}catch(a){ie(t,t.return,a)}if(t===e){N=null;break}var s=t.sibling;if(s!==null){s.return=t.return,N=s;break}N=t.return}}var $g=Math.ceil,$i=Ot.ReactCurrentDispatcher,Ra=Ot.ReactCurrentOwner,tt=Ot.ReactCurrentBatchConfig,U=0,ve=null,de=null,ke=0,We=0,Yn=un(0),me=0,fo=null,bn=0,Qi=0,La=0,Hr=null,Ae=null,Ma=0,ar=1/0,Pt=null,zi=!1,Ls=null,tn=null,Wo=!1,Qt=null,Ni=0,Gr=0,Ms=null,ti=-1,ni=0;function Ie(){return U&6?ae():ti!==-1?ti:ti=ae()}function nn(e){return e.mode&1?U&2&&ke!==0?ke&-ke:fg.transition!==null?(ni===0&&(ni=Bd()),ni):(e=G,e!==0||(e=window.event,e=e===void 0?16:Kd(e.type)),e):1}function pt(e,t,n,r){if(50<Gr)throw Gr=0,Ms=null,Error(_(185));vo(e,n,r),(!(U&2)||e!==ve)&&(e===ve&&(!(U&2)&&(Qi|=n),me===4&&Ht(e,ke)),Be(e,r),n===1&&U===0&&!(t.mode&1)&&(ar=ae()+500,Wi&&cn()))}function Be(e,t){var n=e.callbackNode;fm(e,t);var r=hi(e,e===ve?ke:0);if(r===0)n!==null&&xu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&xu(n),t===1)e.tag===0?dg(dc.bind(null,e)):mf(dc.bind(null,e)),sg(function(){!(U&6)&&cn()}),n=null;else{switch(Wd(r)){case 1:n=aa;break;case 4:n=Dd;break;case 16:n=pi;break;case 536870912:n=Ud;break;default:n=pi}n=pp(n,lp.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function lp(e,t){if(ti=-1,ni=0,U&6)throw Error(_(327));var n=e.callbackNode;if(er()&&e.callbackNode!==n)return null;var r=hi(e,e===ve?ke:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=Ti(e,r);else{t=r;var o=U;U|=2;var i=ap();(ve!==e||ke!==t)&&(Pt=null,ar=ae()+500,xn(e,t));do try{Tg();break}catch(s){sp(e,s)}while(!0);ka(),$i.current=i,U=o,de!==null?t=0:(ve=null,ke=0,t=me)}if(t!==0){if(t===2&&(o=us(e),o!==0&&(r=o,t=Os(e,o))),t===1)throw n=fo,xn(e,0),Ht(e,r),Be(e,ae()),n;if(t===6)Ht(e,r);else{if(o=e.current.alternate,!(r&30)&&!zg(o)&&(t=Ti(e,r),t===2&&(i=us(e),i!==0&&(r=i,t=Os(e,i))),t===1))throw n=fo,xn(e,0),Ht(e,r),Be(e,ae()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(_(345));case 2:pn(e,Ae,Pt);break;case 3:if(Ht(e,r),(r&130023424)===r&&(t=Ma+500-ae(),10<t)){if(hi(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){Ie(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=ys(pn.bind(null,e,Ae,Pt),t);break}pn(e,Ae,Pt);break;case 4:if(Ht(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var l=31-ft(r);i=1<<l,l=t[l],l>o&&(o=l),r&=~i}if(r=o,r=ae()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*$g(r/1960))-r,10<r){e.timeoutHandle=ys(pn.bind(null,e,Ae,Pt),r);break}pn(e,Ae,Pt);break;case 5:pn(e,Ae,Pt);break;default:throw Error(_(329))}}}return Be(e,ae()),e.callbackNode===n?lp.bind(null,e):null}function Os(e,t){var n=Hr;return e.current.memoizedState.isDehydrated&&(xn(e,t).flags|=256),e=Ti(e,t),e!==2&&(t=Ae,Ae=n,t!==null&&As(t)),e}function As(e){Ae===null?Ae=e:Ae.push.apply(Ae,e)}function zg(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],i=o.getSnapshot;o=o.value;try{if(!mt(i(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ht(e,t){for(t&=~La,t&=~Qi,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-ft(t),r=1<<n;e[n]=-1,t&=~r}}function dc(e){if(U&6)throw Error(_(327));er();var t=hi(e,0);if(!(t&1))return Be(e,ae()),null;var n=Ti(e,t);if(e.tag!==0&&n===2){var r=us(e);r!==0&&(t=r,n=Os(e,r))}if(n===1)throw n=fo,xn(e,0),Ht(e,t),Be(e,ae()),n;if(n===6)throw Error(_(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,pn(e,Ae,Pt),Be(e,ae()),null}function Oa(e,t){var n=U;U|=1;try{return e(t)}finally{U=n,U===0&&(ar=ae()+500,Wi&&cn())}}function Pn(e){Qt!==null&&Qt.tag===0&&!(U&6)&&er();var t=U;U|=1;var n=tt.transition,r=G;try{if(tt.transition=null,G=1,e)return e()}finally{G=r,tt.transition=n,U=t,!(U&6)&&cn()}}function Aa(){We=Yn.current,J(Yn)}function xn(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,lg(n)),de!==null)for(n=de.return;n!==null;){var r=n;switch(va(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&xi();break;case 3:lr(),J(De),J(Pe),Pa();break;case 5:ba(r);break;case 4:lr();break;case 13:J(ne);break;case 19:J(ne);break;case 10:Sa(r.type._context);break;case 22:case 23:Aa()}n=n.return}if(ve=e,de=e=rn(e.current,null),ke=We=t,me=0,fo=null,La=Qi=bn=0,Ae=Hr=null,yn!==null){for(t=0;t<yn.length;t++)if(n=yn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,i=n.pending;if(i!==null){var l=i.next;i.next=o,r.next=l}n.pending=r}yn=null}return e}function sp(e,t){do{var n=de;try{if(ka(),Zo.current=_i,Pi){for(var r=re.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Pi=!1}if(En=0,ye=pe=re=null,Wr=!1,ao=0,Ra.current=null,n===null||n.return===null){me=1,fo=t,de=null;break}e:{var i=e,l=n.return,s=n,a=t;if(t=ke,s.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){var c=a,f=s,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var y=f.alternate;y?(f.updateQueue=y.updateQueue,f.memoizedState=y.memoizedState,f.lanes=y.lanes):(f.updateQueue=null,f.memoizedState=null)}var S=Zu(l);if(S!==null){S.flags&=-257,Ju(S,l,s,i,t),S.mode&1&&Xu(i,c,t),t=S,a=c;var x=t.updateQueue;if(x===null){var w=new Set;w.add(a),t.updateQueue=w}else x.add(a);break e}else{if(!(t&1)){Xu(i,c,t),Fa();break e}a=Error(_(426))}}else if(te&&s.mode&1){var j=Zu(l);if(j!==null){!(j.flags&65536)&&(j.flags|=256),Ju(j,l,s,i,t),xa(sr(a,s));break e}}i=a=sr(a,s),me!==4&&(me=2),Hr===null?Hr=[i]:Hr.push(i),i=l;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var h=Vf(i,a,t);Hu(i,h);break e;case 1:s=a;var d=i.type,g=i.stateNode;if(!(i.flags&128)&&(typeof d.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(tn===null||!tn.has(g)))){i.flags|=65536,t&=-t,i.lanes|=t;var k=Hf(i,s,t);Hu(i,k);break e}}i=i.return}while(i!==null)}cp(n)}catch(C){t=C,de===n&&n!==null&&(de=n=n.return);continue}break}while(!0)}function ap(){var e=$i.current;return $i.current=_i,e===null?_i:e}function Fa(){(me===0||me===3||me===2)&&(me=4),ve===null||!(bn&268435455)&&!(Qi&268435455)||Ht(ve,ke)}function Ti(e,t){var n=U;U|=2;var r=ap();(ve!==e||ke!==t)&&(Pt=null,xn(e,t));do try{Ng();break}catch(o){sp(e,o)}while(!0);if(ka(),U=n,$i.current=r,de!==null)throw Error(_(261));return ve=null,ke=0,me}function Ng(){for(;de!==null;)up(de)}function Tg(){for(;de!==null&&!rm();)up(de)}function up(e){var t=fp(e.alternate,e,We);e.memoizedProps=e.pendingProps,t===null?cp(e):de=t,Ra.current=null}function cp(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=Eg(n,t),n!==null){n.flags&=32767,de=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{me=6,de=null;return}}else if(n=jg(n,t,We),n!==null){de=n;return}if(t=t.sibling,t!==null){de=t;return}de=t=e}while(t!==null);me===0&&(me=5)}function pn(e,t,n){var r=G,o=tt.transition;try{tt.transition=null,G=1,Ig(e,t,n,r)}finally{tt.transition=o,G=r}return null}function Ig(e,t,n,r){do er();while(Qt!==null);if(U&6)throw Error(_(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(_(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(pm(e,i),e===ve&&(de=ve=null,ke=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Wo||(Wo=!0,pp(pi,function(){return er(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=tt.transition,tt.transition=null;var l=G;G=1;var s=U;U|=4,Ra.current=null,Pg(e,n),op(n,e),Jm(ms),mi=!!hs,ms=hs=null,e.current=n,_g(n),om(),U=s,G=l,tt.transition=i}else e.current=n;if(Wo&&(Wo=!1,Qt=e,Ni=o),i=e.pendingLanes,i===0&&(tn=null),sm(n.stateNode),Be(e,ae()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(zi)throw zi=!1,e=Ls,Ls=null,e;return Ni&1&&e.tag!==0&&er(),i=e.pendingLanes,i&1?e===Ms?Gr++:(Gr=0,Ms=e):Gr=0,cn(),null}function er(){if(Qt!==null){var e=Wd(Ni),t=tt.transition,n=G;try{if(tt.transition=null,G=16>e?16:e,Qt===null)var r=!1;else{if(e=Qt,Qt=null,Ni=0,U&6)throw Error(_(331));var o=U;for(U|=4,N=e.current;N!==null;){var i=N,l=i.child;if(N.flags&16){var s=i.deletions;if(s!==null){for(var a=0;a<s.length;a++){var c=s[a];for(N=c;N!==null;){var f=N;switch(f.tag){case 0:case 11:case 15:Vr(8,f,i)}var p=f.child;if(p!==null)p.return=f,N=p;else for(;N!==null;){f=N;var y=f.sibling,S=f.return;if(tp(f),f===c){N=null;break}if(y!==null){y.return=S,N=y;break}N=S}}}var x=i.alternate;if(x!==null){var w=x.child;if(w!==null){x.child=null;do{var j=w.sibling;w.sibling=null,w=j}while(w!==null)}}N=i}}if(i.subtreeFlags&2064&&l!==null)l.return=i,N=l;else e:for(;N!==null;){if(i=N,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Vr(9,i,i.return)}var h=i.sibling;if(h!==null){h.return=i.return,N=h;break e}N=i.return}}var d=e.current;for(N=d;N!==null;){l=N;var g=l.child;if(l.subtreeFlags&2064&&g!==null)g.return=l,N=g;else e:for(l=d;N!==null;){if(s=N,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:Gi(9,s)}}catch(C){ie(s,s.return,C)}if(s===l){N=null;break e}var k=s.sibling;if(k!==null){k.return=s.return,N=k;break e}N=s.return}}if(U=o,cn(),St&&typeof St.onPostCommitFiberRoot=="function")try{St.onPostCommitFiberRoot(Ai,e)}catch{}r=!0}return r}finally{G=n,tt.transition=t}}return!1}function fc(e,t,n){t=sr(n,t),t=Vf(e,t,1),e=en(e,t,1),t=Ie(),e!==null&&(vo(e,1,t),Be(e,t))}function ie(e,t,n){if(e.tag===3)fc(e,e,n);else for(;t!==null;){if(t.tag===3){fc(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(tn===null||!tn.has(r))){e=sr(n,e),e=Hf(t,e,1),t=en(t,e,1),e=Ie(),t!==null&&(vo(t,1,e),Be(t,e));break}}t=t.return}}function Rg(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=Ie(),e.pingedLanes|=e.suspendedLanes&n,ve===e&&(ke&n)===n&&(me===4||me===3&&(ke&130023424)===ke&&500>ae()-Ma?xn(e,0):La|=n),Be(e,t)}function dp(e,t){t===0&&(e.mode&1?(t=Io,Io<<=1,!(Io&130023424)&&(Io=4194304)):t=1);var n=Ie();e=Lt(e,t),e!==null&&(vo(e,t,n),Be(e,n))}function Lg(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),dp(e,n)}function Mg(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(_(314))}r!==null&&r.delete(t),dp(e,n)}var fp;fp=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||De.current)Fe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Fe=!1,Cg(e,t,n);Fe=!!(e.flags&131072)}else Fe=!1,te&&t.flags&1048576&&gf(t,Si,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;ei(e,t),e=t.pendingProps;var o=rr(t,Pe.current);Jn(t,n),o=$a(null,t,r,e,o,n);var i=za();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Ue(r)?(i=!0,wi(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,ja(t),o.updater=Hi,t.stateNode=o,o._reactInternals=t,js(t,r,e,n),t=Ps(null,t,r,!0,i,n)):(t.tag=0,te&&i&&ya(t),Te(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(ei(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Ag(r),e=at(r,e),o){case 0:t=bs(null,t,r,e,n);break e;case 1:t=nc(null,t,r,e,n);break e;case 11:t=ec(null,t,r,e,n);break e;case 14:t=tc(null,t,r,at(r.type,e),n);break e}throw Error(_(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:at(r,o),bs(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:at(r,o),nc(e,t,r,o,n);case 3:e:{if(Kf(t),e===null)throw Error(_(387));r=t.pendingProps,i=t.memoizedState,o=i.element,Sf(e,t),Ei(t,r,null,n);var l=t.memoizedState;if(r=l.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=sr(Error(_(423)),t),t=rc(e,t,r,n,o);break e}else if(r!==o){o=sr(Error(_(424)),t),t=rc(e,t,r,n,o);break e}else for(He=Jt(t.stateNode.containerInfo.firstChild),Ge=t,te=!0,dt=null,n=wf(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(or(),r===o){t=Mt(e,t,n);break e}Te(e,t,r,n)}t=t.child}return t;case 5:return Cf(t),e===null&&ks(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,l=o.children,gs(r,o)?l=null:i!==null&&gs(r,i)&&(t.flags|=32),Yf(e,t),Te(e,t,l,n),t.child;case 6:return e===null&&ks(t),null;case 13:return qf(e,t,n);case 4:return Ea(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ir(t,null,r,n):Te(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:at(r,o),ec(e,t,r,o,n);case 7:return Te(e,t,t.pendingProps,n),t.child;case 8:return Te(e,t,t.pendingProps.children,n),t.child;case 12:return Te(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,i=t.memoizedProps,l=o.value,Y(Ci,r._currentValue),r._currentValue=l,i!==null)if(mt(i.value,l)){if(i.children===o.children&&!De.current){t=Mt(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){l=i.child;for(var a=s.firstContext;a!==null;){if(a.context===r){if(i.tag===1){a=Tt(-1,n&-n),a.tag=2;var c=i.updateQueue;if(c!==null){c=c.shared;var f=c.pending;f===null?a.next=a:(a.next=f.next,f.next=a),c.pending=a}}i.lanes|=n,a=i.alternate,a!==null&&(a.lanes|=n),Ss(i.return,n,t),s.lanes|=n;break}a=a.next}}else if(i.tag===10)l=i.type===t.type?null:i.child;else if(i.tag===18){if(l=i.return,l===null)throw Error(_(341));l.lanes|=n,s=l.alternate,s!==null&&(s.lanes|=n),Ss(l,n,t),l=i.sibling}else l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===t){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}Te(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Jn(t,n),o=nt(o),r=r(o),t.flags|=1,Te(e,t,r,n),t.child;case 14:return r=t.type,o=at(r,t.pendingProps),o=at(r.type,o),tc(e,t,r,o,n);case 15:return Gf(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:at(r,o),ei(e,t),t.tag=1,Ue(r)?(e=!0,wi(t)):e=!1,Jn(t,n),Wf(t,r,o),js(t,r,o,n),Ps(null,t,r,!0,e,n);case 19:return Xf(e,t,n);case 22:return Qf(e,t,n)}throw Error(_(156,t.tag))};function pp(e,t){return Fd(e,t)}function Og(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function et(e,t,n,r){return new Og(e,t,n,r)}function Da(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ag(e){if(typeof e=="function")return Da(e)?1:0;if(e!=null){if(e=e.$$typeof,e===ia)return 11;if(e===la)return 14}return 2}function rn(e,t){var n=e.alternate;return n===null?(n=et(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ri(e,t,n,r,o,i){var l=2;if(r=e,typeof e=="function")Da(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case An:return wn(n.children,o,i,t);case oa:l=8,o|=8;break;case Yl:return e=et(12,n,t,o|2),e.elementType=Yl,e.lanes=i,e;case Kl:return e=et(13,n,t,o),e.elementType=Kl,e.lanes=i,e;case ql:return e=et(19,n,t,o),e.elementType=ql,e.lanes=i,e;case Sd:return Yi(n,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case wd:l=10;break e;case kd:l=9;break e;case ia:l=11;break e;case la:l=14;break e;case Bt:l=16,r=null;break e}throw Error(_(130,e==null?e:typeof e,""))}return t=et(l,n,t,o),t.elementType=e,t.type=r,t.lanes=i,t}function wn(e,t,n,r){return e=et(7,e,r,t),e.lanes=n,e}function Yi(e,t,n,r){return e=et(22,e,r,t),e.elementType=Sd,e.lanes=n,e.stateNode={isHidden:!1},e}function zl(e,t,n){return e=et(6,e,null,t),e.lanes=n,e}function Nl(e,t,n){return t=et(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Fg(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=dl(0),this.expirationTimes=dl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=dl(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function Ua(e,t,n,r,o,i,l,s,a){return e=new Fg(e,t,n,s,a),t===1?(t=1,i===!0&&(t|=8)):t=0,i=et(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},ja(i),e}function Dg(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:On,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function hp(e){if(!e)return sn;e=e._reactInternals;e:{if(zn(e)!==e||e.tag!==1)throw Error(_(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Ue(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(_(171))}if(e.tag===1){var n=e.type;if(Ue(n))return hf(e,n,t)}return t}function mp(e,t,n,r,o,i,l,s,a){return e=Ua(n,r,!0,e,o,i,l,s,a),e.context=hp(null),n=e.current,r=Ie(),o=nn(n),i=Tt(r,o),i.callback=t??null,en(n,i,o),e.current.lanes=o,vo(e,o,r),Be(e,r),e}function Ki(e,t,n,r){var o=t.current,i=Ie(),l=nn(o);return n=hp(n),t.context===null?t.context=n:t.pendingContext=n,t=Tt(i,l),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=en(o,t,l),e!==null&&(pt(e,o,l,i),Xo(e,o,l)),l}function Ii(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function pc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Ba(e,t){pc(e,t),(e=e.alternate)&&pc(e,t)}function Ug(){return null}var gp=typeof reportError=="function"?reportError:function(e){console.error(e)};function Wa(e){this._internalRoot=e}qi.prototype.render=Wa.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(_(409));Ki(e,t,null,null)};qi.prototype.unmount=Wa.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Pn(function(){Ki(null,e,null,null)}),t[Rt]=null}};function qi(e){this._internalRoot=e}qi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Gd();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Vt.length&&t!==0&&t<Vt[n].priority;n++);Vt.splice(n,0,e),n===0&&Yd(e)}};function Va(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Xi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function hc(){}function Bg(e,t,n,r,o){if(o){if(typeof r=="function"){var i=r;r=function(){var c=Ii(l);i.call(c)}}var l=mp(t,r,e,0,null,!1,!1,"",hc);return e._reactRootContainer=l,e[Rt]=l.current,ro(e.nodeType===8?e.parentNode:e),Pn(),l}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var s=r;r=function(){var c=Ii(a);s.call(c)}}var a=Ua(e,0,!1,null,null,!1,!1,"",hc);return e._reactRootContainer=a,e[Rt]=a.current,ro(e.nodeType===8?e.parentNode:e),Pn(function(){Ki(t,a,n,r)}),a}function Zi(e,t,n,r,o){var i=n._reactRootContainer;if(i){var l=i;if(typeof o=="function"){var s=o;o=function(){var a=Ii(l);s.call(a)}}Ki(t,l,e,o)}else l=Bg(n,t,e,o,r);return Ii(l)}Vd=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Ir(t.pendingLanes);n!==0&&(ua(t,n|1),Be(t,ae()),!(U&6)&&(ar=ae()+500,cn()))}break;case 13:Pn(function(){var r=Lt(e,1);if(r!==null){var o=Ie();pt(r,e,1,o)}}),Ba(e,1)}};ca=function(e){if(e.tag===13){var t=Lt(e,134217728);if(t!==null){var n=Ie();pt(t,e,134217728,n)}Ba(e,134217728)}};Hd=function(e){if(e.tag===13){var t=nn(e),n=Lt(e,t);if(n!==null){var r=Ie();pt(n,e,t,r)}Ba(e,t)}};Gd=function(){return G};Qd=function(e,t){var n=G;try{return G=e,t()}finally{G=n}};ls=function(e,t,n){switch(t){case"input":if(Jl(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Bi(r);if(!o)throw Error(_(90));jd(r),Jl(r,o)}}}break;case"textarea":bd(e,n);break;case"select":t=n.value,t!=null&&Kn(e,!!n.multiple,t,!1)}};Id=Oa;Rd=Pn;var Wg={usingClientEntryPoint:!1,Events:[wo,Bn,Bi,Nd,Td,Oa]},Er={findFiberByHostInstance:gn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Vg={bundleType:Er.bundleType,version:Er.version,rendererPackageName:Er.rendererPackageName,rendererConfig:Er.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ot.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Od(e),e===null?null:e.stateNode},findFiberByHostInstance:Er.findFiberByHostInstance||Ug,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Vo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Vo.isDisabled&&Vo.supportsFiber)try{Ai=Vo.inject(Vg),St=Vo}catch{}}Ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Wg;Ke.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Va(t))throw Error(_(200));return Dg(e,t,null,n)};Ke.createRoot=function(e,t){if(!Va(e))throw Error(_(299));var n=!1,r="",o=gp;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=Ua(e,1,!1,null,null,n,!1,r,o),e[Rt]=t.current,ro(e.nodeType===8?e.parentNode:e),new Wa(t)};Ke.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(_(188)):(e=Object.keys(e).join(","),Error(_(268,e)));return e=Od(t),e=e===null?null:e.stateNode,e};Ke.flushSync=function(e){return Pn(e)};Ke.hydrate=function(e,t,n){if(!Xi(t))throw Error(_(200));return Zi(null,e,t,!0,n)};Ke.hydrateRoot=function(e,t,n){if(!Va(e))throw Error(_(405));var r=n!=null&&n.hydratedSources||null,o=!1,i="",l=gp;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(l=n.onRecoverableError)),t=mp(t,null,e,1,n??null,o,!1,i,l),e[Rt]=t.current,ro(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new qi(t)};Ke.render=function(e,t,n){if(!Xi(t))throw Error(_(200));return Zi(null,e,t,!1,n)};Ke.unmountComponentAtNode=function(e){if(!Xi(e))throw Error(_(40));return e._reactRootContainer?(Pn(function(){Zi(null,null,e,!1,function(){e._reactRootContainer=null,e[Rt]=null})}),!0):!1};Ke.unstable_batchedUpdates=Oa;Ke.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Xi(n))throw Error(_(200));if(e==null||e._reactInternals===void 0)throw Error(_(38));return Zi(e,t,n,!1,r)};Ke.version="18.3.1-next-f1338f8080-20240426";function yp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yp)}catch(e){console.error(e)}}yp(),gd.exports=Ke;var Hg=gd.exports;/**
 * @remix-run/router v1.23.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function po(){return po=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},po.apply(null,arguments)}var Yt;(function(e){e.Pop="POP",e.Push="PUSH",e.Replace="REPLACE"})(Yt||(Yt={}));const mc="popstate";function Gg(e){e===void 0&&(e={});function t(r,o){let{pathname:i,search:l,hash:s}=r.location;return Fs("",{pathname:i,search:l,hash:s},o.state&&o.state.usr||null,o.state&&o.state.key||"default")}function n(r,o){return typeof o=="string"?o:vp(o)}return Yg(t,n,null,e)}function fe(e,t){if(e===!1||e===null||typeof e>"u")throw new Error(t)}function Ha(e,t){if(!e){typeof console<"u"&&console.warn(t);try{throw new Error(t)}catch{}}}function Qg(){return Math.random().toString(36).substr(2,8)}function gc(e,t){return{usr:e.state,key:e.key,idx:t}}function Fs(e,t,n,r){return n===void 0&&(n=null),po({pathname:typeof e=="string"?e:e.pathname,search:"",hash:""},typeof t=="string"?mr(t):t,{state:n,key:t&&t.key||r||Qg()})}function vp(e){let{pathname:t="/",search:n="",hash:r=""}=e;return n&&n!=="?"&&(t+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(t+=r.charAt(0)==="#"?r:"#"+r),t}function mr(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substr(n),e=e.substr(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substr(r),e=e.substr(0,r)),e&&(t.pathname=e)}return t}function Yg(e,t,n,r){r===void 0&&(r={});let{window:o=document.defaultView,v5Compat:i=!1}=r,l=o.history,s=Yt.Pop,a=null,c=f();c==null&&(c=0,l.replaceState(po({},l.state,{idx:c}),""));function f(){return(l.state||{idx:null}).idx}function p(){s=Yt.Pop;let j=f(),h=j==null?null:j-c;c=j,a&&a({action:s,location:w.location,delta:h})}function y(j,h){s=Yt.Push;let d=Fs(w.location,j,h);c=f()+1;let g=gc(d,c),k=w.createHref(d);try{l.pushState(g,"",k)}catch(C){if(C instanceof DOMException&&C.name==="DataCloneError")throw C;o.location.assign(k)}i&&a&&a({action:s,location:w.location,delta:1})}function S(j,h){s=Yt.Replace;let d=Fs(w.location,j,h);c=f();let g=gc(d,c),k=w.createHref(d);l.replaceState(g,"",k),i&&a&&a({action:s,location:w.location,delta:0})}function x(j){let h=o.location.origin!=="null"?o.location.origin:o.location.href,d=typeof j=="string"?j:vp(j);return d=d.replace(/ $/,"%20"),fe(h,"No window.location.(origin|href) available to create URL for href: "+d),new URL(d,h)}let w={get action(){return s},get location(){return e(o,l)},listen(j){if(a)throw new Error("A history only accepts one active listener");return o.addEventListener(mc,p),a=j,()=>{o.removeEventListener(mc,p),a=null}},createHref(j){return t(o,j)},createURL:x,encodeLocation(j){let h=x(j);return{pathname:h.pathname,search:h.search,hash:h.hash}},push:y,replace:S,go(j){return l.go(j)}};return w}var yc;(function(e){e.data="data",e.deferred="deferred",e.redirect="redirect",e.error="error"})(yc||(yc={}));function Kg(e,t,n){return n===void 0&&(n="/"),qg(e,t,n)}function qg(e,t,n,r){let o=typeof t=="string"?mr(t):t,i=kp(o.pathname||"/",n);if(i==null)return null;let l=xp(e);Xg(l);let s=null,a=u0(i);for(let c=0;s==null&&c<l.length;++c)s=l0(l[c],a);return s}function xp(e,t,n,r){t===void 0&&(t=[]),n===void 0&&(n=[]),r===void 0&&(r="");let o=(i,l,s)=>{let a={relativePath:s===void 0?i.path||"":s,caseSensitive:i.caseSensitive===!0,childrenIndex:l,route:i};a.relativePath.startsWith("/")&&(fe(a.relativePath.startsWith(r),'Absolute route path "'+a.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),a.relativePath=a.relativePath.slice(r.length));let c=kn([r,a.relativePath]),f=n.concat(a);i.children&&i.children.length>0&&(fe(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),xp(i.children,t,f,c)),!(i.path==null&&!i.index)&&t.push({path:c,score:o0(c,i.index),routesMeta:f})};return e.forEach((i,l)=>{var s;if(i.path===""||!((s=i.path)!=null&&s.includes("?")))o(i,l);else for(let a of wp(i.path))o(i,l,a)}),t}function wp(e){let t=e.split("/");if(t.length===0)return[];let[n,...r]=t,o=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return o?[i,""]:[i];let l=wp(r.join("/")),s=[];return s.push(...l.map(a=>a===""?i:[i,a].join("/"))),o&&s.push(...l),s.map(a=>e.startsWith("/")&&a===""?"/":a)}function Xg(e){e.sort((t,n)=>t.score!==n.score?n.score-t.score:i0(t.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const Zg=/^:[\w-]+$/,Jg=3,e0=2,t0=1,n0=10,r0=-2,vc=e=>e==="*";function o0(e,t){let n=e.split("/"),r=n.length;return n.some(vc)&&(r+=r0),t&&(r+=e0),n.filter(o=>!vc(o)).reduce((o,i)=>o+(Zg.test(i)?Jg:i===""?t0:n0),r)}function i0(e,t){return e.length===t.length&&e.slice(0,-1).every((r,o)=>r===t[o])?e[e.length-1]-t[t.length-1]:0}function l0(e,t,n){let{routesMeta:r}=e,o={},i="/",l=[];for(let s=0;s<r.length;++s){let a=r[s],c=s===r.length-1,f=i==="/"?t:t.slice(i.length)||"/",p=s0({path:a.relativePath,caseSensitive:a.caseSensitive,end:c},f),y=a.route;if(!p)return null;Object.assign(o,p.params),l.push({params:o,pathname:kn([i,p.pathname]),pathnameBase:h0(kn([i,p.pathnameBase])),route:y}),p.pathnameBase!=="/"&&(i=kn([i,p.pathnameBase]))}return l}function s0(e,t){typeof e=="string"&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=a0(e.path,e.caseSensitive,e.end),o=t.match(n);if(!o)return null;let i=o[0],l=i.replace(/(.)\/+$/,"$1"),s=o.slice(1);return{params:r.reduce((c,f,p)=>{let{paramName:y,isOptional:S}=f;if(y==="*"){let w=s[p]||"";l=i.slice(0,i.length-w.length).replace(/(.)\/+$/,"$1")}const x=s[p];return S&&!x?c[y]=void 0:c[y]=(x||"").replace(/%2F/g,"/"),c},{}),pathname:i,pathnameBase:l,pattern:e}}function a0(e,t,n){t===void 0&&(t=!1),n===void 0&&(n=!0),Ha(e==="*"||!e.endsWith("*")||e.endsWith("/*"),'Route path "'+e+'" will be treated as if it were '+('"'+e.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+e.replace(/\*$/,"/*")+'".'));let r=[],o="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(l,s,a)=>(r.push({paramName:s,isOptional:a!=null}),a?"/?([^\\/]+)?":"/([^\\/]+)"));return e.endsWith("*")?(r.push({paramName:"*"}),o+=e==="*"||e==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?o+="\\/*$":e!==""&&e!=="/"&&(o+="(?:(?=\\/|$))"),[new RegExp(o,t?void 0:"i"),r]}function u0(e){try{return e.split("/").map(t=>decodeURIComponent(t).replace(/\//g,"%2F")).join("/")}catch(t){return Ha(!1,'The URL path "'+e+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+t+").")),e}}function kp(e,t){if(t==="/")return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&r!=="/"?null:e.slice(n)||"/"}const c0=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,d0=e=>c0.test(e);function f0(e,t){t===void 0&&(t="/");let{pathname:n,search:r="",hash:o=""}=typeof e=="string"?mr(e):e,i;if(n)if(d0(n))i=n;else{if(n.includes("//")){let l=n;n=jp(n),Ha(!1,"Pathnames cannot have embedded double slashes - normalizing "+(l+" -> "+n))}n.startsWith("/")?i=xc(n.substring(1),"/"):i=xc(n,t)}else i=t;return{pathname:i,search:m0(r),hash:g0(o)}}function xc(e,t){let n=t.replace(/\/+$/,"").split("/");return e.split("/").forEach(o=>{o===".."?n.length>1&&n.pop():o!=="."&&n.push(o)}),n.length>1?n.join("/"):"/"}function Tl(e,t,n,r){return"Cannot include a '"+e+"' character in a manually specified "+("`to."+t+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function p0(e){return e.filter((t,n)=>n===0||t.route.path&&t.route.path.length>0)}function Sp(e,t){let n=p0(e);return t?n.map((r,o)=>o===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function Cp(e,t,n,r){r===void 0&&(r=!1);let o;typeof e=="string"?o=mr(e):(o=po({},e),fe(!o.pathname||!o.pathname.includes("?"),Tl("?","pathname","search",o)),fe(!o.pathname||!o.pathname.includes("#"),Tl("#","pathname","hash",o)),fe(!o.search||!o.search.includes("#"),Tl("#","search","hash",o)));let i=e===""||o.pathname==="",l=i?"/":o.pathname,s;if(l==null)s=n;else{let p=t.length-1;if(!r&&l.startsWith("..")){let y=l.split("/");for(;y[0]==="..";)y.shift(),p-=1;o.pathname=y.join("/")}s=p>=0?t[p]:"/"}let a=f0(o,s),c=l&&l!=="/"&&l.endsWith("/"),f=(i||l===".")&&n.endsWith("/");return!a.pathname.endsWith("/")&&(c||f)&&(a.pathname+="/"),a}const jp=e=>e.replace(/\/\/+/g,"/"),kn=e=>jp(e.join("/")),h0=e=>e.replace(/\/+$/,"").replace(/^\/*/,"/"),m0=e=>!e||e==="?"?"":e.startsWith("?")?e:"?"+e,g0=e=>!e||e==="#"?"":e.startsWith("#")?e:"#"+e;function y0(e){return e!=null&&typeof e.status=="number"&&typeof e.statusText=="string"&&typeof e.internal=="boolean"&&"data"in e}const Ep=["post","put","patch","delete"];new Set(Ep);const v0=["get",...Ep];new Set(v0);/**
 * React Router v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ho(){return ho=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ho.apply(null,arguments)}const Ga=E.createContext(null),x0=E.createContext(null),So=E.createContext(null),Ji=E.createContext(null),Nn=E.createContext({outlet:null,matches:[],isDataRoute:!1}),bp=E.createContext(null);function Co(){return E.useContext(Ji)!=null}function Qa(){return Co()||fe(!1),E.useContext(Ji).location}function Pp(e){E.useContext(So).static||E.useLayoutEffect(e)}function w0(){let{isDataRoute:e}=E.useContext(Nn);return e?I0():k0()}function k0(){Co()||fe(!1);let e=E.useContext(Ga),{basename:t,future:n,navigator:r}=E.useContext(So),{matches:o}=E.useContext(Nn),{pathname:i}=Qa(),l=JSON.stringify(Sp(o,n.v7_relativeSplatPath)),s=E.useRef(!1);return Pp(()=>{s.current=!0}),E.useCallback(function(c,f){if(f===void 0&&(f={}),!s.current)return;if(typeof c=="number"){r.go(c);return}let p=Cp(c,JSON.parse(l),i,f.relative==="path");e==null&&t!=="/"&&(p.pathname=p.pathname==="/"?t:kn([t,p.pathname])),(f.replace?r.replace:r.push)(p,f.state,f)},[t,r,l,i,e])}function S0(e,t){return C0(e,t)}function C0(e,t,n,r){Co()||fe(!1);let{navigator:o}=E.useContext(So),{matches:i}=E.useContext(Nn),l=i[i.length-1],s=l?l.params:{};l&&l.pathname;let a=l?l.pathnameBase:"/";l&&l.route;let c=Qa(),f;if(t){var p;let j=typeof t=="string"?mr(t):t;a==="/"||(p=j.pathname)!=null&&p.startsWith(a)||fe(!1),f=j}else f=c;let y=f.pathname||"/",S=y;if(a!=="/"){let j=a.replace(/^\//,"").split("/");S="/"+y.replace(/^\//,"").split("/").slice(j.length).join("/")}let x=Kg(e,{pathname:S}),w=_0(x&&x.map(j=>Object.assign({},j,{params:Object.assign({},s,j.params),pathname:kn([a,o.encodeLocation?o.encodeLocation(j.pathname).pathname:j.pathname]),pathnameBase:j.pathnameBase==="/"?a:kn([a,o.encodeLocation?o.encodeLocation(j.pathnameBase).pathname:j.pathnameBase])})),i,n,r);return t&&w?E.createElement(Ji.Provider,{value:{location:ho({pathname:"/",search:"",hash:"",state:null,key:"default"},f),navigationType:Yt.Pop}},w):w}function j0(){let e=T0(),t=y0(e)?e.status+" "+e.statusText:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,o={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return E.createElement(E.Fragment,null,E.createElement("h2",null,"Unexpected Application Error!"),E.createElement("h3",{style:{fontStyle:"italic"}},t),n?E.createElement("pre",{style:o},n):null,null)}const E0=E.createElement(j0,null);class b0 extends E.Component{constructor(t){super(t),this.state={location:t.location,revalidation:t.revalidation,error:t.error}}static getDerivedStateFromError(t){return{error:t}}static getDerivedStateFromProps(t,n){return n.location!==t.location||n.revalidation!=="idle"&&t.revalidation==="idle"?{error:t.error,location:t.location,revalidation:t.revalidation}:{error:t.error!==void 0?t.error:n.error,location:n.location,revalidation:t.revalidation||n.revalidation}}componentDidCatch(t,n){console.error("React Router caught the following error during render",t,n)}render(){return this.state.error!==void 0?E.createElement(Nn.Provider,{value:this.props.routeContext},E.createElement(bp.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function P0(e){let{routeContext:t,match:n,children:r}=e,o=E.useContext(Ga);return o&&o.static&&o.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(o.staticContext._deepestRenderedBoundaryId=n.route.id),E.createElement(Nn.Provider,{value:t},r)}function _0(e,t,n,r){var o;if(t===void 0&&(t=[]),n===void 0&&(n=null),r===void 0&&(r=null),e==null){var i;if(!n)return null;if(n.errors)e=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&t.length===0&&!n.initialized&&n.matches.length>0)e=n.matches;else return null}let l=e,s=(o=n)==null?void 0:o.errors;if(s!=null){let f=l.findIndex(p=>p.route.id&&s?.[p.route.id]!==void 0);f>=0||fe(!1),l=l.slice(0,Math.min(l.length,f+1))}let a=!1,c=-1;if(n&&r&&r.v7_partialHydration)for(let f=0;f<l.length;f++){let p=l[f];if((p.route.HydrateFallback||p.route.hydrateFallbackElement)&&(c=f),p.route.id){let{loaderData:y,errors:S}=n,x=p.route.loader&&y[p.route.id]===void 0&&(!S||S[p.route.id]===void 0);if(p.route.lazy||x){a=!0,c>=0?l=l.slice(0,c+1):l=[l[0]];break}}}return l.reduceRight((f,p,y)=>{let S,x=!1,w=null,j=null;n&&(S=s&&p.route.id?s[p.route.id]:void 0,w=p.route.errorElement||E0,a&&(c<0&&y===0?(R0("route-fallback"),x=!0,j=null):c===y&&(x=!0,j=p.route.hydrateFallbackElement||null)));let h=t.concat(l.slice(0,y+1)),d=()=>{let g;return S?g=w:x?g=j:p.route.Component?g=E.createElement(p.route.Component,null):p.route.element?g=p.route.element:g=f,E.createElement(P0,{match:p,routeContext:{outlet:f,matches:h,isDataRoute:n!=null},children:g})};return n&&(p.route.ErrorBoundary||p.route.errorElement||y===0)?E.createElement(b0,{location:n.location,revalidation:n.revalidation,component:w,error:S,children:d(),routeContext:{outlet:null,matches:h,isDataRoute:!0}}):d()},null)}var _p=function(e){return e.UseBlocker="useBlocker",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e}(_p||{}),$p=function(e){return e.UseBlocker="useBlocker",e.UseLoaderData="useLoaderData",e.UseActionData="useActionData",e.UseRouteError="useRouteError",e.UseNavigation="useNavigation",e.UseRouteLoaderData="useRouteLoaderData",e.UseMatches="useMatches",e.UseRevalidator="useRevalidator",e.UseNavigateStable="useNavigate",e.UseRouteId="useRouteId",e}($p||{});function $0(e){let t=E.useContext(Ga);return t||fe(!1),t}function z0(e){let t=E.useContext(x0);return t||fe(!1),t}function N0(e){let t=E.useContext(Nn);return t||fe(!1),t}function zp(e){let t=N0(),n=t.matches[t.matches.length-1];return n.route.id||fe(!1),n.route.id}function T0(){var e;let t=E.useContext(bp),n=z0(),r=zp();return t!==void 0?t:(e=n.errors)==null?void 0:e[r]}function I0(){let{router:e}=$0(_p.UseNavigateStable),t=zp($p.UseNavigateStable),n=E.useRef(!1);return Pp(()=>{n.current=!0}),E.useCallback(function(o,i){i===void 0&&(i={}),n.current&&(typeof o=="number"?e.navigate(o):e.navigate(o,ho({fromRouteId:t},i)))},[e,t])}const wc={};function R0(e,t,n){wc[e]||(wc[e]=!0)}function L0(e,t){e?.v7_startTransition,e?.v7_relativeSplatPath}function M0(e){let{to:t,replace:n,state:r,relative:o}=e;Co()||fe(!1);let{future:i,static:l}=E.useContext(So),{matches:s}=E.useContext(Nn),{pathname:a}=Qa(),c=w0(),f=Cp(t,Sp(s,i.v7_relativeSplatPath),a,o==="path"),p=JSON.stringify(f);return E.useEffect(()=>c(JSON.parse(p),{replace:n,state:r,relative:o}),[c,p,o,n,r]),null}function hn(e){fe(!1)}function O0(e){let{basename:t="/",children:n=null,location:r,navigationType:o=Yt.Pop,navigator:i,static:l=!1,future:s}=e;Co()&&fe(!1);let a=t.replace(/^\/*/,"/"),c=E.useMemo(()=>({basename:a,navigator:i,static:l,future:ho({v7_relativeSplatPath:!1},s)}),[a,s,i,l]);typeof r=="string"&&(r=mr(r));let{pathname:f="/",search:p="",hash:y="",state:S=null,key:x="default"}=r,w=E.useMemo(()=>{let j=kp(f,a);return j==null?null:{location:{pathname:j,search:p,hash:y,state:S,key:x},navigationType:o}},[a,f,p,y,S,x,o]);return w==null?null:E.createElement(So.Provider,{value:c},E.createElement(Ji.Provider,{children:n,value:w}))}function A0(e){let{children:t,location:n}=e;return S0(Ds(t),n)}new Promise(()=>{});function Ds(e,t){t===void 0&&(t=[]);let n=[];return E.Children.forEach(e,(r,o)=>{if(!E.isValidElement(r))return;let i=[...t,o];if(r.type===E.Fragment){n.push.apply(n,Ds(r.props.children,i));return}r.type!==hn&&fe(!1),!r.props.index||!r.props.children||fe(!1);let l={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(l.children=Ds(r.props.children,i)),n.push(l)}),n}/**
 * React Router DOM v6.30.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */const F0="6";try{window.__reactRouterVersion=F0}catch{}const D0="startTransition",kc=Rh[D0];function U0(e){let{basename:t,children:n,future:r,window:o}=e,i=E.useRef();i.current==null&&(i.current=Gg({window:o,v5Compat:!0}));let l=i.current,[s,a]=E.useState({action:l.action,location:l.location}),{v7_startTransition:c}=r||{},f=E.useCallback(p=>{c&&kc?kc(()=>a(p)):a(p)},[a,c]);return E.useLayoutEffect(()=>l.listen(f),[l,f]),E.useEffect(()=>L0(r),[r]),E.createElement(O0,{basename:t,children:n,location:s.location,navigationType:s.action,navigator:l,future:r})}var Sc;(function(e){e.UseScrollRestoration="useScrollRestoration",e.UseSubmit="useSubmit",e.UseSubmitFetcher="useSubmitFetcher",e.UseFetcher="useFetcher",e.useViewTransitionState="useViewTransitionState"})(Sc||(Sc={}));var Cc;(function(e){e.UseFetcher="useFetcher",e.UseFetchers="useFetchers",e.UseScrollRestoration="useScrollRestoration"})(Cc||(Cc={}));var Np,jc=Hg;Np=jc.createRoot,jc.hydrateRoot;const B0="chat",W0="hello@divvylore.com",V0={name:"Divvylore",domain:"divvylore.com",tagline:"AI chat for your website that answers from your own knowledge and hands over to your team when a person is needed."},H0={base:"https://app.divvylore.com",register:"https://app.divvylore.com/register",login:"https://app.divvylore.com/login"},G0={privacyPolicy:"https://blog.divvylore.com/privacy-policy",termsAndConditions:"https://blog.divvylore.com/terms-and-conditions",refundPolicy:"https://blog.divvylore.com/refund-policy"},Q0={cta:"Start free trial"},Y0=[{label:"How it works",href:"#how-it-works"},{label:"Product",href:"#product"},{label:"Your control",href:"#control"},{label:"Pricing",href:"#pricing"},{label:"Guides",href:"https://blog.divvylore.com/blog"}],K0={eyebrow:"Agentic Chat by Divvylore",title:"Website chat that answers properly, and knows when to call you.",description:"Teach an AI agent your pages, documents and answers. It replies to visitors day and night, asks for contact details when someone wants a follow-up, and passes the conversation to your team, with everything said so far, when a person should take over.",primaryCta:{label:"Start free trial"},secondaryCta:{label:"See prices",url:"#pricing"},note:"Free trial, no card needed.",shot:{src:"hero-chat",width:880,height:900,bar:"Sample site · Harbour Café",alt:"The Divvylore chat open on a sample café website, booking a table for Saturday and answering about gluten-free cake.",caption:"The chat on a sample café website. Every screen on this page is from the product, with sample data."},highlight:"knows when to call you",demo:{kind:"chat",title:"Harbour Café",status:"Replies in seconds",placeholder:"Ask about the menu or a table…",personLabel:"Sam · Harbour Café team",label:"A replay of a sample chat: a visitor asks about gluten-free cake and a table for four, the agent answers and takes their details, and Sam from the café team joins to confirm.",caption:"A replay of a sample chat on a sample café website.",lines:[{from:"visitor",text:"Do you have gluten-free cake on Saturdays?"},{from:"agent",text:"Yes. The lemon polenta cake is gluten-free, and it is on the counter every weekend."},{from:"visitor",text:"Lovely. Can we get a table for 4 at 1pm?"},{from:"agent",text:"I will pass that to the team to confirm. What name and phone number should they use?"},{from:"visitor",text:"Priya, 07700 900123"},{from:"note",text:"Request saved · Sam joined the chat"},{from:"person",text:"Hi Priya, Saturday at 1pm for 4 is fine. See you then!"}]},chips:[{text:"Answers from your own pages",icon:"book"},{text:"Contact details saved",icon:"inbox"},{text:"Your team takes over, chat and all",icon:"person"}]},q0=[{value:"6",title:"Places it answers",text:"Your website, WhatsApp, Messenger, Instagram, X and Telegram."},{value:"9",title:"Ready-made industry chats",text:"Stores, clinics, restaurants, real estate, software and more."},{value:"24/7",title:"Answers day and night",text:"And hands over to a person during your working hours."},{value:"1",title:"Snippet to install",text:"Paste it into any website, whatever it was built with."}],X0={id:"how-it-works",eyebrow:"How it works",title:"What a visitor sees, and what your team sees",lead:"Three moments from one conversation, shown as they appear in the product.",items:[{title:"A visitor asks, the agent answers",text:"The agent replies in your tone, using only what you taught it. If the visitor wants a quote or a call back, it asks for a name and email in the conversation, not in a pop-up.",points:["Opening questions you choose","Your colours, name, avatar and greeting","Leads go straight to your CRM"],shot:{src:"agentic-chat-capture-leads",bar:"Sample site · Harbour Café",alt:"The chat asking a visitor for their name, email and phone to arrange a follow-up."},link:{label:"Read: capture leads without a pop-up",url:"https://blog.divvylore.com/guides/capture-leads-in-chat"}},{title:"A person takes over, without starting again",text:"When the visitor asks for a person, or the agent cannot help, the chat moves to your team's inbox with the whole conversation above it. Your colleague answers in the same window the visitor is already using.",points:["Transfer to a colleague with a reason","When you close, the AI takes the visitor back","A request nobody takes goes to the next person who is free"],shot:{src:"agentic-chat-hand-off-to-a-person-2",bar:"app.divvylore.com · Live chat",alt:"The live chat inbox in Divvylore, showing a conversation handed over from the AI agent with the full history."},link:{label:"Read: hand-off without making customers repeat themselves",url:"https://blog.divvylore.com/guides/ai-to-human-hand-off"}},{title:"You see how it went",text:"Analytics show how many conversations came in, how many the AI answered and how many went to a person, and how quickly your team replied. Open any conversation in the history to read every word.",points:["Search chat history by name, email, phone or words","By day, by channel and by person","Look back 7 days or a whole year"],shot:{src:"agentic-chat-conversation-analytics",bar:"app.divvylore.com · Analytics",alt:"Conversation analytics: chats per day, share handled by AI, response times and abandoned chats."}}]},Z0={id:"product",eyebrow:"Inside the product",title:"Set it up in an afternoon, then keep improving it",lead:"These are the screens you work with. Each one links to its guide, so you can check how it works before you sign up.",items:[{id:"knowledge",label:"Teach it your knowledge",title:"Teach it from what you already have",text:"Add files, your website or its sitemap, and write answers to the questions you get most. The agent answers from these sources, and re-reads your site on a schedule so answers stay current.",points:["PDF, Word, Excel, PowerPoint, Markdown, CSV and more","Re-read every hour, day, week or month","Your site's robots.txt rules are always respected"],shot:{src:"every-plan-agent-knowledge",bar:"app.divvylore.com · Knowledge",alt:"The knowledge page listing the website, documents and answers an agent is trained on."},link:{label:"Guide: train agents on your knowledge",url:"https://blog.divvylore.com/features/every-plan/agent-knowledge"}},{id:"templates",label:"Start from your industry",title:"Start from a chat made for your kind of business",text:"Nine ready-made chat workflows for shops, clinics, restaurants, real estate, software, services and more. Pick one, finish the marked steps and go live.",points:["Hand-off with a call-back when nobody is free","Bookings arrive as requests for you to confirm"],shot:{src:"agentic-chat-industry-chat-templates",bar:"app.divvylore.com · Templates",alt:"A gallery of ready-made chat workflows for different industries."},link:{label:"Guide: ready-made chats for your industry",url:"https://blog.divvylore.com/features/agentic-chat/industry-chat-templates"}},{id:"workflow",label:"Decide the path",title:"Decide what happens in each conversation",text:"A chat runs through a workflow you can see: recognise the visitor, look them up in your own system, send them to the right agent or person. Change a step and the next chat follows it.",points:["Look up orders or bookings in your own system","Route by what the visitor wants"],shot:{src:"agentic-chat-install-chat-on-any-website",bar:"app.divvylore.com · Workflow",alt:"A chat workflow drawn as connected steps in the workflow designer."},link:{label:"Guide: chat on any website",url:"https://blog.divvylore.com/features/agentic-chat/install-chat-on-any-website"}},{id:"look",label:"Make it look like you",title:"Make the chat look like your brand",text:"Set the chat's name, title, avatar, colour and font, the opening questions visitors can tap, and suggested next questions that keep the conversation moving.",points:["On a site built with openhlink, the chat takes the site's colours by itself"],shot:{src:"agentic-chat-chat-appearance",bar:"app.divvylore.com · Chat appearance",alt:"Chat appearance settings with colours, avatar, greeting and opening questions."},link:{label:"Guide: make the chat look like you",url:"https://blog.divvylore.com/features/agentic-chat/chat-appearance"}},{id:"test",label:"Test before going live",title:"Try it as a visitor before anyone else does",text:"The real chat sits next to a picture of your workflow, and each step lights up as the conversation reaches it. Try the awkward questions too: an angry customer, a wrong order number, something you do not sell.",points:["Uses your last saved version","Change a step, save and restart the test"],shot:{src:"agentic-chat-test-your-chat",bar:"Sample site · Harbour Café",alt:"Testing the chat as a visitor on a sample site."},link:{label:"Guide: test before you go live",url:"https://blog.divvylore.com/features/agentic-chat/test-your-chat"}},{id:"queues",label:"Share the work",title:"Share chats fairly across your team",text:"Queues pass waiting chats to the right people: round robin, least busy or by priority, with a limit on how many chats one person handles at once.",points:["Working days, hours and time zone for each person","A chat nobody picks up in time goes to the next person"],shot:{src:"agentic-chat-support-queues",bar:"app.divvylore.com · Queues",alt:"Support queues with team members, working hours and waiting chats."},link:{label:"Guide: support queues and working hours",url:"https://blog.divvylore.com/features/agentic-chat/support-queues"}}]},J0={id:"control",eyebrow:"Your control",title:"The agent works for you. You decide how far.",lead:"Most worries about AI chat come down to one question: what will it say, and what will it do, when nobody is watching? Here is how that is handled.",items:[{title:"It answers from your sources",text:"Built-in rules keep agents on topic, answering from what you gave them, and asking before they save anyone's details.",icon:"book"},{title:"Approval where it matters",text:"Put a human approval on any step. The work waits until someone on your team approves or rejects it.",icon:"check"},{title:"Every step is on record",text:"Open any run to see when it started, what started it and the exact input and output of every step. Chat workflows list each conversation, so you can see the path it took.",icon:"history"},{title:"Your data stays yours",text:"Each workspace has its own database. Keys are kept in a key vault, and card payments are handled by Stripe.",icon:"lock"},{title:"People see only what they should",text:"Sign in with Google or Microsoft. Roles decide who can see, change, approve or delete, and the server checks every request.",icon:"users"},{title:"Pick the AI model",text:"Choose the AI provider and model for each agent, and change it later without rebuilding anything.",icon:"cpu"}]},ey={title:"Good to know before you start",lead:"A few things we would rather you hear from us now than find out later.",items:["AI replies use credits. Every plan includes a monthly amount, and the usage page shows which agent and workflow used them, by day.","Guardrails are strong instructions, not a guarantee. No AI is right every time, so test your agent and keep a human approval on anything that matters.","WhatsApp, Messenger and Instagram only allow replies within 24 hours of the customer's last message. That rule is theirs, and it applies to every tool.","Answering on X needs your own X developer account.","Our own administrators can open your workspace, for example to help you with a problem. Every entry is recorded.","You can change plan, download invoices or cancel from your account, without writing to us."]},ty={eyebrow:"From the blog",title:"Practical guides, written by the team",lead:"How to set up, test and run AI chat well, whether you use Divvylore or not.",readLabel:"Read the guide",items:[{title:"How to set up an AI chat agent that answers from your own content",text:"What to teach your agent, how to test it with real questions, and how to put it on your website.",url:"https://blog.divvylore.com/guides/ai-chat-agent-setup"},{title:"AI to human hand-off, without making customers repeat themselves",text:"When to bring in a person, how to reach someone who is actually available, and what to do when nobody is.",url:"https://blog.divvylore.com/guides/ai-to-human-hand-off"},{title:"Turn chat conversations into leads, without a pop-up",text:"Ask for details at the right moment, and let every lead arrive in your CRM with its context.",url:"https://blog.divvylore.com/guides/capture-leads-in-chat"}],more:{label:"All 127 features, with a guide for each",url:"https://blog.divvylore.com/features"}},ny={title:"Prices you can see before you talk to anyone",subtitle:"Every price and limit is on this page. Start with the free trial, then pick the plan that fits.",includesTitle:"Every plan includes",viewsLabel:"Plans",popularLabel:"Most popular",credits:{monthly:"{n} AI credits every month",yearly:"{n} AI credits a year",yearlyBonus:"{n} AI credits a year, {bonus} bonus included"},perMonth:"/month",billedYearly:"Billed {total} a year",save:"Save {percent}%",saveUpTo:"Save up to {percent}%",saveAmount:"Save {amount} a year",plusTitle:"Everything in {plan}, plus:",keyRows:[{field:"maxMessagesPerMonth",text:"Up to {n} messages a month"},{field:"maxAgents",text:"{n} AI agents",one:"1 AI agent",unlimited:"Unlimited AI agents"},{field:"maxUsers",text:"{n} team members",one:"1 team member",unlimited:"Unlimited team members"},{field:"maxPages",text:"{n} knowledge pages",one:"1 knowledge page",unlimited:"Unlimited knowledge pages"},{field:"maxWebsites",text:"{n} websites",one:"1 website",unlimited:"Unlimited websites"},{field:"maxPostsPerMonth",text:"Up to {n} posts a month"}],creditsNote:"AI replies, posts and other AI work use credits. Each plan includes the credits shown; when they run out, buy more or upgrade anytime. Limits are the most a plan allows.",compare:{title:"Compare all plans",label:"Plan comparison",featureHeading:"Feature",included:"Included",notIncluded:"Not included",rows:[{field:"monthlyCredits",label:"AI credits each month",text:"{n}"},{field:"yearlyBonusCredits",label:"Bonus credits on yearly billing",text:"{n}"},{field:"maxMessagesPerMonth",label:"Messages a month",text:"Up to {n}",unlimited:"No cap, uses credits"},{field:"maxAgents",label:"AI agents",text:"{n}",unlimited:"Unlimited"},{field:"maxUsers",label:"Team members",text:"{n}",unlimited:"Unlimited"},{field:"maxDataSources",label:"Data sources",text:"{n}",unlimited:"Unlimited"},{field:"maxStorageGB",label:"Storage",text:"{n} GB",unlimited:"Unlimited"},{field:"maxPages",label:"Knowledge pages",text:"{n}",unlimited:"Unlimited"},{field:"maxWebsites",label:"Websites",text:"{n}",unlimited:"Unlimited"},{field:"maxPostsPerMonth",label:"Posts a month",text:"Up to {n}",unlimited:"No cap, uses credits"},{field:"canPurchaseCredits",label:"Buy more credits anytime",type:"yes"},{field:"creditRollover",label:"Unused credits roll over",type:"yes"},{field:"hasApiAccess",label:"API access",type:"yes"},{field:"hasWebhookSupport",label:"Webhooks",type:"yes"},{field:"hasCustomIntegrations",label:"Custom integrations",type:"yes"},{field:"hasPrioritySupport",label:"Priority support",type:"yes"}]},trial:{title:"Try it free for {days} days",credits:"{credits} credits to use",noCard:"No card needed",card:"Card needed, billed when the trial ends unless you cancel",cardThenPlan:"Card needed, then {plan} at {price}{cycle} unless you cancel",cta:"Start free trial"},includes:["AI agents that answer sales and support questions on your website, day and night","Answers grounded in your own documents, pages and data","Live chat with hand-off to your team, and support queues","Chat workflows that identify visitors, capture leads and bring in a person when needed","Every conversation kept, searchable in chat history"],liveHosts:["divvylore.com","www.divvylore.com"],plans:[{name:"Starter",price:"$29",period:"/month",description:"For teams putting their first chat agent on a website.",features:["1 production chat agent","Website chat widget","Chat history and leads","Email support"],highlighted:!1,ctaLabel:"Choose Starter",planCode:"starter"},{name:"Growth",price:"$99",period:"/month",description:"For teams running sales and support chat in production.",features:["5 production chat agents","Workflows and data lookups","Live chat, hand-off and queues","Priority support"],highlighted:!0,ctaLabel:"Choose Growth",planCode:"growth"},{name:"Scale",price:"Custom",period:"",description:"For organizations that need governance and dedicated onboarding.",features:["Custom agent limits","Messaging channels at scale","Dedicated onboarding","Architecture support"],highlighted:!1,ctaLabel:"Contact Sales",planCode:"scale"}],eyebrow:"Pricing"},ry={title:"Questions people ask before signing up",lead:"Not answered here? Write to",items:[{question:"Do I need a new website?",answer:"No. Paste one snippet into the site you already have. It works with any site builder. If you build your site with our sister product openhlink, you switch the chat on with one choice instead."},{question:"What does the agent know?",answer:"Only what you give it: your website pages, documents you upload and answers you write. You can refresh those sources on a schedule, and test the agent as a visitor before it goes live."},{question:"What happens when it doesn't know the answer?",answer:"You decide. It can say so and offer to pass the conversation to a person, collect the visitor's details for a follow-up, or route the chat to a team queue."},{question:"Can it look up a customer's order or booking?",answer:"Yes. A workflow step can find the visitor in your shop, booking or customer system, so the agent answers about their own order. Visitors can prove who they are with a code by email or text."},{question:"Which channels does it cover?",answer:"Your website chat, plus WhatsApp, Messenger, Instagram, X and Telegram once you connect them. It is the same agent with the same knowledge, and every conversation lands in one history."},{question:"How is it priced?",answer:"Each plan has a monthly price and a monthly amount of AI credits, shown above. Credits pay for the AI's work; you can see what used them and buy more or change plan at any time."},{question:"Who is behind Divvylore?",answer:"Divvylore builds one platform for your website, chat, content and CRM. Our About page says who we are and why we built it.",link:{label:"About us",url:"https://blog.divvylore.com/about"}},{question:"Need a website as well?",answer:"openhlink, our website builder, makes the site and keeps it growing with planned articles. The chat switches on there with one choice.",link:{label:"See openhlink.com",url:"https://openhlink.com"}}]},oy={title:"Try it on your own website this week",subtitle:"Add your pages, pick a ready-made chat for your industry and test it as a visitor. If it does not answer your customers well, you have lost an afternoon, not a contract.",cta:"Start free trial",contactLabel:"Ask us a question"},iy={copyright:"© 2026 Divvylore",crossLink:{text:"Need a website that ranks?",label:"See openhlink.com",url:"https://openhlink.com"},columns:[{title:"Product",links:[{label:"How it works",url:"#how-it-works"},{label:"Inside the product",url:"#product"},{label:"Your control",url:"#control"},{label:"Pricing",url:"#pricing"},{label:"All features",url:"https://blog.divvylore.com/features"}]},{title:"Company",links:[{label:"About",url:"https://blog.divvylore.com/about"},{label:"Blog and guides",url:"https://blog.divvylore.com/blog"},{label:"Privacy",url:"https://blog.divvylore.com/privacy-policy"},{label:"Terms",url:"https://blog.divvylore.com/terms-and-conditions"}]}]},ly={label:"Answers on",items:["Your website","WhatsApp","Messenger","Instagram","X","Telegram"]},sy="Free trial, no card needed.",V={product:B0,contactEmail:W0,brand:V0,appUrls:H0,legalUrls:G0,header:Q0,navigation:Y0,hero:K0,facts:q0,steps:X0,tour:Z0,control:J0,goodToKnow:ey,guides:ty,pricing:ny,faq:ry,closing:oy,footer:iy,marquee:ly,stickyNote:sy};var Z="-ms-",Qr="-moz-",W="-webkit-",Tp="comm",el="rule",Ya="decl",ay="@import",uy="@namespace",Ip="@keyframes",cy="@layer",Rp=Math.abs,Ka=String.fromCharCode,Us=Object.assign;function dy(e,t){return he(e,0)^45?(((t<<2^he(e,0))<<2^he(e,1))<<2^he(e,2))<<2^he(e,3):0}function Lp(e){return e.trim()}function _t(e,t){return(e=t.exec(e))?e[0]:e}function M(e,t,n){return e.replace(t,n)}function oi(e,t,n){return e.indexOf(t,n)}function he(e,t){return e.charCodeAt(t)|0}function _n(e,t,n){return e.slice(t,n)}function ct(e){return e.length}function Mp(e){return e.length}function Lr(e,t){return t.push(e),e}function fy(e,t){return e.map(t).join("")}function Ec(e,t){return e.filter(function(n){return!_t(n,t)})}var tl=1,ur=1,Op=0,ot=0,ce=0,gr="";function nl(e,t,n,r,o,i,l,s){return{value:e,root:t,parent:n,type:r,props:o,children:i,line:tl,column:ur,length:l,return:"",siblings:s}}function Dt(e,t){return Us(nl("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function In(e){for(;e.root;)e=Dt(e.root,{children:[e]});Lr(e,e.siblings)}function py(){return ce}function hy(){return ce=ot>0?he(gr,--ot):0,ur--,ce===10&&(ur=1,tl--),ce}function ht(){return ce=ot<Op?he(gr,ot++):0,ur++,ce===10&&(ur=1,tl++),ce}function Kt(){return he(gr,ot)}function ii(){return ot}function rl(e,t){return _n(gr,e,t)}function mo(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function my(e){return tl=ur=1,Op=ct(gr=e),ot=0,[]}function gy(e){return gr="",e}function Il(e){return Lp(rl(ot-1,Bs(e===91?e+2:e===40?e+1:e)))}function yy(e){for(;(ce=Kt())&&ce<33;)ht();return mo(e)>2||mo(ce)>3?"":" "}function vy(e,t){for(;--t&&ht()&&!(ce<48||ce>102||ce>57&&ce<65||ce>70&&ce<97););return rl(e,ii()+(t<6&&Kt()==32&&ht()==32))}function Bs(e){for(;ht();)switch(ce){case e:return ot;case 34:case 39:e!==34&&e!==39&&Bs(ce);break;case 40:e===41&&Bs(e);break;case 92:ht();break}return ot}function xy(e,t){for(;ht()&&e+ce!==57;)if(e+ce===84&&Kt()===47)break;return"/*"+rl(t,ot-1)+"*"+Ka(e===47?e:ht())}function wy(e){for(;!mo(Kt());)ht();return rl(e,ot)}function ky(e){return gy(li("",null,null,null,[""],e=my(e),0,[0],e))}function li(e,t,n,r,o,i,l,s,a){for(var c=0,f=0,p=l,y=0,S=0,x=0,w=1,j=1,h=1,d=0,g="",k=o,C=i,$=r,P=g;j;)switch(x=d,d=ht()){case 40:if(x!=108&&he(P,p-1)==58){oi(P+=M(Il(d),"&","&\f"),"&\f",Rp(c?s[c-1]:0))!=-1&&(h=-1);break}case 34:case 39:case 91:P+=Il(d);break;case 9:case 10:case 13:case 32:P+=yy(x);break;case 92:P+=vy(ii()-1,7);continue;case 47:switch(Kt()){case 42:case 47:Lr(Sy(xy(ht(),ii()),t,n,a),a),(mo(x||1)==5||mo(Kt()||1)==5)&&ct(P)&&_n(P,-1,void 0)!==" "&&(P+=" ");break;default:P+="/"}break;case 123*w:s[c++]=ct(P)*h;case 125*w:case 59:case 0:switch(d){case 0:case 125:j=0;case 59+f:h==-1&&(P=M(P,/\f/g,"")),S>0&&(ct(P)-p||w===0&&x===47)&&Lr(S>32?Pc(P+";",r,n,p-1,a):Pc(M(P," ","")+";",r,n,p-2,a),a);break;case 59:P+=";";default:if(Lr($=bc(P,t,n,c,f,o,s,g,k=[],C=[],p,i),i),d===123)if(f===0)li(P,t,$,$,k,i,p,s,C);else{switch(y){case 99:if(he(P,3)===110)break;case 108:if(he(P,2)===97)break;default:f=0;case 100:case 109:case 115:}f?li(e,$,$,r&&Lr(bc(e,$,$,0,0,o,s,g,o,k=[],p,C),C),o,C,p,s,r?k:C):li(P,$,$,$,[""],C,0,s,C)}}c=f=S=0,w=h=1,g=P="",p=l;break;case 58:p=1+ct(P),S=x;default:if(w<1){if(d==123)--w;else if(d==125&&w++==0&&hy()==125)continue}switch(P+=Ka(d),d*w){case 38:h=f>0?1:(P+="\f",-1);break;case 44:s[c++]=(ct(P)-1)*h,h=1;break;case 64:Kt()===45&&(P+=Il(ht())),y=Kt(),f=p=ct(g=P+=wy(ii())),d++;break;case 45:x===45&&ct(P)==2&&(w=0)}}return i}function bc(e,t,n,r,o,i,l,s,a,c,f,p){for(var y=o-1,S=o===0?i:[""],x=Mp(S),w=0,j=0,h=0;w<r;++w)for(var d=0,g=_n(e,y+1,y=Rp(j=l[w])),k=e;d<x;++d)(k=Lp(j>0?S[d]+" "+g:M(g,/&\f/g,S[d])))&&(a[h++]=k);return nl(e,t,n,o===0?el:s,a,c,f,p)}function Sy(e,t,n,r){return nl(e,t,n,Tp,Ka(py()),_n(e,2,-2),0,r)}function Pc(e,t,n,r,o){return nl(e,t,n,Ya,_n(e,0,r),_n(e,r+1,-1),r,o)}function Ap(e,t,n){switch(dy(e,t)){case 5103:return W+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return W+e+e;case 4855:return W+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return Qr+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return W+e+Qr+e+Z+e+e;case 5936:switch(he(e,t+11)){case 114:return W+e+Z+M(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return W+e+Z+M(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return W+e+Z+M(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return W+e+Z+e+e;case 6165:return W+e+Z+"flex-"+e+e;case 5187:return W+e+M(e,/(\w+).+(:[^]+)/,W+"box-$1$2"+Z+"flex-$1$2")+e;case 5443:return W+e+Z+"flex-item-"+M(e,/flex-|-self/g,"")+(_t(e,/flex-|baseline/)?"":Z+"grid-row-"+M(e,/flex-|-self/g,""))+e;case 4675:return W+e+Z+"flex-line-pack"+M(e,/align-content|flex-|-self/g,"")+e;case 5548:return W+e+Z+M(e,"shrink","negative")+e;case 5292:return W+e+Z+M(e,"basis","preferred-size")+e;case 6060:return W+"box-"+M(e,"-grow","")+W+e+Z+M(e,"grow","positive")+e;case 4554:return W+M(e,/([^-])(transform)/g,"$1"+W+"$2")+e;case 6187:return M(M(M(e,/(zoom-|grab)/,W+"$1"),/(image-set)/,W+"$1"),e,"")+e;case 5495:case 3959:return M(e,/(image-set\([^]*)/,W+"$1$`$1");case 4968:return M(M(e,/(.+:)(flex-)?(.*)/,W+"box-pack:$3"+Z+"flex-pack:$3"),/space-between/,"justify")+W+e+e;case 4200:if(!_t(e,/flex-|baseline/))return Z+"grid-column-align"+_n(e,t)+e;break;case 2592:case 3360:return Z+M(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(r,o){return t=o,_t(r.props,/grid-\w+-end/)})?~oi(e+(n=n[t].value),"span",0)?e:Z+M(e,"-start","")+e+Z+"grid-row-span:"+(~oi(n,"span",0)?_t(n,/\d+/):+_t(n,/\d+/)-+_t(e,/\d+/))+";":Z+M(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(r){return _t(r.props,/grid-\w+-start/)})?e:Z+M(M(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return M(e,/(.+)-inline(.+)/,W+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(ct(e)-1-t>6)switch(he(e,t+1)){case 109:if(he(e,t+4)!==45)break;case 102:return M(e,/(.+:)(.+)-([^]+)/,"$1"+W+"$2-$3$1"+Qr+(he(e,t+3)==108?"$3":"$2-$3"))+e;case 115:return~oi(e,"stretch",0)?Ap(M(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return M(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,o,i,l,s,a,c){return Z+o+":"+i+c+(l?Z+o+"-span:"+(s?a:+a-+i)+c:"")+e});case 4949:if(he(e,t+6)===121)return M(e,":",":"+W)+e;break;case 6444:switch(he(e,he(e,14)===45?18:11)){case 120:return M(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+W+(he(e,14)===45?"inline-":"")+"box$3$1"+W+"$2$3$1"+Z+"$2box$3")+e;case 100:return M(e,":",":"+Z)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return M(e,"scroll-","scroll-snap-")+e}return e}function Ri(e,t){for(var n="",r=0;r<e.length;r++)n+=t(e[r],r,e,t)||"";return n}function Cy(e,t,n,r){switch(e.type){case cy:if(e.children.length)break;case ay:case uy:case Ya:return e.return=e.return||e.value;case Tp:return"";case Ip:return e.return=e.value+"{"+Ri(e.children,r)+"}";case el:if(!ct(e.value=e.props.join(",")))return""}return ct(n=Ri(e.children,r))?e.return=e.value+"{"+n+"}":""}function jy(e){var t=Mp(e);return function(n,r,o,i){for(var l="",s=0;s<t;s++)l+=e[s](n,r,o,i)||"";return l}}function Ey(e){return function(t){t.root||(t=t.return)&&e(t)}}function by(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case Ya:e.return=Ap(e.value,e.length,n);return;case Ip:return Ri([Dt(e,{value:M(e.value,"@","@"+W)})],r);case el:if(e.length)return fy(n=e.props,function(o){switch(_t(o,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":In(Dt(e,{props:[M(o,/:(read-\w+)/,":"+Qr+"$1")]})),In(Dt(e,{props:[o]})),Us(e,{props:Ec(n,r)});break;case"::placeholder":In(Dt(e,{props:[M(o,/:(plac\w+)/,":"+W+"input-$1")]})),In(Dt(e,{props:[M(o,/:(plac\w+)/,":"+Qr+"$1")]})),In(Dt(e,{props:[M(o,/:(plac\w+)/,Z+"input-$1")]})),In(Dt(e,{props:[o]})),Us(e,{props:Ec(n,r)});break}return""})}}var tr={},Rl,Ll;const cr=typeof process<"u"&&tr!==void 0&&(tr.REACT_APP_SC_ATTR||tr.SC_ATTR)||"data-styled",Fp="active",Dp="data-styled-version",ol="6.4.2",qa=`/*!sc*/
`,Yr=typeof window<"u"&&typeof document<"u";function _c(e){if(typeof process<"u"&&tr!==void 0){const t=tr[e];if(t!==void 0&&t!=="")return t!=="false"}}const Py=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:(Ll=(Rl=_c("REACT_APP_SC_DISABLE_SPEEDY"))!==null&&Rl!==void 0?Rl:_c("SC_DISABLE_SPEEDY"))!==null&&Ll!==void 0?Ll:typeof process<"u"&&tr!==void 0&&!1),Up="sc-keyframes-",_y={};function jo(e,...t){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)}let si=new Map,Li=new Map,ai=1;const Mr=e=>{if(si.has(e))return si.get(e);for(;Li.has(ai);)ai++;const t=ai++;return si.set(e,t),Li.set(t,e),t},$y=e=>Li.get(e),zy=(e,t)=>{ai=t+1,si.set(e,t),Li.set(t,e)},Xa=Object.freeze([]),dr=Object.freeze({});function Bp(e,t,n=dr){return e.theme!==n.theme&&e.theme||t||n.theme}const Ny=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Ty=/(^-|-$)/g;function Wp(e){return e.replace(Ny,"-").replace(Ty,"")}const Iy=/(a)(d)/gi,$c=e=>String.fromCharCode(e+(e>25?39:97));function Za(e){let t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=$c(t%52)+n;return($c(t%52)+n).replace(Iy,"$1-$2")}const Ws=5381,Sn=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},Vp=e=>Sn(Ws,e);function Ja(e){return Za(Vp(e)>>>0)}function Ry(e){return e.displayName||e.name||"Component"}function Vs(e){return typeof e=="string"&&!0}function Ly(e){return Vs(e)?`styled.${e}`:`Styled(${Ry(e)})`}const Hp=Symbol.for("react.memo"),My=Symbol.for("react.forward_ref"),Oy={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Ay={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Gp={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},Fy={[My]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Hp]:Gp};function zc(e){return("type"in(t=e)&&t.type.$$typeof)===Hp?Gp:"$$typeof"in e?Fy[e.$$typeof]:Oy;var t}const Dy=Object.defineProperty,Uy=Object.getOwnPropertyNames,By=Object.getOwnPropertySymbols,Wy=Object.getOwnPropertyDescriptor,Vy=Object.getPrototypeOf,Hy=Object.prototype;function Qp(e,t,n){if(typeof t!="string"){const r=Vy(t);r&&r!==Hy&&Qp(e,r,n);const o=Uy(t).concat(By(t)),i=zc(e),l=zc(t);for(let s=0;s<o.length;++s){const a=o[s];if(!(a in Ay||n&&n[a]||l&&a in l||i&&a in i)){const c=Wy(t,a);try{Dy(e,a,c)}catch{}}}}return e}function Eo(e){return typeof e=="function"}const Gy=Symbol.for("react.forward_ref");function eu(e){return e!=null&&(typeof e=="object"||typeof e=="function")&&e.$$typeof===Gy&&"styledComponentId"in e}function Or(e,t){return e&&t?e+" "+t:e||t||""}function Mi(e,t){return e.join("")}function go(e){return e!==null&&typeof e=="object"&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Hs(e,t,n=!1){if(!n&&!go(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let r=0;r<t.length;r++)e[r]=Hs(e[r],t[r]);else if(go(t))for(const r in t)e[r]=Hs(e[r],t[r]);return e}function tu(e,t){Object.defineProperty(e,"toString",{value:t})}const Qy=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){const o=this.groupSizes,i=o.length;let l=i;for(;e>=l;)if(l<<=1,l<0)throw jo(16,`${e}`);this.groupSizes=new Uint32Array(l),this.groupSizes.set(o),this.length=l;for(let s=i;s<l;s++)this.groupSizes[s]=0}let n=this.indexOfGroup(e+1),r=0;for(let o=0,i=t.length;o<i;o++)this.tag.insertRule(n,t[o])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){const t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let o=n;o<r;o++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t="";if(e>=this.length||this.groupSizes[e]===0)return t;const n=this.groupSizes[e],r=this.indexOfGroup(e),o=r+n;for(let i=r;i<o;i++)t+=this.tag.getRule(i)+qa;return t}},Yy=`style[${cr}][${Dp}="${ol}"]`,Ky=new RegExp(`^${cr}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),Nc=e=>typeof ShadowRoot<"u"&&e instanceof ShadowRoot||"host"in e&&e.nodeType===11,Gs=e=>{if(!e)return document;if(Nc(e))return e;if("getRootNode"in e){const t=e.getRootNode();if(Nc(t))return t}return document},qy=(e,t,n)=>{const r=n.split(",");let o;for(let i=0,l=r.length;i<l;i++)(o=r[i])&&e.registerName(t,o)},Xy=(e,t)=>{var n;const r=((n=t.textContent)!==null&&n!==void 0?n:"").split(qa),o=[];for(let i=0,l=r.length;i<l;i++){const s=r[i].trim();if(!s)continue;const a=s.match(Ky);if(a){const c=0|parseInt(a[1],10),f=a[2];c!==0&&(zy(f,c),qy(e,f,a[3]),e.getTag().insertRules(c,o)),o.length=0}else o.push(s)}},Ml=e=>{const t=Gs(e.options.target).querySelectorAll(Yy);for(let n=0,r=t.length;n<r;n++){const o=t[n];o&&o.getAttribute(cr)!==Fp&&(Xy(e,o),o.parentNode&&o.parentNode.removeChild(o))}};let br=!1;function Zy(){if(br!==!1)return br;if(typeof document<"u"){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return br=e.nonce||e.getAttribute("content")||void 0;const t=document.head.querySelector('meta[name="sc-nonce"]');if(t)return br=t.getAttribute("content")||void 0}return br=typeof __webpack_nonce__<"u"?__webpack_nonce__:void 0}const Yp=(e,t)=>{const n=document.head,r=e||n,o=document.createElement("style"),i=(a=>{const c=Array.from(a.querySelectorAll(`style[${cr}]`));return c[c.length-1]})(r),l=i!==void 0?i.nextSibling:null;o.setAttribute(cr,Fp),o.setAttribute(Dp,ol);const s=t||Zy();return s&&o.setAttribute("nonce",s),r.insertBefore(o,l),o},Jy=class{constructor(e,t){this.element=Yp(e,t),this.element.appendChild(document.createTextNode("")),this.sheet=(n=>{var r;if(n.sheet)return n.sheet;const o=(r=n.getRootNode().styleSheets)!==null&&r!==void 0?r:document.styleSheets;for(let i=0,l=o.length;i<l;i++){const s=o[i];if(s.ownerNode===n)return s}throw jo(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:""}},ev=class{constructor(e,t){this.element=Yp(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){const n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let Tc=Yr;const tv={isServer:!Yr,useCSSOMInjection:!Py};class bo{static registerId(t){return Mr(t)}constructor(t=dr,n={},r){this.options=Object.assign(Object.assign({},tv),t),this.gs=n,this.keyframeIds=new Set,this.names=new Map(r),this.server=!!t.isServer,!this.server&&Yr&&Tc&&(Tc=!1,Ml(this)),tu(this,()=>(o=>{const i=o.getTag(),{length:l}=i;let s="";for(let a=0;a<l;a++){const c=$y(a);if(c===void 0)continue;const f=o.names.get(c);if(f===void 0||!f.size)continue;const p=i.getGroup(a);if(p.length===0)continue;const y=cr+".g"+a+'[id="'+c+'"]';let S="";for(const x of f)x.length>0&&(S+=x+",");s+=p+y+'{content:"'+S+'"}'+qa}return s})(this))}rehydrate(){!this.server&&Yr&&Ml(this)}reconstructWithOptions(t,n=!0){const r=new bo(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&Yr&&t.target!==this.options.target&&Gs(this.options.target)!==Gs(t.target)&&Ml(r),r}allocateGSInstance(t){return this.gs[t]=(this.gs[t]||0)+1}getTag(){return this.tag||(this.tag=(t=(({useCSSOMInjection:n,target:r,nonce:o})=>n?new Jy(r,o):new ev(r,o))(this.options),new Qy(t)));var t}hasNameForId(t,n){var r,o;return(o=(r=this.names.get(t))===null||r===void 0?void 0:r.has(n))!==null&&o!==void 0&&o}registerName(t,n){Mr(t),t.startsWith(Up)&&this.keyframeIds.add(t);const r=this.names.get(t);r?r.add(n):this.names.set(t,new Set([n]))}insertRules(t,n,r){this.registerName(t,n),this.getTag().insertRules(Mr(t),r)}clearNames(t){this.names.has(t)&&this.names.get(t).clear()}clearRules(t){this.getTag().clearGroup(Mr(t)),this.clearNames(t)}clearTag(){this.tag=void 0}}const Kp=new WeakSet,nv={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function rv(e,t){return t==null||typeof t=="boolean"||t===""?"":typeof t!="number"||t===0||e in nv||e.startsWith("--")?String(t).trim():t+"px"}const mn=47;function Ic(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t="";for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);t+=r>=65&&r<=90?"-"+String.fromCharCode(r+32):e[n]}return t.startsWith("ms-")?"-"+t:t}const qp=Symbol.for("sc-keyframes");function ov(e){return typeof e=="object"&&e!==null&&qp in e}function Xp(e){return Eo(e)&&!(e.prototype&&e.prototype.isReactComponent)}const Zp=e=>e==null||e===!1||e==="",iv=Symbol.for("react.client.reference");function Rc(e){return e.$$typeof===iv}function Jp(e,t){for(const n in e){const r=e[n];e.hasOwnProperty(n)&&!Zp(r)&&(Array.isArray(r)&&Kp.has(r)||Eo(r)?t.push(Ic(n)+":",r,";"):go(r)?(t.push(n+" {"),Jp(r,t),t.push("}")):t.push(Ic(n)+": "+rv(n,r)+";"))}}function on(e,t,n,r,o=[]){if(Zp(e))return o;const i=typeof e;if(i==="string")return o.push(e),o;if(i==="function"){if(Rc(e))return o;if(Xp(e)&&t){const l=e(t);return on(l,t,n,r,o)}return o.push(e),o}if(Array.isArray(e)){for(let l=0;l<e.length;l++)on(e[l],t,n,r,o);return o}return eu(e)?(o.push(`.${e.styledComponentId}`),o):ov(e)?(n?(e.inject(n,r),o.push(e.getName(r))):o.push(e),o):Rc(e)?o:go(e)?e.toString!==Object.prototype.toString?(o.push(e.toString()),o):(Jp(e,o),o):(o.push(e.toString()),o)}const lv=Vp(ol);class sv{constructor(t,n,r){this.rules=t,this.componentId=n,this.baseHash=Sn(lv,n),this.baseStyle=r,bo.registerId(n)}generateAndInjectStyles(t,n,r){let o=this.baseStyle?this.baseStyle.generateAndInjectStyles(t,n,r):"";{let i="";for(let l=0;l<this.rules.length;l++){const s=this.rules[l];if(typeof s=="string")i+=s;else if(s)if(Xp(s)){const a=s(t);typeof a=="string"?i+=a:a!=null&&a!==!1&&(i+=Mi(on(a,t,n,r)))}else i+=Mi(on(s,t,n,r))}if(i){this.dynamicNameCache||(this.dynamicNameCache=new Map);const l=r.hash?r.hash+i:i;let s=this.dynamicNameCache.get(l);if(!s){if(s=Za(Sn(Sn(this.baseHash,r.hash),i)>>>0),this.dynamicNameCache.size>=200){const a=this.dynamicNameCache.keys().next().value;a!==void 0&&this.dynamicNameCache.delete(a)}this.dynamicNameCache.set(l,s)}if(!n.hasNameForId(this.componentId,s)){const a=r(i,"."+s,void 0,this.componentId);n.insertRules(this.componentId,s,a)}o=Or(o,s)}}return o}}const av=/&/g;function eh(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function Ol(e){const t=e.length;let n="",r=0,o=0,i=0,l=!1,s=!1;for(let a=0;a<t;a++){const c=e.charCodeAt(a);if(i!==0||l||c!==mn||e.charCodeAt(a+1)!==42)if(l)c===42&&e.charCodeAt(a+1)===mn&&(l=!1,a++);else if(c!==34&&c!==39||eh(e,a)){if(i===0)if(c===123)o++;else if(c===125){if(o--,o<0){s=!0;let f=a+1;for(;f<t;){const p=e.charCodeAt(f);if(p===59||p===10)break;f++}f<t&&e.charCodeAt(f)===59&&f++,o=0,a=f-1,r=f;continue}o===0&&(n+=e.substring(r,a+1),r=a+1)}else c===59&&o===0&&(n+=e.substring(r,a+1),r=a+1)}else i===0?i=c:i===c&&(i=0);else l=!0,a++}return s||o!==0||i!==0?(r<t&&o===0&&i===0&&(n+=e.substring(r)),n):e}function th(e,t){const n=t+" ",r=","+n;for(let o=0;o<e.length;o++){const i=e[o];if(i.type==="rule"){i.value=(n+i.value).replaceAll(",",r);const l=i.props,s=[];for(let a=0;a<l.length;a++)s[a]=n+l[a];i.props=s}Array.isArray(i.children)&&i.type!=="@keyframes"&&th(i.children,t)}return e}function uv({options:e=dr,plugins:t=Xa}=dr){let n,r,o;const i=(y,S,x)=>x.startsWith(r)&&x.endsWith(r)&&x.replaceAll(r,"").length>0?`.${n}`:y,l=t.slice();l.push(y=>{y.type===el&&y.value.includes("&")&&(o||(o=new RegExp(`\\${r}\\b`,"g")),y.props[0]=y.props[0].replace(av,r).replace(o,i))}),e.prefix&&l.push(by),l.push(Cy);let s=[];const a=jy(l.concat(Ey(y=>s.push(y)))),c=(y,S="",x="",w="&")=>{n=w,r=S,o=void 0;const j=function(d){const g=d.indexOf("//")!==-1,k=d.indexOf("}")!==-1;if(!g&&!k)return d;if(!g)return Ol(d);const C=d.length;let $="",P=0,b=0,B=0,L=0,Q=0,_e=!1;for(;b<C;){const ee=d.charCodeAt(b);if(ee!==34&&ee!==39||eh(d,b))if(B===0)if(ee===mn&&b+1<C&&d.charCodeAt(b+1)===42){for(b+=2;b+1<C&&(d.charCodeAt(b)!==42||d.charCodeAt(b+1)!==mn);)b++;b+=2}else if(ee!==40)if(ee!==41)if(L>0)b++;else if(ee===42&&b+1<C&&d.charCodeAt(b+1)===mn)$+=d.substring(P,b),b+=2,P=b,_e=!0;else if(ee===mn&&b+1<C&&d.charCodeAt(b+1)===mn){for($+=d.substring(P,b);b<C&&d.charCodeAt(b)!==10;)b++;P=b,_e=!0}else ee===123?Q++:ee===125&&Q--,b++;else L>0&&L--,b++;else L++,b++;else b++;else B===0?B=ee:B===ee&&(B=0),b++}return _e?(P<C&&($+=d.substring(P)),Q===0?$:Ol($)):Q===0?d:Ol(d)}(y);let h=ky(x||S?x+" "+S+" { "+j+" }":j);return e.namespace&&(h=th(h,e.namespace)),s=[],Ri(h,a),s},f=e;let p=Ws;for(let y=0;y<t.length;y++)t[y].name||jo(15),p=Sn(p,t[y].name);return f?.namespace&&(p=Sn(p,f.namespace)),f?.prefix&&(p=Sn(p,"p")),c.hash=p!==Ws?p.toString():"",c}const cv=new bo,Qs=uv(),nh=Ve.createContext({shouldForwardProp:void 0,styleSheet:cv,stylis:Qs,stylisPlugins:void 0});nh.Consumer;function rh(){return Ve.useContext(nh)}const nu=Ve.createContext(void 0);nu.Consumer;const Lc=Object.prototype.hasOwnProperty,Al={};function dv(e,t){const n=typeof e!="string"?"sc":Wp(e);Al[n]=(Al[n]||0)+1;const r=n+"-"+Ja(ol+n+Al[n]);return t?t+"-"+r:r}function fv(e,t,n){const r=eu(e),o=e,i=!Vs(e),{attrs:l=Xa,componentId:s=dv(t.displayName,t.parentComponentId),displayName:a=Ly(e)}=t,c=t.displayName&&t.componentId?Wp(t.displayName)+"-"+t.componentId:t.componentId||s,f=r&&o.attrs?o.attrs.concat(l).filter(Boolean):l;let{shouldForwardProp:p}=t;if(r&&o.shouldForwardProp){const w=o.shouldForwardProp;if(t.shouldForwardProp){const j=t.shouldForwardProp;p=(h,d)=>w(h,d)&&j(h,d)}else p=w}const y=new sv(n,c,r?o.componentStyle:void 0);function S(w,j){return function(h,d,g){const{attrs:k,componentStyle:C,defaultProps:$,foldedComponentIds:P,styledComponentId:b,target:B}=h,L=Ve.useContext(nu),Q=rh(),_e=h.shouldForwardProp||Q.shouldForwardProp,ee=Bp(d,L,$)||dr;let Me,gt;{const I=Ve.useRef(null),R=I.current;if(R!==null&&R[1]===ee&&R[2]===Q.styleSheet&&R[3]===Q.stylis&&R[7]===C&&function(F,O,le){const K=F,q=O;let $e=0;for(const Oe in q)if(Lc.call(q,Oe)&&($e++,K[Oe]!==q[Oe]))return!1;return $e===le}(R[0],d,R[4]))Me=R[5],gt=R[6];else{Me=function(O,le,K){const q=Object.assign(Object.assign({},le),{className:void 0,theme:K}),$e=O.length>1;for(let Oe=0;Oe<O.length;Oe++){const ze=O[Oe],jt=Eo(ze)?ze($e?Object.assign({},q):q):ze;for(const v in jt)v==="className"?q.className=Or(q.className,jt[v]):v==="style"?q.style=Object.assign(Object.assign({},q.style),jt[v]):v in le&&le[v]===void 0||(q[v]=jt[v])}return"className"in le&&typeof le.className=="string"&&(q.className=Or(q.className,le.className)),q}(k,d,ee),gt=function(O,le,K,q){return O.generateAndInjectStyles(le,K,q)}(C,Me,Q.styleSheet,Q.stylis);let F=0;for(const O in d)Lc.call(d,O)&&F++;I.current=[d,ee,Q.styleSheet,Q.stylis,F,Me,gt,C]}}const yt=Me.as||B,it=function(I,R,F,O){const le={};for(const K in I)I[K]===void 0||K[0]==="$"||K==="as"||K==="theme"&&I.theme===F||(K==="forwardedAs"?le.as=I.forwardedAs:O&&!O(K,R)||(le[K]=I[K]));return le}(Me,yt,ee,_e);let z=Or(P,b);return gt&&(z+=" "+gt),Me.className&&(z+=" "+Me.className),it[Vs(yt)&&yt.includes("-")?"class":"className"]=z,g&&(it.ref=g),E.createElement(yt,it)}(x,w,j)}S.displayName=a;let x=Ve.forwardRef(S);return x.attrs=f,x.componentStyle=y,x.displayName=a,x.shouldForwardProp=p,x.foldedComponentIds=r?Or(o.foldedComponentIds,o.styledComponentId):"",x.styledComponentId=c,x.target=r?o.target:e,Object.defineProperty(x,"defaultProps",{get(){return this._foldedDefaultProps},set(w){this._foldedDefaultProps=r?function(j,...h){for(const d of h)Hs(j,d,!0);return j}({},o.defaultProps,w):w}}),tu(x,()=>`.${x.styledComponentId}`),i&&Qp(x,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),x}var pv=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Mc(e,t){const n=[e[0]];for(let r=0,o=t.length;r<o;r+=1)n.push(t[r],e[r+1]);return n}const Oc=e=>(Kp.add(e),e);function Qe(e,...t){if(Eo(e)||go(e))return Oc(on(Mc(Xa,[e,...t])));const n=e;return t.length===0&&n.length===1&&typeof n[0]=="string"?on(n):Oc(on(Mc(n,t)))}function Ys(e,t,n=dr){if(!t)throw jo(1,t);const r=(o,...i)=>e(t,n,Qe(o,...i));return r.attrs=o=>Ys(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,o).filter(Boolean)})),r.withConfig=o=>Ys(e,t,Object.assign(Object.assign({},n),o)),r}const oh=e=>Ys(fv,e),m=oh;pv.forEach(e=>{m[e]=oh(e)});class hv{constructor(t,n){this.instanceRules=new Map,this.rules=t,this.componentId=n,this.isStatic=function(r){for(let o=0;o<r.length;o+=1){const i=r[o];if(Eo(i)&&!eu(i))return!1}return!0}(t),bo.registerId(this.componentId)}removeStyles(t,n){this.instanceRules.delete(t),this.rebuildGroup(n)}renderStyles(t,n,r,o){const i=this.componentId;if(this.isStatic){if(r.hasNameForId(i,i+t))this.instanceRules.has(t)||this.computeRules(t,n,r,o);else{const s=this.computeRules(t,n,r,o);r.insertRules(i,s.name,s.rules)}return}const l=this.instanceRules.get(t);if(this.computeRules(t,n,r,o),!r.server&&l){const s=l.rules,a=this.instanceRules.get(t).rules;if(s.length===a.length){let c=!0;for(let f=0;f<s.length;f++)if(s[f]!==a[f]){c=!1;break}if(c)return}}this.rebuildGroup(r)}computeRules(t,n,r,o){const i=Mi(on(this.rules,n,r,o)),l={name:this.componentId+t,rules:o(i,"")};return this.instanceRules.set(t,l),l}rebuildGroup(t){const n=this.componentId;t.clearRules(n);for(const r of this.instanceRules.values())t.insertRules(n,r.name,r.rules)}}function mv(e,...t){const n=Qe(e,...t),r=`sc-global-${Ja(JSON.stringify(n))}`,o=new hv(n,r),i=s=>{const a=rh(),c=Ve.useContext(nu);let f;{const p=Ve.useRef(null);p.current===null&&(p.current=a.styleSheet.allocateGSInstance(r)),f=p.current}a.styleSheet.server&&l(f,s,a.styleSheet,c,a.stylis);{const p=o.isStatic?[f,a.styleSheet,o]:[f,s,a.styleSheet,c,a.stylis,o],y=Ve.useRef(o);Ve.useLayoutEffect(()=>{a.styleSheet.server||(y.current!==o&&(a.styleSheet.clearRules(r),y.current=o),l(f,s,a.styleSheet,c,a.stylis))},p),Ve.useLayoutEffect(()=>()=>{a.styleSheet.server||o.removeStyles(f,a.styleSheet)},[f,a.styleSheet,o])}return a.styleSheet.server&&o.instanceRules.delete(f),null};function l(s,a,c,f,p){if(o.isStatic)o.renderStyles(s,_y,c,p);else{const y=Object.assign(Object.assign({},a),{theme:Bp(a,f,i.defaultProps)});o.renderStyles(s,y,c,p)}}return Ve.memo(i)}var ih;class gv{constructor(t,n){this[ih]=!0,this.inject=(r,o=Qs)=>{const i=this.getName(o);if(!r.hasNameForId(this.id,i)){const l=o(this.rules,i,"@keyframes");r.insertRules(this.id,i,l)}},this.name=t,this.id=Up+t,this.rules=n,Mr(this.id),tu(this,()=>{throw jo(12,String(this.name))})}getName(t=Qs){return t.hash?this.name+Za(+t.hash>>>0):this.name}}function At(e,...t){const n=Mi(Qe(e,...t)),r=Ja(n);return new gv(r,n)}ih=qp;const yv=m.footer`
  border-top: 1px solid var(--line);
  background: var(--bg-band);
`,vv=m.div`
  width: min(var(--measure), 100%);
  margin: 0 auto;
  padding: 3.5rem 1.25rem 2.5rem;
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 2fr);
  gap: 3rem;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
`,xv=m.div`
  display: grid;
  gap: 0.9rem;
  align-content: start;
`,wv=m.a`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
`,kv=m.img`
  width: 26px;
  height: 26px;
`,Sv=m.span`
  font-weight: 700;
  color: var(--ink);
`,Fl=m.p`
  font-size: 0.93rem;
  color: var(--text-muted);
  max-width: 34ch;
`,Cv=m.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 520px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Ac=m.div`
  display: grid;
  gap: 0.55rem;
  align-content: start;
`,Fc=m.h2`
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: 0.2rem;
`,Et=m.a`
  font-size: 0.95rem;
  color: var(--text-secondary);

  &:hover {
    color: var(--accent);
    text-decoration: underline;
  }
`,jv=m.div`
  width: min(var(--measure), 100%);
  margin: 0 auto;
  padding: 1.25rem 1.25rem 2rem;
  border-top: 1px solid var(--line);
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.88rem;
  color: var(--text-muted);
`,Ev=m.div`
  display: flex;
  gap: 1.25rem;
`,bv=()=>{const e=typeof window<"u"?window.location.hostname:V.brand.domain,t=new URLSearchParams({source:e,product:V.product,placement:"footer"}).toString(),n=`${V.appUrls.register}?${t}`,r=`${V.appUrls.login}?${t}`,{crossLink:o,columns:i}=V.footer,l=V.legalUrls.privacyPolicy,s=V.legalUrls.termsAndConditions,a=V.legalUrls.refundPolicy;return u.jsxs(yv,{children:[u.jsxs(vv,{children:[u.jsxs(xv,{children:[u.jsxs(wv,{href:"/","aria-label":`${V.brand.name} home`,children:[u.jsx(kv,{src:"/img/svg/logo.svg",alt:"",width:26,height:26}),u.jsx(Sv,{children:V.brand.name})]}),u.jsx(Fl,{children:V.brand.tagline}),u.jsx(Fl,{children:u.jsx(Et,{href:`mailto:${V.contactEmail}`,children:V.contactEmail})}),o&&u.jsxs(Fl,{children:[o.text," ",u.jsx(Et,{href:o.url,style:{textDecoration:"underline"},children:o.label})]})]}),u.jsxs(Cv,{children:[i.map(c=>u.jsxs(Ac,{children:[u.jsx(Fc,{children:c.title}),c.links.map(f=>u.jsx(Et,{href:f.url,children:f.label},f.label))]},c.title)),u.jsxs(Ac,{children:[u.jsx(Fc,{children:"Account"}),u.jsx(Et,{href:n,children:"Start free trial"}),u.jsx(Et,{href:r,children:"Sign in"}),u.jsx(Et,{href:`mailto:${V.contactEmail}`,children:"Contact"})]})]})]}),u.jsxs(jv,{children:[u.jsx("span",{children:V.footer.copyright}),u.jsxs(Ev,{children:[u.jsx(Et,{href:l,children:"Privacy"}),u.jsx(Et,{href:s,children:"Terms"}),u.jsx(Et,{href:a,children:"Refunds"})]})]})]})},Pv=m.header`
  position: sticky;
  top: 0;
  z-index: 200;
  background: rgba(251, 250, 247, 0.94);
  border-bottom: 1px solid var(--line);
  backdrop-filter: saturate(140%) blur(8px);
  -webkit-backdrop-filter: saturate(140%) blur(8px);
`,_v=m.div`
  width: min(var(--measure), 100%);
  margin: 0 auto;
  min-height: 64px;
  padding: 0 1.25rem;
  display: flex;
  align-items: center;
  gap: 1.75rem;

  @media (max-width: 420px) {
    gap: 0.75rem;
  }
`,$v=m.a`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  flex-shrink: 0;
`,zv=m.img`
  width: 28px;
  height: 28px;
  display: block;
`,Nv=m.span`
  font-weight: 700;
  font-size: 1.05rem;
  letter-spacing: -0.01em;
  color: var(--ink);
`,Tv=m.nav`
  display: flex;
  align-items: center;
  gap: 1.4rem;

  @media (max-width: 860px) {
    display: none;
  }
`,Dl=m.a`
  font-size: 0.95rem;
  color: var(--text-secondary);
  padding: 0.35rem 0;
  border-bottom: 2px solid transparent;
  transition: color 0.15s ease, border-color 0.15s ease;

  &:hover {
    color: var(--ink);
    border-bottom-color: var(--accent-line);
  }
`,Iv=m.div`
  flex: 1;
`,Rv=m.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`,Lv=m.a`
  font-size: 0.95rem;
  color: var(--text-secondary);

  &:hover {
    color: var(--ink);
  }

  @media (max-width: 520px) {
    display: none;
  }
`,Mv=m.a`
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 1rem;
  border-radius: var(--radius-sm);
  background: var(--accent);
  color: #ffffff;
  font-weight: 600;
  font-size: 0.95rem;
  white-space: nowrap;
  transition: background 0.15s ease;

  @media (max-width: 420px) {
    padding: 0 0.8rem;
    font-size: 0.9rem;
  }

  &:hover {
    background: var(--accent-strong);
  }
`,Ov=m.button`
  display: none;
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-sm);
  border: 1px solid var(--line-strong);
  background: var(--bg-card);
  color: var(--ink);
  cursor: pointer;

  @media (max-width: 860px) {
    display: inline-flex;
  }
`,Av=m.div`
  display: none;

  @media (max-width: 860px) {
    display: ${({open:e})=>e?"flex":"none"};
    flex-direction: column;
    gap: 0.25rem;
    padding: 0.5rem 1.25rem 1rem;
    border-top: 1px solid var(--line);

    a {
      padding: 0.6rem 0;
    }
  }
`,Fv=()=>{const[e,t]=E.useState(!1),n=typeof window<"u"?window.location.hostname:V.brand.domain,r=new URLSearchParams({source:n,product:V.product,placement:"header"}).toString(),o=`${V.appUrls.register}?${r}`,i=`${V.appUrls.login}?${r}`;return u.jsxs(Pv,{children:[u.jsxs(_v,{children:[u.jsxs($v,{href:"/","aria-label":`${V.brand.name} home`,children:[u.jsx(zv,{src:"/img/svg/logo.svg",alt:"",width:28,height:28}),u.jsx(Nv,{children:V.brand.name})]}),u.jsx(Tv,{"aria-label":"Main",children:V.navigation.map(l=>u.jsx(Dl,{href:l.href,children:l.label},l.label))}),u.jsx(Iv,{}),u.jsxs(Rv,{children:[u.jsx(Lv,{href:i,children:"Sign in"}),u.jsx(Mv,{href:o,children:V.header.cta}),u.jsx(Ov,{type:"button","aria-label":"Menu","aria-expanded":e,onClick:()=>t(l=>!l),children:u.jsx("svg",{width:"18",height:"18",viewBox:"0 0 18 18",fill:"none","aria-hidden":"true",children:u.jsx("path",{d:"M2 4.5h14M2 9h14M2 13.5h14",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round"})})})]})]}),u.jsxs(Av,{open:e,children:[V.navigation.map(l=>u.jsx(Dl,{href:l.href,onClick:()=>t(!1),children:l.label},`m-${l.label}`)),u.jsx(Dl,{href:i,onClick:()=>t(!1),children:"Sign in"})]})]})};/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lh=(...e)=>e.filter((t,n,r)=>!!t&&t.trim()!==""&&r.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dv=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uv=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,r)=>r?r.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dc=e=>{const t=Uv(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ul={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bv=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},Wv=E.createContext({}),Vv=()=>E.useContext(Wv),Hv=E.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:r,className:o="",children:i,iconNode:l,...s},a)=>{const{size:c=24,strokeWidth:f=2,absoluteStrokeWidth:p=!1,color:y="currentColor",className:S=""}=Vv()??{},x=r??p?Number(n??f)*24/Number(t??c):n??f;return E.createElement("svg",{ref:a,...Ul,width:t??c??Ul.width,height:t??c??Ul.height,stroke:e??y,strokeWidth:x,className:lh("lucide",S,o),...!i&&!Bv(s)&&{"aria-hidden":"true"},...s},[...l.map(([w,j])=>E.createElement(w,j)),...Array.isArray(i)?i:[i]])});/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ge=(e,t)=>{const n=E.forwardRef(({className:r,...o},i)=>E.createElement(Hv,{ref:i,iconNode:t,className:lh(`lucide-${Dv(Dc(e))}`,`lucide-${e}`,r),...o}));return n.displayName=Dc(e),n};/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gv=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Ut=ge("arrow-right",Gv);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qv=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],Yv=ge("book-open",Qv);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kv=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ru=ge("check",Kv);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qv=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Bl=ge("circle-check",qv);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xv=[["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M17 20v2",key:"1rnc9c"}],["path",{d:"M17 2v2",key:"11trls"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M2 17h2",key:"7oei6x"}],["path",{d:"M2 7h2",key:"asdhe0"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"M20 17h2",key:"1fpfkl"}],["path",{d:"M20 7h2",key:"1o8tra"}],["path",{d:"M7 20v2",key:"4gnj0m"}],["path",{d:"M7 2v2",key:"1i4yhu"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2",key:"1vbyd7"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1",key:"z9xiuo"}]],Zv=ge("cpu",Xv);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jv=[["path",{d:"M10.5 22H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v6",key:"g5mvt7"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"m14 20 2 2 4-4",key:"15kota"}]],e1=ge("file-check-corner",Jv);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const t1=[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]],n1=ge("gauge",t1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const r1=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],o1=ge("history",r1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i1=[["polyline",{points:"22 12 16 12 14 15 10 15 8 12 2 12",key:"o97t9d"}],["path",{d:"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z",key:"oot6mr"}]],l1=ge("inbox",i1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s1=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],a1=ge("layout-grid",s1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const u1=[["circle",{cx:"12",cy:"16",r:"1",key:"1au0dj"}],["rect",{x:"3",y:"10",width:"18",height:"12",rx:"2",key:"6s8ecr"}],["path",{d:"M7 10V7a5 5 0 0 1 10 0v3",key:"1pqi11"}]],c1=ge("lock-keyhole",u1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const d1=[["path",{d:"M5 12h14",key:"1ays0h"}]],f1=ge("minus",d1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p1=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Ks=ge("plus",p1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const h1=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],m1=ge("search",h1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const g1=[["path",{d:"M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z",key:"117uat"}],["path",{d:"M6 12h16",key:"s4cdu5"}]],y1=ge("send-horizontal",g1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v1=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],x1=ge("shield-check",v1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w1=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],sh=ge("sparkles",w1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const k1=[["path",{d:"m16 11 2 2 4-4",key:"9rsbq5"}],["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],S1=ge("user-check",k1);/**
 * @license lucide-react v1.18.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C1=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],j1=ge("users",C1),il=()=>{const[e,t]=E.useState(()=>typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches);return E.useEffect(()=>{const n=window.matchMedia("(prefers-reduced-motion: reduce)"),r=()=>t(n.matches);return n.addEventListener("change",r),()=>n.removeEventListener("change",r)},[]),e},Po=(e={})=>{const t=E.useRef(null),[n,r]=E.useState(!1),{once:o=!1,rootMargin:i="0px"}=e;return E.useEffect(()=>{const l=t.current;if(!l||typeof IntersectionObserver>"u"){r(!0);return}const s=new IntersectionObserver(([a])=>{r(a.isIntersecting),a.isIntersecting&&o&&s.disconnect()},{rootMargin:i});return s.observe(l),()=>s.disconnect()},[o,i]),[t,n]},E1=()=>{E.useEffect(()=>{const e=Array.from(document.querySelectorAll("[data-reveal]"));if(typeof IntersectionObserver>"u"||window.matchMedia("(prefers-reduced-motion: reduce)").matches){e.forEach(n=>n.setAttribute("data-shown",""));return}document.documentElement.classList.add("reveal-ready");const t=new IntersectionObserver(n=>{n.forEach(r=>{r.isIntersecting&&(r.target.setAttribute("data-shown",""),t.unobserve(r.target))})},{rootMargin:"0px 0px -12% 0px"});return e.forEach(n=>t.observe(n)),()=>t.disconnect()},[])},b1=e=>{const t=e.currentTarget.getBoundingClientRect();e.currentTarget.style.setProperty("--mx",`${e.clientX-t.left}px`),e.currentTarget.style.setProperty("--my",`${e.clientY-t.top}px`)},P1=32,_1=1100,$1=1300,z1=4500,N1=({demo:e})=>{const t=il(),[n,r]=Po({rootMargin:"-10% 0px"}),[o,i]=E.useState(t?e.lines.length:0),[l,s]=E.useState(""),[a,c]=E.useState("");return E.useEffect(()=>{if(t){i(e.lines.length);return}if(!r)return;let f=!1;const p=[],y=x=>new Promise(w=>{p.push(window.setTimeout(w,x))});return(async()=>{for(;!f;){i(0),c(""),await y(700);for(let x=0;x<e.lines.length&&!f;x+=1){const w=e.lines[x];if(w.from==="visitor"){for(let j=1;j<=w.text.length&&!f;j+=1)c(w.text.slice(0,j)),await y(P1);await y(350),c("")}else w.from!=="note"&&(s(w.from),await y(_1),s(""));if(f)return;i(x+1),await y($1)}await y(z1)}})(),()=>{f=!0,p.forEach(x=>window.clearTimeout(x)),s("")}},[r,t,e.lines]),u.jsxs(I1,{ref:n,"aria-label":e.label,role:"img",children:[u.jsxs(R1,{children:[u.jsx(L1,{"aria-hidden":"true",children:e.title.slice(0,1)}),u.jsxs("div",{children:[u.jsx(M1,{children:e.title}),u.jsxs(O1,{children:[u.jsx(A1,{"aria-hidden":"true"}),e.status]})]})]}),u.jsxs(F1,{"aria-hidden":"true",children:[e.lines.slice(0,o).map((f,p)=>f.from==="note"?u.jsx(U1,{children:f.text},p):u.jsxs(Uc,{$from:f.from,children:[f.from==="person"&&u.jsx(D1,{children:e.personLabel}),f.text]},p)),l&&u.jsx(Uc,{$from:l,children:u.jsxs(B1,{children:[u.jsx("i",{}),u.jsx("i",{}),u.jsx("i",{})]})})]}),u.jsxs(W1,{"aria-hidden":"true",children:[u.jsx("span",{className:a?"draft":"",children:a||e.placeholder}),u.jsx(y1,{size:16})]})]})},ou="#b4532a",ah=At`
  from { opacity: 0; transform: translateY(8px) scale(0.98); }
  to { opacity: 1; transform: none; }
`,T1=At`
  0%, 80%, 100% { opacity: 0.25; transform: translateY(0); }
  40% { opacity: 1; transform: translateY(-2px); }
`,I1=m.div`
  width: min(360px, 100%);
  height: 470px;
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  background: #fffaf5;
  box-shadow:
    0 0 0 1px rgba(24, 22, 29, 0.08),
    0 30px 60px -20px rgba(10, 6, 20, 0.55);
  overflow: hidden;
  font-family: "Libre Franklin", system-ui, sans-serif;
  color: #2b211c;
`,R1=m.div`
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.85rem 1rem;
  border-bottom: 1px solid #efe4da;
  background: #ffffff;
`,L1=m.span`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: ${ou};
  color: #ffffff;
  font-weight: 700;
`,M1=m.div`
  font-weight: 700;
  font-size: 0.95rem;
`,O1=m.div`
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.78rem;
  color: #7a6a60;
`,A1=m.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #2f9e62;
`,F1=m.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 0.55rem;
  padding: 1rem;
  overflow: hidden;
`,Uc=m.div`
  max-width: 84%;
  padding: 0.6rem 0.8rem;
  border-radius: 14px;
  font-size: 0.86rem;
  line-height: 1.45;
  animation: ${ah} 0.32s ease-out both;
  ${({$from:e})=>e==="visitor"?Qe`
          align-self: flex-end;
          background: ${ou};
          color: #ffffff;
          border-bottom-right-radius: 4px;
        `:e==="person"?Qe`
            align-self: flex-start;
            background: #ffffff;
            border: 1px solid #2f9e62;
            border-bottom-left-radius: 4px;
          `:Qe`
            align-self: flex-start;
            background: #f3e9df;
            border-bottom-left-radius: 4px;
          `}
`,D1=m.span`
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  color: #2f7a52;
  margin-bottom: 0.15rem;
`,U1=m.div`
  align-self: center;
  font-size: 0.74rem;
  color: #7a6a60;
  padding: 0.25rem 0.7rem;
  border-radius: 999px;
  background: #efe4da;
  animation: ${ah} 0.32s ease-out both;
`,B1=m.span`
  display: inline-flex;
  gap: 4px;
  padding: 0.2rem 0;

  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #8a776b;
    animation: ${T1} 1s infinite;
  }
  i:nth-child(2) {
    animation-delay: 0.15s;
  }
  i:nth-child(3) {
    animation-delay: 0.3s;
  }
`,W1=m.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  margin: 0 0.8rem 0.8rem;
  padding: 0.65rem 0.8rem;
  border-radius: 12px;
  border: 1.5px solid #e6c9b6;
  background: #ffffff;
  font-size: 0.85rem;
  color: #a6968c;

  .draft {
    color: #2b211c;
  }

  .draft::after {
    content: "";
    display: inline-block;
    width: 1px;
    height: 1em;
    margin-left: 1px;
    vertical-align: -2px;
    background: #2b211c;
  }

  svg {
    color: ${ou};
    flex-shrink: 0;
  }
`,V1=({demo:e})=>{const t=il(),[n,r]=Po({rootMargin:"-10% 0px"}),[o,i]=E.useState(e.headlines[0]),[l,s]=E.useState(!1),[a,c]=E.useState(0),[f,p]=E.useState(""),[y,S]=E.useState("");E.useEffect(()=>{if(t||!r)return;let w=!1;const j=[],h=g=>new Promise(k=>{j.push(window.setTimeout(k,g))});return(async()=>{let g=0;for(;!w;){const k=e.headlines[(g+1)%e.headlines.length];S("text"),await h(900),s(!0),await h(700),s(!1),i("");for(let C=1;C<=k.length&&!w;C+=1)i(k.slice(0,C)),await h(55);await h(900),S("colour"),await h(800),c((g+1)%e.swatches.length),await h(1300),S("publish"),await h(700),p("busy"),await h(1100),p("done"),await h(2400),p(""),S(""),g+=1,await h(600)}})(),()=>{w=!0,j.forEach(g=>window.clearTimeout(g))}},[r,t,e.headlines,e.swatches.length]);const x=e.swatches[a];return u.jsxs(Q1,{ref:n,role:"img","aria-label":e.label,children:[u.jsxs(Y1,{"aria-hidden":"true",children:[u.jsx(K1,{children:e.toolbar.map((w,j)=>u.jsxs(q1,{$ai:j===e.toolbar.length-1,children:[j===0&&u.jsx(a1,{size:13}),j===1&&u.jsx(Ks,{size:13}),j===e.toolbar.length-1&&u.jsx(sh,{size:13}),w]},w))}),u.jsx(X1,{$active:y==="colour",children:e.swatches.map((w,j)=>u.jsx(Z1,{style:{background:w},$on:j===a},w))}),u.jsx(J1,{$state:f,$active:y==="publish",children:f==="done"?u.jsxs(u.Fragment,{children:[u.jsx(ru,{size:14})," ",e.published]}):e.publish})]}),u.jsxs(ex,{"aria-hidden":"true",style:{"--site":x},children:[u.jsxs(tx,{children:[u.jsx("strong",{children:e.site}),u.jsx("span",{}),u.jsx(Bc,{children:e.button})]}),u.jsxs(nx,{$editing:y==="text",children:[y==="text"&&u.jsx(rx,{children:"Hero"}),u.jsx(ox,{children:e.eyebrow}),u.jsxs(ix,{children:[u.jsx("span",{className:l?"selected":"",children:o}),y==="text"&&!l&&u.jsx(lx,{})]}),u.jsx(sx,{children:e.lede}),u.jsx(Bc,{children:e.button})]}),u.jsxs(ax,{children:[u.jsx("i",{}),u.jsx("i",{}),u.jsx("i",{})]})]})]})},H1=At`
  50% { opacity: 0; }
`,G1=At`
  0% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.7); }
  100% { box-shadow: 0 0 0 10px rgba(255, 255, 255, 0); }
`,Q1=m.div`
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  background: #ffffff;
  box-shadow:
    0 0 0 1px rgba(255, 255, 255, 0.1),
    0 40px 80px -30px rgba(0, 0, 0, 0.7);
  font-family: "Public Sans", system-ui, sans-serif;
`,Y1=m.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.55rem 0.7rem;
  background: #f6f7f9;
  border-bottom: 1px solid #e3e6ea;
  flex-wrap: wrap;
`,K1=m.div`
  display: flex;
  gap: 0.3rem;
  flex: 1;
  min-width: 0;
`,q1=m.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.55rem;
  border-radius: 6px;
  font-size: 0.74rem;
  font-weight: 600;
  white-space: nowrap;
  color: ${({$ai:e})=>e?"#6d28d9":"#3b4350"};
  background: #ffffff;
  border: 1px solid #e3e6ea;

  @media (max-width: 480px) {
    &:nth-child(2) {
      display: none;
    }
  }
`,X1=m.div`
  display: flex;
  gap: 0.3rem;
  padding: 0.25rem 0.4rem;
  border-radius: 999px;
  background: ${({$active:e})=>e?"#e7f4f3":"transparent"};
  transition: background 0.3s ease;
`,Z1=m.span`
  width: 16px;
  height: 16px;
  border-radius: 50%;
  outline: 2px solid ${({$on:e})=>e?"#111827":"transparent"};
  outline-offset: 2px;
  transition: outline-color 0.2s ease;
`,J1=m.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.35rem 0.8rem;
  border-radius: 6px;
  font-size: 0.76rem;
  font-weight: 700;
  color: #ffffff;
  background: ${({$state:e})=>e==="done"?"#15803d":"#2563eb"};
  opacity: ${({$state:e})=>e==="busy"?.7:1};
  transition:
    background 0.3s ease,
    opacity 0.3s ease;
  ${({$active:e,$state:t})=>e&&!t&&Qe`
      animation: ${G1} 0.9s ease-out;
    `}
`,ex=m.div`
  --site: #b4532a;
  padding: 0 0 1.4rem;
  background: #fdf8f3;
  color: #1f1a17;
`,tx=m.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 0.75rem 1.2rem;
  font-size: 0.85rem;

  span {
    flex: 1;
  }
`,Bc=m.span`
  white-space: nowrap;
  display: inline-block;
  padding: 0.42rem 0.85rem;
  border-radius: 999px;
  background: var(--site);
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
  transition: background 0.5s ease;
`,nx=m.div`
  position: relative;
  margin: 0.4rem 0.8rem 0;
  padding: 1.6rem 1.2rem 1.5rem;
  border-radius: 6px;
  outline: 2px solid ${({$editing:e})=>e?"#2563eb":"transparent"};
  transition: outline-color 0.25s ease;
`,rx=m.span`
  position: absolute;
  top: -11px;
  left: 10px;
  padding: 0.08rem 0.45rem;
  border-radius: 4px;
  background: #2563eb;
  color: #ffffff;
  font-size: 0.66rem;
  font-weight: 700;
`,ox=m.div`
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--site);
  transition: color 0.5s ease;
`,ix=m.div`
  margin: 0.5rem 0 0.6rem;
  min-height: 2.3em;
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 700;
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  line-height: 1.12;
  letter-spacing: -0.01em;

  .selected {
    background: #bfdbfe;
  }
`,lx=m.i`
  display: inline-block;
  width: 2px;
  height: 0.95em;
  margin-left: 2px;
  vertical-align: -0.1em;
  background: #2563eb;
  animation: ${H1} 1s steps(1) infinite;
`,sx=m.p`
  margin: 0 0 1rem;
  font-size: 0.85rem;
  color: #5c514a;
  max-width: 30rem;
`,ax=m.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.6rem;
  padding: 0 2rem;

  i {
    height: 54px;
    border-radius: 8px;
    background: #f1e7dd;
  }
`,uh=({value:e})=>{const t=il(),[n,r]=Po({once:!0}),o=e.match(/^(\d+)(.*)$/),i=o?Number(o[1]):0,l=!!o,[s,a]=E.useState(t||!o?i:0);return E.useEffect(()=>{if(!l||t||!r)return;const c=performance.now(),f=1100;let p=0;const y=S=>{const x=Math.min(1,(S-c)/f);a(Math.round(i*(1-Math.pow(1-x,3)))),x<1&&(p=requestAnimationFrame(y))};return p=requestAnimationFrame(y),()=>cancelAnimationFrame(p)},[r,t,i,l]),o?u.jsxs("span",{ref:n,children:[u.jsx(ux,{children:e}),u.jsxs("span",{"aria-hidden":"true",children:[s,o[2]]})]}):u.jsx("span",{children:e})},ux=m.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,Wc=2*Math.PI*42,cx=({value:e,label:t})=>{const n=il(),[r,o]=Po({once:!0}),i=n||o?e:0,l=e>=90?"#0c8a43":e>=50?"#c76a00":"#cc2a2a";return u.jsxs(dx,{ref:r,children:[u.jsxs("svg",{viewBox:"0 0 100 100","aria-hidden":"true",children:[u.jsx("circle",{cx:"50",cy:"50",r:"42",fill:`${l}14`,stroke:`${l}26`,strokeWidth:"8"}),u.jsx("circle",{cx:"50",cy:"50",r:"42",fill:"none",stroke:l,strokeWidth:"8",strokeLinecap:"round",strokeDasharray:Wc,strokeDashoffset:Wc*(1-i/100),transform:"rotate(-90 50 50)"})]}),u.jsx(fx,{style:{color:l},children:u.jsx(uh,{value:String(e)})}),u.jsx(px,{children:t})]})},dx=m.div`
  position: relative;
  display: grid;
  justify-items: center;
  gap: 0.6rem;

  svg {
    width: 100%;
    max-width: 104px;
  }

  svg circle:last-child {
    transition: stroke-dashoffset 1.3s cubic-bezier(0.22, 1, 0.36, 1);
  }
`,fx=m.span`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  aspect-ratio: 1;
  max-width: 104px;
  margin: 0 auto;
  display: grid;
  place-items: center;
  font-size: 1.55rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
`,px=m.span`
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-secondary);
  text-align: center;
`,hx=At`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`,mx=({label:e,items:t})=>{const n=t.length<12?[...t,...t,...t]:t;return u.jsxs(gx,{"aria-label":e,children:[u.jsx(yx,{children:e}),u.jsx(vx,{children:u.jsxs(xx,{children:[u.jsx(Vc,{children:n.map((r,o)=>u.jsx("li",{"aria-hidden":o>=t.length||void 0,children:r},o))}),u.jsx(Vc,{"aria-hidden":"true",children:n.map((r,o)=>u.jsx("li",{children:r},o))})]})})]})},gx=m.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.1rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.1);

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.7rem;
  }
`,yx=m.span`
  flex-shrink: 0;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.6);
`,vx=m.div`
  overflow: hidden;
  width: 100%;
  mask-image: linear-gradient(
    90deg,
    transparent,
    #000 8%,
    #000 92%,
    transparent
  );
`,xx=m.div`
  display: flex;
  width: max-content;
  animation: ${hx} 38s linear infinite;

  &:hover {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    flex-wrap: wrap;
    width: auto;

    ul[aria-hidden] {
      display: none;
    }
  }
`,Vc=m.ul`
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;

  li {
    padding: 0 1.4rem;
    white-space: nowrap;
    font-size: 1.02rem;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.88);
    position: relative;
  }

  li::after {
    content: "";
    position: absolute;
    right: -3px;
    top: 50%;
    width: 6px;
    height: 6px;
    margin-top: -3px;
    border-radius: 50%;
    background: var(--accent-bright);
    opacity: 0.6;
  }
`,wx=At`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
`,kx=At`
  from { opacity: 0; transform: translateY(12px) scale(0.94); }
  to { opacity: 1; transform: none; }
`,Sx=({children:e,icon:t,style:n})=>u.jsxs(Cx,{style:n,"aria-hidden":"true",children:[t&&u.jsx(jx,{children:t}),e]}),Cx=m.div`
  position: absolute;
  z-index: 3;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.55rem 0.85rem 0.55rem 0.55rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.96);
  color: #18161d;
  font-size: 0.8rem;
  font-weight: 600;
  white-space: nowrap;
  box-shadow: 0 18px 40px -16px rgba(0, 0, 0, 0.6);
  animation:
    ${kx} 0.6s cubic-bezier(0.22, 1, 0.36, 1) both,
    ${wx} 6s ease-in-out 0.6s infinite;

  @media (max-width: 980px) {
    display: none;
  }
`,jx=m.span`
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: var(--accent-tint);
  color: var(--accent);
`,Ex=({show:e,href:t,label:n,note:r})=>u.jsxs(bx,{$show:e,"aria-hidden":!e,children:[r&&u.jsx("span",{children:r}),u.jsxs("a",{href:t,tabIndex:e?0:-1,children:[n,u.jsx(Ut,{size:16,"aria-hidden":"true"})]})]}),bx=m.div`
  display: none;

  @media (max-width: 720px) {
    position: fixed;
    z-index: 40;
    left: 0.75rem;
    right: 0.75rem;
    bottom: max(0.75rem, env(safe-area-inset-bottom));
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.55rem 0.55rem 0.55rem 1rem;
    border-radius: 14px;
    background: var(--stage);
    box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.55);
    transform: translateY(${({$show:e})=>e?"0":"140%"});
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);

    span {
      font-size: 0.8rem;
      color: rgba(255, 255, 255, 0.75);
      line-height: 1.3;
    }

    a {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      flex-shrink: 0;
      min-height: 44px;
      padding: 0 1rem;
      border-radius: 10px;
      background: #ffffff;
      color: var(--stage);
      font-weight: 700;
      font-size: 0.92rem;
    }
  }
`,Px=At`
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(3%, -4%, 0) scale(1.08); }
`,iu=Qe`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  background: var(--stage);
  color: #ffffff;

  &::before {
    content: "";
    position: absolute;
    inset: -20% -10% auto -10%;
    height: 140%;
    z-index: -2;
    background:
      radial-gradient(38% 42% at 78% 30%, var(--glow-1), transparent 70%),
      radial-gradient(30% 36% at 18% 85%, var(--glow-2), transparent 70%),
      radial-gradient(50% 50% at 50% 120%, var(--stage-2), transparent 70%);
    animation: ${Px} 22s ease-in-out infinite;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(ellipse 70% 60% at 60% 35%, #000 20%, transparent 75%);
  }
`,_x=m.section`
  ${iu};
  padding: clamp(3rem, 6vw, 5.5rem) 0 0;
`,$x=m.div`
  display: grid;
  grid-template-columns: minmax(0, 11fr) minmax(0, 9fr);
  gap: clamp(2rem, 5vw, 4rem);
  align-items: center;
  padding-bottom: clamp(3rem, 6vw, 4.5rem);

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`,zx=m.p`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 1.4rem;
  padding: 0.35rem 0.85rem 0.35rem 0.45rem;
  border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  font-size: 0.85rem;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.88);

  i {
    width: 8px;
    height: 8px;
    margin-left: 0.35rem;
    border-radius: 50%;
    background: #34d399;
    box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.22);
  }
`,Nx=At`
  from { background-size: 0% 0.14em; }
  to { background-size: 100% 0.14em; }
`,Tx=m.h1`
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  letter-spacing: var(--display-tracking);
  font-size: clamp(2.5rem, 5.4vw, 4.3rem);
  line-height: 1.04;
  color: #ffffff;

  em {
    font-style: normal;
    color: var(--accent-bright);
    background-image: linear-gradient(90deg, var(--accent-bright), var(--accent-bright));
    background-repeat: no-repeat;
    background-position: 0 92%;
    background-size: 100% 0.14em;
    animation: ${Nx} 1s cubic-bezier(0.22, 1, 0.36, 1) 0.4s both;
  }
`,Ix=m.p`
  margin-top: 1.5rem;
  max-width: 36rem;
  font-size: clamp(1.06rem, 1.5vw, 1.2rem);
  color: rgba(255, 255, 255, 0.78);
`,qs=m.div`
  margin-top: 2.2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
`,ch=Qe`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 52px;
  padding: 0 1.5rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 1.02rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;

  svg {
    transition: transform 0.2s ease;
  }

  &:hover svg {
    transform: translateX(3px);
  }
`,Hc=m.a`
  ${ch};
  background: #ffffff;
  color: var(--stage);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.4), 0 14px 40px -10px var(--glow-1);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 0 0 1px #ffffff, 0 20px 50px -10px var(--glow-1);
  }
`,Gc=m.a`
  ${ch};
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.28);

  &:hover {
    border-color: #ffffff;
    background: rgba(255, 255, 255, 0.06);
  }
`,Qc=m.p`
  margin-top: 1.1rem;
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.62);
`,Rx=m.div`
  position: relative;
  display: grid;
  justify-items: center;
  perspective: 1400px;

  @media (max-width: 980px) {
    margin-top: 0.5rem;
  }
`,Lx=m.img`
  position: absolute;
  z-index: 0;
  inset: 8% -18% auto auto;
  width: 115%;
  max-width: none;
  border-radius: 14px;
  opacity: 0.32;
  transform: rotateY(-18deg) rotateX(6deg);
  filter: saturate(0.85);
  box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.8);
  pointer-events: none;

  @media (max-width: 980px) {
    display: none;
  }
`,Mx=m.div`
  position: relative;
  z-index: 2;
  width: 100%;
  display: grid;
  justify-items: center;
`,Ox=m.p`
  position: relative;
  z-index: 2;
  margin-top: 1rem;
  font-size: 0.82rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.55);
`,Ax=m.ul`
  list-style: none;
  margin: 0;
  padding: clamp(2.5rem, 5vw, 3.5rem) 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`,Fx=m.li`
  position: relative;
  padding-left: 1.1rem;
  border-left: 2px solid var(--accent-line);
`,Dx=m.p`
  font-family: var(--font-display);
  font-weight: 700;
  font-size: clamp(2.4rem, 4.6vw, 3.4rem);
  line-height: 1;
  letter-spacing: -0.03em;
  color: var(--accent);
  font-variant-numeric: tabular-nums;
`,Ux=m.p`
  margin-top: 0.6rem;
  font-weight: 700;
  color: var(--ink);
`,Bx=m.p`
  margin-top: 0.25rem;
  font-size: 0.93rem;
`,Wx=m.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(2rem, 5vw, 4rem);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,Vx=m.ol`
  list-style: none;
  margin: 0;
  padding: 0;
`,Hx=m.li`
  min-height: 72vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem 0 2rem 1.5rem;
  border-left: 3px solid ${({$active:e})=>e?"var(--accent)":"var(--line-strong)"};
  transition: border-color 0.4s ease;

  &:first-child {
    min-height: 56vh;
    justify-content: flex-start;
  }

  @media (max-width: 900px) {
    min-height: 0;
    padding: 0 0 3rem;
    border-left: 0;

    &:first-child {
      min-height: 0;
    }
  }
`,Gx=m.span`
  display: inline-grid;
  place-items: center;
  width: 2.6rem;
  height: 2.6rem;
  margin-bottom: 1.1rem;
  border-radius: 50%;
  font-weight: 700;
  border: 1.5px solid var(--accent);
  color: ${({$active:e})=>e?"#ffffff":"var(--accent)"};
  background: ${({$active:e})=>e?"var(--accent)":"transparent"};
  transition: background 0.3s ease, color 0.3s ease;
`,Qx=m.div`
  display: none;
  margin-top: 1.5rem;

  @media (max-width: 900px) {
    display: block;
  }
`,Yx=m.div`
  position: sticky;
  top: calc(var(--header-offset) + 2rem);
  align-self: start;
  margin-top: 2rem;

  @media (max-width: 900px) {
    display: none;
  }
`,Kx=m.div`
  display: grid;

  & > * {
    grid-area: 1 / 1;
    transition: opacity 0.5s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }
`,qx=m.div`
  opacity: ${({$active:e})=>e?1:0};
  transform: ${({$active:e})=>e?"none":"translateY(16px) scale(0.98)"};
  pointer-events: ${({$active:e})=>e?"auto":"none"};
`,Xx=m.div`
  display: flex;
  gap: 0.4rem;
  margin-top: 1.1rem;

  span {
    height: 4px;
    flex: 1;
    border-radius: 2px;
    background: var(--line-strong);
    overflow: hidden;
  }

  span[data-on] {
    background: var(--accent);
  }
`,Zx=m.section`
  ${iu};
  padding: clamp(4.5rem, 8vw, 7rem) 0;

  &::after {
    mask-image: radial-gradient(ellipse 60% 70% at 20% 30%, #000 10%, transparent 70%);
  }

  h2,
  h3 {
    color: #ffffff;
  }

  p {
    color: rgba(255, 255, 255, 0.72);
  }
`,Jx=m.p`
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  margin-bottom: 0.9rem;

  && {
    color: var(--accent-bright);
  }
`,ew=m.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`,tw=m.div`
  --mx: 50%;
  --my: 0%;
  position: relative;
  padding: 1.6rem;
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background:
    radial-gradient(320px circle at var(--mx) var(--my), rgba(255, 255, 255, 0.1), transparent 60%),
    rgba(255, 255, 255, 0.035);
  transition: border-color 0.25s ease, transform 0.25s ease;

  &:hover {
    border-color: rgba(255, 255, 255, 0.24);
    transform: translateY(-3px);
  }

  h3 {
    margin-top: 1.1rem;
    font-size: 1.1rem;
    font-weight: 700;
  }

  p {
    margin-top: 0.45rem;
    font-size: 0.96rem;
  }
`,nw=m.span`
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  color: var(--accent-bright);
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.12);
`,rw=m.div`
  --rx: 0deg;
  --ry: 0deg;
  transform: perspective(1100px) rotateX(var(--rx)) rotateY(var(--ry));
  transition: transform 0.25s ease;
  will-change: transform;

  img {
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover img {
    transform: scale(1.03);
  }
`,ow=m.div`
  margin-top: clamp(2.5rem, 5vw, 3.5rem);
  padding: clamp(1.5rem, 4vw, 2.25rem);
  border-radius: 18px;
  border: 1px solid var(--line-strong);
  background: var(--bg-card);
  box-shadow: var(--shadow-shot);
`,iw=m.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  margin-bottom: 1.75rem;

  h3 {
    font-size: 1.15rem;
    font-weight: 700;
  }

  p {
    font-size: 0.88rem;
    color: var(--text-muted);
  }
`,lw=m.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;

  @media (max-width: 560px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    row-gap: 1.75rem;
  }
`,sw=m.p`
  margin-top: 1.5rem;
  font-size: 0.9rem;
  color: var(--text-muted);
`,aw=m.section`
  ${iu};
  padding: clamp(5rem, 10vw, 8rem) 0;
  text-align: center;

  &::after {
    mask-image: radial-gradient(ellipse 60% 70% at 50% 50%, #000 10%, transparent 70%);
  }

  h2 {
    color: #ffffff;
    font-size: clamp(2.2rem, 4.6vw, 3.4rem);
    line-height: 1.08;
  }

  p {
    color: rgba(255, 255, 255, 0.75);
    margin-left: auto;
    margin-right: auto;
  }
`,uw=m.div`
  max-width: 46rem;
  margin: 0 auto;

  ${qs} {
    justify-content: center;
  }
`,cw=m.main`
  overflow-x: clip;
`,Xe=m.div`
  width: min(var(--measure), 100%);
  margin: 0 auto;
  padding: 0 1.25rem;
`,dn=m.section`
  padding: clamp(4rem, 8vw, 6.5rem) 0;
  ${({$band:e})=>e&&Qe`
      background: var(--bg-band);
      border-top: 1px solid var(--line);
      border-bottom: 1px solid var(--line);
    `}
`,dh=m.div`
  max-width: 44rem;
  margin-bottom: clamp(2rem, 4vw, 3rem);
`,fh=m.p`
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.07em;
  text-transform: uppercase;
  color: var(--accent);
  margin-bottom: 0.9rem;
`,Ln=m.h2`
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  letter-spacing: var(--display-tracking);
  font-size: clamp(1.9rem, 3.6vw, 2.75rem);
  line-height: 1.15;
`,Mn=m.p`
  margin-top: 1rem;
  font-size: 1.1rem;
  max-width: 40rem;
`,lu=Qe`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  min-height: 48px;
  padding: 0 1.3rem;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: 1rem;
  transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
`;m.a`
  ${lu};
  background: var(--accent);
  color: #ffffff;

  &:hover {
    background: var(--accent-strong);
  }
`;const Yc=m.a`
  ${lu};
  background: var(--bg-card);
  color: var(--ink);
  border: 1px solid var(--line-strong);

  &:hover {
    border-color: var(--ink);
  }
`,Pr=m.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-weight: 600;
  color: var(--accent);

  &:hover {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;m.section`
  padding: clamp(2.5rem, 5vw, 4rem) 0 clamp(3rem, 6vw, 4.5rem);
`;m.div`
  display: grid;
  grid-template-columns: minmax(0, 6fr) minmax(0, 5fr);
  gap: clamp(2rem, 5vw, 4.5rem);
  align-items: center;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;m.div`
  max-width: 40rem;
`;m.h1`
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  letter-spacing: var(--display-tracking);
  font-size: clamp(2.3rem, 4.4vw, 3.5rem);
  line-height: 1.1;
`;m.p`
  margin-top: 1.4rem;
  font-size: clamp(1.08rem, 1.6vw, 1.22rem);
  max-width: 42rem;
`;m.div`
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;m.p`
  margin-top: 1rem;
  font-size: 0.93rem;
  color: var(--text-muted);
`;const dw=m.figure`
  margin: 0;
`,fw=m.div`
  border-radius: var(--radius-lg);
  border: 1px solid var(--line-strong);
  background: var(--bg-card);
  box-shadow: var(--shadow-shot);
  overflow: hidden;
`,pw=m.div`
  display: flex;
  align-items: center;
  gap: 0.6rem;
  height: 34px;
  padding: 0 0.85rem;
  border-bottom: 1px solid var(--line);
  background: #f7f6f3;
  font-size: 0.78rem;
  color: var(--text-muted);

  span {
    padding: 0.12rem 0.6rem;
    border-radius: 999px;
    background: #ffffff;
    border: 1px solid var(--line);
  }
`,hw=m.img`
  display: block;
  width: 100%;
  height: auto;
  object-fit: cover;
  object-position: top left;
`,mw=m.figcaption`
  margin-top: 0.8rem;
  font-size: 0.88rem;
  color: var(--text-muted);
`;m.div`
  @media (max-width: 980px) {
    max-width: 34rem;
  }
`;m.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 520px) {
    grid-template-columns: 1fr;
  }
`;m.li`
  padding: 1.5rem 1.25rem 1.5rem 0;

  & + & {
    padding-left: 1.25rem;
    border-left: 1px solid var(--line);
  }

  @media (max-width: 900px) {
    &:nth-child(odd) {
      padding-left: 0;
      border-left: 0;
    }
    &:nth-child(n + 3) {
      border-top: 1px solid var(--line);
    }
  }

  @media (max-width: 520px) {
    && {
      padding-left: 0;
      border-left: 0;
    }
    & + & {
      border-top: 1px solid var(--line);
    }
  }
`;m.p`
  color: var(--ink);
  font-size: 1.02rem;
  font-weight: 700;
`;m.p`
  margin-top: 0.35rem;
  font-size: 0.95rem;
`;m.ol`
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: clamp(3rem, 7vw, 5.5rem);
`;m.li`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(1.75rem, 4vw, 3.5rem);
  align-items: center;

  ${({$flip:e})=>e&&Qe`
      grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
      & > :first-child {
        order: 2;
      }
    `}

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
    & > :first-child {
      order: 0;
    }
  }
`;m.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: 1px solid var(--accent-line);
  background: var(--accent-tint);
  color: var(--accent);
  font-weight: 700;
  font-size: 0.92rem;
  margin-bottom: 1rem;
`;const gw=m.h3`
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  letter-spacing: var(--display-tracking);
  font-size: clamp(1.4rem, 2.4vw, 1.8rem);
  line-height: 1.2;
`,yw=m.p`
  margin-top: 0.85rem;
`,vw=m.ul`
  list-style: none;
  margin: 1.1rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
`,xw=m.li`
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  color: var(--text-secondary);
  font-size: 0.98rem;

  svg {
    flex-shrink: 0;
    margin-top: 0.22rem;
    color: var(--accent);
  }
`,ww=m.div`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: clamp(1.5rem, 4vw, 3rem);
  align-items: start;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,kw=m.div`
  display: grid;
  gap: 0.25rem;

  @media (max-width: 900px) {
    display: flex;
    overflow-x: auto;
    gap: 0.5rem;
    padding-bottom: 0.25rem;
  }
`,Sw=m.button`
  text-align: left;
  border: 0;
  border-left: 3px solid ${({$active:e})=>e?"var(--accent)":"var(--line)"};
  background: ${({$active:e})=>e?"var(--bg-card)":"transparent"};
  padding: 0.9rem 1rem;
  cursor: pointer;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  color: ${({$active:e})=>e?"var(--ink)":"var(--text-secondary)"};
  font-size: 1rem;
  font-weight: ${({$active:e})=>e?700:500};

  &:hover {
    color: var(--ink);
  }

  @media (max-width: 900px) {
    flex-shrink: 0;
    border-left: 0;
    border-bottom: 3px solid ${({$active:e})=>e?"var(--accent)":"var(--line)"};
    border-radius: var(--radius-sm) var(--radius-sm) 0 0;
    white-space: nowrap;
  }
`,Cw=m.div`
  display: grid;
  gap: 1.25rem;
`,jw=m.div`
  display: grid;
  gap: 0.6rem;
`,Ew=m.h3`
  font-size: 1.25rem;
  font-weight: 700;
`,bw=m.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1rem, 2.5vw, 1.75rem);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;m.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0 clamp(2rem, 5vw, 4rem);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;m.div`
  padding: 1.4rem 0;
  border-top: 1px solid var(--line-strong);
`;m.h3`
  font-size: 1.08rem;
  font-weight: 700;
`;m.p`
  margin-top: 0.4rem;
`;const Pw=m.div`
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-lg);
  background: var(--bg-card);
  padding: clamp(1.5rem, 4vw, 2.5rem);
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: clamp(1.5rem, 4vw, 3rem);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`,_w=m.ul`
  margin: 0;
  padding: 0 0 0 1.1rem;
  display: grid;
  gap: 0.85rem;

  li {
    color: var(--text-secondary);
    padding-left: 0.25rem;
  }

  li::marker {
    color: var(--accent);
  }
`,$w=m.div`
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: clamp(1.75rem, 4vw, 3.5rem);
  align-items: center;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`,zw=m.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`,Nw=m.a`
  display: grid;
  gap: 0.6rem;
  align-content: start;
  padding: 1.5rem;
  border: 1px solid var(--line-strong);
  border-radius: var(--radius-md);
  background: var(--bg-card);
  transition: border-color 0.15s ease;

  &:hover {
    border-color: var(--accent);
  }

  &:hover h3 {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,Tw=m.h3`
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  font-size: 1.2rem;
  line-height: 1.3;
`,Iw=m.p`
  font-size: 0.95rem;
`,Rw=m.span`
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent);
`,Lw=m.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
`,Kc=m.div`
  display: inline-flex;
  padding: 0.25rem;
  border-radius: var(--radius-sm);
  border: 1px solid var(--line-strong);
  background: var(--bg-card);
`,Wl=m.button`
  border: 0;
  border-radius: 4px;
  padding: 0.5rem 0.95rem;
  background: transparent;
  color: var(--text-secondary);
  font-weight: 600;
  font-size: 0.93rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;

  &.active {
    background: var(--ink);
    color: #ffffff;
  }
`,Mw=m.span`
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--ok);

  .active > & {
    color: #b8f0d2;
  }
`,Ow=m.div`
  margin-top: 2rem;
  padding: 1.4rem 1.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--line);
  background: var(--bg-card);
`,Aw=m.h3`
  font-size: 1rem;
  font-weight: 700;
`,Fw=m.ul`
  list-style: none;
  margin: 0.9rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.55rem 2rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`,ph=m.div`
  margin-top: 1.5rem;
  padding: 1.25rem 1.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--accent-line);
  background: var(--accent-tint);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`,Dw=m.div`
  display: grid;
  gap: 0.25rem;
`,Uw=m.h3`
  font-size: 1.1rem;
  font-weight: 700;
`,Bw=m.p`
  font-size: 0.95rem;
`,Ww=m.div`
  margin-top: 1.5rem;
  display: grid;
  grid-template-columns: repeat(${e=>Math.min(Math.max(e.$count||3,1),4)}, minmax(0, 1fr));
  gap: 1.25rem;
  align-items: stretch;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
  }
`,Vw=m.article`
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 1.6rem 1.4rem;
  border-radius: var(--radius-md);
  background: var(--bg-card);
  border: ${e=>e.featured?"2px solid var(--accent)":"1px solid var(--line-strong)"};
  opacity: ${e=>e.muted?.6:1};
`,qc=m.span`
  align-self: flex-start;
  margin-bottom: 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  background: var(--accent-tint);
  color: var(--accent);
  font-size: 0.78rem;
  font-weight: 700;
`,Hw=m.h3`
  font-size: 1.25rem;
  font-weight: 700;
`,Gw=m.p`
  margin-top: 0.25rem;
  font-size: 0.88rem;
  color: var(--text-muted);
`,Qw=m.div`
  margin-top: 0.9rem;
  display: flex;
  align-items: baseline;
  gap: 0.25rem;
`,Xc=m.span`
  font-size: 2.4rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ink);
`,Yw=m.span`
  color: var(--text-muted);
`,Kw=m.p`
  margin-top: 0.2rem;
  font-size: 0.88rem;
  color: var(--text-muted);
`,qw=m.span`
  color: var(--ok);
  font-weight: 600;
`,Xw=m.p`
  margin-top: 0.8rem;
  font-size: 0.96rem;
`,Zc=m.a`
  ${lu};
  margin-top: 1.25rem;
  width: 100%;
  background: ${e=>e.muted?"var(--bg-band)":"var(--accent)"};
  color: ${e=>e.muted?"var(--text-muted)":"#ffffff"};
  cursor: ${e=>e.muted?"not-allowed":"pointer"};

  &:hover {
    background: ${e=>e.muted?"var(--bg-band)":"var(--accent-strong)"};
  }

  ${ph} & {
    width: auto;
    margin-top: 0;
  }
`,Zw=m.ul`
  list-style: none;
  margin: 1.4rem 0 0;
  padding: 1.2rem 0 0;
  border-top: 1px solid var(--line);
  display: grid;
  gap: 0.6rem;
`,hh=Qe`
  display: flex;
  gap: 0.55rem;
  align-items: flex-start;
  font-size: 0.95rem;
  color: var(--text-secondary);

  svg {
    flex-shrink: 0;
    margin-top: 0.2rem;
    color: var(--ok);
  }

  strong {
    color: var(--ink);
  }
`,Jw=m.li`
  ${hh};
`,Jc=m.li`
  ${hh};
`,ek=m.p`
  margin-top: 1.1rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--ink);
`,tk=m.ul`
  list-style: none;
  margin: 0.6rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.55rem;
`,nk=m.p`
  margin-top: 1.25rem;
  font-size: 0.92rem;
  color: var(--text-muted);
  max-width: 48rem;
`,rk=m.details`
  margin-top: 1.5rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--line-strong);
  background: var(--bg-card);

  &[open] summary svg {
    transform: rotate(45deg);
  }
`,ok=m.summary`
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  cursor: pointer;
  font-weight: 700;

  &::-webkit-details-marker {
    display: none;
  }

  svg {
    transition: transform 0.15s ease;
  }
`,ik=m.div`
  overflow-x: auto;
  padding: 0 1.25rem 1.25rem;
`,lk=m.table`
  width: 100%;
  min-width: 34rem;
  border-collapse: collapse;
  font-size: 0.93rem;

  th,
  td {
    padding: 0.7rem 0.6rem;
    border-bottom: 1px solid var(--line);
    text-align: left;
    vertical-align: middle;
  }

  thead th {
    font-weight: 700;
    color: var(--ink);
  }

  tbody th {
    font-weight: 500;
    color: var(--text-secondary);
  }

  td {
    color: var(--ink);
  }

  td svg {
    color: var(--ok);
  }
`,Vl=m.span`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,sk=m.div`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: clamp(1.5rem, 4vw, 3rem);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`,ak=m.div`
  border-top: 1px solid var(--line-strong);
`,uk=m.details`
  border-bottom: 1px solid var(--line-strong);

  &[open] summary svg {
    transform: rotate(45deg);
  }
`,ck=m.summary`
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.15rem 0;
  cursor: pointer;
  font-weight: 600;
  font-size: 1.05rem;
  color: var(--ink);

  &::-webkit-details-marker {
    display: none;
  }

  svg {
    flex-shrink: 0;
    color: var(--text-muted);
    transition: transform 0.15s ease;
  }
`,dk=m.p`
  padding: 0 2.5rem 1.25rem 0;

  a {
    color: var(--accent);
    text-decoration: underline;
  }
`;m.section`
  padding: clamp(4rem, 8vw, 6rem) 0;
  background: var(--ink);

  h2 {
    color: #ffffff;
  }

  p {
    color: rgba(255, 255, 255, 0.78);
  }
`;m.div`
  max-width: 44rem;
`;m.div`
  margin-top: 2rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  ${Yc} {
    background: transparent;
    color: #ffffff;
    border-color: rgba(255, 255, 255, 0.4);
  }

  ${Yc}:hover {
    border-color: #ffffff;
  }
`;const _r=({shot:e,priority:t=!1})=>{const n=e.width||1440,r=e.width?Math.round(e.width/1.6):760;return u.jsxs(dw,{children:[u.jsxs(fw,{children:[e.bar&&u.jsx(pw,{"aria-hidden":"true",children:u.jsx("span",{children:e.bar})}),u.jsx(hw,{src:`/img/product/${e.src}.webp`,srcSet:`/img/product/${e.src}-760.webp ${r}w, /img/product/${e.src}.webp ${n}w`,sizes:t?"(max-width: 980px) 100vw, 520px":"(max-width: 860px) 100vw, 760px",width:e.width||1440,height:e.height||900,alt:e.alt,loading:t?"eager":"lazy",decoding:"async",...t?{fetchpriority:"high"}:{}})]}),e.caption&&u.jsx(mw,{children:e.caption})]})},Hl=({items:e})=>e&&e.length>0?u.jsx(vw,{children:e.map(t=>u.jsxs(xw,{children:[u.jsx(ru,{size:17,"aria-hidden":"true"}),u.jsx("span",{children:t})]},t))}):null,$r=({eyebrow:e,title:t,lead:n,id:r})=>u.jsxs(dh,{"data-reveal":!0,children:[e&&u.jsx(fh,{children:e}),u.jsx(Ln,{id:r,children:t}),n&&u.jsx(Mn,{children:n})]}),fk={book:Yv,shield:x1,history:o1,lock:c1,users:j1,cpu:Zv,sparkles:sh,inbox:l1,check:e1,person:S1,search:m1,gauge:n1},ed=({name:e,size:t=20})=>{const n=e?fk[e]:void 0;return n?u.jsx(n,{size:t,"aria-hidden":"true"}):null},pk=({text:e,highlight:t})=>{const n=t?e.indexOf(t):-1;return!t||n<0?u.jsx(u.Fragment,{children:e}):u.jsxs(u.Fragment,{children:[e.slice(0,n),u.jsx("em",{children:t}),e.slice(n+t.length)]})},hk=e=>{const t=e.currentTarget.getBoundingClientRect(),n=(e.clientX-t.left)/t.width-.5,r=(e.clientY-t.top)/t.height-.5;e.currentTarget.style.setProperty("--ry",`${(n*6).toFixed(2)}deg`),e.currentTarget.style.setProperty("--rx",`${(-r*6).toFixed(2)}deg`)},mk=e=>{e.currentTarget.style.setProperty("--ry","0deg"),e.currentTarget.style.setProperty("--rx","0deg")},td=[{top:"-11%",right:"-6%",animationDelay:"0.9s, 1.5s"},{top:"30%",left:"-20%",animationDelay:"1.4s, 2.2s"},{bottom:"-4%",right:"-14%",animationDelay:"1.9s, 2.9s"}],ui=V.appUrls?.base||"https://app.divvylore.com",bt=V.product,nd=ui.replace(/\/$/,""),gk=V.pricing?.liveHosts||[],zr="/register",Ho=e=>new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:e%1===0?0:2}).format(e),st=(e="",t)=>e.replace(/\{(\w+)\}/g,(n,r)=>t[r]??""),rd=(e,t)=>typeof t!="number"?null:t<=0?e.unlimited||null:t===1&&e.one?e.one:st(e.text,{n:t.toLocaleString("en-US")}),yk=e=>{const t=/\d[\d,.]*/.exec(e);return t?u.jsxs(u.Fragment,{children:[e.slice(0,t.index),u.jsx("strong",{children:t[0]}),e.slice(t.index+t[0].length)]}):e},Rn=e=>{const t=Number(e);return Number.isFinite(t)?t:0},vk=e=>(Array.isArray(e?.pricing?.plans)?e.pricing.plans:[]).map((n,r)=>{const o=Number(String(n.price||"").replace(/[^\d.]/g,"")),i=Number.isFinite(o)?o:0;return{id:n.planCode||`${n.name}-${r}`,name:n.name,description:n.description,code:n.planCode,monthlyPrice:i,yearlyPrice:i>0?Math.round(i*10):0,monthlyCredits:0,yearlyCredits:0,yearlyBonusCredits:0,features:(n.features||[]).map((l,s)=>({name:l,isIncluded:!0,displayOrder:s})),buttonText:n.ctaLabel,isPopular:!!n.highlighted,isActive:!0,isVisible:!0,displayOrder:r,isCustomPricing:String(n.price||"").toLowerCase().includes("custom")}}),od=()=>{const e=V,[t,n]=E.useState("monthly"),r=E.useMemo(()=>vk(e),[e]),[o,i]=E.useState(r),[l,s]=E.useState(!1),[a,c]=E.useState(e.pricing?.includes||[]),[f,p]=E.useState({}),[y,S]=E.useState({});E.useEffect(()=>{const v=typeof window<"u"?window.location.hostname:"";if(!gk.includes(v))return;const T=new AbortController,D=async()=>{try{const xe=new URLSearchParams({product:bt}).toString(),ue=await fetch(`${nd}/account/tenant/plans?${xe}`,{method:"GET",headers:{Accept:"application/json"},signal:T.signal});if(!ue.ok)throw new Error(`Pricing API returned ${ue.status}`);const vt=await ue.json();if(!Array.isArray(vt))throw new Error("Pricing API response is not a plan list");const Ce=vt.map(Ne=>({...Ne,monthlyPrice:Rn(Ne.monthlyPrice),yearlyPrice:Rn(Ne.yearlyPrice),monthlyCredits:Rn(Ne.monthlyCredits),yearlyCredits:Rn(Ne.yearlyCredits),yearlyBonusCredits:Rn(Ne.yearlyBonusCredits??0),displayOrder:Rn(Ne.displayOrder??999),features:Array.isArray(Ne.features)?Ne.features:[]})).sort((Ne,yr)=>(Ne.displayOrder??999)-(yr.displayOrder??999));Ce.length>0&&(i(Ce),s(!0))}catch{}},H=async()=>{try{const xe=await fetch(`${nd}/account/tenant/products`,{method:"GET",headers:{Accept:"application/json"},signal:T.signal});if(!xe.ok)throw new Error(`Products API returned ${xe.status}`);const ue=await xe.json();if(!Array.isArray(ue))throw new Error("Products API response is not a product list");p(Object.fromEntries(ue.map(Ce=>[Ce.key,Ce.name||Ce.key]))),S(Object.fromEntries(ue.flatMap(Ce=>(Ce.limits||[]).map(Ne=>[Ne,Ce.key]))));const vt=ue.find(Ce=>Ce.key===bt)?.highlights||[];vt.length>0&&c(vt)}catch{}};return D(),H(),()=>T.abort()},[]);const x=E.useMemo(()=>o.filter(v=>v.name),[o]),w=v=>!!v.isTrial&&v.trialConvertsToPaid!==!1,j=E.useMemo(()=>{const v=H=>H.products?.length?H.products:[bt],T=H=>Array.from(new Set(v(H))).sort().join("+");return Array.from(new Set(x.filter(H=>!H.isTrial).map(T))).sort((H,xe)=>+(xe===bt)-+(H===bt)||H.split("+").length-xe.split("+").length||H.localeCompare(xe)).map(H=>{const xe=H.split("+");return{key:H,parts:xe,plans:x.filter(ue=>!w(ue)&&T(ue)===H),trial:x.find(ue=>w(ue)&&T(ue)===H)||x.find(ue=>w(ue)&&xe.every(vt=>v(ue).includes(vt)))}})},[x]),[h,d]=E.useState(""),g=j.find(v=>v.key===h)||j[0],k=g?.plans||x.filter(v=>!w(v)),C=g?g.trial:x.find(w),$=(()=>{if(!C)return[];const v=e.pricing?.trial||{},T=[];if(C.monthlyCredits>0&&T.push(st(v.credits,{credits:C.monthlyCredits.toLocaleString()})),!C.trialRequiresPaymentMethod)T.push(v.noCard);else{const D=o.find(H=>H.id===C.trialConversionPlanId);T.push(D&&!D.isCustomPricing?st(v.cardThenPlan,{plan:D.name,price:Ho(D.monthlyPrice),cycle:"/month"}):v.card)}return T.filter(Boolean)})(),P=j.length>1&&j.every(v=>v.parts.every(T=>f[T])),b=e.pricing||{},B=v=>v.products?.length?v.products:[bt],L=(v,T)=>!y[T]||B(v).includes(y[T]),Q=v=>v.monthlyPrice>0&&v.yearlyPrice>0?Math.round((1-v.yearlyPrice/(v.monthlyPrice*12))*100):0,_e=Math.max(0,...k.map(Q)),ee=v=>{const T=b.credits||{};if(t==="monthly")return v.monthlyCredits>0?st(T.monthly,{n:v.monthlyCredits.toLocaleString("en-US")}):null;const D=v.yearlyBonusCredits||0,H=v.yearlyCredits+D;return H<=0?null:D>0?st(T.yearlyBonus,{n:H.toLocaleString("en-US"),bonus:D.toLocaleString("en-US")}):st(T.yearly,{n:H.toLocaleString("en-US")})},Me=v=>(v.features||[]).filter(T=>T.isIncluded&&T.category!=="limits").sort((T,D)=>(T.displayOrder??999)-(D.displayOrder??999)),gt=(b.compare?.rows||[]).filter(v=>k.some(T=>L(T,v.field)&&T[v.field]!==void 0)),yt=l&&k.length>1&&gt.length>0,it=typeof window<"u"?window.location.hostname:e.brand?.domain||"",z=(v,T)=>{const D=new URLSearchParams({source:it,product:bt,...T||{}}).toString();return`${ui}${v}?${D}`};E1();const[I,R]=Po({rootMargin:"0px 0px -40% 0px"}),F=e.steps?.items||[],[O,le]=E.useState(0),K=E.useRef([]);E.useEffect(()=>{if(typeof IntersectionObserver>"u")return;const v=new IntersectionObserver(T=>{T.forEach(D=>{D.isIntersecting&&le(Number(D.target.dataset.step))})},{rootMargin:"-45% 0px -45% 0px"});return K.current.forEach(T=>T&&v.observe(T)),()=>v.disconnect()},[F.length]);const q=e.tour?.items||[],[$e,Oe]=E.useState(q[0]?.id||""),ze=q.find(v=>v.id===$e)||q[0],jt=C?[st(e.pricing?.trial?.title,{days:String(C.trialDurationDays||0)}),...$].join(" · "):e.hero?.note;return u.jsxs(cw,{children:[u.jsx(_x,{id:"top",ref:I,children:u.jsxs(Xe,{children:[u.jsxs($x,{children:[u.jsxs("div",{children:[e.hero?.eyebrow&&u.jsxs(zx,{children:[u.jsx("i",{"aria-hidden":"true"}),e.hero.eyebrow]}),u.jsx(Tx,{children:u.jsx(pk,{text:e.hero?.title||"",highlight:e.hero?.highlight})}),u.jsx(Ix,{children:e.hero?.description}),u.jsxs(qs,{children:[u.jsxs(Hc,{href:z(zr,{placement:"hero"}),children:[e.hero?.primaryCta?.label,u.jsx(Ut,{size:18,"aria-hidden":"true"})]}),u.jsx(Gc,{href:e.hero?.secondaryCta?.url||"#pricing",children:e.hero?.secondaryCta?.label})]}),jt&&u.jsx(Qc,{children:jt})]}),u.jsxs(Rx,{children:[e.hero?.shot&&u.jsx(Lx,{src:`/img/product/${e.hero.shot.src}-760.webp`,alt:"",width:e.hero.shot.width?Math.round(e.hero.shot.width/1.6):760,height:e.hero.shot.height?Math.round(e.hero.shot.height/1.6):475,decoding:"async"}),u.jsxs(Mx,{children:[e.hero?.demo?.kind==="chat"&&u.jsx(N1,{demo:e.hero.demo}),e.hero?.demo?.kind==="editor"&&u.jsx(V1,{demo:e.hero.demo}),(e.hero?.chips||[]).slice(0,td.length).map((v,T)=>u.jsx(Sx,{icon:u.jsx(ed,{name:v.icon,size:14}),style:td[T],children:v.text},v.text))]}),e.hero?.demo?.caption&&u.jsx(Ox,{children:e.hero.demo.caption})]})]}),e.marquee&&u.jsx(mx,{label:e.marquee.label,items:e.marquee.items})]})}),(e.facts||[]).length>0&&u.jsx(Xe,{children:u.jsx(Ax,{children:e.facts.map(v=>u.jsxs(Fx,{"data-reveal":!0,children:[v.value&&u.jsx(Dx,{children:u.jsx(uh,{value:v.value})}),u.jsx(Ux,{children:v.title}),u.jsx(Bx,{children:v.text})]},v.title))})}),F.length>0&&u.jsx(dn,{id:e.steps.id,$band:!0,"aria-labelledby":"steps-title",children:u.jsxs(Xe,{children:[u.jsx($r,{eyebrow:e.steps.eyebrow,title:e.steps.title,lead:e.steps.lead,id:"steps-title"}),u.jsxs(Wx,{children:[u.jsx(Vx,{children:F.map((v,T)=>u.jsxs(Hx,{"data-step":T,ref:D=>{K.current[T]=D},$active:T===O,children:[u.jsx(Gx,{"aria-hidden":"true",$active:T<=O,children:T+1}),u.jsx(gw,{children:v.title}),u.jsx(yw,{children:v.text}),u.jsx(Hl,{items:v.points}),v.link&&u.jsx("p",{style:{marginTop:"1.2rem"},children:u.jsxs(Pr,{href:v.link.url,children:[v.link.label,u.jsx(Ut,{size:16,"aria-hidden":"true"})]})}),u.jsx(Qx,{children:u.jsx(_r,{shot:v.shot})})]},v.title))}),u.jsxs(Yx,{"aria-hidden":"true",children:[u.jsx(Kx,{children:F.map((v,T)=>u.jsx(qx,{$active:T===O,children:u.jsx(_r,{shot:{...v.shot,alt:""}})},v.title))}),u.jsx(Xx,{children:F.map((v,T)=>u.jsx("span",{...T<=O?{"data-on":""}:{}},v.title))})]})]})]})}),e.gallery&&u.jsx(dn,{id:e.gallery.id,"aria-labelledby":"gallery-title",children:u.jsxs(Xe,{children:[u.jsx($r,{eyebrow:e.gallery.eyebrow,title:e.gallery.title,lead:e.gallery.lead,id:"gallery-title"}),u.jsx(bw,{children:e.gallery.items.map(v=>u.jsx(rw,{"data-reveal":!0,onPointerMove:hk,onPointerLeave:mk,children:u.jsx(_r,{shot:v})},v.src))}),e.gallery.link&&u.jsx("p",{style:{marginTop:"1.75rem"},children:u.jsxs(Pr,{href:e.gallery.link.url,children:[e.gallery.link.label,u.jsx(Ut,{size:16,"aria-hidden":"true"})]})})]})}),ze&&u.jsx(dn,{id:e.tour.id,"aria-labelledby":"tour-title",children:u.jsxs(Xe,{children:[u.jsx($r,{eyebrow:e.tour.eyebrow,title:e.tour.title,lead:e.tour.lead,id:"tour-title"}),u.jsxs(ww,{"data-reveal":!0,children:[u.jsx(kw,{role:"tablist","aria-label":e.tour.title,children:q.map(v=>u.jsx(Sw,{type:"button",role:"tab",id:`tab-${v.id}`,"aria-selected":v.id===ze.id,"aria-controls":"tour-panel",$active:v.id===ze.id,onClick:()=>Oe(v.id),children:v.label},v.id))}),u.jsxs(Cw,{role:"tabpanel",id:"tour-panel","aria-labelledby":`tab-${ze.id}`,children:[u.jsxs(jw,{children:[u.jsx(Ew,{children:ze.title}),u.jsx("p",{children:ze.text}),u.jsx(Hl,{items:ze.points}),ze.link&&u.jsx("p",{style:{marginTop:"0.6rem"},children:u.jsxs(Pr,{href:ze.link.url,children:[ze.link.label,u.jsx(Ut,{size:16,"aria-hidden":"true"})]})})]}),u.jsx(_r,{shot:ze.shot})]})]})]})}),e.proof&&u.jsx(dn,{"aria-labelledby":"proof-title",children:u.jsxs(Xe,{children:[u.jsxs($w,{"data-reveal":!0,children:[u.jsxs("div",{children:[u.jsx(fh,{children:e.proof.eyebrow}),u.jsx(Ln,{id:"proof-title",children:e.proof.title}),u.jsx(Mn,{children:e.proof.text}),u.jsx(Hl,{items:e.proof.points}),e.proof.link&&u.jsx("p",{style:{marginTop:"1.4rem"},children:u.jsxs(Pr,{href:e.proof.link.url,children:[e.proof.link.label,u.jsx(Ut,{size:16,"aria-hidden":"true"})]})})]}),u.jsx(_r,{shot:e.proof.shot})]}),e.proof.scores&&u.jsxs(ow,{"data-reveal":!0,children:[u.jsxs(iw,{children:[u.jsx("h3",{children:e.proof.scores.title}),u.jsx("p",{children:e.proof.scores.measured})]}),u.jsx(lw,{children:e.proof.scores.items.map(v=>u.jsx(cx,{value:v.value,label:v.label},v.label))}),e.proof.scores.note&&u.jsx(sw,{children:e.proof.scores.note})]})]})}),e.control&&u.jsx(Zx,{id:e.control.id,"aria-labelledby":"control-title",children:u.jsxs(Xe,{children:[u.jsxs(dh,{"data-reveal":!0,children:[e.control.eyebrow&&u.jsx(Jx,{children:e.control.eyebrow}),u.jsx(Ln,{id:"control-title",children:e.control.title}),e.control.lead&&u.jsx(Mn,{children:e.control.lead})]}),u.jsx(ew,{children:e.control.items.map(v=>u.jsxs(tw,{"data-reveal":!0,onPointerMove:b1,children:[u.jsx(nw,{children:u.jsx(ed,{name:v.icon,size:22})}),u.jsx("h3",{children:v.title}),u.jsx("p",{children:v.text})]},v.title))})]})}),e.goodToKnow&&u.jsx(Xe,{children:u.jsxs(Pw,{"aria-labelledby":"good-to-know-title","data-reveal":!0,style:{marginTop:e.control?"clamp(4rem, 8vw, 6rem)":0},children:[u.jsxs("div",{children:[u.jsx(Ln,{id:"good-to-know-title",style:{fontSize:"clamp(1.5rem, 2.6vw, 2rem)"},children:e.goodToKnow.title}),u.jsx(Mn,{style:{fontSize:"1rem"},children:e.goodToKnow.lead})]}),u.jsx(_w,{children:e.goodToKnow.items.map(v=>u.jsx("li",{children:v},v))})]})}),u.jsx(dn,{id:"pricing",$band:!0,"aria-labelledby":"pricing-title",children:u.jsxs(Xe,{children:[u.jsx($r,{eyebrow:e.pricing?.eyebrow,title:e.pricing?.title,lead:e.pricing?.subtitle,id:"pricing-title"}),a.length>0&&u.jsxs(Ow,{"aria-label":e.pricing?.includesTitle,children:[u.jsx(Aw,{children:e.pricing?.includesTitle}),u.jsx(Fw,{children:a.map(v=>u.jsxs(Jc,{children:[u.jsx(Bl,{size:16,color:"#2dd4bf","aria-hidden":"true"}),u.jsx("span",{children:v})]},v))})]}),u.jsxs(Lw,{children:[P&&u.jsx(Kc,{role:"group","aria-label":e.pricing?.viewsLabel,children:j.map(v=>u.jsx(Wl,{type:"button",className:v.key===g?.key?"active":"","aria-pressed":v.key===g?.key,onClick:()=>d(v.key),children:[...v.parts].sort((T,D)=>Object.keys(f).indexOf(T)-Object.keys(f).indexOf(D)).map(T=>f[T]).join(" + ")},v.key))}),u.jsxs(Kc,{role:"group","aria-label":"Billing cycle",children:[u.jsx(Wl,{type:"button",className:t==="monthly"?"active":"","aria-pressed":t==="monthly",onClick:()=>n("monthly"),children:"Monthly"}),u.jsxs(Wl,{type:"button",className:t==="yearly"?"active":"","aria-pressed":t==="yearly",onClick:()=>n("yearly"),children:["Yearly",_e>0&&u.jsx(Mw,{children:st(k.every(v=>Q(v)===_e)?b.save:b.saveUpTo,{percent:String(_e)})})]})]})]}),C&&u.jsxs(ph,{"aria-label":C.name,children:[u.jsxs(Dw,{children:[u.jsx(Uw,{children:(e.pricing?.trial?.title||"").replace("{days}",String(C.trialDurationDays||0))}),u.jsx(Bw,{children:$.join(" · ")})]}),u.jsx(Zc,{href:`${ui}${zr}?${new URLSearchParams({source:it,product:bt,placement:"pricing",plan:C.code||C.id}).toString()}`,target:"_blank",rel:"noreferrer",children:C.buttonText||e.pricing?.trial?.cta})]}),u.jsx(Ww,{$count:k.length,children:k.map((v,T)=>{const D=v.isActive===!1||v.isVisible===!1,H=t==="yearly"&&v.yearlyPrice>0,xe=H?Math.round(v.yearlyPrice/12*100)/100:v.monthlyPrice,ue=H?Math.round((v.monthlyPrice*12-v.yearlyPrice)*100)/100:0,vt=[ee(v),...(b.keyRows||[]).filter(se=>L(v,se.field)).map(se=>rd(se,v[se.field]))].filter(se=>!!se),Ce=T>0?k[T-1]:null,Ne=new Set(Ce?Me(Ce).map(se=>se.name):[]),yr=Me(v).filter(se=>!Ne.has(se.name)),gh=new URLSearchParams({source:it,product:bt,placement:"pricing",plan:v.code||v.id,billing:t}).toString();return u.jsxs(Vw,{featured:!!v.isPopular,muted:D,children:[!D&&(v.badgeText||v.isPopular&&e.pricing?.popularLabel)&&u.jsx(qc,{children:v.badgeText||e.pricing?.popularLabel}),D&&u.jsx(qc,{children:"Unavailable"}),u.jsx(Hw,{children:v.name}),(v.products?.length||0)>1&&u.jsxs(Gw,{children:["Includes"," ",v.products.map(se=>f[se]||se).join(" + ")]}),u.jsx(Qw,{children:v.isCustomPricing?u.jsx(Xc,{children:"Custom"}):u.jsxs(u.Fragment,{children:[u.jsx(Xc,{children:Ho(xe)}),u.jsx(Yw,{children:b.perMonth})]})}),H&&!v.isCustomPricing&&u.jsxs(Kw,{children:[st(b.billedYearly,{total:Ho(v.yearlyPrice)}),ue>0&&u.jsxs(u.Fragment,{children:[" · ",u.jsx(qw,{children:st(b.saveAmount,{amount:Ho(ue)})})]})]}),u.jsx(Xw,{children:v.description}),u.jsx(Zc,{href:D?void 0:`${ui}${zr}?${gh}`,muted:D,"aria-disabled":D,onClick:se=>{D&&se.preventDefault()},target:"_blank",rel:"noreferrer",children:D?"Not available":v.buttonText||"Get started"}),vt.length>0&&u.jsx(Zw,{children:vt.map(se=>u.jsxs(Jw,{children:[u.jsx(Bl,{size:16,color:"#2dd4bf","aria-hidden":"true"}),u.jsx("span",{children:yk(se)})]},`${v.name}-${se}`))}),yr.length>0&&Ce&&u.jsx(ek,{children:st(b.plusTitle,{plan:Ce.name})}),yr.length>0&&u.jsx(tk,{children:yr.map(se=>u.jsxs(Jc,{children:[u.jsx(Bl,{size:16,color:"#2dd4bf","aria-hidden":"true"}),u.jsx("span",{children:se.name})]},`${v.name}-${se.name}`))})]},v.id||v.name)})}),b.creditsNote&&u.jsx(nk,{children:b.creditsNote}),yt&&u.jsxs(rk,{children:[u.jsxs(ok,{children:[u.jsx("span",{children:b.compare?.title}),u.jsx(Ks,{size:18,"aria-hidden":"true"})]}),u.jsx(ik,{children:u.jsxs(lk,{"aria-label":b.compare?.label,children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{scope:"col",children:u.jsx(Vl,{children:b.compare?.featureHeading})}),k.map(v=>u.jsx("th",{scope:"col",children:v.name},v.id||v.name))]})}),u.jsx("tbody",{children:gt.map(v=>u.jsxs("tr",{children:[u.jsx("th",{scope:"row",children:v.label}),k.map(T=>{const D=T[v.field],H=v.type==="yes"?D===!0:null,xe=v.type==="yes"?null:L(T,v.field)?rd(v,D):null;return u.jsxs("td",{children:[H===!0&&u.jsxs(u.Fragment,{children:[u.jsx(ru,{size:18,color:"#2dd4bf","aria-hidden":"true"}),u.jsx(Vl,{children:b.compare?.included})]}),(H===!1||v.type!=="yes"&&!xe)&&u.jsxs(u.Fragment,{children:[u.jsx(f1,{size:18,"aria-hidden":"true"}),u.jsx(Vl,{children:b.compare?.notIncluded})]}),xe]},T.id||T.name)})]},v.field))})]})})]})]})}),e.guides&&u.jsx(dn,{$band:!0,"aria-labelledby":"guides-title",children:u.jsxs(Xe,{children:[u.jsx($r,{eyebrow:e.guides.eyebrow,title:e.guides.title,lead:e.guides.lead,id:"guides-title"}),u.jsx(zw,{children:e.guides.items.map(v=>u.jsxs(Nw,{href:v.url,"data-reveal":!0,children:[u.jsx(Tw,{children:v.title}),u.jsx(Iw,{children:v.text}),u.jsx(Rw,{children:e.guides.readLabel})]},v.url))}),e.guides.more&&u.jsx("p",{style:{marginTop:"1.75rem"},children:u.jsxs(Pr,{href:e.guides.more.url,children:[e.guides.more.label,u.jsx(Ut,{size:16,"aria-hidden":"true"})]})})]})}),u.jsx(dn,{id:"faq","aria-labelledby":"faq-title",children:u.jsx(Xe,{children:u.jsxs(sk,{children:[u.jsxs("div",{children:[u.jsx(Ln,{id:"faq-title",children:e.faq?.title}),e.faq?.lead&&u.jsxs(Mn,{style:{fontSize:"1rem"},children:[e.faq.lead," ",u.jsx("a",{href:`mailto:${e.contactEmail}`,style:{color:"var(--accent)",textDecoration:"underline"},children:e.contactEmail})]})]}),u.jsx(ak,{children:(e.faq?.items||[]).map(v=>u.jsxs(uk,{children:[u.jsxs(ck,{children:[u.jsx("span",{children:v.question}),u.jsx(Ks,{size:20,"aria-hidden":"true"})]}),u.jsxs(dk,{children:[v.answer,v.link&&u.jsxs(u.Fragment,{children:[" ",u.jsx("a",{href:v.link.url,children:v.link.label})]})]})]},v.question))})]})})}),u.jsx(aw,{"aria-labelledby":"closing-title",children:u.jsx(Xe,{children:u.jsxs(uw,{"data-reveal":!0,children:[u.jsx(Ln,{id:"closing-title",children:e.closing?.title}),u.jsx(Mn,{children:e.closing?.subtitle}),u.jsxs(qs,{children:[u.jsxs(Hc,{href:z(zr,{placement:"bottom-cta"}),children:[e.closing?.cta,u.jsx(Ut,{size:18,"aria-hidden":"true"})]}),u.jsx(Gc,{href:`mailto:${e.contactEmail}`,children:e.closing?.contactLabel})]}),jt&&u.jsx(Qc,{children:jt})]})})}),u.jsx(Ex,{show:!R,href:z(zr,{placement:"sticky"}),label:e.hero?.primaryCta?.label,note:e.stickyNote})]})},xk=mv`
    :root {
        /* Site: Divvylore. Ink and accent from the logo; fonts shared with blog.divvylore.com. */
        --accent: #6a1bc4;
        --accent-strong: #55119f;
        --accent-tint: #f3ecfc;
        --accent-line: #dccbf5;
        --accent-2: #d63a4a;
        --font-sans: 'Libre Franklin', system-ui, -apple-system, 'Segoe UI', sans-serif;
        --font-display: 'PT Serif', Georgia, 'Times New Roman', serif;
        --display-weight: 700;
        --display-tracking: -0.015em;
        --stage: #130c22;
        --stage-2: #1d1033;
        --glow-1: rgba(124, 58, 237, 0.55);
        --glow-2: rgba(214, 58, 74, 0.34);
        --accent-bright: #c9a8ff;

        /* Shared */
        --bg-page: #fbfaf7;
        --bg-band: #f3f1ec;
        --bg-card: #ffffff;
        --ink: #18161d;
        --text-primary: #18161d;
        --text-secondary: #46434f;
        --text-muted: #6b6775;
        --line: #e6e2da;
        --line-strong: #d3cec4;
        --ok: #1f7a4d;
        --radius-sm: 6px;
        --radius-md: 10px;
        --radius-lg: 14px;
        --shadow-shot: 0 1px 2px rgba(24, 22, 29, 0.06), 0 12px 32px -12px rgba(24, 22, 29, 0.22);
        --header-offset: 4.5rem;
        --measure: 1160px;
    }

    html,
    body,
    a,
    button,
    input,
    textarea {
        font-family: var(--font-sans);
    }

    html {
        scroll-behavior: smooth;
        scroll-padding-top: var(--header-offset);
    }

    body {
        margin: 0;
        padding: 0;
        background: var(--bg-page);
        color: var(--text-primary);
        overflow-x: hidden;
        min-height: 100vh;
        font-size: 17px;
        line-height: 1.6;
        text-rendering: optimizeLegibility;
        -webkit-font-smoothing: antialiased;
    }

    * {
        box-sizing: border-box;
    }

    img,
    svg,
    video {
        max-width: 100%;
        height: auto;
    }

    h1,
    h2,
    h3,
    h4,
    h5,
    h6 {
        margin: 0;
        color: var(--ink);
    }

    p {
        margin: 0;
        line-height: 1.65;
        color: var(--text-secondary);
    }

    a {
        color: inherit;
        text-decoration: none;
    }

    :focus-visible {
        outline: 2px solid var(--accent);
        outline-offset: 3px;
        border-radius: 4px;
    }

    ::selection {
        background: var(--accent-line);
        color: var(--ink);
    }

    /* Sections fade in as they scroll into view (see useRevealOnScroll). */
    .reveal-ready [data-reveal] {
        transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .reveal-ready [data-reveal]:not([data-shown]) {
        opacity: 0;
        transform: translateY(28px);
    }

    @media (prefers-reduced-motion: reduce) {
        html {
            scroll-behavior: auto;
        }

        *,
        *::before,
        *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
`,Gl=({to:e})=>(E.useEffect(()=>{window.location.replace(e)},[e]),null),wk=()=>u.jsxs(E.Suspense,{fallback:null,children:[u.jsx(xk,{}),u.jsx(Fv,{}),u.jsxs(A0,{children:[u.jsx(hn,{path:"/",element:u.jsx(od,{})}),u.jsx(hn,{path:"/home",element:u.jsx(od,{})}),u.jsx(hn,{path:"/privacy-policy",element:u.jsx(Gl,{to:V.legalUrls.privacyPolicy})}),u.jsx(hn,{path:"/terms-and-conditions",element:u.jsx(Gl,{to:V.legalUrls.termsAndConditions})}),u.jsx(hn,{path:"/refund-policy",element:u.jsx(Gl,{to:V.legalUrls.refundPolicy})}),u.jsx(hn,{path:"*",element:u.jsx(M0,{to:"/",replace:!0})})]}),u.jsx(bv,{})]}),kk=()=>u.jsx(U0,{children:u.jsx(wk,{})}),mh=document.getElementById("root");if(!mh)throw new Error("Root element not found");Np(mh).render(u.jsx(kk,{}));
