import React, { useEffect, useState } from 'react';

type Config = any;

export default function News({ config }: { config: Config }) {
  const cfg = config.news || {};
  const subreddit = cfg.reddit_subreddit || 'news';
  const maxItems = cfg.max_items || 10;
  const [posts, setPosts] = useState<any[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const url = `https://www.reddit.com/r/${subreddit}/hot.json?limit=${maxItems}`;
    fetch(url).then(r => {
      if (!r.ok) throw new Error('Failed to fetch news');
      return r.json();
    }).then(json => {
      setPosts(json.data.children.map((c: any) => c.data));
    }).catch(err => setError(err.message));
  }, [subreddit, maxItems]);

  if (error) return <div className="small">Error: {error}</div>;
  if (!posts) return <div className="small">Loading news...</div>;

  return (
    <div>
      <h2>News — /r/{subreddit}</h2>
      <p className="small">Source: Reddit JSON (no API key)</p>
      <ul className="item-list">
        {posts.map(p => (
          <li key={p.id}>
            <a href={`https://reddit.com${p.permalink}`} target="_blank" rel="noreferrer">{p.title}</a>
            <div className="small">{p.subreddit_name_prefixed} • {p.score} upvotes</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
