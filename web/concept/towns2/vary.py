"""23 Dec 2026: rewrite the shared wording on route-module town pages so no two pages read alike.
Changes per page (data/<slug>.json): hero lead's closing sentence, the route text, and the four "How it works" steps
(new m['steps']). Writes repl_1223.json {slug: [[old_html, new_html], ...]} for the live update.
Combos are picked greedily so pages that are already alike get different wording. Run once; re-running is a no-op
(pages that already have 'steps' are skipped)."""
import json, os, re, glob, hashlib, itertools

HERE = os.path.dirname(os.path.abspath(__file__))
OLD_TAIL = 'Designed at your home, made in our Peterborough workshop and fitted by our own team.'
OLD_STEPS = ['We come to your %s home, measure up and talk through how you use the room. Free, with no obligation.',
             'See the room in 3D before anything is made, with a quote that lists every cabinet, door and fitting.',
             'Every piece is built to your measurements in our Brassey Close workshop.',
             'Our own fitters install it, backed by our 12-month guarantee.']

LEAD = [
    'We design it at your home, make it in Peterborough and fit it with our own team.',
    'Every piece is made in our Peterborough workshop and fitted by the people who built it.',
    'Designed in your home, built at Brassey Close and fitted by ABJ&rsquo;s own installers.',
    'Measured at home, made to fit in Peterborough, installed by our own fitters.',
    'All made to measure in our own workshop, about {mi} miles away, and fitted by our team.',
    'Made in Peterborough and fitted by our own team, never by subcontractors.',
    'Planned with you at home, then built and fitted by ABJ.',
    'From the first sketch to the last handle, the work is done by our own team.',
    'Our surveyor comes to you, our workshop makes it and our fitters put it in.',
    'One team does it all: the visit, the making in Peterborough and the fitting.',
]
OPEN = [
    '{name} is about {n} miles from Brassey Close as the crow flies{dir}.',
    'As the crow flies, our Brassey Close workshop is about {n} miles from {name}{dir}.',
    'From our workshop in Peterborough it&rsquo;s roughly {n} miles to {name} in a straight line{dir}.',
    '{name} sits around {n} miles from us, measured in a straight line{dir}.',
    'It&rsquo;s about {n} miles on the map from Brassey Close to {name}{dir}.',
    '{name} is roughly {n} miles from our Peterborough workshop{dir}, measured as the crow flies.',
]
RTAIL = [
    'Visits and fitting days are booked around you, so the distance never rushes the job.',
    'We book full days for {name} jobs so nothing is rushed.',
    'That&rsquo;s an easy run for our team, and we plan the days so the work is done properly.',
    'We plan whole days for the visit and the fitting, so there&rsquo;s time to do it right.',
    'Our fitters set aside full days for {name}, rather than squeezing the job in.',
    'The drive is part of the plan: we book proper days for the visit and the fit.',
    'We arrange the design visit and the fitting days to suit your diary.',
    'Distance makes no difference to the finish; we simply plan the days ahead.',
]
S1 = [
    'We come out to your {name} home, measure every wall and talk through how you want the room to work. It&rsquo;s free and there&rsquo;s no obligation.',
    'Our surveyor visits you in {name}, takes the measurements and brings door and worktop swatches to look at together. No charge, no obligation.',
    'Whether you&rsquo;re in {name} itself or out in {v0}, we visit, measure up and listen to how you use the space. The visit is free.',
    'A free visit to your home in {name}: we measure, look at the light and the awkward corners, and talk through what you need.',
    'We book a visit that suits you, anywhere from {v0} to {v1}, measure the room properly and give you a rough idea of cost. Free, no strings.',
    'First we come to you in {name} with swatches and a tape measure, and talk through how the room should work. There&rsquo;s nothing to pay.',
    'Our surveyor drives over to {name}, measures every alcove and recess, and talks you through door styles and finishes. Free of charge.',
    'It starts with a free visit in {name} or {v0}: measurements, a chat about how you live in the room, and door samples to hold.',
    'We come to your {name} home at a time that suits you, measure up and talk through ideas and budget. No cost, no obligation.',
    'A surveyor visits your home in {name}, measures the room and talks about layout, storage and finishes. The visit is free.',
    'We travel out to {name} for a free design visit, measure the space and give you a rough idea of cost before you commit to anything.',
    'From {v1} to the middle of {name}, the first visit is free: we measure, bring swatches and talk through what you want.',
]
S2 = [
    'Our designers draw your {name} room in 3D, so you can see it before anything is made, and give you the full price including fitting.',
    'You see the design in 3D first. The quote then lists every cabinet, door and handle, with fitting included.',
    'Back at Brassey Close the designers build your room in 3D and work out the real cost, fitting and all.',
    'We turn the measurements into a 3D design of your {name} room and a quote that shows exactly what you&rsquo;re paying for.',
    'Change the layout, doors or handles on the 3D design until it&rsquo;s right. The quote covers every part and the fitting.',
    'Your 3D design shows the room from every angle, and the quote breaks down each cabinet, panel and fitting.',
    'The designers send a 3D design for your home and an itemised quote. Nothing is made until you&rsquo;re happy with both.',
    'See your new room in 3D on screen, tweak it as often as you like, then get one clear quote with fitting included.',
    'We draw it all in 3D so you can look round the room before it exists, then price it line by line.',
    'Once the design is drawn in 3D, our designers give you the true cost, including fitting, with every item listed.',
]
S3 = [
    'Every piece is cut and built to your measurements in our Peterborough workshop, about {mi} miles from {name}.',
    'Your furniture is made to the millimetre at Brassey Close in Peterborough, usually within four to six weeks.',
    'Our makers build each cabinet and door in Peterborough to the sizes taken at your {name} home.',
    'Nothing comes off a shelf: your {name} order is built in our own workshop from your measurements.',
    'Cabinets, doors and panels are made in Peterborough, then checked before they make the trip to you.',
    'We make it all in our Brassey Close workshop, in boards and finishes chosen for your room.',
    'Built in Peterborough over four to six weeks, to the exact sizes of your walls, alcoves and ceilings.',
    'Our workshop team makes your furniture from scratch, sized to your room rather than to a catalogue.',
    'The workshop in Peterborough builds every carcass and door to fit, ready for the drive to {name}.',
    'Your pieces are made to measure in Peterborough, with the hardware chosen to suit the design.',
]
S4 = [
    'Our own fitters bring it to {name} and install it, and the work is covered by our 12-month guarantee.',
    'The same team that made it fits it in your home, usually within one to two weeks, with a 12-month guarantee.',
    'We drive it over to {name} and fit it ourselves, with no subcontractors, backed by a 12-month guarantee.',
    'Our fitters install everything, tidy up after themselves and leave you with a 12-month guarantee.',
    'Fitting days are planned around your diary, and our own team does the work. Guaranteed for 12 months.',
    'From {v0} to {v2}, our own fitters install the furniture and we guarantee it for 12 months.',
    'The fitting team scribes every panel to your walls and floors, and the job is guaranteed for 12 months.',
    'Our installers fit it in one to two weeks and leave the room ready to use, with 12 months&rsquo; cover.',
    'We fit it with our own team rather than contractors, and stand behind it with a 12-month guarantee.',
    'Your fitting is done by ABJ&rsquo;s own installers and covered by our 12-month guarantee.',
]
POOLS = [LEAD, OPEN, RTAIL, S1, S2, S3, S4]
RX = re.compile(r'^(?P<name>.+?) is about (?P<n>\d+) miles from Brassey Close as the crow flies(?P<dir>, [^.]*)?\. (?P<tail>.*)$')


