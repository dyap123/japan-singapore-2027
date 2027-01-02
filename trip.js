// Trip content. Edit this file to change the plan.
// Stop: [time, name, place key or 0, legs used to get here, note, warning, tag]  tag: 'add' = suggestion, 'old' = from the hidden Itinerary tab
const DAYS=[
{d:3,w:'Sun',c:'Fly',t:'Fly to Tokyo',s:'ZIPAIR ZG029, San Jose 10:20 AM. Lands Narita 2:30 PM on Monday.',x:[]},
{d:4,w:'Mon',c:'Tokyo',t:'Land and Kagurazaka',s:'One change from Narita to the Airbnb area.',x:[
['2:30 PM','Land at Narita, Terminal 1','NRT T1',0,'Immigration, bags, McDonald\'s, IC card on your phone.'],
['7 PM','Kagurazaka Station (home base)','Kagurazaka',2,'Access Express trains are infrequent, so check the next one before eating. The Skyliner is the faster, pricier backup.'],
['7 PM','Pain des Philosophes','painphil',1,'Bakery, only if you make it in time.'],
['8 PM','Menya Inoichi Kagurazaka','inoichi',1,'Ramen. One listing gives dinner as 5:30 to 9 PM.','Go by 8:15. If the flight is late this will probably be shut.'],
['10 PM','7-Eleven snacks, sleep',0,0,'']],h:0},
{d:5,w:'Tue',c:'Tokyo',t:'Tsukiji and Ginza',s:'All on foot once you reach Tsukiji.',x:[
['7 AM','Tsukiji Outer Market','tsukiji',3,'Breakfast crawl.'],
['9 AM','Age.3 fried sandwiches','age3',1,'','Listed hours are 11 AM to 7 PM, so 9 AM won\'t work. Try it after lunch.'],
['10 AM','Art Aquarium','artaq',1,'Listed 10 AM to 7 PM. Its final Ginza run ends Jan 6, so you just catch it.'],
['11 AM','NOA Cafe or Ginza Cafe','noa',1,'NOA for waffles and egg sando. Ginza Cafe for fluffy pancakes.'],
['12 PM','Ginza Sony Park','sonypark',1,''],
['1 PM','Seiko Museum','seiko',1,''],
['2 PM','Muji Ginza','muji',1,'Snack first.'],
['3 PM','Itoya and Gentle Monster','itoya',1,'Itoya is the stationery tower.'],
['4 PM','Ginza Six','ginza6',1,''],
['5 to 7 PM','Uniqlo Ginza','uniqlo',1,'Carry your passport for tax-free shopping.'],
['8 PM','Seafood Buffet Ginza Happo','happo',1,'Crab buffet, roughly ¥10,000 to ¥12,500 each. Pay on the day. Go by the time on your confirmation.'],
['Late','Iroriya salmon roe bowl','iroriya',0,'Your 2 AM note. Weeknights it is listed 6 PM to 3 AM, dinner only. It would be a second dinner after Happo.']],h:3},
{d:6,w:'Wed',c:'Tokyo',t:'Tattoo day, then Shibuya',s:'Ikebukuro in the morning, Harajuku and Shibuya after.',x:[
['8 AM','Akagi Shrine','akagi',1,'Quick snack on the way.'],
['9 AM','Akahitomi Studio','studio',4,'Your plan allows 37 minutes. The appointment is at 11, so there is time for breakfast in Ikebukuro first.'],
['12 PM','Ramen at 点心',0,0,'I couldn\'t tell which shop this is. Orion Shokudo from your food list is the other ramen option on this side of town.'],
['2 PM','Izumo unagi','izumo',1,'Nishi-Ikebukuro.'],
['3 PM','Stüssy Harajuku','stussy',3,''],
['4 PM','Harajuku and Takeshita Street','takeshita',1,'','Takeshita is also on Friday at 1 PM. Keep one.'],
['5 PM','Dinner: Uobei or Momo Paradise','uobei',1,'Map goes to Uobei Dogenzaka.'],
['6 PM','Shibuya Crossing','crossing',1,''],
['7 PM','Sonny Angels and Smiskis',0,0,'Shibuya shops. Many close around 8 or 9 PM.'],
['8 PM','Shibuya Sky','shibuyasky',1,'Last entry listed as 9:20 PM.','Tickets go on sale two weeks ahead, so Jan 6 is already selling.'],
['10 PM','Mega Don Quijote','donki',1,'']],h:3,hn:'Your sheet says the last train is 12:30 AM. I couldn\'t confirm that and there is a change, so check it that night.'},
{d:7,w:'Thu',c:'Tokyo',t:'Shrines, teamLab, Akihabara',s:'A big walking morning, about 2 hours on foot.',x:[
['7 AM','Yasukuni Shrine','yasukuni',2,'','Factory bakery is listed as opening at 10 AM. Get breakfast from a convenience store instead.'],
['9 AM','Yushukan museum','yushukan',1,'Listed 9 AM to 4:30 PM, so it won\'t be open at 8.'],
['10 AM','Imperial Palace East Gardens','palace',1,''],
['12 PM','Hie Shrine','hie',1,'The red torii tunnel. This is the longest walk of the day.'],
['1 PM','Famima Park Azabudai','famima',1,'FamilyMart\'s flagship store, open 24 hours.'],
['1:30 PM','Latte Graphic','latte',1,'Listed 7 AM to 10 PM.'],
['2 PM','teamLab Borderless','teamlab',1,'Azabudai Hills.','Your Overview tab says teamLab Planets, which is a different building in Toyosu. Book Borderless.'],
['5:45 PM','Radio Kaikan and Animate','radio',3,'Radio Kaikan and Animate are listed as closing at 8 PM.','Shop first and eat after. Your sheet has dinner at 6 and shops at 7, which leaves under an hour.'],
['6:45 PM','Mandarake, Surugaya, Jungle','mandarake',1,'Mandarake is listed noon to 8 PM.'],
['8 PM','Dinner, then maid cafe',0,0,'The closest match I found for nikoniko ramen is Nico Nico Maze Noodles and Curry, about 4 minutes from the station.']],h:3},
{d:8,w:'Fri',c:'Tokyo',t:'Harajuku, then Shinjuku night',s:'Stay in Harajuku until 4. Only then go to Shinjuku.',x:[
['7 AM','Meiji Jingu','meiji',3,'Gates open 6:40 AM in January. Quietest hour of the day.'],
['9 AM','Yoyogi Park','yoyogi',1,'Right next door. Buy breakfast on the way in and eat it here.'],
['10 AM','Coffee around Cat Street',0,0,'Most Harajuku shops open around 11, so sit down and warm up.'],
['11 AM','Menchirashi','menchirashi',1,'Carbonara udon. Doors listed at 11:30, and people queue from about 11.'],
['1 PM','Takeshita Street','takeshita',1,''],
['2 PM','Omotesando and Evisu','omotesando',1,'Evisu is on your shopping list. Stay in Harajuku, since Moffu is here.'],
['3 PM','Capybara Cafe Moffu','moffu',1,'30 minutes. Be there by 2:50, because arriving late cuts your time.'],
['4:15 PM','Sunset from the Tokyo government building','tocho',3,'Free observatory. The sun sets about 4:45, so 5 PM is too late. Check it is open that day.'],
['5 PM','Meet a friend',0,0,'Pick a meeting spot. Shinjuku Station is too big to just say Shinjuku.'],
['6 PM','Dinner: Wagyu Mafia?',0,0,'','Its own site says the Tokyo restaurants are members only, and the address you saved is in Nishiazabu, not Shinjuku. Pick a Shinjuku dinner.'],
['7 PM','Golden Gai and bar hop','goldengai',1,'Tiny bars, many with a cover charge. Bring cash.'],
['11 PM','WARP Shinjuku','warp',1,'Age 20 and over.','Listings say original passport only, and no visible tattoos. Cover the new one.']],h:1,hn:'Trains will have stopped by 1 AM, so take a taxi home.'},
{d:9,w:'Sat',c:'Tokyo',t:'Asakusa, Skytree, Odaiba',s:'Early start for pancakes, then across the river and down to the bay.',x:[
['8:15 AM','Benizuru pancake ticket','benizuru',3,'No reservations. Timed tickets are handed out from 8:30 to the first 60 people.','Leave by 7:45. If Friday ran late, skip this and start at Senso-ji at 9:30.'],
['8:45 AM','Senso-ji and Nakamise','sensoji',1,'Go back for pancakes at your ticket time, from 10.'],
['11:30 AM','Tokyo Skytree','skytree',1,'Walk over the river, or ride one stop. Book a timed ticket.'],
['1:30 PM','Tsujihan, Nihonbashi','tsujihan',3,'The uni seafood bowl from your Brain Dump. Expect a queue.'],
['3:45 PM','Odaiba seaside','odaiba',4,'The Yurikamome train crosses Rainbow Bridge. Sit at the front.'],
['4:45 PM','Sunset, Rainbow Bridge views','odaiba',0,'I read "Tokyo bridge" in your sheet as this view. If you meant Tokyo Tower, tell me.'],
['8 PM','Pack and sleep','Kagurazaka',4,'You leave at 4:45 AM.']],h:0},
{d:10,w:'Sun',c:'Fly',t:'Fly to Singapore',s:'Scoot 8:50 AM, lands 3:30 PM.',x:[
['4:45 AM','Taxi from Kagurazaka','Kagurazaka',0,'Book it on Saturday.','The subway starts too late for the first Skyliner. Taxi to Nippori instead.'],
['5:25 AM','First Skyliner from Nippori','Nippori',1,'A new first train is reported to reach Terminal 1 at 6:03. The older first train arrives about 6:25, which also works.'],
['6:05 AM','Narita check-in','NRT T1',1,'Recent travellers report Scoot in Terminal 1, South Wing. Confirm in the app. Counters usually close an hour before departure.'],
['5 PM','Hawker centre, then unpack',0,0,'With family in Singapore.']],h:0},
{d:11,w:'Mon',c:'Singapore',t:'Gardens by the Bay',s:'From your hidden Itinerary tab. The Planner is empty from here.',x:[
['Afternoon','Cloud Forest and Flower Dome','gbtb',1,'About S$46 each in your notes.','','old'],['7:45 PM','Supertree light show','supertree',1,'Your notes say 7:45 and 8:45 PM.','','old'],['After','Satay by the Bay','satay',1,'','','old']],h:0},
{d:12,w:'Tue',c:'Singapore',t:'Chinatown',s:'From your hidden Itinerary tab.',x:[
['Morning','Buddha Tooth Relic Temple','buddha',1,'','','old'],['Lunch','Maxwell Food Centre','maxwell',1,'Tian Tian chicken rice. Bring small cash.','','old'],['Afternoon','Chinatown Heritage Centre','chc',1,'','','old']],h:0},
{d:13,w:'Wed',c:'Singapore',t:'Little India and Kampong Glam',s:'From your hidden Itinerary tab.',x:[
['Morning','Tekka Centre','tekka',1,'','','old'],['Afternoon','Sultan Mosque','sultan',3,'','','old'],['After','Haji Lane','haji',1,'','','old']],h:0},
{d:14,w:'Thu',c:'Singapore',t:'Sentosa',s:'From your hidden Itinerary tab. Your sheet has no budget for this day.',x:[
['Morning','Universal Studios','uss',2,'S$83 each in your notes.','','old'],['Late','Siloso Beach','siloso',2,'','','old']],h:0},
{d:15,w:'Fri',c:'Singapore',t:'Zoo and Night Safari',s:'Night Safari is in your Overview tab. The zoo is from the hidden one.',x:[
['Morning','Singapore Zoo','zoo',1,'Bus or car from Khatib MRT.','','old'],['Evening','Night Safari','nightsafari',1,'Book a timed slot.']],h:0},
{d:16,w:'Sat',c:'Singapore',t:'Johor Bahru',s:'From your hidden Itinerary tab. Bring passports.',x:[
['Morning','Woodlands Checkpoint','woodlands',1,'The new cross-border train is now due in February, so this is still a bus.','Saturday is a busy day at this crossing. Go early or pick a weekday.','old'],['Day','JB Sentral','jbsentral',1,'Food and shopping.','','old']],h:0},
{d:17,w:'Sun',c:'Singapore',t:'Gardens, Orchard, Joo Chiat',s:'From your hidden Itinerary tab.',x:[
['Morning','Botanic Gardens','botanic',1,'Free.','','old'],['Midday','Orchard Road','ion',4,'','','old'],['Late afternoon','Joo Chiat shophouses','joochiat',2,'','','old']],h:0},
{d:18,w:'Mon',c:'Singapore',t:'Marina Bay',s:'From your hidden Itinerary tab. A loose family day.',x:[
['Sunset','Marina Bay Sands SkyPark','mbs',1,'About $50 for two in your notes.','','old'],['Night','Spectra light show','spectra',1,'','','old']],h:0},
{d:19,w:'Tue',c:'Singapore',t:'Slow day and pack',s:'Family day, or the optional Batam or Bintan ferry. Nothing to map yet.',x:[]},
{d:20,w:'Wed',c:'Fly',t:'Fly home',s:'EVA Air via Taipei, 3:45 PM. Lands San Francisco 6:40 PM.',x:[
['Morning','Jewel Changi','jewel',0,'See the waterfall, then check in.','','old']],h:0}
];
// Food: [area, name, what, when in plan ('' = no day yet), note, place key or search text]
const FOOD=[
['Ginza and Tsukiji','Tsukiji Outer Market','Seafood breakfast','Tue 7 AM','','tsukiji'],
['Ginza and Tsukiji','Age.3','Fried fruit sandwiches','Tue','Listed 11 AM to 7 PM. Long queues.','age3'],
['Ginza and Tsukiji','NOA Cafe','Waffles, egg sando','Tue 11 AM','Basement.','noa'],
['Ginza and Tsukiji','Ginza Cafe','Fluffy pancakes','Tue 11 AM','','ginzacafe'],
['Ginza and Tsukiji','Cloud Club Matcha','Matcha','','Listed 9 AM to 4 PM and next door to Ginza Cafe. Fits Tuesday.','cloudclub'],
['Ginza and Tsukiji','Ginza Happo','Crab and seafood buffet','Tue dinner','Booked. Check the time on your confirmation.','happo'],
['Ginza and Tsukiji','Iroriya Higashi-Ginza','Salmon roe bowl','Tue late','Dinner only in listings. Your note also says "Yoshino", which I couldn\'t match.','iroriya'],
['Kagurazaka','Pain des Philosophes','Bakery','Mon 7 PM','','painphil'],
['Kagurazaka','Menya Inoichi','Ramen','Mon 8 PM','One listing says dinner ends 9 PM.','inoichi'],
['Ikebukuro','Izumo','Unagi bowl','Wed 2 PM','','izumo'],
['Ikebukuro','Orion Shokudo','Ramen','','Fits the free time on Wednesday.','orion'],
['Ikebukuro','点心','Ramen','Wed 12 PM','Needs a full name or map link.',''],
['Harajuku and Shibuya','Menchirashi','Carbonara udon','Fri 11 AM','Listed 11:30 AM to 10 PM. Address is listed as 6-13-7, not 6-13-6.','menchirashi'],
['Harajuku and Shibuya','Capybara Cafe Moffu','Animal cafe','Fri 3 PM','Booked.','moffu'],
['Harajuku and Shibuya','Uobei Dogenzaka','Conveyor belt sushi','Wed 5 PM','','uobei'],
['Harajuku and Shibuya','Momo Paradise','Sukiyaki and shabu-shabu','Wed 5 PM','Alternative to Uobei.','q:Mo-Mo-Paradise Shibuya Tokyo'],
['Shinjuku','Udon Shin','Udon, sweet potato tempura','','Listed 11 AM to 10 PM with a ticket queue. A good Friday dinner in place of Wagyu Mafia.','udonshin'],
['Asakusa and Nihonbashi','Benizuru','Fluffy pancakes','Sat 8:15 AM','Same-day tickets from 8:30 AM. Closing days vary.','benizuru'],
['Asakusa and Nihonbashi','Tsujihan','Seafood bowl with uni','Sat 1:30 PM','','tsujihan'],
['Azabu and Kudan','Famima Park Azabudai','Flagship convenience store','Thu 1 PM','Open 24 hours.','famima'],
['Azabu and Kudan','Latte Graphic','Cafe','Thu 1:30 PM','','latte'],
['Azabu and Kudan','Factory','Bakery','Thu 7 AM','Listed 10 AM to 6 PM, so not a breakfast stop.','factory'],
['Azabu and Kudan','Bar Centifolia','Cocktails','','Listed closed Wednesdays. Booking may be in person only.','centifolia'],
['Azabu and Kudan','Wagyu Mafia','Wagyu','Fri 6 PM','Own site says members only.','wagyumafia'],
['Akihabara','Nikoniko ramen','Maze noodles','Thu dinner','Closest match is Nico Nico Maze Noodles and Curry.','q:ニコニコ まぜ麺&カレー 秋葉原'],
['Needs an address','Deca Sun 1','Egg sando','','I found no Tokyo shop by this name.',''],
['Needs an address','Yayyoo Session','','','I didn\'t look this one up. Add a link in the sheet.',''],
['Needs an address','Omurice','Omelette rice','','No shop picked yet.',''],
['Singapore','Maxwell Food Centre','Tian Tian chicken rice','Tue Jan 12','','maxwell'],
['Singapore','Satay by the Bay','Satay','Mon Jan 11','','satay'],
['Singapore','Tekka Centre','Indian food','Wed Jan 13','','tekka']
];
// Bookings: [group, [id, name, when, note, link, day, place key, already booked]]
const BOOK=[
['Tokyo, book now',[
['sky','Shibuya Sky','Wed Jan 6, 8 PM','Goes on sale two weeks ahead, so it is already selling.','https://www.shibuya-scramble-square.com/sky/ticket/',6,'shibuyasky'],
['team','teamLab Borderless','Thu Jan 7, 2 PM','Pick Borderless in Azabudai, not Planets in Toyosu.','https://www.teamlab.art/e/tokyo/',7,'teamlab',true],
['moffu','Capybara Cafe Moffu','Fri Jan 8, 3 PM','Paid. 30 minutes, no refunds or changes. Entry opens 5 minutes before, and arriving late cuts your time.','https://www.tablecheck.com/en/shops/capibaramoffu-takeshitastreet/reserve',8,'moffu',true],
['happo','Seafood Buffet Ginza Happo','Tue Jan 5','Pay on the day, roughly ¥20,000 to ¥25,000 for two. Check the time on your confirmation.','',5,'happo',true]]],
['Tokyo, closer to the day',[
['studio','Confirm the tattoo appointment','Wed Jan 6, 11 AM','Ask how long it should take. The rest of the day depends on it.','',6,'studio'],
['skytree','Tokyo Skytree','Sat Jan 9, 11:30 AM','Only if you keep it in the plan.','https://www.tokyo-skytree.jp/en/',9,'skytree'],
['taxi','Taxi to Nippori Station','Sun Jan 10, 4:45 AM','Arrange it by Saturday evening. GO is a Tokyo taxi app.','https://go.goinc.jp/lp/inbound',10,'Kagurazaka']]],
['Singapore, later',[
['ns','Night Safari','Fri Jan 15, evening','Timed entry.','https://www.mandai.com/en/night-safari.html',15,'nightsafari']]]
];
// Costs already paid, totals for two: [id, what, amount, currency, budget line id]
const SPEND=[
['team','teamLab Borderless, 2 tickets',9200,'JPY','teamlab'],
['moffu','Capybara Cafe Moffu, 2 people',8000,'JPY','moffu']
];
// Budget for two in US dollars, from the sheet's Overview tab: [category, [[id, item, budget]]]
const BUDGET=[
['Flights',[['f1','San Jose to Tokyo',900],['f2','Tokyo to Singapore',662],['f3','Singapore to San Francisco',1145]]],
['Stay',[['bnb','Tokyo Airbnb, 6 nights',350]]],
['Food',[['tkfood','Tokyo food',650],['sgfood','Singapore food',800]]],
['Activities',[['teamlab','teamLab Borderless',55],['moffu','Capybara cafe',0],['sky','Shibuya Sky',0],['fri','Shinjuku night out',200],['sat','Saturday sights',7],['gardens','Gardens by the Bay',72],['safari','Night Safari',0]]],
['Shopping',[['ginza','Ginza shopping',500]]],
['Getting around',[['tktrain','Tokyo trains',150],['sgtrain','Singapore trains',135]]],
['Buffer',[['buffer','Souvenirs, eSIM, surprises',500]]]
];
// Backup exchange rates (per 1 US dollar), used until the phone fetches today's
const RATES={JPY:162.46,SGD:1.3022,day:'Dec 31, 2026'};
// Starter tasks: [group, [[id, task, note, priority, due date]]]
const TODO=[
['Fix in the plan',[
['wagyu','Pick a real Friday dinner','Wagyu Mafia is members only by its own site. Udon Shin is close to Shinjuku Station.','med','2027-01-08'],
['tat','Cover the new tattoo for WARP','Listings say visible tattoos are refused. Bring original passports.','high','2027-01-08'],
['aki','Swap Thursday dinner and shopping','Several Akihabara shops are listed as closing at 8 PM.','med','2027-01-07'],
['tak','Choose one Takeshita Street visit','It is on Wednesday and Friday.','low','2027-01-06'],
['meet','Agree a meeting spot','Friday 5 PM.','med','2027-01-08']]],
['Before you fly',[
['off','Check this app opens offline on both phones','Open it once on Wi-Fi, then try airplane mode. The PDFs below are the backup.','high','2027-01-03'],
['vjw','Visit Japan Web QR codes','Optional, and speeds up immigration and customs.','low','2027-01-03'],
['sgac','SG Arrival Card, from Fri Jan 8','Free on the ICA site, within 3 days of landing. Do one each, and check whether you need another after Johor.','high','2027-01-09'],
['esim','eSIMs, IC card and some yen','Set up Suica on your phone before landing.','high','2027-01-03'],
['ins','Travel insurance','Not mentioned anywhere in your sheet.','high','2027-01-03']]],
['Still empty',[
['sg','Singapore, Jan 11 to 19','Your Planner is blank. This app shows the ideas from your hidden Itinerary tab.','low','2027-01-10'],
['fam','Family address in Singapore','Add the nearest MRT station and I can draw routes from there.','low','2027-01-10'],
['names','Four food names to pin down','点心, Yoshino, Deca Sun 1 and Yayyoo Session.','low','2027-01-07']]]
];
// Lines: [short label, colour]
const LINES={'KS-AE':['Keisei Access Express','#ff8a2b'],SKY:['Keisei Skyliner','#6f8dff'],T:['Tozai Line','#00a7cc'],H:['Hibiya Line','#c4c4ba'],G:['Ginza Line','#FF9500'],Y:['Yurakucho Line','#d6b684'],TJ:['Tobu Tojo Line','#5b9bff'],JY:['JR Yamanote Line','#B1CB39'],Z:['Hanzomon Line','#a78ff0'],JB:['JR Chuo-Sobu Line','#FFD700'],A:['Asakusa Line','#f06aac'],U:['Yurikamome','#4d9bf5'],DTL:['Downtown Line','#5a93ff'],TEL:['Thomson-East Coast Line','#c98449'],SE:['Sentosa Express','#ff9a5c'],walk:['Walk','#FF2E88'],car:['Taxi','#ffffff']};
// Rough ride time in minutes, without waiting
const RIDE={'NRT T1>Nihombashi':65,'Nihombashi>Kagurazaka':12,'Kagurazaka>Nihombashi':12,'Kagurazaka>Kayabacho':14,'Kayabacho>Tsukiji Stn':3,'Ginza>Nihombashi':4,'Edogawabashi>Ikebukuro':8,'Ikebukuro>Shimo-Itabashi':5,'Ikebukuro>Harajuku':14,'Shibuya>Kudanshita':14,'Kudanshita>Kagurazaka':5,'Kagurazaka>Kudanshita':5,'Kamiyacho>Akihabara':17,'Akihabara>Iidabashi':7,'Iidabashi>Kagurazaka':2,'Kagurazaka>Takadanobaba':5,'Takadanobaba>Harajuku':9,'Harajuku>Shinjuku':5,'Nihombashi>Tawaramachi':13,'Oshiage>Nihombashi':13,'Nihombashi>Shimbashi':6,'Shimbashi>Nihombashi':6,'Shimbashi>Odaiba-kaihinkoen':13,'Odaiba-kaihinkoen>Shimbashi':13,'Nippori>NRT T1':38,'Little India>Bugis':4,'HarbourFront>Resorts World':4,'Resorts World>Beach Stn':4,'Botanic Gardens>Stevens':2,'Stevens>Orchard':5,'Orchard>Marine Parade':20};
