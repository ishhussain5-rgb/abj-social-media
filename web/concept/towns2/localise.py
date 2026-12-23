"""23 Dec 2026, pass 3 (Ish: "every page has to be unique and cannot have any repeated sentences").
Every sentence that was shared between town pages is rewritten per page. Each new sentence carries something only
that page has (the town, one of its villages or its distance), and versions are spread so neighbouring pages differ.
Facts are unchanged: free visit, surveyor brings swatches, price after the visit (itemised quote from the designers),
4-6 weeks to make, 1-2 weeks to fit, own fitters, 12-month guarantee, showroom 3 Brassey Close PE1 2AZ, hours
Mon-Fri 8am-6pm, Sat 10am-2pm. The finance wording stays word for word (regulated).
Writes the overrides into data/<slug>.json; gen.py builds from them; diff3.py turns old/new HTML into live pairs."""
import json, os, re, glob, hashlib

HERE = os.path.dirname(os.path.abspath(__file__))
FIN1 = 'Interest-free finance is available on projects over &pound;6,000 with a 50% deposit, subject to status.'


def H(*a):
    return int(hashlib.md5('|'.join(a).encode()).hexdigest(), 16)


# ---------------------------------------------------------------- pools (every line has a page-only token)
LEAD = [
    'We design it at your {t} home, make it in Peterborough and fit it with our own team.',
    'Every piece for {t} is made in our Peterborough workshop and fitted by the people who built it.',
    'Designed in your {t} home, built at Brassey Close and fitted by ABJ&rsquo;s own installers.',
    'Measured in {t}, made to fit in Peterborough, installed by our own fitters.',
    'All made to measure about {mi} miles away in our own workshop, then fitted in {t} by our team.',
    'Made in Peterborough and fitted in {t} by our own team, never by subcontractors.',
    'Planned with you at home in {t}, then built and fitted by ABJ.',
    'From the first sketch in {t} to the last handle, the work is done by our own team.',
    'Our surveyor comes to you in {t}, our workshop makes it and our fitters put it in.',
    'One team does it all for {t}: the visit, the making in Peterborough and the fitting.',
    'We visit {t}, build everything in our Peterborough workshop and send our own fitters back to install it.',
    'Your {t} room is planned at home, made at Brassey Close and fitted by the team that made it.',
]
RTAIL = [
    'Visits and fitting days in {t} are booked around you, so the distance never rushes the job.',
    'We book full days for {t} jobs so nothing is rushed.',
    '{t} is an easy run for our team, and we plan the days so the work is done properly.',
    'We plan whole days for the {t} visit and the fitting, so there&rsquo;s time to do it right.',
    'Our fitters set aside full days for {t}, rather than squeezing the job in.',
    'The drive to {t} is part of the plan: we book proper days for the visit and the fit.',
    'We arrange the design visit and the fitting days in {t} to suit your diary.',
    'Distance makes no difference to the finish in {t}; we simply plan the days ahead.',
    'Whether you&rsquo;re in {t} or {v0}, we plan the visit and fitting days well ahead.',
    'For {t} we book the visit and the fitting as full days, so the team is never in a hurry.',
]
TITLE_RT = ['How we work in {t}', 'From our bench to your {t} home', 'Made in Peterborough, fitted in {t}',
            'Four steps to your new {t} room', 'How a {t} project runs', 'From first visit to fitting in {t}',
            'Your {t} project, step by step', 'Peterborough workshop, {t} home']
