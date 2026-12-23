const box = document.querySelector('#cards');
try {
  const reply = await fetch('/api/cards');
  if (!reply.ok) throw new Error(String(reply.status));
  for (const card of await reply.json()) {
    const button = document.createElement('button');
    button.textContent = card.label;
    button.dataset.card = card.id;
    button.disabled = true; // Task 3 connects these to the event log.
    box.append(button);
  }
} catch {
  document.querySelector('#status').textContent = 'Cannot load the cards. Check that Calm Companion is running.';
}
