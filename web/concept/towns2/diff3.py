"""Old (live) vs new town page HTML -> replacement pairs for the live records (repl_1223c.json).
Text between tags is compared node by node (same structure); the FAQ section and the JSON-LD are swapped whole.
Usage: python3 diff3.py <old_html_dir> slug..."""
import json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SEC = re.compile(r'<section class="det">.*?</section>', re.S)
LD = re.compile(r'<script type="application/ld\+json">.*?</script>', re.S)


def nodes(h):
    return re.findall(r'>([^<]*)<', h)


def pairs_for(old, new):
    out = []
    so, sn = SEC.search(old), SEC.search(new)
    if so and sn and so.group(0) != sn.group(0): out.append([so.group(0), sn.group(0)])
    lo, ln = LD.findall(old), LD.findall(new)
    for a, b in zip(lo, ln):
        if a != b: out.append([a, b])
    o2, n2 = LD.sub('', SEC.sub('', old)), LD.sub('', SEC.sub('', new))
    a, b = nodes(o2), nodes(n2)
    if len(a) != len(b): raise ValueError('structure differs %d vs %d' % (len(a), len(b)))
    for x, y in zip(a, b):
        if x != y:
            if '{{' in x: raise ValueError('placeholder in changed node: ' + x[:60])
            k = '>' + x + '<'
            if o2.count(k) != 1: raise ValueError('node not unique: ' + x[:60])
            out.append([k, '>' + y + '<'])
    return out


if __name__ == '__main__':
    od = sys.argv[1]; res = {}; bad = {}
    for s in sys.argv[2:]:
        try:
            p = pairs_for(open(os.path.join(od, s + '.html')).read(), open(os.path.join(HERE, s + '.html')).read())
            if p: res[s] = p
        except Exception as e:
            bad[s] = str(e)
    json.dump(res, open(os.path.join(HERE, 'repl_1223c.json'), 'w'), ensure_ascii=False, indent=0)
    print(len(res), 'pages', sum(len(v) for v in res.values()), 'pairs; bad:', bad)
