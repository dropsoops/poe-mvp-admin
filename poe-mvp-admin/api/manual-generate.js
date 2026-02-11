
import fetch from 'node-fetch';

export default async function handler(req, res) {
  const { topic } = req.query;
  if(!topic) return res.status(400).json({error:'No topic provided'});

  const prompt = `
    Write a 500-word SEO-friendly article for Path of Exile / Gaming.
    Topic: ${topic}
    Include headings, bullet points, keywords: "Path of Exile", "PoE 3.26", "build", "farming".
    Format as HTML body content (no <html>/<body> tags).
  `;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method:'POST',
    headers:{
      'Content-Type':'application/json',
      'Authorization':'Bearer '+process.env.OPENAI_API_KEY
    },
    body: JSON.stringify({
      model:'gpt-4.1-mini',
      messages:[{role:'user', content:prompt}]
    })
  });

  const data = await response.json();
  const articleHTML = data.choices[0].message.content;
  res.status(200).json({ articleHTML });
}
