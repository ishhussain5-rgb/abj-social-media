"""23 Dec 2026, second pass: the rest of the wording repeated across town pages.
- hero lead closing sentence (pages vary.py didn't touch), map module distance text, band module's four lines,
- the home-type texts (description + "our idea") from gen.HOMES: 4 versions each, picked per page.
Stores overrides in data/<slug>.json (hero.lead, map text, band 'items', homes module 'desc'/'ideas') and appends
old -> new HTML pairs to repl_1223b.json. gen.py reads the overrides."""
import json, os, re, glob, hashlib
from vary import LEAD, OPEN, RTAIL, OLD_TAIL

HERE = os.path.dirname(os.path.abspath(__file__))
import importlib.util
spec = importlib.util.spec_from_file_location('gen', os.path.join(HERE, 'gen.py')); G = importlib.util.module_from_spec(spec)
import sys; _argv = sys.argv; sys.argv = ['gen.py']; spec.loader.exec_module(G); sys.argv = _argv

DESC = {
 'terrace': ['In {name}&rsquo;s older terraces the alcoves beside the chimney breast are perfect for fitted cupboards and shelving, and a narrow kitchen gains a lot from cabinets that go right up to the ceiling.',
             'Terraced houses tend to have chimney-breast alcoves crying out for built-in units, and galley kitchens where tall cabinets add the storage the floor can&rsquo;t.',
             'Narrow rooms and deep alcoves are typical of a terrace. We fill the alcoves with made-to-measure cupboards and shelves and take kitchen units up to the ceiling.'],
 'cottage': ['Older {name} cottages rarely have a straight wall. We measure everything, make big pieces in sections that go through low doors and up tight stairs, and scribe each panel to fit. If the house is listed, speak to your council first.',
             'Beams, thick walls and sloping floors are part of the charm. We build in sections to suit small doorways and scribe every panel to the wall. Listed homes need council consent before work starts.',
             'No two rooms in a period home are the same, so each piece is scribed to fit and made in sections to get through low doorways. Check with the council first if your home is listed.'],
 'georgian': ['Tall ceilings and sash windows in {name}&rsquo;s period town houses call for furniture that goes all the way up, finished with cornice and panelling so it looks original.',
              'Generous proportions suit full-height pieces. We add cornice and panelled detail so new furniture looks as if it came with the house.',
              'With high ceilings and big windows, these houses suit storage that runs floor to ceiling, with panelling and cornice to match the period.'],
 'semi': ['{name}&rsquo;s 1930s to 1950s semis are well built but often have a small kitchen and a box room that&rsquo;s barely used. A better kitchen layout and floor-to-ceiling storage transform them.',
          'Solid houses, usually let down by a cramped kitchen and a box room with no real purpose. A new layout and full-height storage change how the house works.',
          'These semis have good bones. Rethink the small kitchen, put the box room to work and add built-in storage from floor to ceiling, and the whole house feels bigger.'],
 'family': ['Plenty of room, but often a tired kitchen and bedrooms without fitted storage. In {name} a new layout, perhaps with an island, and fitted wardrobes make the most difference.',
            'These homes have the space; what they lack is a kitchen that works and storage in the bedrooms. An island layout and fitted wardrobes sort both.',
            'Good-sized rooms, dated kitchens and empty bedroom walls. A new kitchen layout and wardrobes built along one wall make the biggest change.'],
 'newbuild': ['Most new {name} homes come with a basic builder&rsquo;s kitchen and no fitted storage. We can plan a new kitchen around the existing plumbing and add the storage the house is missing.',
              'New homes usually arrive with an entry-level kitchen and empty bedrooms. We work around the plumbing that&rsquo;s there and build in the storage that wasn&rsquo;t.',
              'A new build is a blank page: a basic kitchen, plain walls and no built-in storage. We replan the kitchen around the existing services and add storage throughout.'],
 'bungalow': ['In a {name} bungalow clever storage counts: deep drawers instead of high cupboards, a wardrobe in every bedroom and a kitchen planned around how you move.',
              'With everything on one floor, storage has to be easy to reach. Deep drawers, wardrobes in each bedroom and a kitchen laid out for the way you move work best.',
              'Bungalows suit low, deep storage rather than high cupboards, fitted wardrobes in every bedroom and a kitchen designed around your routine.'],
 'barn': ['Big rooms and exposed timber in barns and farmhouses around {name} need furniture with presence. We scribe to uneven walls and beams and scale each piece to the space.',
          'Large volumes and old timber call for furniture that holds its own. We scribe every piece to the walls and beams and design to the scale of the room.',
          'Farmhouses and barn conversions have big spaces and uneven walls. We scribe to the beams and walls and make pieces big enough to suit.'],
 'flat': ['In smaller {name} flats every piece needs to work twice: a kitchen that hides the washing machine, a bed with storage underneath, a media wall that&rsquo;s also a bookcase.',
          'Compact rooms need furniture that does more than one job, like a kitchen with the washing machine hidden away, under-bed storage and a media wall with shelves.',
          'Space is tight, so the furniture has to multitask: hidden appliances in the kitchen, storage under the bed and a media wall that holds your books.'],
}
IDEA = {
 'terrace': ['Lit shelving in both alcoves and a slim galley kitchen with units to the ceiling.', 'Cupboards and shelves either side of the chimney breast, and a narrow kitchen that wastes nothing.', 'A media wall across the chimney breast with alcove storage, and a tall, tidy galley kitchen.'],
 'cottage': ['A painted in-frame kitchen, and wardrobes shaped around the beams and the slope of the ceiling.', 'Hand-painted in-frame cabinets and bedroom storage tucked under the eaves.', 'An in-frame kitchen in a heritage colour, with wardrobes fitted round beams and uneven walls.'],
 'georgian': ['Panelled full-height wardrobes, and bookshelves either side of the fireplace.', 'Floor-to-ceiling wardrobes with cornice, and a library wall around the fireplace.', 'Tall panelled wardrobes in the main bedroom and built-in bookcases in the sitting room.'],
 'semi': ['The box room as a home office, and fitted wardrobes in the bay of the main bedroom.', 'A study in the box room and wardrobes built into the main bedroom&rsquo;s bay window.', 'A home office in the box room, and a bay-window wardrobe in the main bedroom.'],
 'family': ['A kitchen with an island at its heart, and sliding wardrobes across a bedroom wall.', 'An island kitchen, and sliding-door wardrobes running the length of the main bedroom.', 'A new island kitchen, and a wall of sliding wardrobes upstairs.'],
 'newbuild': ['Full-height wardrobes with a lit niche, and a media wall in the living room.', 'A lit-niche wardrobe wall in the bedroom and a media wall downstairs.', 'Floor-to-ceiling wardrobes and a media wall with built-in storage in the lounge.'],
 'bungalow': ['Deep pan drawers in the kitchen, and wardrobes that light up when you open the doors.', 'Easy-reach kitchen drawers and bedroom wardrobes with automatic lighting.', 'A kitchen built around drawers, and lit wardrobes in each bedroom.'],
 'barn': ['A large painted kitchen with a long island, and a boot room at the back door.', 'A long island in a painted kitchen, and a proper boot room for coats and boots.', 'A big painted kitchen centred on an island, plus boot room storage by the back door.'],
 'flat': ['A compact kitchen to the ceiling, and a bed wall with storage all the way round.', 'Ceiling-height kitchen units and a bed surrounded by fitted storage.', 'A tall, compact kitchen and a storage wall wrapped around the bed.'],
}
BAND_OLD = ['Free, at your %s home, with no obligation.', 'See it in 3D, with every item listed on the quote.',
            'Built to your measurements at Brassey Close.', 'By our own fitters, with a 12-month guarantee.']
