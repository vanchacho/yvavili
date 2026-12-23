// 100 ლეველი x 5 კითხვა: ხელით დაწერილი კითხვები (მარტივიდან რთულამდე) + ცხრილებიდან აწყობილი
import fs from 'node:fs';
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const some = (list, not) => shuffle([...new Set(list)].filter(x => !not.includes(x))).slice(0, 2);
const file = n => fs.readFileSync(new URL(n, import.meta.url), 'utf8').trim().split('\n').map(l => l.split('|'));
const rows = s => s.trim().split('\n').map(l => { const [k, v] = l.split(':'); return [k.trim(), v.split(',').map(x => x.trim())]; });

const PART = rows(`ფოთოლი: ისპანახი, კომბოსტო, ტარხუნა, რეჰანი, ოხრახუში, სალათა
ნაყოფი: კიტრი, ბადრიჯანი, პომიდორი, გოგრა, ბულგარული წიწაკა, საზამთრო
თესლი: ლობიო, ბარდა, ოსპი, მუხუდო
ბოლქვი: ხახვი, ნიორი
ფესვი: ჭარხალი, ბატატი
ღერო: სატაცური, შაქრის ლერწამი, ჯანჯაფილი, კოლრაბი
ყვავილედი: ყვავილოვანი კომბოსტო, ბროკოლი, არტიშოკი`);
const WHYP = { ჯანჯაფილი: 'ეს მიწისქვეშა ღეროა, თუმცა ფესვს ჰგავს.', კოლრაბი: 'მრგვალი ნაწილი გამსხვილებული ღეროა.', კიტრი: 'შიგნით თესლი აქვს, ამიტომ ბოტანიკურად ნაყოფია.', პომიდორი: 'შიგნით თესლი აქვს, ამიტომ ბოტანიკურად ნაყოფია.', ბროკოლი: 'მწვანე თავი გაუშლელი კვირტებია.', არტიშოკი: 'ის გაუშლელი ყვავილის თავია.', ნიორი: 'ყოველი კბილი პატარა ბოლქვია.' };
const ORIG = rows(`სამხრეთ ამერიკიდან: კარტოფილი, ანანასი, კაკაო, კინოა, მიწისთხილი, ჰევეა
მექსიკიდან: ავოკადო, სიმინდი, ვანილი, პუანსეტია, გეორგინა
აფრიკიდან: ყავა, საზამთრო, სანსევიერია, კალა, ოთახის გერანი, უზამბარის ია
ჩინეთიდან: კივი, ატამი, გინკო, ჩაი, სოიო
ავსტრალიიდან: ევკალიპტი, მაკადამია
სამხრეთ-აღმოსავლეთ აზიიდან: ბანანი, მიხაკის ხე, ფალენოფსისი, დურიანი
ხმელთაშუაზღვეთიდან: ლავანდა, როზმარინი, დაფნა
ჩრდილოეთ ამერიკიდან: მზესუმზირა, საგუარო`);
const FAM = rows(`ვარდისებრნი: ვაშლი, მარწყვი, ატამი, ნუში, ჟოლო
ძაღლყურძენასებრნი: კარტოფილი, პომიდორი, ბადრიჯანი, წიწაკა
რთულყვავილოვნები: მზესუმზირა, გვირილა, ბაბუაწვერა, სალათა, არტიშოკი
პარკოსნები: ლობიო, სოიო, მიწისთხილი, აკაცია, სამყურა
ტუჩოსნები: პიტნა, რეჰანი, ლავანდა, როზმარინი
ჯვაროსნები: კომბოსტო, ბოლოკი, მდოგვი
გოგრისებრნი: კიტრი, საზამთრო, ნესვი
მარცვლოვნები: ხორბალი, სიმინდი, ბამბუკი, შაქრის ლერწამი
ქოლგოსნები: სტაფილო, ქინძი, კამა, ოხრახუში
ბალბისებრნი: ბამბა, ჰიბისკუსი, კაკაო
ტეგანისებრნი: ლიმონი, მანდარინი`);
const REL = `პომიდვრის|კარტოფილი|კიტრი|სტაფილო
ვაშლის|ვარდი|ფორთოხალი|ბანანი
ნუშის|ატამი|კაკალი|თხილი
ხახვის|ნიორი|ბოლოკი|კარტოფილი
ბადრიჯნის|წიწაკა|გოგრა|ჭარხალი
კიტრის|ნესვი|ლობიო|ბადრიჯანი
კამის|სტაფილო|პიტნა|ხახვი
სალათის|მზესუმზირა|კომბოსტო|ისპანახი
ბოლოკის|კომბოსტო|სტაფილო|ჭარხალი
ბამბუკის|ხორბალი|პალმა|ტირიფი
კაკაოს|ბამბა|ყავა|ჩაი
ჭარხლის|ისპანახი|ბოლოკი|სტაფილო
მსხლის|ვაშლი|ლეღვი|ხურმა
პიტნის|სალბი|ოხრახუში|ჩაი
ბარდის|სამყურა|სიმინდი|კომბოსტო
ლეღვის|თუთა|მსხალი|ბროწეული
მუხის|წიფელი|ნეკერჩხალი|ვერხვი
არყის|თხილი|ცაცხვი|იფანი
ლიმონის|მანდარინი|ვაშლი|კივი
მანგოს|ფსტა|ავოკადო|ატამი`.split('\n').map(l => l.split('|'));
const LAT = { ხე: 'Quercus მუხა,Pinus ფიჭვი,Betula არყი,Acer ნეკერჩხალი,Picea ნაძვი,Abies სოჭი,Salix ტირიფი,Populus ვერხვი,Fagus წიფელი,Tilia ცაცხვი,Fraxinus იფანი,Ulmus თელა,Platanus ჭადარი,Carpinus რცხილა,Taxus ურთხელი,Buxus ბზა',
  ნაყოფი: 'Vitis ვაზი,Malus ვაშლი,Pyrus მსხალი,Juglans კაკალი,Castanea წაბლი,Corylus თხილი,Morus თუთა,Ficus ლეღვი,Punica ბროწეული,Olea ზეთისხილი,Fragaria მარწყვი,Rubus მაყვალი,Cornus შინდი,Crataegus კუნელი,Berberis კოწახური,Diospyros ხურმა',
  ყვავილი: 'Rosa ვარდი,Tulipa ტიტა,Viola ია,Iris ზამბახი,Lilium შროშანი,Papaver ყაყაჩო,Dianthus მიხაკი,Paeonia იორდასალამი,Syringa იასამანი,Galanthus თეთრყვავილა,Cyclamen ყოჩივარდა,Taraxacum ბაბუაწვერა,Helianthus მზესუმზირა,Convallaria შროშანა',
  მოსავალი: 'Zea სიმინდი,Triticum ხორბალი,Oryza ბრინჯი,Hordeum ქერი,Avena შვრია,Allium ხახვი,Daucus სტაფილო,Phaseolus ლობიო,Cucumis კიტრი,Mentha პიტნა,Urtica ჭინჭარი,Hedera სურო,Linum სელი,Gossypium ბამბა,Laurus დაფნა,Salvia სალბი' };

