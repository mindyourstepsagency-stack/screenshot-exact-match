import campaign from '../assets/campaign.asset.json';
import lingerie from '../assets/lingerie.asset.json';
import swim from '../assets/swim.asset.json';
import sleep from '../assets/sleep.asset.json';
export const images = { campaign: campaign.url, lingerie: lingerie.url, swim: swim.url, sleep: sleep.url };
export const categories = [
  { slug: 'lingerie', name: 'Lingerie', image: images.lingerie, subtitle: 'Mooi, tot in het kleinste detail', types: ['Beha’s', 'Slips', 'Sets', 'Body’s', 'Bralettes'] },
  { slug: 'badmode', name: 'Badmode', image: images.swim, subtitle: 'Voor eindeloze zomerdagen', types: ['Bikini’s', 'Badpakken', 'Strandkleding'] },
  { slug: 'nachtmode', name: 'Nachtmode', image: images.sleep, subtitle: 'Een zacht moment voor jezelf', types: ['Pyjama’s', 'Nachthemden', 'Loungewear', 'Badjassen'] },
];
export const products = [
  { id: 'ivory-lace', name: 'Ivory lace set', category: 'lingerie', type: 'Sets', image: images.lingerie, color: 'Ivoor', description: 'Verfijnd kant en een zachte, natuurlijke uitstraling. Een stijlvolle inspiratie voor je dagelijkse lingerie.' },
  { id: 'champagne-moments', name: 'Champagne moments', category: 'lingerie', type: 'Beha’s', image: images.campaign, color: 'Champagne', description: 'Een elegante combinatie van delicate details en warme champagnetinten.' },
  { id: 'summer-essentials', name: 'Summer essentials', category: 'badmode', type: 'Badpakken', image: images.swim, color: 'Chocolade', description: 'Een tijdloos silhouet in een warme kleur, geïnspireerd op zonnige dagen aan het water.' },
  { id: 'slow-mornings', name: 'Slow mornings', category: 'nachtmode', type: 'Pyjama’s', image: images.sleep, color: 'Ivoor', description: 'Zachte glans en een ontspannen uitstraling voor rustige avonden en langzame ochtenden.' },
];
export function filterProducts(category: string, query = '', type = '', sort = '') {
  const result = products.filter(p => (category === 'nieuw' || p.category === category) && (!type || p.type === type) && `${p.name} ${p.type} ${p.color}`.toLocaleLowerCase('nl').includes(query.toLocaleLowerCase('nl')));
  return sort === 'naam' ? [...result].sort((a,b) => a.name.localeCompare(b.name)) : result;
}
export function pageMeta(title: string, description: string, image?: string) {
  return { meta: [{title: `${title} | Silhouette Mol`}, {name:'description',content:description}, {property:'og:title',content:`${title} | Silhouette Mol`}, {property:'og:description',content:description}, {property:'og:type',content:'website'}, {name:'twitter:card',content:'summary_large_image'}, ...(image ? [{property:'og:image',content:image},{name:'twitter:image',content:image}] : [])] };
}
export const store = { address: 'Rondplein 5', city: '2400 Mol', phone: '014 31 03 92', phoneHref: 'tel:+3214310392', mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Silhouette+Rondplein+5+2400+Mol', hours: [['Maandag – zaterdag','9:30 – 18:00'],['Zondag','Gesloten']] as const };