BAND = [
 ['Free, at your {name} home, with no obligation.', 'We come to you in {name}, free of charge.', 'A free visit to your {name} home, no strings.', 'Measured at your home in {name}, at no cost.', 'Free and no-obligation, wherever you are in {name}.'],
 ['See it in 3D, with every item listed on the quote.', 'A 3D design first, then an itemised quote.', 'View it in 3D, then get one clear price with fitting.', 'Your room drawn in 3D, priced line by line.', '3D drawings and a quote that lists every part.'],
 ['Built to your measurements at Brassey Close.', 'Made to measure in our Peterborough workshop.', 'Every piece built in Peterborough to your sizes.', 'Cut and built at Brassey Close for your room.', 'Made by our own workshop, not bought in.'],
 ['By our own fitters, with a 12-month guarantee.', 'Our own team fits it, with a 12-month guarantee.', 'Installed by ABJ fitters and guaranteed for 12 months.', 'No subcontractors, and a 12-month guarantee.', 'Fitted by the team that made it, guaranteed for 12 months.'],
]
MAPRX = re.compile(r'^(?P<name>.+?) is about (?P<n>\d+) miles from (?:our )?Brassey Close(?: workshop)? as the crow flies(?P<dir>, [^.]*)?\. (?P<tail>.*)$')