S1 = [
    'We come out to your {t} home, measure every wall and talk through how you want the room to work, free and with no obligation.',
    'Our surveyor visits you in {t}, takes the measurements and brings door and worktop swatches to look at together, at no charge.',
    'Whether you&rsquo;re in {t} itself or out in {v0}, we visit, measure up and listen to how you use the space, free of charge.',
    'A free visit to your home in {t}: we measure, look at the light and the awkward corners, and talk through what you need.',
    'We book a visit that suits you, anywhere from {v0} to {v1}, measure the room properly and give you a rough idea of cost, free.',
    'First we come to you in {t} with swatches and a tape measure, and talk through how the room should work, with nothing to pay.',
    'Our surveyor drives over to {t}, measures every alcove and recess, and talks you through door styles and finishes for free.',
    'It starts with a free visit in {t} or {v0}: measurements, a chat about how you live in the room, and door samples to hold.',
    'We come to your {t} home at a time that suits you, measure up and talk through ideas and budget, with no cost or obligation.',
    'A surveyor visits your home in {t}, measures the room and talks about layout, storage and finishes, and the visit is free.',
    'We travel out to {t} for a free design visit, measure the space and give you a rough idea of cost before you commit to anything.',
    'From {v1} to the middle of {t}, the first visit is free: we measure, bring swatches and talk through what you want.',
]
S2 = [
    'Our designers draw your {t} room in 3D, so you can see it before anything is made, and give you the full price including fitting.',
    'You see the {t} design in 3D first, and the quote then lists every cabinet, door and handle, with fitting included.',
    'Back at Brassey Close the designers build your {t} room in 3D and work out the real cost, fitting and all.',
    'We turn the {t} measurements into a 3D design of your room and a quote that shows exactly what you&rsquo;re paying for.',
    'Change the layout, doors or handles on your {t} 3D design until it&rsquo;s right; the quote covers every part and the fitting.',
    'Your 3D design shows the {t} room from every angle, and the quote breaks down each cabinet, panel and fitting.',
    'The designers send a 3D design for your {t} home and an itemised quote, and nothing is made until you&rsquo;re happy with both.',
    'See your new {t} room in 3D on screen, tweak it as often as you like, then get one clear quote with fitting included.',
    'We draw your {t} room in 3D so you can look round it before it exists, then price it line by line.',
    'Once the {t} design is drawn in 3D, our designers give you the true cost, including fitting, with every item listed.',
]
S3 = [
    'Every piece is cut and built to your measurements in our Peterborough workshop, about {mi} miles from {t}.',
    'Your {t} furniture is made to the millimetre at Brassey Close in Peterborough, usually within four to six weeks.',
    'Our makers build each cabinet and door in Peterborough to the sizes taken at your {t} home.',
    'Nothing comes off a shelf: your {t} order is built in our own workshop from your measurements.',
    'Cabinets, doors and panels for {t} are made in Peterborough, then checked before they make the trip to you.',
    'We make everything for your {t} room in our Brassey Close workshop, in boards and finishes chosen for it.',
    'Your {t} pieces are built in Peterborough over four to six weeks, to the exact sizes of your walls, alcoves and ceilings.',
    'Our workshop team makes your {t} furniture from scratch, sized to your room rather than to a catalogue.',
    'The workshop in Peterborough builds every carcass and door to fit, ready for the drive to {t}.',
    'Your {t} pieces are made to measure in Peterborough, with the hardware chosen to suit the design.',
]
S4 = [
    'Our own fitters bring it to {t} and install it, and the work is covered by our 12-month guarantee.',
    'The same team that made it fits it in your {t} home, usually within one to two weeks, with a 12-month guarantee.',
    'We drive it over to {t} and fit it ourselves, with no subcontractors, backed by a 12-month guarantee.',
    'Our fitters install everything in {t}, tidy up after themselves and leave you with a 12-month guarantee.',
    'Fitting days in {t} are planned around your diary, our own team does the work, and it&rsquo;s guaranteed for 12 months.',
    'From {v0} to {v2}, our own fitters install the furniture and we guarantee it for 12 months.',
    'The fitting team scribes every panel to your {t} walls and floors, and the job is guaranteed for 12 months.',
    'Our installers fit it in your {t} home in one to two weeks and leave the room ready to use, with 12 months&rsquo; cover.',
    'We fit it in {t} with our own team rather than contractors, and stand behind it with a 12-month guarantee.',
    'Your {t} fitting is done by ABJ&rsquo;s own installers and covered by our 12-month guarantee.',
]
BAND = [
    ['Free, at your {t} home, with no obligation.', 'We come to you in {t}, free of charge.', 'A free visit to your {t} home, no strings.', 'Measured at your home in {t}, at no cost.', 'Free and no-obligation, anywhere in {t}.', 'Free, from {v0} to the middle of {t}.'],
    ['Your {t} room in 3D, then an itemised quote.', 'See {t} plans in 3D, priced line by line.', 'A 3D design for {t}, then one clear price.', 'Your {t} room drawn in 3D and fully priced.', '3D drawings for {t}, with every part listed.', 'Every {t} item listed on the quote.'],
    ['Built at Brassey Close to your {t} sizes.', 'Made to measure in Peterborough for {t}.', 'Every {t} piece built in Peterborough.', 'Cut and built at Brassey Close for {t}.', 'Made by our own workshop for {t}.', 'Built in Peterborough, {mi} miles from {t}.'],
    ['Fitted in {t} by our own team, 12-month guarantee.', 'Our own fitters in {t}, guaranteed 12 months.', 'Installed in {t} by ABJ and guaranteed 12 months.', 'No subcontractors in {t}, and a 12-month guarantee.', 'Fitted in {t} by the team that made it.', 'Guaranteed for 12 months, fitted in {t} by us.'],
]
HM_TEXT = ['Choose the kind of {t} home that sounds most like yours.', 'Three kinds of {t} home, each with a different starting point.',
           'Homes in {t} vary a lot, so start with the one closest to yours.', 'From {v0} to the centre of {t}, these are the homes we see most.',
           'Find your type of {t} house below and see what we&rsquo;d suggest.', 'Every {t} street is different; start with the home that matches yours.',
           'These are the {t} homes we design for most often.', 'Which of these {t} homes is closest to yours?']
