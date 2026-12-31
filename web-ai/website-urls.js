(()=>{
 function normalize(value){const text=value.trim();if(!text)return '';return /^[a-z][a-z\d+.-]*:/i.test(text)?text:'https://'+text.replace(/^\/\//,'');}
 function prepare(form){form.querySelectorAll('input[name="website"],input[name="inspiration"]').forEach(input=>{input.value=normalize(input.value);});}
 window.NyahWebsiteURLs={normalize,prepare};
 document.querySelectorAll('input[name="website"],input[name="inspiration"]').forEach(input=>{input.addEventListener('blur',()=>{input.value=normalize(input.value);});});
})();
