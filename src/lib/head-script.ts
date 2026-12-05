/**
 * Runs before first paint (inline in <head>, with the CSP nonce): Lite mode on
 * Save-Data/2G or by choice; "motion" class when animation is welcome (not
 * Lite, not reduced motion); dark theme if chosen; remembered language on "/".
 */
export const HEAD_SCRIPT = `(function(){try{var d=document.documentElement,s=localStorage.getItem("lts-lite"),c=navigator.connection;if(s==="1"||(s===null&&c&&(c.saveData||/2g/.test(c.effectiveType||""))))d.setAttribute("data-lite","1");if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("motion");if(localStorage.getItem("lts-theme")==="dark")d.setAttribute("data-theme","dark");if(location.pathname==="/"&&localStorage.getItem("lts-lang")==="ml"&&document.referrer.indexOf(location.origin)!==0)location.replace("/ml")}catch(e){}})();`;