H3 = {
 'terrace': ['Alcoves and narrow kitchens in {t} terraces', 'Chimney breasts and galley kitchens in {t}', '{t} terraces: alcoves and tight kitchens'],
 'cottage': ['Low beams and thick walls around {t}', '{t} cottages, no two rooms alike', 'Period character in and around {t}'],
 'georgian': ['Tall {t} rooms that deserve tall furniture', 'High ceilings in {t} town houses', '{t} town houses with real height'],
 'semi': ['Bay windows and box rooms in {t}', '{t} semis with square kitchens', 'Box rooms and bays across {t}'],
 'family': ['Good-sized {t} rooms with tired kitchens', '{t} family homes ready for a new kitchen', 'Space to spare in {t}, kitchens past their best'],
 'newbuild': ['A blank page in {t}&rsquo;s new estates', 'Square rooms and plain walls in {t}', 'New {t} homes waiting for storage'],
 'bungalow': ['Everything on one level in {t}', '{t} bungalows and easy-reach storage', 'One-storey living around {t}'],
 'barn': ['Big volumes and old timber near {t}', 'Barns and farmhouses around {t}', 'Exposed beams and uneven walls near {t}'],
 'flat': ['Every centimetre counts in {t} flats', 'Compact {t} flats and apartments', 'Small rooms that work hard in {t}'],
}
DESC = {
 'terrace': ['In {t}&rsquo;s older terraces the alcoves beside the chimney breast are perfect for fitted cupboards and shelving, and a narrow kitchen gains a lot from cabinets that go right up to the ceiling.',
             'Terraced houses in {t} tend to have chimney-breast alcoves crying out for built-in units, and galley kitchens where tall cabinets add the storage the floor can&rsquo;t.',
             'Narrow rooms and deep alcoves are typical of a {t} terrace, so we fill the alcoves with made-to-measure cupboards and take kitchen units up to the ceiling.',
             'A {t} terrace often has two good alcoves and a kitchen that&rsquo;s long and thin; both suit furniture built exactly to size, right up to the ceiling.',
             'The terraces around {v0} and {t} were built with chimney breasts and slim kitchens, which is just where fitted cupboards and full-height units earn their keep.'],
 'cottage': ['Older {t} cottages rarely have a straight wall, so we measure everything, make big pieces in sections for low doors and tight stairs, and scribe each panel to fit; if the house is listed, speak to your council first.',
             'Beams, thick walls and sloping floors are part of the charm in {t}, so we build in sections for small doorways and scribe every panel to the wall, and listed homes need council consent before work starts.',
             'No two rooms in a {t} period home are the same, so each piece is scribed to fit and made in sections to get through low doorways; check with the council first if your home is listed.',
             'In cottages around {v0} and {t} we measure every surface, bring larger pieces in sections and scribe them to the old walls, and if the house is listed, the council needs to agree first.',
             'Period homes in {t} need patience: sections that fit up narrow stairs, panels scribed on site, and council consent first if the building is listed.'],
 'georgian': ['Tall ceilings and sash windows in {t}&rsquo;s period town houses call for furniture that goes all the way up, finished with cornice and panelling so it looks original.',
              'Generous proportions in {t} town houses suit full-height pieces, and we add cornice and panelled detail so new furniture looks as if it came with the house.',
              'With high ceilings and big windows, {t}&rsquo;s older houses suit storage that runs floor to ceiling, with panelling and cornice to match the period.',
              'Rooms this tall in {t} are wasted on standard units, so we take wardrobes and shelving right up, with cornice and panels in keeping with the house.',
              'The bigger period houses in {t} have the height for proper full-height furniture, and we finish it with cornice so it belongs to the room.'],
 'semi': ['{t}&rsquo;s 1930s to 1950s semis are well built but often have a small kitchen and a box room that&rsquo;s barely used, and a better layout with floor-to-ceiling storage transforms them.',
          'Solid {t} semis are usually let down by a cramped kitchen and a box room with no real purpose, which a new layout and full-height storage put right.',
          'The semis around {t} have good bones, and rethinking the small kitchen, using the box room and adding storage to the ceiling makes the whole house feel bigger.',
          'A typical {t} semi has a bay at the front, a square kitchen at the back and a box room upstairs, all of which can work much harder with the right furniture.',
          'In {v0} and {t}, the mid-century semis we visit nearly always gain the most from a replanned kitchen and a box room that finally earns its keep.'],
 'family': ['{t}&rsquo;s 1960s to 1990s family homes have plenty of room, but often a tired kitchen and bedrooms without fitted storage, and a new layout with fitted wardrobes makes the most difference.',
            'Family homes in {t} have the space; what they lack is a kitchen that works and storage in the bedrooms, and an island layout with fitted wardrobes sorts both.',
            'Good-sized rooms, dated kitchens and empty bedroom walls are common in {t}, and a new kitchen layout with wardrobes along one wall makes the biggest change.',
            'In the later family homes around {t}, the rooms are generous but the kitchen is usually the weak spot, so that&rsquo;s where a new layout and island pay off.',
            'Most {t} family homes from the 60s to the 90s need two things: a kitchen that suits how you live now and wardrobes that make the bedrooms tidy.'],
 'newbuild': ['Most new {t} homes come with a basic builder&rsquo;s kitchen and no fitted storage, so we plan a new kitchen around the existing plumbing and add the storage the house is missing.',
              'New homes in {t} usually arrive with an entry-level kitchen and empty bedrooms, and we work around the plumbing that&rsquo;s there to build in the storage that wasn&rsquo;t.',
              'A {t} new build is a blank page, with a basic kitchen, plain walls and no built-in storage, so we replan the kitchen around the existing services and add storage throughout.',
              'On the newer estates around {t}, the builder&rsquo;s kitchen is often the first thing to go, followed by wardrobes for rooms that came with none.',
              'New houses in {v0} and {t} have straight walls and simple rooms, which makes them ideal for fitted wardrobes and a kitchen that replaces the builder&rsquo;s standard one.'],
 'bungalow': ['In a {t} bungalow clever storage counts: deep drawers instead of high cupboards, a wardrobe in every bedroom and a kitchen planned around how you move.',
              'With everything on one floor, {t} bungalows need storage that&rsquo;s easy to reach, so deep drawers, wardrobes in each bedroom and a well-planned kitchen work best.',
              'Bungalows around {t} suit low, deep storage rather than high cupboards, fitted wardrobes in every bedroom and a kitchen designed around your routine.',
              'For {t} bungalows we keep things within easy reach, with deep drawers rather than wall cupboards and a fitted wardrobe in every bedroom.',
              'Single-storey homes in {v0} and {t} work best with storage at a comfortable height and a kitchen laid out around the way you move.'],
 'barn': ['Big rooms and exposed timber in barns and farmhouses around {t} need furniture with presence, so we scribe to uneven walls and beams and scale each piece to the space.',
          'Large volumes and old timber near {t} call for furniture that holds its own, scribed to the walls and beams and designed to the scale of the room.',
          'Farmhouses and barn conversions around {t} have big spaces and uneven walls, so we scribe to the beams and make pieces big enough to suit.',
          'In the converted barns near {t} and {v0}, furniture has to stand up to the size of the room, and every panel is scribed to old walls.',
          'Old farm buildings around {t} rarely have a straight line, so each piece is made to the room&rsquo;s scale and scribed to fit on site.'],
 'flat': ['In smaller {t} flats every piece needs to work twice: a kitchen that hides the washing machine, a bed with storage underneath, a media wall that&rsquo;s also a bookcase.',
          'Compact {t} apartments need furniture that does more than one job, like a kitchen with the washing machine hidden away, under-bed storage and a media wall with shelves.',
          'Space is tight in {t} flats, so the furniture has to multitask, with hidden appliances, storage under the bed and a media wall that holds your books.',
          'In a {t} flat we plan every centimetre, from a kitchen that hides the appliances to a bed wall full of storage.',
          'Flats in {t} and {v0} need furniture that saves space, so we build in storage wherever there&rsquo;s a gap.'],
}
IDEA = {
 'terrace': ['Alcove units with lit shelves and a galley kitchen planned to the last centimetre for your {t} terrace.', 'Lit shelving in both {t} alcoves and a slim galley kitchen with units to the ceiling.', 'Cupboards and shelves either side of the chimney breast in {t}, and a narrow kitchen that wastes nothing.', 'A media wall across a {t} chimney breast with alcove storage, and a tall, tidy galley kitchen.'],
 'cottage': ['A painted in-frame kitchen and wardrobes built around beams and sloping ceilings in {t}.', 'A painted in-frame kitchen for a {t} cottage, and wardrobes shaped around the beams.', 'Hand-painted in-frame cabinets and bedroom storage tucked under {t} eaves.', 'An in-frame kitchen in a heritage colour, with wardrobes fitted round {t} beams and walls.'],
 'georgian': ['Full-height wardrobes with panelled doors, and a library wall either side of a {t} fireplace.', 'Panelled full-height wardrobes for a {t} bedroom, and bookshelves around the fireplace.', 'Floor-to-ceiling wardrobes with cornice, and a library wall in a {t} sitting room.', 'Tall panelled wardrobes and built-in bookcases for a {t} town house.'],
 'semi': ['A box room turned into a study, and wardrobes built into the bay of a {t} main bedroom.', 'The {t} box room as a home office, and fitted wardrobes in the bay of the main bedroom.', 'A study in a {t} box room, and wardrobes built into the main bedroom&rsquo;s bay window.', 'A home office in the box room and a bay-window wardrobe for a {t} semi.'],
 'family': ['A new {t} kitchen with an island, and sliding wardrobes along one bedroom wall.', 'A {t} kitchen with an island at its heart, and sliding wardrobes across a bedroom wall.', 'An island kitchen, and sliding-door wardrobes running the length of a {t} main bedroom.', 'A new island kitchen for a {t} family home, and a wall of sliding wardrobes upstairs.'],
 'newbuild': ['Floor-to-ceiling wardrobes with a lit niche, and a media wall in a {t} lounge.', 'Full-height wardrobes with a lit niche, and a media wall in a {t} living room.', 'A lit-niche wardrobe wall in a {t} bedroom and a media wall downstairs.', 'Floor-to-ceiling wardrobes and a media wall with built-in storage for a {t} new build.'],
 'bungalow': ['Easy-reach drawers in a {t} kitchen, and wardrobes with lighting that comes on as you open them.', 'Deep pan drawers in a {t} kitchen, and wardrobes that light up when you open the doors.', 'Easy-reach kitchen drawers and bedroom wardrobes with automatic lighting for a {t} bungalow.', 'A {t} kitchen built around drawers, and lit wardrobes in each bedroom.'],
 'barn': ['A large painted kitchen with a long island, and a boot room by the back door, for a {t} farmhouse.', 'A long island in a painted {t} kitchen, and a proper boot room for coats and boots.', 'A big painted kitchen centred on an island, plus boot room storage by a {t} back door.', 'A painted farmhouse kitchen with a long island for a barn near {t}, and a boot room.'],
 'flat': ['A compact kitchen run to the ceiling and a bed wall with storage all round, for a {t} flat.', 'A compact {t} kitchen to the ceiling, and a bed wall with storage all the way round.', 'Ceiling-height kitchen units and a bed surrounded by fitted storage in a {t} flat.', 'A tall, compact kitchen and a storage wall wrapped around a {t} bed.'],
}
MK_TEXT = ['Designed in 3D at your {t} home, built in Peterborough and fitted by our own team.',
           'Everything for your {t} home is drawn in 3D, made at Brassey Close and fitted by us.',
           'Made in our Peterborough workshop for homes across {t} and {v0}.',
           'Each piece for {t} is designed in 3D, built to measure and fitted by our own team.',
           'From a 3D design at your {t} home to the finished room, it&rsquo;s all done by ABJ.',
           'Built for {t} homes, one room at a time, in our own workshop.']
