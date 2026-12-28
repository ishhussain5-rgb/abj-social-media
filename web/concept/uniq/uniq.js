/* uniq.js: swap repeated sentences for the page's own wording. uniqTf(list) -> tf(code). Matches ’ in every form Tilda stores it. */
window.uniqRe=s=>new RegExp(s.split('').map(c=>c==='’'?"(?:’|&rsquo;|&#8217;|\\\\u2019|')":c===' '?'(?:\\s|&nbsp;)+':c.replace(/[.*+?^${}()|[\]\\\/]/g,'\\$&')).join(''),'g');
window.uniqApply=(c,list,cnt)=>{list.forEach(([a,b],i)=>{c=c.replace(uniqRe(a),()=>{cnt[i]=(cnt[i]||0)+1;return b})});return c};
