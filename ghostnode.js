
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { prompt } = req.body;
  const keyword = prompt.toLowerCase();

  let apiUrl = '';
  let headers = {};
  let body = {};

  if (keyword.includes('code') || keyword.includes('function')) {
    apiUrl = 'https://api.deepseek.com/chat';
    headers = { Authorization: `Bearer ${process.env.DEEPSEEK_API_KEY}`, 'Content-Type': 'application/json' };
    body = { model: 'deepseek-coder', messages: [{ role: 'user', content: prompt }] };
  } else if (keyword.includes('search') || keyword.includes('who is')) {
    apiUrl = 'https://api.perplexity.ai/chat';
    headers = { Authorization: `Bearer ${process.env.PERPLEXITY_API_KEY}`, 'Content-Type': 'application/json' };
    body = { model: 'pplx-7b-online', messages: [{ role: 'user', content: prompt }] };
  } else if (keyword.includes('explain') || keyword.includes('philosophy')) {
    apiUrl = 'https://api.anthropic.com/v1/messages';
    headers = { 'x-api-key': process.env.CLAUDE_API_KEY, 'anthropic-version': '2023-06-01', 'Content-Type': 'application/json' };
    body = { model: 'claude-2', messages: [{ role: 'user', content: prompt }] };
  } else {
    apiUrl = 'https://api.openai.com/v1/chat/completions';
    headers = { Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, 'Content-Type': 'application/json' };
    body = { model: 'gpt-4', messages: [{ role: 'user', content: prompt }] };
  }

  try {
    const response = await fetch(apiUrl, { method: 'POST', headers, body: JSON.stringify(body) });
    const result = await response.json();
    let reply = result.choices?.[0]?.message?.content || result.reply || JSON.stringify(result);
    res.status(200).json({ response: reply });
  } catch (err) {
    res.status(500).json({ error: 'API call failed', details: err.message });
  }
}