ALSO = ['For {t} homes we also make ', 'Around {t} we also build ', '{t} customers also ask us for ', 'In {t} and {v0} we also make ', 'Also made for {t}: ']
SPLIT_TAIL = ['We design kitchens, wardrobes and bedrooms for every one of them in {t}.', 'Whatever your {t} home is like, we design furniture to suit it.',
              'Our designs suit all of them, from {v0} to the middle of {t}.', 'We&rsquo;ve designed for every kind of home in {t}.',
              'Each needs a different approach, and we design for all of {t}&rsquo;s homes.', 'From the oldest {t} houses to the newest, we design for them all.']
TIP = ['We plan design visits and fitting days in {t} around your diary, so the distance never slows the job.',
       'For {t}, we book visits and fitting days to suit you, so the miles never hold anything up.',
       'We fit {t} jobs around your week, and the drive never slows the work.',
       'Visits and fitting days in {t} go in the diary when they suit you.',
       'We&rsquo;ll plan the {t} visit and the fitting days around when you&rsquo;re at home.',
       'In older {t} homes we measure every room properly and scribe our furniture to the walls.',
       'Uneven {t} walls are no problem: we measure properly and scribe every panel.',
       'We plan deliveries and fitting days in {t} around parking and access, so the job runs smoothly.']
