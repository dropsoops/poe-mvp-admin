
async function generateArticle(){
  const topic = document.getElementById('articleTopic').value;
  if(!topic) return alert("Enter topic!");
  document.getElementById('articleResult').innerText='AI SEO article would appear here (add your API key)';
}
