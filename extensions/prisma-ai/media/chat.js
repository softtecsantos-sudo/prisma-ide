(function(){
  const vscode=acquireVsCodeApi();
  const conversation=document.getElementById('conversation');
  const messages=document.getElementById('messages');
  const input=document.getElementById('prompt');
  const send=document.getElementById('send');
  let typing;
  function addMessage(kind,text){
    const item=document.createElement('div'); item.className=`message ${kind}`;
    if(kind==='assistant'){
      const label=document.createElement('div'); label.className='eyebrow'; label.textContent='PRISMA'; item.appendChild(label);
      const content=document.createElement('div'); content.className='content'; content.textContent=text; item.appendChild(content);
    } else item.textContent=text;
    messages.appendChild(item); conversation.scrollTop=conversation.scrollHeight;
  }
  function submit(text){const value=(text??input.value).trim();if(!value)return;document.querySelector('.welcome')?.remove();input.value='';input.style.height='auto';vscode.postMessage({type:'send',text:value});}
  send.addEventListener('click',()=>submit());
  input.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();submit();}});
  input.addEventListener('input',()=>{input.style.height='auto';input.style.height=Math.min(input.scrollHeight,130)+'px';});
  document.getElementById('new-chat').addEventListener('click',()=>vscode.postMessage({type:'newChat'}));
  document.getElementById('settings').addEventListener('click',()=>vscode.postMessage({type:'setKey'}));
  document.querySelectorAll('.suggestions button').forEach(button=>button.addEventListener('click',()=>submit(button.dataset.prompt)));
  window.addEventListener('message',event=>{const m=event.data;
    if(m.type==='user')addMessage('user',m.text);
    if(m.type==='assistant')addMessage('assistant',m.text);
    if(m.type==='error')addMessage('error',m.text);
    if(m.type==='busy'){send.disabled=m.value;input.disabled=m.value;if(m.value){typing=document.createElement('div');typing.className='typing';typing.textContent='Prisma está pensando…';messages.appendChild(typing);}else{typing?.remove();typing=undefined;}}
    if(m.type==='activity'&&typing){typing.textContent=m.text;conversation.scrollTop=conversation.scrollHeight;}
    if(m.type==='clear'){messages.replaceChildren();document.getElementById('conversation').insertAdjacentHTML('afterbegin','<section class="welcome"><div class="orb">◇</div><p class="eyebrow">SEU PARCEIRO DE CÓDIGO</p><h1>Vamos criar<br><span>algo que importa.</span></h1><p class="subcopy">Descreva uma ideia, peça ajuda ou explore o código que você já tem.</p><div class="suggestions"><button data-prompt="Me ajude a entender a estrutura deste projeto.">Entenda este projeto <span>↗</span></button><button data-prompt="Quero criar algo novo. Me ajude a planejar os primeiros passos.">Comece uma ideia <span>↗</span></button></div></section>');
      document.querySelectorAll('.suggestions button').forEach(button=>button.addEventListener('click',()=>submit(button.dataset.prompt)));
    }
  });
})();
