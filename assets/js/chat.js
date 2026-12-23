// Jupus chatbot, German pages only. Nothing is requested from Jupus until the visitor clicks the button.
(() => {
  const SRC = 'https://app.jupus.de/channels/ingress/chatbot/embed/24dc138a-1d1f-461f-a4a6-f7e97f088f0d.js';
  const box = document.getElementById('chat-start');
  if (!box) return;
  const btn = box.querySelector('button'), msg = box.querySelector('[role="status"]');
  const label = btn.textContent;
  let timer = 0, poll = 0;

  const fail = () => {
    clearTimeout(timer); clearInterval(poll);
    btn.disabled = false; btn.textContent = label;
    msg.textContent = box.dataset.error;
  };

  // The widget adds its own button; clicking that one connects and opens the chat.
  const openWhenReady = () => {
    poll = setInterval(() => {
      const own = document.getElementById('botario-chat-floating-button');
      if (!own) return;
      clearTimeout(timer); clearInterval(poll);
      own.click();
      box.remove();
    }, 100);
  };

  btn.addEventListener('click', () => {
    btn.disabled = true; btn.textContent = box.dataset.loading; msg.textContent = '';
    const s = document.createElement('script');
    s.async = true; s.src = SRC;
    s.onload = () => {
      // Jupus opens the chat by itself after 12 s, which would reopen a chat the visitor has closed.
      const c = window.jupus && window.jupus.config;
      if (c) { c.openChatAfter = 0; c.showButtonAfter = 0; }
      openWhenReady();
    };
    s.onerror = () => { s.remove(); fail(); };
    document.head.appendChild(s);
    timer = setTimeout(fail, 15000);
  });
})();