const T = [];
const spread = (list, lo, hi, type) => shuffle(list).forEach((q, i) => T.push({ q, type, at: lo + (hi - lo) * (i + .5) / list.length }));
spread(PART.flatMap(([p, xs]) => xs.map(x => [`${x} მცენარის რომელი ნაწილია?`, p, ...some(PART.map(r => r[0]), [p, ...(p === 'ბოლქვი' || p === 'ღერო' ? ['ფესვი', 'ფოთოლი'] : [])]), WHYP[x] || `მცენარის ამ ნაწილს ვჭამთ: ${p}.`])), 1, 32, 'part');
const NEAR = { 'მექსიკიდან': ['სამხრეთ ამერიკიდან', 'ჩრდილოეთ ამერიკიდან'], 'სამხრეთ ამერიკიდან': ['მექსიკიდან', 'ჩრდილოეთ ამერიკიდან'], 'ჩრდილოეთ ამერიკიდან': ['მექსიკიდან', 'სამხრეთ ამერიკიდან'], 'ჩინეთიდან': ['სამხრეთ-აღმოსავლეთ აზიიდან'], 'სამხრეთ-აღმოსავლეთ აზიიდან': ['ჩინეთიდან', 'ავსტრალიიდან'], 'ხმელთაშუაზღვეთიდან': ['აფრიკიდან'], 'აფრიკიდან': ['ხმელთაშუაზღვეთიდან'] };
spread(ORIG.flatMap(([p, xs]) => xs.map(x => { const o = xs.filter(y => y !== x).slice(0, 2); return [`საიდან არის წარმოშობით ${x}?`, p, ...some(ORIG.map(r => r[0]), [p, ...(NEAR[p] || [])]), `იქიდან მოდის ${o.length > 1 ? 'ესენიც' : 'ესეც'}: ${o.join(', ')}.`]; })), 14, 62, 'orig');
spread(REL.map(([g, ok, a, b]) => [`რომელია ${g} ბოტანიკური ნათესავი?`, ok, a, b, 'ისინი ერთ ბოტანიკურ ოჯახს ეკუთვნიან.']), 30, 70, 'rel');
spread(FAM.flatMap(([p, xs]) => xs.map(x => [`რომელ ოჯახს ეკუთვნის ${x}?`, p, ...some(FAM.map(r => r[0]), [p]), `ამავე ოჯახშია: ${xs.filter(y => y !== x).slice(0, 2).join(', ')}.`])), 45, 92, 'fam');
const lat = Object.values(LAT).flatMap(s => { const l = s.split(',').map(x => x.split(' ')); return l.map(([la, ka]) => [`რომელ მცენარეს ჰქვია ლათინურად ${la}?`, ka, ...some(l.map(r => r[1]), [ka]), `${la} მისი გვარის სამეცნიერო სახელია.`]); });

