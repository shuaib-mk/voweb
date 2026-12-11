"""Import attributed, reusable Commons thumbnails into the Voweb asset catalog.

Run from the project root. The manifest is resumable; already downloaded files
and page IDs are skipped. Only public domain, CC0, and attributed CC BY files are imported.
"""
import concurrent.futures
import html
import json
import pathlib
import re
import time
import urllib.parse
import urllib.request

ROOT = pathlib.Path('public/artwork')
ROOT.mkdir(parents=True, exist_ok=True)
MANIFEST = pathlib.Path('src/commons-art.json')
HEADERS = {'User-Agent': 'VowebAssetCurator/1.0 (https://github.com/shuaib-mk/voweb; artwork catalog)'}
API = 'https://commons.wikimedia.org/w/api.php'
FLORAL = [
    'intitle:rose', 'intitle:peony', 'intitle:tulip', 'intitle:orchid',
    'intitle:lily', 'intitle:poppy', 'intitle:hydrangea', 'intitle:daisy',
    'intitle:camellia', 'intitle:chrysanthemum', 'intitle:carnation',
    'intitle:marigold', 'intitle:bouquet', 'intitle:floral',
    'intitle:blossom', 'intitle:anemone', 'intitle:violet',
    'intitle:iris', 'intitle:sunflower', 'intitle:wildflower',
    'botanical illustration rose', 'botanical illustration peony',
    'botanical illustration flower', 'botanical illustration tulip',
    'botanical illustration lily', 'botanical illustration orchid',
    'botanical illustration poppy', 'botanical illustration hydrangea',
    'botanical illustration wildflower', 'floral ornament vintage',
    'flower border vintage', 'flower wreath illustration',
    'rose painting watercolor', 'flower engraving vintage',
    'botanical print flowers', 'floral pattern vintage',
]
OTHER = [
    'intitle:butterfly', 'intitle:bird', 'intitle:ribbon',
    'intitle:lace', 'intitle:ornament', 'intitle:frame',
    'intitle:heart', 'intitle:cherub', 'intitle:star',
    'intitle:moon', 'intitle:pattern', 'intitle:paisley',
    'intitle:wedding', 'intitle:jewelry', 'intitle:seashell',
    'intitle:mandala', 'intitle:wallpaper', 'intitle:invitation',
    'intitle:feather', 'intitle:dove', 'intitle:embroidery',
    'intitle:bow', 'intitle:cake', 'intitle:pearl',
    'butterfly illustration vintage', 'bird illustration vintage',
    'wedding cake illustration', 'antique lace pattern',
    'ribbon bow illustration', 'vintage frame ornament',
    'heart illustration vintage', 'cherub illustration vintage',
    'star illustration vintage', 'moon illustration vintage',
    'Indian textile pattern', 'paisley pattern vintage',
    'marriage illustration antique', 'pearl jewelry antique',
    'seashell illustration vintage', 'wedding ring illustration',
    'garden gate illustration', 'vintage paper texture',
    'mandala ornament', 'art nouveau border',
    'vintage decorative illustration', 'public domain wallpaper pattern',
    'antique invitation design', 'vintage textile pattern',
    'butterfly watercolor painting', 'bird watercolor painting',
    'vintage sea shell illustration', 'vintage feather illustration',
    'antique jewelry illustration', 'wedding invitation vintage',
    'art deco pattern', 'ornamental border illustration',
    'vintage fruit illustration', 'vintage garden illustration',
    'vintage dove illustration', 'antique embroidery pattern',
    'illustrated wedding photograph', 'art nouveau illustration',
]
ALLOWED = {'Public domain', 'CC0', 'No restrictions', 'PD', 'CC BY 4.0', 'CC BY 3.0', 'CC BY-SA 4.0', 'CC BY-SA 3.0'}
FLORAL_TITLE = re.compile(r'\b(flower|flowers|rose|rosa|peony|tulip|lily|lilies|orchid|poppy|hydrangea|floral|wildflower|blossom|bouquet|anemone|daisy|chrysanthemum|camellia|iris|violet|sunflower|carnation|marigold|gardenia)\b', re.I)
OTHER_TITLE = re.compile(r'\b(butterfly|butterflies|bird|birds|lace|ribbon|bow|frame|ornament|heart|cherub|star|moon|textile|paisley|marriage|jewel|jewelry|shell|ring|gate|mandala|deco|decorative|wallpaper|invitation|feather|fruit|dove|embroidery|pattern|hummingbird|seashell|wedding|cake|pearl)\b', re.I)
BAD = re.compile(r'\b(map|diagram|chart|graph|flag|logo|screenshot|scan of text|page [0-9]+|cover|poster|advertisement|newspaper|receipt|anatomy|bridge|building|framing|hotel|school|ferry|bus|tomlin|jackson|debutante|eurovision|comics|politician|football|cutting|portrait|grave|lodge|laboratory|catalog|catalogue|guide|laboratory|journal|bulletin|volume|novel|report|brochure|magazine|manual|book|thumb|compass|signature|soprano|badge|tract|cigarettes|vase|bowl|stationery|quilt|slices|operatic|scene|ship|fountain)\b', re.I)
EXT = {'.jpg', '.jpeg', '.png', '.webp', '.svg'}

