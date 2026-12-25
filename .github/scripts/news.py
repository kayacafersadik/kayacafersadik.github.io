"""Writes news.json: Salesforce's newsroom feed plus this site's CHANGELOG. Run from the repository root."""
import email.utils, json, re, sys, urllib.request
import xml.etree.ElementTree as ET

FEED = 'https://www.salesforce.com/news/feed/'
SOURCE = 'https://www.salesforce.com/'

def salesforce(xml, limit=5):
    items = []
    for item in ET.fromstring(xml).iter('item'):
        title = ' '.join((item.findtext('title') or '').split())
        link = (item.findtext('link') or '').strip()
        date = email.utils.parsedate_to_datetime(item.findtext('pubDate'))
        # Only Salesforce's own pages are ever linked from the site.
        if title and link.startswith(SOURCE):
            items.append((date, {'date': date.date().isoformat(), 'text': title[:160], 'url': link, 'level': 'info'}))
    items.sort(key=lambda pair: pair[0], reverse=True)
    return [entry for _, entry in items[:limit]]

def site(changelog, limit=3):
    found = re.findall(r'^## (\d+\.\d+\.\d+) — (\d{4}-\d{2}-\d{2})\n\n- (.+)$', changelog, re.M)
    return [{'date': d, 'text': f'v{v} · {line.strip()}', 'url': 'CHANGELOG.md', 'level': 'update'} for v, d, line in found[:limit]]

def main():
    request = urllib.request.Request(FEED, headers={'User-Agent': 'Mozilla/5.0 (news ticker)'})
    with urllib.request.urlopen(request, timeout=30) as response:
        news = salesforce(response.read())
    # An empty feed must not empty the ticker: fail and keep the file as it is.
    if not news:
        sys.exit('no items in the feed')
    with open('CHANGELOG.md', encoding='utf-8') as f:
        out = {'sf': news, 'site': site(f.read())}
    with open('news.json', 'w', encoding='utf-8') as f:
        json.dump(out, f, indent=2, ensure_ascii=False)
        f.write('\n')
    print(json.dumps(out, indent=2, ensure_ascii=False))

if __name__ == '__main__':
    main()
