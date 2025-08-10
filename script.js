(() => {
  const form = document.getElementById('workForm');
  const status = document.getElementById('status');
  const sendBtn = document.getElementById('sendBtn');

  // Prefill date to today
  const today = new Date();
  const pad = n => String(n).padStart(2,'0');
  document.getElementById('date').value = `${today.getFullYear()}-${pad(today.getMonth()+1)}-${pad(today.getDate())}`;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';

    // Basic validation
    const data = Object.fromEntries(new FormData(form).entries());
    if (data.website) return; // honeypot
    const required = ['staff','date','start','end','category','notes'];
    const missing = required.filter(k => !data[k] || String(data[k]).trim()==='');
    if (missing.length){
      status.textContent = 'Please fill all required fields.';
      return;
    }

    const payload = {
      staff: data.staff.trim(),
      date: data.date,
      start: data.start,
      end: data.end,
      category: data.category,
      client: data.client || '',
      location: data.location || '',
      notes: data.notes.trim(),
      submittedAt: new Date().toISOString()
    };

    if (CONFIG.FORMSPREE_ENDPOINT){
      try{
        sendBtn.disabled = true; sendBtn.textContent = 'Sending…';
        const res = await fetch(CONFIG.FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type':'application/json' },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('Submit failed');
        status.textContent = 'Sent. Thank you!';
        status.style.color = 'var(--ok)';
        form.reset();
        document.getElementById('date').value = `${today.getFullYear()}-${pad(today.getMonth()+1)}-${pad(today.getDate())}`;
      }catch(err){
        status.textContent = 'Could not send. Falling back to email…';
        fallbackEmail(payload);
      }finally{
        sendBtn.disabled = false; sendBtn.textContent = 'Send';
      }
    }else{
      fallbackEmail(payload);
    }
  });

  function fallbackEmail(p){
    const subject = encodeURIComponent(`Work Log — ${p.staff} — ${p.date}`);
    const body = encodeURIComponent(
`Staff: ${p.staff}
Date: ${p.date}
Start: ${p.start}
End: ${p.end}
Category: ${p.category}
Client: ${p.client}
Location: ${p.location}
Notes:
${p.notes}

Submitted: ${p.submittedAt}`
    );
    const to = encodeURIComponent(CONFIG.EMAIL_TO || 'ops@example.com');
    const link = document.createElement('a');
    link.href = `mailto:${to}?subject=${subject}&body=${body}`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }
})();