def fill(t, d, n):
    v = d.get('villages') or [d['name']] * 3
    v = (v + v + v)[:3]
    return t.format(name=d.get('short') or d['name'], mi=n, n=n, v0=v[0], v1=v[1], v2=v[2], dir='{dir}')


def main(sims):
    pages = []
    for f in sorted(glob.glob(os.path.join(HERE, 'data', '*.json'))):
        d = json.load(open(f))
        r = [m for m in d['modules'] if m['type'] == 'route']
        if r and 'steps' not in r[0]: pages.append((d['slug'], d, r[0], f))
    chosen, repl = {}, {}
    # most-alike pages first so they get first pick of distinct wording
    pages.sort(key=lambda p: -max([s for (a, b), s in sims.items() if a == p[0]] or [0]))
    for slug, d, m, f in pages:
        h = int(hashlib.md5(slug.encode()).hexdigest(), 16)
        best, bc = None, None
        cands = [tuple((h // (7 ** i) + k * (i + 1)) % len(P) for i, P in enumerate(POOLS)) for k in range(40)]
        cands += [tuple((h >> (3 * i + k)) % len(P) for i, P in enumerate(POOLS)) for k in range(20)]
        for c in cands:
            cost = sum((sims.get((slug, o), 0) + 0.05) * sum(x == y for x, y in zip(c, oc)) for o, oc in chosen.items())
            if bc is None or cost < bc: best, bc = c, cost
        chosen[slug] = best
        mm = RX.match(m['text'])
        n = mm.group('n') if mm else (re.search(r'(\d+) miles', m['text']) or [0, '30'])[1]
        dr = (mm.group('dir') or '') if mm else ''
        pairs = []
        # hero lead
        lead = d['hero']['lead']
        if OLD_TAIL in lead:
            new = lead.replace(OLD_TAIL, fill(LEAD[best[0]], d, n)); pairs.append([lead, new]); d['hero']['lead'] = new
        # route text
        nm = d.get('short') or d['name']
        if mm:
            op = OPEN[best[1]].format(name=mm.group('name') if best[1] == 0 else nm, n=n, dir=dr)
            newt = op + ' ' + (mm.group('tail') if 'We plan design visits' not in mm.group('tail') else fill(RTAIL[best[2]], d, n))
        else:
            newt = re.sub(r'We plan design visits[^.]*\.', lambda _: fill(RTAIL[best[2]], d, n), m['text'])
        pairs.append([m['text'], newt]); m['text'] = newt
        steps = [fill(P[best[3 + i]], d, n) for i, P in enumerate([S1, S2, S3, S4])]
        for i in range(4):
            pairs.append([OLD_STEPS[i] % d['name'] if i == 0 else OLD_STEPS[i], steps[i]])
        m['steps'] = steps
        json.dump(d, open(f, 'w'), ensure_ascii=False)
        repl[slug] = pairs
    json.dump(repl, open(os.path.join(HERE, 'repl_1223.json'), 'w'), ensure_ascii=False, indent=0)
    return len(repl)


if __name__ == '__main__':
    import sys
    s = json.load(open(sys.argv[1])) if len(sys.argv) > 1 else {}
    sims = {(a, b): v for a, row in s.items() for b, v in row.items()}
    print(main(sims))