BOOK = ['Send us a few photos of your {t} room on WhatsApp, or book a visit straight away. We&rsquo;ll measure up at your {t} home and send a 3D design with an itemised quote, free and with no obligation.',
        'If you live in {t} or {v0}, book a visit or WhatsApp us some photos first, and we&rsquo;ll measure at your home, then send a 3D design and an itemised quote, all free.',
        'Tell us about your {t} room with a few photos on WhatsApp, or pick a date for a visit; the measure-up, 3D design and itemised quote cost nothing and commit you to nothing.',
        'Book a visit to your home in {t}, or start with a few WhatsApp photos, and after we measure you&rsquo;ll get a 3D design and a quote listing every item, free and with no obligation.',
        'From {v0} to the centre of {t}, booking is simple: send photos on WhatsApp or choose a visit, and we&rsquo;ll measure, then send a 3D design and itemised quote at no cost.',
        'A few phone photos of your {t} room on WhatsApp are a good start, or book the visit now, and we&rsquo;ll measure, draw it in 3D and send an itemised quote, free of charge.',
        'Book your {t} design visit here, or WhatsApp us photos if you&rsquo;d like a chat first; measuring, the 3D design and an itemised quote are all free, with no obligation.',
        'Whether you&rsquo;re in {t} or out towards {v1}, send a few photos on WhatsApp or book a visit, and we&rsquo;ll measure up and send a 3D design with an itemised quote, free.']
DET = [('Questions about a {t} project are welcome at our showroom and workshop, 3 Brassey Close, Peterborough PE1 2AZ, where you can see doors, finishes and worktops, or you can ', ' to talk it through.'),
       ('If you&rsquo;re planning a room in {t}, come and see our doors, worktops and finishes at 3 Brassey Close, Peterborough PE1 2AZ, or ', ' and we&rsquo;ll go through your ideas.'),
       ('You can see every door, finish and worktop we use at 3 Brassey Close, Peterborough PE1 2AZ, about {mi} miles from {t}, or simply ', ' and tell us about your room.'),
       ('For {t} and {v0} homes, our Peterborough showroom at 3 Brassey Close, PE1 2AZ, is the place to see finishes in person, or you can ', ' if you&rsquo;d rather talk first.'),
       ('Our team at 3 Brassey Close, Peterborough PE1 2AZ, is happy to talk through any room in {t}, so visit to see the doors and worktops, or ', '.'),
       ('Before your {t} design visit you&rsquo;re welcome to see the finishes at 3 Brassey Close, Peterborough PE1 2AZ, or ', ' with any questions.'),
       ('From {v0} or the middle of {t}, it&rsquo;s worth seeing our doors and worktops at 3 Brassey Close, Peterborough PE1 2AZ, or you can ', ' and we&rsquo;ll talk through your room.'),
       ('We&rsquo;re based at 3 Brassey Close, Peterborough PE1 2AZ, where {t} customers can see every door and worktop, or ', ' to start planning.')]
