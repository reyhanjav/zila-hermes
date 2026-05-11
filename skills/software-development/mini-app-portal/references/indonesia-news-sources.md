# Indonesia News RSS Sources — Session Notes

## Working Sources
- **CNN Indonesia** — `https://www.cnnindonesia.com/nasional/rss`
- **Detik News** — `https://news.detik.com/rss`

## Non-Working Sources
- **Kompas** — Returns HTTP 404 (as of May 2026)

## Implementation Pattern
Use regex-based RSS parsing since feedparser may not be available:
```python
item_pattern = r'<item>(.*?)</item>'
title_pattern = r'<title>(.*?)</title>'
link_pattern = r'<link>(.*?)</link>'
date_pattern = r'<pubDate>(.*?)</pubDate>'
```

Handle CDATA wrapping in titles:
```python
title_text = re.sub(r'<!\[CDATA\[(.*?)\]\]>', r'\1', title.group(1))
```

## User Agent Required
Some Indonesian news sites block default user agents:
```python
headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}
```