def get_json(params):
    url = API + '?' + urllib.parse.urlencode(params)
    for attempt in range(4):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=HEADERS), timeout=45) as r:
                return json.load(r)
        except Exception:
            if attempt == 3:
                raise
            time.sleep(2 * (attempt + 1))

def clean(value):
    return html.unescape(re.sub(r'<[^>]*>', '', value or '')).strip()

def candidates(query, limit=300):
    continuation = {}
    seen = 0
    while seen < limit:
        data = get_json({
            'action': 'query', 'generator': 'search', 'gsrsearch': query,
            'gsrnamespace': 6, 'gsrlimit': min(50, limit-seen),
            'prop': 'imageinfo', 'iiprop': 'url|size|extmetadata',
            'iiurlwidth': 700, 'format': 'json', **continuation,
        })
        pages = data.get('query', {}).get('pages', {}).values()
        for page in pages:
            yield page
        seen += len(pages)
        if not data.get('continue') or not pages:
            break
        continuation = data['continue']

def item(page, group):
    title = page.get('title', '')
    if BAD.search(title) or pathlib.Path(title).suffix.lower() not in EXT:
        return None
    if not (FLORAL_TITLE if group == 'floral' else OTHER_TITLE).search(title):
        return None
    info = page.get('imageinfo', [{}])[0]
    meta = info.get('extmetadata', {})
    field = lambda key: clean(meta.get(key, {}).get('value', ''))
    license_name = field('LicenseShortName')
    if license_name not in ALLOWED:
        return None
    if license_name.startswith('CC BY') and not field('Artist'):
        return None
    url = info.get('thumburl') or info.get('url')
    if not url or info.get('size', 0) < 3000:
        return None
    ext = pathlib.Path(urllib.parse.urlsplit(url).path).suffix.lower()
    if ext not in EXT:
        ext = '.png' if title.lower().endswith('.svg') else '.jpg'
    pid = page['pageid']
    name = clean(title.removeprefix('File:').rsplit('.', 1)[0]).replace('_', ' ')
    return {
        'id': f'commons-{pid}', 'name': name[:100],
        'kind': 'Floral archive' if group == 'floral' else 'Curated archive',
        'format': ext[1:].upper(), 'url': f'/artwork/commons-{pid}{ext}',
        'source': 'Wikimedia Commons', 'sourceUrl': info.get('descriptionurl'),
        'author': field('Artist') or field('Credit') or 'Unknown (public domain)',
        'license': license_name, 'licenseUrl': field('LicenseUrl') or None,
        'usage': 'decoration', 'transparent': title.lower().endswith('.svg'),
        'tags': [group, 'vintage', 'illustration', *re.findall(r'[a-zA-Z]{4,}', name.lower())[:6]],
        'originalUrl': info.get('url'), 'thumbnailUrl': url,
    }

def download(entry):
    target = pathlib.Path('public' + entry['url'])
    if target.exists() and target.stat().st_size > 3000:
        return True
    try:
        req = urllib.request.Request(entry['thumbnailUrl'], headers=HEADERS)
        with urllib.request.urlopen(req, timeout=50) as r:
            data = r.read(2_000_001)
        if len(data) < 3000 or len(data) > 2_000_000:
            return False
        target.write_bytes(data)
        return True
    except Exception:
        return False

existing = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else []
missing = [entry for entry in existing if not pathlib.Path('public' + entry['url']).exists()]
if missing:
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as executor:
        restored = sum(executor.map(download, missing))
    print('Restored', restored, 'of', len(missing), 'cached artworks', flush=True)
by_id = {x['id']: x for x in existing}
counts = {g: sum(x['kind'] == k for x in existing) for g,k in [('floral','Floral archive'),('other','Curated archive')]}
target = {'floral': 1400, 'other': 1500}
for group, queries in [('floral', FLORAL), ('other', OTHER)]:
    if counts[group] >= target[group]:
        continue
    for query in queries:
        pool = []
        try:
            for page in candidates(query):
                entry = item(page, group)
                if entry and entry['id'] not in by_id:
                    pool.append(entry)
                    by_id[entry['id']] = entry
        except Exception as e:
            print('Search failed:', query, e, flush=True)
        with concurrent.futures.ThreadPoolExecutor(max_workers=6) as executor:
            for entry, ok in zip(pool, executor.map(download, pool)):
                if ok and counts[group] < target[group]:
                    existing.append(entry)
                    counts[group] += 1
                else:
                    pathlib.Path('public' + entry['url']).unlink(missing_ok=True)
        MANIFEST.write_text(json.dumps(existing, ensure_ascii=False, indent=2))
        print(group, counts[group], 'after', query, flush=True)
        if counts[group] >= target[group]:
            break
print('Imported', len(existing), 'license-verified files', flush=True)