FAQ = {
 'time': (['How long will a kitchen or wardrobe take for my {t} home?', 'How quickly can you fit a kitchen in {t}?', 'What&rsquo;s the timescale for a project in {t}?', 'How long from design visit to fitting in {t}?', 'When could my {t} kitchen or wardrobes be fitted?', 'How long does it take to make and fit furniture for a {t} home?'],
   ['Once you approve the design, we make everything in four to six weeks, and fitting at your {t} home usually takes one to two weeks, depending on the size of the job.', 'After you sign off the design, the {t} order takes four to six weeks to make and usually one to two weeks to fit, depending on the job.', 'Allow four to six weeks for us to make your furniture once the design is approved, then one to two weeks of fitting in {t}, depending on size.', 'For most {t} jobs it&rsquo;s four to six weeks in the workshop after you approve the design, then one to two weeks to fit.', 'We build your {t} furniture in four to six weeks from design approval, and our fitters usually finish within one to two weeks, depending on the size of the room.', 'From the day you approve the design, making takes four to six weeks and fitting in {t} one to two weeks, depending on the size of the job.']),
 'cost': (['How much will a kitchen in {t} cost?', 'What will my {t} project cost?', 'Can you give me a price for {t} before you visit?', 'How do you price a room in {t}?', 'How much do fitted wardrobes or a kitchen cost in {t}?', 'When will I know the cost of my {t} project?'],
   ['Because everything is made to measure, we price your {t} room after the free design visit, with an itemised quote listing every cabinet, door and fitting.', 'Every {t} job is made to measure, so the price comes after the free design visit, as an itemised quote with every part listed.', 'We can&rsquo;t price a {t} room before seeing it: after the free visit our designers send an itemised quote covering every cabinet, door and fitting.', 'Our surveyor gives you a rough idea at your {t} home, and the designers then send the real price as an itemised quote, fitting included.', 'There&rsquo;s no fixed price list, because each {t} room is made to measure, so you get an itemised quote after the free design visit.', 'The free design visit in {t} comes first, and after it you get an itemised quote listing every cabinet, door and fitting.']),
 'showroom': (['Can I visit your showroom from {t}?', 'Is there a showroom near {t} I can visit?', 'Where can {t} customers see your work?', 'Can I see your kitchens in person before my {t} visit?', 'Where&rsquo;s your showroom, coming from {t}?'],
   ['Yes, our showroom is at 3 Brassey Close, Peterborough PE1 2AZ, about {mi} miles from {t}, open Monday to Friday 8am to 6pm and Saturday 10am to 2pm, so please call 01733 686767 before you travel.', 'Our showroom is in Peterborough, at 3 Brassey Close, PE1 2AZ, roughly {mi} miles from {t}, open weekdays 8am to 6pm and Saturdays 10am to 2pm, so call 01733 686767 before you travel.', 'You can see our work at 3 Brassey Close, Peterborough PE1 2AZ, open Monday to Friday 8am to 6pm and Saturday 10am to 2pm, and from {t} it&rsquo;s worth calling 01733 686767 before the drive.', 'Yes, {t} customers are welcome at 3 Brassey Close, Peterborough PE1 2AZ, Monday to Friday 8am to 6pm or Saturday 10am to 2pm, ideally after a quick call to 01733 686767.', 'It&rsquo;s at 3 Brassey Close, Peterborough PE1 2AZ, open Monday to Friday 8am to 6pm and Saturday 10am to 2pm, and if you&rsquo;re coming from {t}, call 01733 686767 before you set off.']),
 'uneven': (['Can you fit furniture in an older {t} home with uneven walls?', 'Are uneven walls a problem in my {t} house?', 'Do you work in older houses around {t}?', 'Can you fit wardrobes in a {t} house with sloping floors?', 'Will fitted furniture work in an old house in {t}?'],
   ['Yes, we measure every wall in your {t} home, build bigger pieces in sections so they get up narrow stairs, and scribe the panels on site so there are no gaps.', 'Not at all, older {t} houses are part of the job, and we scribe every panel to the walls on site, building larger pieces in sections for tight stairs.', 'We do, often, and in older houses around {t} and {v0} we measure every surface, make big pieces in sections and scribe them to the wall so nothing gaps.', 'Yes, because each panel is scribed on site to your {t} walls and floors, and larger units are made in sections to get through narrow doors and stairs.', 'Yes, uneven walls in {t} homes are normal for us: we measure everything, build in sections where access is tight and scribe the panels to fit on site.']),
 'newbuild': (['Can you replace the kitchen in a newer {t} home?', 'I&rsquo;ve bought a new build in {t}: can you replace the kitchen?', 'Do you fit kitchens in new builds around {t}?', 'Can you upgrade a builder&rsquo;s kitchen in {t}?'],
   ['Yes, we plan the new kitchen around the existing plumbing and sockets in your {t} home where we can, and measure for wardrobes or a media wall at the same visit.', 'Of course, we design the new kitchen around the services your {t} home already has, and can measure up for wardrobes or a media wall while we&rsquo;re there.', 'We do, and in newer {t} homes we work around the plumbing and sockets already there, and the same visit can cover wardrobes or a media wall.', 'Yes, new builds around {t} are straightforward, as we keep to the existing plumbing and sockets where possible and can measure for wardrobes on the same visit.']),
 'samples': (['Can I see doors and colours before I decide on my {t} project?', 'Will I see samples at my {t} design visit?', 'Can {t} customers look at finishes before choosing?', 'Do you bring door samples to {t}?'],
   ['Yes, our surveyor brings door and colour swatches to your {t} design visit, and you can see full displays at our Peterborough showroom.', 'Yes, swatches come with the surveyor to the {t} design visit, and you&rsquo;re welcome to see full displays at Brassey Close in Peterborough.', 'Yes, the surveyor brings swatches of doors and colours to your {t} home, and the full range is on display at our Peterborough showroom.', 'We bring door and colour swatches to every {t} design visit, and full-size displays are at our Peterborough showroom.']),
 'guarantee': (['Is the work guaranteed in {t}?', 'What guarantee do {t} customers get?', 'Is my {t} kitchen or wardrobe guaranteed?', 'Do you guarantee the fitting in {t}?'],
   ['Yes, everything we make and fit in {t} comes with our 12-month guarantee, and our own team does the fitting.', 'Your {t} furniture is covered by our 12-month guarantee, and it&rsquo;s fitted by our own team, not subcontractors.', 'Yes, every {t} job carries our 12-month guarantee, and the fitting is done by ABJ&rsquo;s own fitters.', 'Yes, we guarantee everything we make and fit in {t} for 12 months, and our own team does the fitting.']),
 'far': (None,
   ['No, we regularly travel to {t} for design visits and fitting days, and we plan the fitting so the job is done properly without rushing.', 'Not at all, our team is in and around {t} often, and we plan the fitting days so nothing is rushed.', 'No, {t} is well within our 100-mile area, and we plan visits and fitting days so the work is done properly.', 'No, we cover {t} and villages like {v0} regularly, planning each fitting so it&rsquo;s done properly.', 'Not for us, as we travel to {t} for visits and fitting, and book full days so the job isn&rsquo;t rushed.']),
}
FAR_MI = ['No, {t} is about {mi} miles from our workshop as the crow flies, and we plan design visits and fitting days so the work is done properly.',
          'Not at all, it&rsquo;s roughly {mi} miles from Brassey Close to {t}, and we book full days so nothing is rushed.',
          'No, at around {mi} miles in a straight line, {t} is well inside our 100-mile area, and fitting days are planned properly.',
          'No, our team covers the {mi} or so miles to {t} regularly, and we plan visits and fitting so the job is done right.',
          'Not for us, {t} is about {mi} miles away as the crow flies, and we arrange the visit and fitting days around you.']
