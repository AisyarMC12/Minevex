(function(){
  var key='minevex-theme';
  var saved='liquid';
  try{saved=localStorage.getItem(key)||'liquid'}catch(e){}
  function apply(value){
    var theme=value==='material'?'material':'liquid';
    document.documentElement.setAttribute('data-theme',theme);
    var picker=document.getElementById('theme-picker');
    if(picker) picker.value=theme;
    try{localStorage.setItem(key,theme)}catch(e){}
  }
  document.addEventListener('DOMContentLoaded',function(){
    var picker=document.getElementById('theme-picker');
    if(picker){picker.value=saved;picker.addEventListener('change',function(){apply(picker.value)})}
  });
  apply(saved);
})();