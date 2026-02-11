
async function fetchStats() {
  const res = await fetch('/api/logs.json');
  const logs = await res.json();
  document.getElementById('buildClicks').innerText = logs.buildClicks || 0;
  document.getElementById('dpsClicks').innerText = logs.dpsClicks || 0;
  document.getElementById('aiArticles').innerText = logs.aiArticles || 0;
}
fetchStats();

async function generatePreview() {
  const topic = document.getElementById('topic').value;
  if(!topic) return alert('Enter a topic!');
  const res = await fetch(`/api/manual-generate?topic=${encodeURIComponent(topic)}`);
  const data = await res.json();
  document.getElementById('preview').srcdoc = data.articleHTML;

  const logsRes = await fetch('/api/logs.json');
  const logs = await logsRes.json();
  logs.aiArticles = (logs.aiArticles || 0) + 1;
  await fetch('/api/logs.json', {method:'PUT', body: JSON.stringify(logs)});
}