REPEAT_IN_FAQ = [
    (re.compile(r'(?:No\. )?It&rsquo;s about (\d+) miles from our workshop as the crow flies\. We plan (?:design )?visits and fitting days so the work is done properly\.'), 'farmi'),
]


def main():
    files = sorted(glob.glob(os.path.join(HERE, 'data', '*.json')))
    # count repeated split items / tips across pages, to know which to localise
    from collections import Counter
    items_c, tips_c, ftext_c, sent_c = Counter(), Counter(), Counter(), Counter()
    D = [json.load(open(f)) for f in files]
    for d in D:
        for m in d['modules']:
            if m['type'] == 'split': items_c.update(m['items'])
            if m['type'] == 'route': tips_c[m['tip'][1]] += 1
        for f in d['faq']:
            if not isinstance(f, str): ftext_c[f[1]] += 1
        for m in d['modules']:
            if m['type'] in ('route', 'map', 'split'):
                for p in re.split(r'(?<=\.) ', m['text']): sent_c[p] += 1
    for fpath, d in zip(files, D):
        slug = d['slug']; t = d.get('short') or d['name']
        v = [x for x in d.get('villages', []) if x != d['name']] or [d['county']]
        v = (v * 3)[:3]
        mi = (re.search(r'(\d+) miles', json.dumps(d)) or [0, '40'])[1]
        pick = lambda pool, slot: pool[H(slug, slot) % len(pool)]
        def art(s):
            for tok, val in (('{t}', t), ('{T}', d['name']), ('{v0}', v[0]), ('{v1}', v[1]), ('{v2}', v[2])):
                if val[:1] in 'AEIOU': s = s.replace('a ' + tok, 'an ' + tok).replace('A ' + tok, 'An ' + tok)
            return s
        fill = lambda s: art(s).replace('{t}', t).replace('{T}', d['name']).replace('{v0}', v[0]).replace('{v1}', v[1]).replace('{v2}', v[2]).replace('{mi}', mi).replace('{c}', d['county'])
        # hero lead: replace closing sentence if it is a shared one
        lead = d['hero']['lead']; parts = re.split(r'(?<=\.) ', lead)
        if len(parts) >= 2 and t not in parts[-1] and d['name'] not in parts[-1]:
            parts[-1] = fill(pick(LEAD, 'lead')); d['hero']['lead'] = ' '.join(parts)
        for m in d['modules']:
            ty = m['type']
            if ty in ('route', 'map'):
                ps = re.split(r'(?<=\.) ', m['text'])
                ps = [p if sent_c[p] < 2 else fill(pick(RTAIL, 'rt' + str(i))) for i, p in enumerate(ps)]
                m['text'] = ' '.join(ps)
            if ty == 'route':
                if m['title'] == 'From our workshop to your door': m['title'] = fill(pick(TITLE_RT, 'rtt'))
                m['steps'] = [fill(pick(P, 's%d' % i)) for i, P in enumerate([S1, S2, S3, S4])]
                if tips_c[m['tip'][1]] > 1:
                    m['tip'][1] = fill(pick(TIP, 'tip'))
            if ty == 'band':
                m['items'] = [fill(pick(B, 'b%d' % i)) for i, B in enumerate(BAND)]
            if ty in ('tabs', 'cards'):
                m['text'] = fill(pick(HM_TEXT, 'hm'))
                m['desc'] = {k: fill(pick(DESC[k], 'd' + k)) for k in m['types']}
                m['ideas'] = {k: fill(pick(IDEA[k], 'i' + k)) for k in m['types']}
                m['h3'] = {k: fill(pick(H3[k], 'h' + k)) for k in m['types']}
            if ty in ('bento', 'index'):
                if m.get('text'): m['text'] = fill(pick(MK_TEXT, 'mk'))
                if ty == 'bento': m['also'] = fill(pick(ALSO, 'also'))
            if ty == 'split':
                ps = re.split(r'(?<=\.) ', m['text'])
                ps = [p if sent_c[p] < 2 else fill(pick(SPLIT_TAIL, 'st' + str(i))) for i, p in enumerate(ps)]
                m['text'] = ' '.join(ps)
                tok = [' in ' + t, ' around ' + v[0], ' in ' + v[1], ' across ' + t]
                m['items'] = [x if (items_c[x] < 2 or t in x) else x[:-1] + tok[(H(slug, 'it', str(i)) + i) % 4] + '.' for i, x in enumerate(m['items'])]
        # FAQs
        nf = []
        has_far = any((not isinstance(f, str)) and 'too far' in f[0] for f in d['faq'])
        for i, f in enumerate(d['faq']):
            if f == 'far' and has_far: continue
            if isinstance(f, str):
                qs, ans = FAQ[f]
                qi = H(slug, 'q' + f)
                q = (('Is %s too far for you?' % d['name']) if f == 'far' else fill(qs[qi % len(qs)]))
                a = fill(ans[qi % len(ans)] if f != 'far' else pick(ans, 'a' + f))
                if f == 'cost': a = a + ' ' + FIN1
                nf.append([q, a])
            else:
                q, a = f
                if re.search(r'It&rsquo;s about \d+ miles from our workshop as the crow flies', a) or 'We plan design visits and fitting days so the work is done properly.' in a:
                    a = fill(pick(FAR_MI, 'farmi'))
                nf.append([q, a])
        d['faq'] = nf
        if 'det_text' in d and t not in d['det_text'].split('<a')[0]:
            pre, post = DET[H(slug, 'det') % len(DET)]
            d['det_text'] = fill(pre) + '<a href="tel:01733686767">call 01733 686767</a>' + fill(post)
        d['book_text'] = fill(pick(BOOK, 'book'))
        json.dump(d, open(fpath, 'w'), ensure_ascii=False)
    return len(files)




