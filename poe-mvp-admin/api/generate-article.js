
import fs from 'fs';
import path from 'path';
import fetch from 'node-fetch';

export default async function handler(req, res) {
  const topics = [
    "Best PoE 3.26 Starter Builds",
    "How to farm currency efficiently in PoE",
    "PoE bossing build guide",
    "New PoE league strategies",
    "Gaming industry news overview"
  ];
  const topic = topics[Math.floor(Math.random() * topics.length)];

  const prompt = `
    Write a 500-word SEO-friendly article for Path of Exile / Gaming.
    Topic: ${topic}
    Include headings (H2/H3), bullet points, keywords: "Path of Exile", "PoE 3.26", "build", "farming".
    Format as HTML body content (no <html>/<body> tags).
  `;

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type':'application/json',
      'Authorization': 'Bearer ' + process.env.OPENAI_API_KEY
    },
    body: JSON.stringify({
      model: 'gpt-4.1-mini',
      messages: [{role:'user', content: prompt}]
    })
  });

  const data = await response.json();
  const articleHTML = data.choices[0].message.content;

  const filename = `poe-article-${Date.now()}.html`;
  const blogPath = path.join(process.cwd(), 'blog', filename);
  fs.writeFileSync(blogPath, `<html><body>${articleHTML}</body></html>`);

  const sitemapPath = path.join(process.cwd(), 'sitemap.xml');
  let sitemap = fs.readFileSync(sitemapPath, 'utf-8');
  const newUrl = `<url><loc>https://poe-mvp.vercel.app/blog/${filename}</loc><priority>0.7</priority></url>`;
  sitemap = sitemap.replace('</urlset>', `${newUrl}
</urlset>`);
  fs.writeFileSync(sitemapPath, sitemap);

  res.status(200).json({ message: 'Article generated', filename });
}