def H(*a):
    return int(hashlib.md5('|'.join(a).encode()).hexdigest(), 16)


def main():
    repl = {}
    for f in sorted(glob.glob(os.path.join(HERE, 'data', '*.json'))):
        d = json.load(open(f)); slug = d['slug']; nm = d.get('short') or d['name']; pairs = []
        n = (re.search(r'(\d+) miles', json.dumps(d)) or [0, '40'])[1]
        fill = lambda t: t.replace('{name}', nm).replace('{mi}', n)
        lead = d['hero']['lead']
        if OLD_TAIL in lead:
            new = lead.replace(OLD_TAIL, fill(LEAD[H(slug, 'lead') % len(LEAD)])); pairs.append([lead, new]); d['hero']['lead'] = new
        for m in d['modules']:
            if m['type'] == 'map' and 'We plan design visits' in m['text']:
                mm = MAPRX.match(m['text']); t = m['text']
                if mm:
                    op = OPEN[H(slug, 'open') % len(OPEN)].format(name=mm.group('name') if False else nm, n=mm.group('n'), dir=mm.group('dir') or '')
                    rest = re.sub(r'We plan design visits[^.]*\.', lambda _: fill(RTAIL[H(slug, 'rt') % len(RTAIL)]), mm.group('tail'))
                    new = op + ' ' + rest
                else:
                    new = re.sub(r'We plan design visits[^.]*\.', lambda _: fill(RTAIL[H(slug, 'rt') % len(RTAIL)]), t)
                pairs.append([t, new]); m['text'] = new
            if m['type'] == 'band' and 'items' not in m:
                its = []
                for i in range(4):
                    v = H(slug, 'band', str(i)) % 5
                    its.append(fill(BAND[i][v]))
                    if v: pairs.append([BAND_OLD[i] % d['name'] if i == 0 else BAND_OLD[i], its[-1]])
                m['items'] = its
            if m['type'] in ('tabs', 'cards') and 'desc' not in m:
                m['desc'], m['ideas'] = {}, {}
                for k in m['types']:
                    v = H(slug, k) % 4
                    w = H(slug, k, 'idea') % 4
                    if v:
                        m['desc'][k] = fill(DESC[k][v - 1]); pairs.append([G.HOMES[k][2], m['desc'][k]])
                    if w:
                        m['ideas'][k] = fill(IDEA[k][w - 1]); pairs.append([G.HOMES[k][3], m['ideas'][k]])
        json.dump(d, open(f, 'w'), ensure_ascii=False)
        if pairs: repl[slug] = pairs
    json.dump(repl, open(os.path.join(HERE, 'repl_1223b.json'), 'w'), ensure_ascii=False, indent=0)
    return len(repl), sum(len(v) for v in repl.values())


if __name__ == '__main__':
    print(main())
