async function loadConversation() {
  const resp = await fetch('conversation.json');
  const data = await resp.json();
  renderChatHeader(data);
  renderMessages(data.messages);
}

function renderChatHeader(data){
  const header = document.getElementById('chat-header');
  header.innerHTML = `<h3>${data.title} <small style="color:#666;font-size:12px">(${data.chat_type})</small></h3>`;
}

function renderMessages(messages) {
  const container = document.getElementById('messages');
  container.innerHTML = '';
  messages.forEach(m => {
    const el = document.createElement('div');
    el.className = 'message' + (m.sender.id === 'u1' ? ' me' : '');
    // meta
    const meta = document.createElement('div');
    meta.className = 'meta';
    meta.textContent = `${m.sender.name} • ${new Date(m.created_at).toLocaleString()}`;
    el.appendChild(meta);
    // content
    if (m.type === 'text') {
      const p = document.createElement('div');
      p.textContent = m.content;
      el.appendChild(p);
    } else {
      // show text if exists
      if (m.content) {
        const p = document.createElement('div');
        p.textContent = m.content;
        el.appendChild(p);
      }
      if (m.attachments && m.attachments.length) {
        m.attachments.forEach(att => {
          const wrap = document.createElement('div');
          wrap.className = 'attachment';
          if (att.mime_type.startsWith('image/')) {
            const img = document.createElement('img');
            img.src = att.url;
            img.alt = att.filename;
            wrap.appendChild(img);
          } else if (att.mime_type.startsWith('video/')) {
            const video = document.createElement('video');
            video.controls = true;
            const src = document.createElement('source');
            src.src = att.url;
            src.type = att.mime_type;
            video.appendChild(src);
            wrap.appendChild(video);
          } else if (att.mime_type === 'application/pdf') {
            const a = document.createElement('a');
            a.href = att.url;
            a.target = '_blank';
            a.className = 'pdf';
            a.textContent = `📄 ${att.filename}`;
            wrap.appendChild(a);
          } else {
            const a = document.createElement('a');
            a.href = att.url;
            a.target = '_blank';
            a.textContent = att.filename || 'Download';
            wrap.appendChild(a);
          }
          el.appendChild(wrap);
        });
      }
    }
    container.appendChild(el);
    // auto-scroll to bottom
    container.scrollTop = container.scrollHeight;
  });
}

document.getElementById('send-btn').addEventListener('click', ()=>{
  const input = document.getElementById('input-message');
  const text = input.value.trim();
  if (!text) return;
  // append locally (no backend)
  const now = new Date().toISOString();
  const msg = {
    id: 'm' + Math.floor(Math.random()*100000),
    sender: {id:'u1', name:'Aldo'},
    type: 'text',
    content: text,
    created_at: now
  };
  // naive append to UI
  const container = document.getElementById('messages');
  renderMessages([...Array.from(container.children).map((_,i)=>null)].filter(Boolean)); // noop to reflow
  // instead, fetch current conversation.json, append then re-render (simple approach)
  fetch('conversation.json').then(r=>r.json()).then(data => {
    data.messages.push(msg);
    renderMessages(data.messages);
  });
  input.value = '';
});

loadConversation();