const old = JSON.parse(fs.readFileSync(new URL('questions-0.json', import.meta.url)));
const hand = [...[1, 2, 3, 4, 5, 6].map(n => file(`questions-${n}.txt`))];
// ძველი 36 კითხვა პირველ სამ ნაწილში ნაწილდება
old.forEach((q, i) => hand[i % 3 ? 1 : i % 2].splice((i * 7) % hand[i % 3 ? 1 : i % 2].length, 0, q));
const H = hand.flat(); const need = 500 - H.length - T.length; if (need > lat.length || need < 0) throw new Error(`need ${need}, latin ${lat.length}`);
spread(shuffle(lat).slice(0, need), 38, 100, 'lat');

const levels = Array.from({ length: 100 }, () => []);
for (const t of T.sort((a, b) => a.at - b.at)) {
  const c = Math.min(99, Math.floor(t.at)), order = levels.map((_, i) => i).sort((a, b) => Math.abs(a - c) - Math.abs(b - c));
  const i = order.find(i => levels[i].length < 3 && !levels[i].some(x => x.type === t.type)) ?? order.find(i => levels[i].length < 4); levels[i].push(t);
}
let h = 0; const out = levels.map(l => { const q = l.map(t => t.q); while (q.length < 5) q.push(H[h++]); return shuffle(q); });

const all = out.flat(), bad = all.filter(q => !q || q.length !== 5 || q.some(x => !x?.trim()) || new Set(q.slice(1, 4)).size !== 3);
const uniq = new Set(all.map(q => q?.[0])); if (h !== H.length || all.length !== 500 || uniq.size !== 500 || bad.length) throw new Error(JSON.stringify({ used: h, hand: H.length, all: all.length, uniq: uniq.size, dup: all.map(q => q[0]).filter((x, i, a) => a.indexOf(x) !== i), bad: bad.slice(0, 5) }));
fs.writeFileSync(new URL('../docs/questions.js', import.meta.url), '// იქმნება ბრძანებით: npm run build\nexport const LEVELS = [\n' + out.map(l => '[' + l.map(q => JSON.stringify(q)).join(',\n') + ']').join(',\n') + '\n];\n');
console.log('levels', out.length, 'questions', all.length, 'hand', H.length, 'latin', need);
