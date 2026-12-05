(function(){
var W='<svg class="i" viewBox="0 0 24 24" width="1.1em" height="1.1em" aria-hidden="true" ';
var F=W+'fill="currentColor">',K=W+'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
var BIG='<svg class="i big-i" viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">';
var I={
star:F+'<path d="M12 2l3 7 7 .6-5.3 4.7 1.7 7.2L12 17.8 5.6 21.5l1.7-7.2L2 9.6 9 9z"/></svg>',
book:F+'<path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1zM21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z"/></svg>',
tools:K+'<path d="M3 8h18v12H3zM9 8V5h6v3M3 13h18"/></svg>',
users:K+'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 5a3 3 0 010 6M18 14c2 .6 3.500 2.600 3.500 6"/></svg>',
books:F+'<path d="M3 3h4v18H3zM9 3h4v18H9zM15.500 4l4-1 3.500 17-4 1z"/></svg>',
pencil:F+'<path d="M3 21l1-5L16 4l4 4L8 20zM17 3l2-1 3 3-1 2z"/></svg>',
letter:W+'fill="currentColor"><text x="12" y="19" font-size="20" text-anchor="middle" font-family="DT Amiri,serif">أ</text></svg>',
spark:F+'<path d="M12 2l2 7 7 3-7 3-2 7-2-7-7-3 7-3z"/></svg>',
bolt:F+'<path d="M13 2L4 14h6l-1 8 9-12h-6z"/></svg>',
mic:F+'<path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0h-2a5 5 0 0 1-10 0zM11 18h2v3h-2z"/></svg>',
target:K+'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/></svg>',
medal:F+'<circle cx="12" cy="15" r="6"/><path d="M8 2h3l1 6-3 1zM16 2h-3l-1 6 3 1z"/></svg>',
shield:F+'<path d="M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5z"/></svg>',
moon:F+'<path d="M20 14a8 8 0 1 1-9-11 6.500 6.500 0 0 0 9 11z"/></svg>',
crown:F+'<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/></svg>',
gem:F+'<path d="M6 3h12l4 6-10 13L2 9z"/></svg>',
cap:F+'<path d="M12 3L1 9l11 6 9-4.900V17h2V9zM5 13v4c0 1.500 3 3 7 3s7-1.500 7-3v-4l-7 4z"/></svg>',
trophy:F+'<path d="M7 3h10v5a5 5 0 0 1-10 0zM3 4h4v3a3 3 0 0 1-3-3zM21 4h-4v3a3 3 0 0 0 3-3zM11 13h2v4h3v3H8v-3h3z"/></svg>',
flame:F+'<path d="M12 2s5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9z"/></svg>',
spk:K+'<path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M15.500 8.500a5 5 0 0 1 0 7M18 6a8.500 8.500 0 0 1 0 12"/></svg>',
spkoff:K+'<path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M16 9l5 6M21 9l-5 6"/></svg>',
flag:F+'<path d="M5 2h2v20H5zM8 3h11l-3 4 3 4H8z"/></svg>',
watch:K+'<circle cx="12" cy="14" r="8"/><path d="M10 2h4M12 14V9"/></svg>',
siren:F+'<path d="M6 18v-5a6 6 0 0 1 12 0v5zM4 20h16v2H4zM11 2h2v3h-2z"/></svg>',
check:K+'<path d="M5 12l5 5 9-10"/></svg>',
door:W+'><rect x="5" y="2" width="14" height="20" rx="1" fill="#8b5a2b"/><circle cx="16" cy="12" r="1.500" fill="#f5d27a"/></svg>',
cheese:W+'><path d="M2 18L21 8v10z" fill="#f2b705"/><circle cx="10" cy="15" r="1.500" fill="#c98f00"/><circle cx="16" cy="13" r="1.200" fill="#c98f00"/></svg>',
mouse:W+'><ellipse cx="11" cy="15" rx="8" ry="5" fill="#9aa0a6"/><circle cx="18" cy="11" r="3.500" fill="#9aa0a6"/><circle cx="17" cy="7.500" r="2" fill="#e8a0a0"/><circle cx="19" cy="11" r=".8" fill="#222"/><path d="M3 15c-2 0-2 4 0 5" stroke="#c77" stroke-width="1.200" fill="none"/></svg>',
cat:W+'><circle cx="12" cy="13" r="7" fill="#e88a2d"/><path d="M5.500 8L6 2l5 4zM18.500 8L18 2l-5 4z" fill="#e88a2d"/><circle cx="9.500" cy="12" r="1.100" fill="#222"/><circle cx="14.500" cy="12" r="1.100" fill="#222"/><path d="M10.500 15.500q1.500 1.200 3 0" stroke="#222" fill="none" stroke-width="1"/></svg>',
thief:W+'><circle cx="12" cy="6" r="3.500" fill="#f0c9a0"/><rect x="8.500" y="4.500" width="7" height="2" fill="#222"/><path d="M8 11h8l1 6H7z" fill="#333"/><path d="M9 17l-2 5M15 17l2 5" stroke="#333" stroke-width="2" stroke-linecap="round"/></svg>',
police:W+'><circle cx="12" cy="7" r="3.500" fill="#f0c9a0"/><path d="M8 5a4 4 0 0 1 8 0z" fill="#1f3a8a"/><rect x="7.500" y="4.500" width="9" height="1.200" fill="#1f3a8a"/><path d="M8 11h8l1 6H7z" fill="#2a4fb8"/><path d="M9 17l-2 5M15 17l2 5" stroke="#1f3a8a" stroke-width="2" stroke-linecap="round"/></svg>'
};
var M=[['🏃‍♂️💨','thief'],['🐱🐭','cat'],['🐭💨','mouse'],['👮‍♂️','police'],['🏃‍♂️','thief'],['🛡️','shield'],['🗣️','mic'],['🖍️','pencil'],['⏱️','watch'],['★','star'],['🌟','star'],['⭐','star'],['📖','book'],['🧰','tools'],['👥','users'],['📘','book'],['📚','books'],['🔤','letter'],['✨','spark'],['💪','bolt'],['🎯','target'],['🏅','medal'],['🌌','moon'],['👑','crown'],['💎','gem'],['🎓','cap'],['🎉','spark'],['🏆','trophy'],['🚀','bolt'],['⚡','bolt'],['🔥','flame'],['🔇','spkoff'],['🔊','spk'],['🚩','flag'],['🚨','siren'],['✓','check'],['🐱','cat'],['🐭','mouse'],['🚪','door'],['🧀','cheese'],['💨','']];
window.ico=function(html){
  M.forEach(function(p){html=html.split(p[0]).join(p[1]?I[p[1]]:'');});
  return html.replace(/[\uFE0F\u200D]/g,'');
};
window.ICONS=I;
})();