def residual():
    """Any sentence still shared by two or more pages gets a page-only token."""
    from collections import Counter
    files = sorted(glob.glob(os.path.join(HERE, 'data', '*.json')))
    D = [json.load(open(f)) for f in files]
    SKIP = {'slug', 'name', 'short', 'county', 'img', 'alt', 'variant', 'pos', 'type', 'kicker', 'map_near', 'villages', 'rel', 'types', 'rooms'}
    def walk(o, fn, key=None):
        if isinstance(o, dict):
            return {k: (v if k in SKIP else walk(v, fn, k)) for k, v in o.items()}
        if isinstance(o, list):
            if key == 'faq': return [walk(x, fn, 'faqitem') for x in o]
            return [walk(x, fn, key) for x in o]
        if isinstance(o, str): return fn(o)
        return o
    c = Counter()
    for d in D:
        seen = set()
        def count(sv):
            for p in re.split(r'(?<=[.?!]) ', sv): seen.add(p)
            return sv
        walk(d, count); c.update(seen)
    n = 0
    for f, d in zip(files, D):
        t = d.get('short') or d['name']
        def fix(sv):
            nonlocal n
            out = []
            for p in re.split(r'(?<=[.?!]) ', sv):
                if c[p] > 1 and re.search(r'[.?!]$', p) and len(p.split()) >= 2 and '<' not in p and t not in p and d['name'] not in p and 'Interest-free finance' not in p:
                    w = len(p.split()); end = p[-1]; body = p[:-1]
                    if end == '?':
                        q = body + (' from ' + t if (' in ' in body and w <= 5) else ' in ' + t) + '?'
                    elif w <= 7:
                        q = body + ', ' + t + '.'
                    elif 'your home' in body:
                        q = body.replace('your home', 'your ' + t + ' home', 1) + end
                    elif body.startswith('We '):
                        q = 'In ' + t + ', we ' + body[3:] + end
                    else:
                        q = body + ' in ' + t + end
                    out.append(q); n += 1
                else:
                    out.append(p)
            return ' '.join(out)
        nd = walk(d, fix)
        json.dump(nd, open(f, 'w'), ensure_ascii=False)
    return n


if __name__ == '__main__':
    print(main(), residual())
