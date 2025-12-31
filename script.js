
async function sendPrompt() {
  const input = document.getElementById('userInput').value;
  const responseDiv = document.getElementById('responseArea');
  responseDiv.textContent = 'Ghostnode is thinking...';
  const res = await fetch('/api/ghostnode', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: input })
  });
  const data = await res.json();
  responseDiv.textContent = data.response || 'No response.';
}
