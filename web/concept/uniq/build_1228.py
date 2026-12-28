import json
R={}
def put(old,d):
    for p,n in d.items(): R.setdefault(p,[]).append([old,n])
put("Slide to the amount you would be comfortable spending and see what it typically covers.",{
"/bespoke-decors-peterborough":"Drag the slider to a figure that suits you and we will show what it usually buys.",
"/bespoke-office-renovations":"Pick the figure you have in mind for the room and see roughly how far it goes.",
"/bespoke-bedrooms-abj":"Set the amount you have put aside for the bedroom and see what that tends to cover.",
"/bespoke-wardrobes":"Move the slider to your budget for wardrobes and we will show what to expect for it.",
"/bespoke-kitchens":"Choose a kitchen budget you are happy with and see what usually fits inside it.",
"/bespoke-hallways":"Pick a figure that feels right for your home and see how far it normally stretches.",
"/bespoke-storage-solutions":"Put in what you would like to spend and get an idea of what comes back for the money.",
"/luxury-worktops-abj":"Move the marker to the most you want to spend and see what is realistic at that level.",
"/bathroom-cabinetry":"Start with the number you have in mind and the planner will show what it generally pays for.",
"/fitted-wardrobes-sloping-ceilings":"Tell the planner what you can spend and it will show you what is usually possible.",
"/sliding-wardrobes":"Slide along to your budget and see, in plain terms, what it would normally get you.",
"/under-stairs-storage":"Set a sum you are comfortable with and find out what it generally stretches to.",
"/walk-in-wardrobes":"Choose your limit on the slider and see the sort of project that usually sits within it.",
"/alcove-units":"Pick an amount, large or small, and see what people usually get for it."})
put("Every kitchen is made to measure, so we don’t give prices before seeing the room: our surveyor gives you a rough idea at the free design visit, and our designers then work out the real cost, fitting included.",{
"/bespoke-kitchens":"There is no price list, because no two of our kitchens are the same size. The surveyor can tell you roughly what to expect when they visit, and the designers give the full figure, with fitting, once your design is drawn.",
"/case-study-kings-road-kitchen-peterborough":"We only put a price on a kitchen once we have seen the room: a rough figure from the surveyor at the free visit, then the full cost with fitting from our designers.",
"/case-study-handleless-island-kitchen":"For your own room, the surveyor would give you a rough figure on the day of the visit, and the designers would price it properly, fitting included, once it is drawn.",
"/kitchen-design-peterborough":"The design comes first and the price follows it. Our surveyor can give you a rough idea on the day, and the designers work out the full cost, fitting and all, from the finished drawing.",
"/handleless-kitchens-peterborough":"It depends on the run of units, the handle rail and the finish, so we measure before we talk money. You will hear a rough figure from the surveyor at the free visit, and the full cost with fitting once the design is done.",
"/kitchen-cost-peterborough":"It comes down to the room, which is why we look before we quote. Expect a rough figure from the surveyor on the day, followed by the real cost from our designers, with fitting in it.",
"/shaker-kitchens-peterborough":"The door, the worktop and the size of the room all move the price. The surveyor will talk rough numbers at the free visit, then our designers price the finished design with fitting included.",
"/kitchen-fitters-peterborough":"We fit the kitchens we make, so the cost covers both. The surveyor gives you a rough idea on the free visit and our designers confirm the full amount once the kitchen is drawn up."})
put("Your ABJ designer draws up the real design at your free visit.",{
"/media-walls":"Once we have measured the wall, an ABJ designer draws the real one.",
"/bespoke-bedrooms-abj":"Your actual bedroom is drawn by an ABJ designer after the free visit.",
"/bespoke-wardrobes":"The wardrobes we build are drawn separately by our designers, from our own measurements.",
"/bespoke-kitchens":"The kitchen we make for you is designed by our team once your room has been measured.",
"/sliding-wardrobes":"We measure the opening ourselves, then our designers draw the doors you will get.",
"/walk-in-wardrobes":"Our surveyor measures the space before a designer draws the finished room.",
"/kitchen-design-peterborough":"After the survey, one of our designers turns your ideas into the working design.",
"/handleless-kitchens-peterborough":"Our designers draw the final version after we have measured up at home.",
"/shaker-kitchens-peterborough":"The final drawing comes from our own designers, once the survey is done."})
put("We are based in Peterborough and work across a 100-mile radius, including Stamford, Oundle, Market Deeping, Bourne, Spalding, Huntingdon, St Ives, Ely, Wisbech, Oakham and Cambridge.",{
"/kitchen-cabinets-peterborough":"Peterborough is home, and we travel up to 100 miles from it. Stamford, Bourne, Huntingdon, Cambridge and Oakham are all well within reach.",
"/supply-only-kitchens-peterborough":"Anywhere within about 100 miles of our Peterborough workshop, which takes in Spalding, Wisbech, Ely, St Ives, Stamford and Cambridge.",
"/utility-boot-rooms-peterborough":"Up to 100 miles from Peterborough. Nearby that means places such as Oundle, Market Deeping, Stamford and Bourne; further out, Cambridge, Ely and Oakham.",
"/kitchen-showroom-peterborough":"From Peterborough itself and from towns up to 100 miles away, among them Stamford, Huntingdon, Spalding, Wisbech and Cambridge.",
"/handleless-kitchens-peterborough":"We design and fit handleless kitchens up to 100 miles from Peterborough, so Cambridge, Huntingdon, Oakham, Ely and Spalding are all inside our area.",
"/media-wall-cost-peterborough":"Media walls are built in Peterborough and fitted within 100 miles of it, from Stamford and Oundle to St Ives, Cambridge and Wisbech.",
"/shaker-kitchens-peterborough":"Draw a circle 100 miles around Peterborough and we cover it: Stamford, Market Deeping, Bourne, Huntingdon, Ely, Oakham and plenty more."})
put("We’ll show you a guide price worked out from our real quotes for fitted furniture made in our Peterborough workshop and fitted by our team.",{
"/bespoke-hallways":"You’ll get a guide price based on what we have really quoted for fitted furniture, made here and put in by our own people.",
"/bespoke-storage-solutions":"The figure you see comes from genuine ABJ quotes for furniture we have built in Peterborough and fitted ourselves.",
"/bathroom-cabinetry":"We compare it with real quotes for our own fitted furniture and show you a guide price.",
"/under-stairs-storage":"It is matched against quotes we have given for fitted furniture, and you get a guide price back.",
"/alcove-units":"The answer is a guide price, taken from actual quotes for pieces our workshop has made and our fitters have installed."})
put("We are based in Peterborough and fit across a 100-mile radius, including Stamford, Oundle, Market Deeping, Bourne, Spalding, Huntingdon, St Ives, Ely, Wisbech, Oakham and Cambridge.",{
"/sliding-wardrobes":"We fit sliding wardrobes up to 100 miles from Peterborough, including Huntingdon, Cambridge, Stamford, Spalding and Wisbech.",
"/under-stairs-storage":"Our workshop is in Peterborough and our fitters travel up to 100 miles, so Oundle, St Ives, Bourne, Ely and Oakham are all covered.",
"/walk-in-wardrobes":"Everywhere from Peterborough out to about 100 miles. Stamford, Market Deeping, Cambridge, Huntingdon and Ely are a few of the places inside that.",
"/alcove-units":"If you live within 100 miles of Peterborough, we can come to you. That includes Stamford, Spalding, St Ives, Wisbech and Cambridge.",
"/cabinet-makers-peterborough":"The workshop is in Peterborough and we install within 100 miles of it, in towns such as Bourne, Oakham, Oundle, Huntingdon and Ely."})
put("Our own fitters install it, covered by our minimum 12-month guarantee.",{
"/handleless-kitchens-peterborough":"Our team fits it and lines up every rail, with our guarantee of at least 12 months behind it.",
"/kitchen-cost-peterborough":"The people fitting it work for ABJ, and you have at least 12 months’ guarantee afterwards.",
"/media-wall-cost-peterborough":"We fit the wall ourselves and back it with a guarantee of at least 12 months.",
"/shaker-kitchens-peterborough":"ABJ fitters put it in, and our guarantee runs for at least 12 months from there.",
"/kitchen-fitters-peterborough":"The same company that made it fits it, with a guarantee of at least 12 months."})
put("Once you approve the design, your kitchen takes four to six weeks to make and usually one to two weeks to fit.",{
"/handleless-kitchens-peterborough":"Allow four to six weeks for us to make it after you sign off the design, then one to two weeks for fitting.",
"/kitchen-cost-peterborough":"Making it takes four to six weeks from the day the design is agreed, and fitting is normally done in one to two weeks.",
"/shaker-kitchens-peterborough":"From sign-off, count on four to six weeks in the workshop and another one to two weeks at your house.",
"/kitchen-fitters-peterborough":"Fitting itself usually takes one to two weeks. Before that we need four to six weeks to make the kitchen, starting when you approve the design."})
put("Tell us about your room and we will arrange a visit to measure, listen and talk through ideas.",{
"/bespoke-kitchens":"Give us a few details about the kitchen and we will book a time to come and measure it.",
"/luxury-worktops-abj":"Let us know about the kitchen and the worktop you have in mind, and we will come out to measure and talk it over."})
put("You will receive a 3D design and an itemised quote, with no pressure to go ahead.",{
"/bespoke-kitchens":"After that you get a 3D design and an itemised quote, and it is entirely up to you what happens next.",
"/luxury-worktops-abj":"A 3D design and itemised quote follow, and there is no obligation to order.",
"/about-abj":"We will then send a 3D design and an itemised quote, and leave the decision with you."})
put("After the free design visit you receive an itemised quote.",{
"/under-stairs-storage":"You get an itemised quote once we have visited and measured.",
"/walk-in-wardrobes":"We visit free of charge, then send a quote with every item listed.",
"/alcove-units":"Once we have seen the alcoves, an itemised quote follows."})
put("Book a free design visit or send a few photos on WhatsApp.",{
"/kitchen-cost-peterborough":"Have us round for a free visit, or WhatsApp us some photos to start with.",
"/design-your-room":"Book the free visit, or WhatsApp us a couple of photos of the room.",
"/3d-designs":"Ask us for a free visit, or WhatsApp some photos of the room first."})
put("Our surveyor measures the room and gives you a rough idea of cost, then our designers send a 3D design with an itemised quote, including fitting.",{
"/kitchen-cost-peterborough":"You will get a rough idea of cost from the surveyor while they are there, and a 3D design with an itemised quote, fitting included, afterwards.",
"/design-your-room":"We measure, talk through your ideas and give you a rough cost, and our designers follow up with a 3D design and a full itemised quote that includes fitting.",
"/3d-designs":"The surveyor takes the measurements and gives you a rough cost, and a 3D design follows from our designers with an itemised quote that includes fitting."})
put("You see it in 3D with an itemised quote, so you know the exact price.",{
"/media-wall-cost-peterborough":"We send a 3D picture of the wall and an itemised quote, so there is no guessing about the price.",
"/budget-planner":"Your design arrives in 3D with each item priced, so the total is clear before you decide."})
put("The small things that make a kitchen easier to live with, filmed in kitchens we made and fitted.",{
"/bespoke-kitchens":"Short clips from kitchens we made and fitted, showing the details people use every day."})
B="/bathroom-cabinetry"
put("We provide a clear itemised quote after your free design survey.",{B:"The quote lists each piece, so you can see what everything costs."})
put("We visit your home, measure the space, discuss your requirements and prepare a design proposal.",{B:"Someone comes out, measures the bathroom, asks how you use it and puts a design together."})
put("For many projects, this includes 3D visuals so you can see the layout before manufacturing begins.",{B:"Many designs come with 3D visuals, so you can check the layout before anything is made."})
put("We cover Peterborough and towns within roughly a 100-mile radius, including Stamford, Market Deeping, Spalding, Huntingdon, Wisbech, Oundle, Ely, Cambridge, Bedford, Northampton, Grantham and surrounding areas.",{B:"Yes, if you are within about 100 miles of Peterborough. That covers Stamford, Market Deeping, Huntingdon, Ely, Cambridge, Bedford, Grantham and many places in between."})
put("We’ll measure up and send you a 3D design with an itemised quote.",{"/bespoke-hallways":"After measuring the space, we send a 3D design and a quote with each item listed."})
put("When you love it, book a free design visit with your design.",{"/bespoke-bedrooms-abj":"Once it feels right, book a free visit and we will start from your design."})
put("We’ll visit, measure up and send a 3D design with an itemised quote.",{"/walk-in-wardrobes":"We’ll come and measure, and your 3D design and itemised quote will follow."})
put("We’ll measure up and send a 3D design with an itemised quote.",{"/cabinet-makers-peterborough":"Once we have measured, you get a 3D design and an itemised quote for the piece."})
H="/case-study-handleless-island-kitchen"
for a,b in [
("Every project is priced around the room, so here is how the investment and the timings are worked out.","What a kitchen like this involves, from the price to the weeks it takes."),
("Every ABJ kitchen is designed and priced around the room in front of us, so there is no off-the-shelf price for a project like this.","A handleless island kitchen like this one is not something we can price from a list."),
("The investment is shaped by the size of the space, the door and worktop finishes, the appliances you choose and how much tall, island and feature joinery is involved.","Island size, the number of tall units, the worktop and your choice of appliances make the most difference."),
("After a free design visit you receive a clear, itemised quotation, so you can see exactly where the budget goes and adjust the specification before anything is made.","The quote is itemised, so if the total is higher than you hoped you can see what to change before we make anything."),
("Once the design is signed off, the furniture is made to order in our Peterborough workshop, which typically takes around four to six weeks.","We make the furniture in our Peterborough workshop after you approve the design, normally in four to six weeks."),
("Installation by our own fitters then usually takes one to two weeks for a kitchen, depending on the size of the project and worktop templating.","Our fitters then need one to two weeks, depending on the size of the room and when the worktop is templated."),
("Your quotation confirms the expected programme for your own home.","The expected dates for your own kitchen are set out in the quote."),
("See the rooms and services behind this project, or browse more of our finished work.","Take a look at the services we used here, or at other rooms we have finished."),
("Book a free, no-obligation design visit, or come and see us at our Peterborough showroom at 3 Brassey Close, Peterborough, PE1 2AZ.","Arrange a free visit with no obligation, or call in at the showroom: 3 Brassey Close, Peterborough, PE1 2AZ.")]: put(a,{H:b})
put("Cabinets, doors and panels are made to the design in our own workshop.",{"/kitchen-fitters-peterborough":"Everything is cut and built in our workshop to match the approved design."})
L="/handleless-kitchens-peterborough"
put("We measure the room and talk through the doors, colours and handles you like.",{L:"We measure up and talk about finishes, rails and how you want the drawers to open."})
put("You see the kitchen in 3D in your chosen style, with an itemised quote.",{L:"Your kitchen comes back to you in 3D, with a quote that lists every item."})
put("Cabinets and doors are made to your room in our own workshop.",{L:"Our workshop makes the units and doors to the sizes we took."})
D="/3d-designs"
for a,b in [
("Planning fitted furniture around a budget","What a 3D design tells you"),
("Most people start with a figure in mind and no idea what it buys.","It is hard to picture a finished room from a flat plan."),
("The planner answers that the other way round: you give the figure, and it shows the size, style and finish that figure typically covers, using the same guide ranges as our cost guides.","A 3D design shows the doors, colours and worktop together, so you can judge the whole room instead of a row of boxes on paper."),
("Because everything is made to the room, the planner can only be a guide.","The design is drawn from the measurements our surveyor takes at your home."),
("Size, door style and worktop make the biggest difference, so two rooms on the same budget can look very different.","That means a sloping ceiling, a chimney breast or an awkward corner is dealt with on screen first."),
("Your designer will show you where the money goes and what each choice changes.","When you ask for a change, your designer updates the drawing so you can see the difference."),
("Is the budget planner a quote?","Are these pictures photos of real rooms?"),
("It is a guide based on recent quotes for work we have made and fitted.","They are design visuals, drawn by our team before the room is made."),
("Your exact price comes with your 3D design after a free home visit.","For finished work, have a look at our gallery and case studies."),
("Do I have to tell you my budget?","Can I change the design once I have seen it?"),
("No, but it helps. When your designer knows the figure you are comfortable with, they can design to it from the start instead of showing you something you would not choose.","Yes, that is what this stage is for. Tell your designer what you would change and they will redraw it before you approve anything."),
("What does the budget cover?","What does the 3D design show?"),
("Making your furniture to measure in our Peterborough workshop, delivering it and fitting it with our own team.","The furniture we will make for the room, with the doors, colours and worktop you have chosen."),
("Appliances, sinks and taps, plumbing, electrics and building work are priced separately; the planner lists what is separate for each choice.","Plumbing, electrics and building work are priced separately if you need them."),
("What if my budget is lower than the planner shows?","Will the finished room look the same?"),
("Tell us anyway. We will say honestly what is possible, and where a different size, finish or worktop would bring the price down.","We make the furniture from the design you approve. Colours on a screen can vary, which is why the surveyor brings real swatches to your visit."),
("What happens after I book a design visit?","Can I try a design myself first?"),
("Our surveyor measures the room and talks through what you want.","Yes, the room designer on this site lets you play with layouts and colours."),
("Our designers then send a 3D design with an itemised quote, including fitting.","You can send us what you come up with and our designers will take it from there.")]: put(a,{D:b})
news=[n for v in R.values() for _,n in v]
import collections,re
s=collections.Counter(x.strip() for n in news for x in re.split(r'(?<=[.!?])\s+',n)); print('dup new:',[k for k,c in s.items() if c>1])
json.dump(R,open('web/concept/uniq/uniq_1228.json','w'),ensure_ascii=False,indent=0)
print(len(R),'pages',len(news),'changes')
