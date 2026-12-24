/**
 * Bundled bilingual seed content.
 *
 * The site renders this when no Sanity project is configured (or Sanity is
 * unreachable), so it works out of the box. Photos are Thavaram's own project
 * images from the previous website. Project titles are descriptive working
 * titles: replace them with real project names in Sanity.
 */
import type { Client, Picture, Project, Service, SiteContent, SiteSettings } from './types.ts';
import type { Localized } from '#lib/i18n/index.ts';

// [width of -800 file, height of -800 file, width of -1600 file]
const SIZES: Record<string, [number, number, number]> = {
	'campus-walkway': [800, 600, 1599],
	'garden-arch': [800, 1200, 1600],
	'planting-bed': [800, 1067, 960],
	'prefab-cabin': [800, 600, 1280],
	'prefab-frame': [800, 600, 1280],
	'prefab-pavilion': [800, 534, 1600],
	'render-fountain-wall': [800, 450, 1600],
	'render-school-entrance': [800, 450, 1600],
	'stepping-stone-path': [800, 1066, 1600],
	'studio-kolam-detail': [720, 1280, 720],
	'studio-kolam-wall': [800, 450, 1280],
	'studio-sign-en': [720, 1280, 720],
	'studio-sign-ta': [720, 1280, 720],
	'villa-after': [800, 451, 1600],
	'villa-before': [800, 534, 1600],
	'villa-lawn-1': [800, 600, 1600],
	'villa-lawn-2': [800, 600, 1600],
	'villa-lawn-3': [800, 600, 1600],
	'water-garden-1': [800, 1067, 960],
	'water-garden-2': [800, 1067, 960],
	'water-garden-3': [800, 1067, 960],
	'ramavilas-1': [800, 589, 1178],
	'ramavilas-2': [800, 586, 1178],
	'ramavilas-3': [800, 545, 1178],
	'ramavilas-4': [800, 566, 1177],
	'ramavilas-5': [800, 975, 1178],
	'ramavilas-6': [800, 981, 1178],
	'palaniappan-1': [800, 533, 1600],
	'palaniappan-2': [800, 533, 1600],
	'palaniappan-3': [800, 1200, 1600],
	'palaniappan-4': [800, 1422, 1600],
	'palaniappan-5': [800, 533, 1600],
	'palaniappan-6': [800, 1067, 1600],
	'palaniappan-7': [800, 450, 1600],
	'yercaud-1': [800, 600, 1600],
	'yercaud-2': [800, 600, 1600],
	'yercaud-3': [800, 600, 1600],
	'yercaud-4': [800, 600, 1600],
	'pavers-1': [800, 600, 1600],
	'pavers-2': [800, 600, 1280],
	'pavers-3': [800, 1067, 960],
	'pavers-4': [722, 1280, 722],
	'pavers-5': [800, 1067, 960],
	'pavers-6': [800, 600, 1280],
	'pavers-7': [800, 1067, 960],
	'pavers-8': [800, 600, 1600],
	'pavers-9': [800, 598, 1179],
	'pavers-10': [800, 1067, 960],
	'pavers-11': [800, 600, 1280]
};

export function seedPicture(name: string, alt: Localized, position?: string): Picture {
	const [w, h, big] = SIZES[name];
	const small = `/images/${name}-800.webp`;
	const large = `/images/${name}-1600.webp`;
	const srcset = big > w ? `${small} ${w}w, ${large} ${big}w` : undefined;
	return {
		src: big > w ? large : small,
		srcset,
		width: big,
		height: Math.round((h * big) / w),
		alt,
		position
	};
}

const p = seedPicture;

export const settings: SiteSettings = {
	phone: '+919787325220',
	phoneDisplay: '+91 97873 25220',
	whatsapp: '919787325220',
	email: 'thaavaram.salem@gmail.com',
	address: {
		en: 'Service Road 1503, near Shankar Theatre, Omalur Main Road, Jagir Ammapalayam, Salem, Tamil Nadu 636302',
		ta: 'சர்வீஸ் சாலை 1503, சங்கர் தியேட்டர் அருகில், ஓமலூர் மெயின் ரோடு, ஜாகீர் அம்மாபாளையம், சேலம், தமிழ்நாடு 636302'
	},
	mapsUrl:
		'https://www.google.com/maps/search/?api=1&query=Thavaram+Landscaping+Jagir+Ammapalayam+Salem+636302',
	instagram: 'https://www.instagram.com/thaavaramsalem',
	instagramHandle: '@thaavaramsalem',
	googleReviews: 'https://share.google/yH4BzSafokXpROPKv',
	googleRating: 5
};

export const services: Service[] = [
	{
		slug: 'landscape-architecture',
		order: 1,
		title: { en: 'Landscape Architecture', ta: 'இயற்கை எழில் வடிவமைப்பு' },
		subtitle: { en: 'Resorts, corporates & residences', ta: 'வீடு மற்றும் வணிக வளாகங்களுக்கு' },
		summary: {
			en: 'Concept design, planting plans, lighting and irrigation — visualised in 3D before a stone is laid.',
			ta: 'கருத்து வடிவமைப்பு, தாவரத் திட்டம், விளக்கு, நீர்ப்பாசனம் — ஒரு கல் வைக்கும் முன்பே 3D-யில் காட்சிப்படுத்தப்படும்.'
		},
		body: {
			en: 'Every Thavaram garden starts on paper. We study the site, the architecture and the way you want to use the space, then develop a complete landscape concept: planting and species planning, hardscape and softscape layouts, irrigation, lighting and water features. AI-enhanced visualisation lets you walk through the design and approve it quickly — before any work begins.',
			ta: 'ஒவ்வொரு தாவரம் தோட்டமும் காகிதத்தில் தொடங்குகிறது. தளம், கட்டடக்கலை, நீங்கள் இடத்தைப் பயன்படுத்த விரும்பும் விதம் ஆகியவற்றை ஆய்வு செய்து முழுமையான கருத்தை உருவாக்குகிறோம்: தாவர இனத் திட்டமிடல், ஹார்ட்ஸ்கேப் / சாஃப்ட்ஸ்கேப் அமைப்பு, நீர்ப்பாசனம், விளக்கு, நீர் அலங்காரங்கள். AI உதவியுடனான காட்சிப்படுத்தல் மூலம், பணி தொடங்கும் முன்பே வடிவமைப்பைப் பார்த்து விரைவாக ஒப்புதல் அளிக்கலாம்.'
		},
		features: {
			en: [
				'Landscape concept design',
				'Planting design & species planning',
				'Hardscape & softscape planning',
				'Irrigation design',
				'Lighting design',
				'Water fountain & feature design',
				'Indoor & outdoor gardens',
				'Balcony & terrace landscapes',
				'AI-enhanced 3D visualisation'
			],
			ta: [
				'தோட்டக் கருத்து வடிவமைப்பு',
				'தாவர வடிவமைப்பு & இனத் திட்டமிடல்',
				'ஹார்ட்ஸ்கேப் & சாஃப்ட்ஸ்கேப் திட்டமிடல்',
				'நீர்ப்பாசன வடிவமைப்பு',
				'விளக்கு வடிவமைப்பு',
				'நீரூற்று & நீர் அலங்கார வடிவமைப்பு',
				'உள் & வெளிப்புறத் தோட்டங்கள்',
				'பால்கனி & மாடித் தோட்டங்கள்',
				'AI உதவியுடன் 3D காட்சிப்படுத்தல்'
			]
		},
		image: p('render-fountain-wall', {
			en: '3D visualisation of a fountain wall garden with a stone deity panel and flowering borders',
			ta: 'கல் சிற்பச் சுவருடன் கூடிய நீரூற்றுத் தோட்டத்தின் 3D காட்சி'
		})
	},
	{
		slug: 'turnkey-execution',
		order: 2,
		title: { en: 'Turnkey Execution', ta: 'முழுமையான திட்ட அமலாக்கம்' },
		subtitle: { en: 'Hardscape & softscape', ta: 'தோட்டம் மற்றும் கட்டுமான பணிகள்' },
		summary: {
			en: 'One team from groundwork to handover — civil, hardscape, planting and lawns delivered to drawing.',
			ta: 'நிலப்பணி முதல் ஒப்படைப்பு வரை ஒரே குழு — கட்டுமானம், ஹார்ட்ஸ்கேப், நடவு, புல்வெளி வரைபடப்படி.'
		},
		body: {
			en: 'We build what we draw. Our own team handles earthwork and grading, soil preparation, civil and hardscape works, pre-fabricated walls and pavilions, vertical gardens, planting and lawns — scheduled, supervised and handed over with a care manual so the garden starts its life right.',
			ta: 'நாங்கள் வரைவதையே கட்டுகிறோம். நிலச் சமன்படுத்தல், மண் தயாரிப்பு, கட்டுமான மற்றும் ஹார்ட்ஸ்கேப் பணிகள், முன்தயாரிப்புச் சுவர்கள் & மண்டபங்கள், செங்குத்துத் தோட்டங்கள், நடவு, புல்வெளி — அனைத்தையும் எங்கள் சொந்தக் குழு திட்டமிட்டு, மேற்பார்வையிட்டு, பராமரிப்புக் கையேட்டுடன் ஒப்படைக்கிறது.'
		},
		features: {
			en: [
				'Site survey & soil testing',
				'Earthwork, grading & drainage',
				'Civil & hardscape works',
				'Pre-fabricated walls & garden pavilions',
				'Vertical green walls',
				'Planting & lawn installation',
				'Handover with care manual'
			],
			ta: [
				'தள ஆய்வு & மண் பரிசோதனை',
				'நிலப்பணி, சமன்படுத்தல் & வடிகால்',
				'கட்டுமான & ஹார்ட்ஸ்கேப் பணிகள்',
				'முன்தயாரிப்புச் சுவர்கள் & தோட்ட மண்டபங்கள்',
				'செங்குத்துப் பசுமைச் சுவர்கள்',
				'நடவு & புல்வெளி அமைப்பு',
				'பராமரிப்புக் கையேட்டுடன் ஒப்படைப்பு'
			]
		},
		image: p('villa-lawn-2', {
			en: 'Finished villa lawn with stone paving edge and layered planting along a compound wall',
			ta: 'கல் விளிம்புடனும் அடுக்குச் செடிகளுடனும் முடிக்கப்பட்ட வில்லா புல்வெளி'
		})
	},
	{
		slug: 'water-features',
		order: 3,
		title: { en: 'Water Features', ta: 'நீர் அலங்காரங்கள்' },
		subtitle: { en: 'Fountains & ponds', ta: 'நீர் ஊற்று மற்றும் குளம்' },
		summary: {
			en: 'Fountains, lily ponds and water walls engineered to stay clear, quiet and alive.',
			ta: 'நீரூற்றுகள், அல்லிக் குளங்கள், நீர்ச் சுவர்கள் — தெளிவாகவும் உயிர்ப்புடனும் இருக்கும்படி.'
		},
		body: {
			en: 'Water brings sound, light and life to a garden. We design and build fountains, lily ponds, water walls and reflecting pools of every scale — from a quiet courtyard pond to a commercial plaza feature — with the filtration, pumps and lighting that keep them beautiful for years.',
			ta: 'நீர் தோட்டத்திற்கு ஒலி, ஒளி, உயிர் தருகிறது. அமைதியான முற்றக் குளம் முதல் வணிக வளாக நீரூற்று வரை, எல்லா அளவிலும் நீரூற்றுகள், அல்லிக் குளங்கள், நீர்ச் சுவர்கள், பிரதிபலிப்புக் குளங்களை — பல ஆண்டுகள் அழகாக இருக்கத் தேவையான வடிகட்டல், பம்புகள், விளக்குகளுடன் — வடிவமைத்து அமைக்கிறோம்.'
		},
		features: {
			en: ['Fountains & water walls', 'Lily & koi ponds', 'Reflecting pools', 'Filtration & pumps', 'Underwater & accent lighting'],
			ta: ['நீரூற்றுகள் & நீர்ச் சுவர்கள்', 'அல்லி & மீன் குளங்கள்', 'பிரதிபலிப்புக் குளங்கள்', 'வடிகட்டல் & பம்புகள்', 'நீருக்கடியிலும் அலங்கார விளக்குகள்']
		},
		image: p('water-garden-2', {
			en: 'Courtyard lily pond framed by dark stone, with tropical foliage and warm garden lights',
			ta: 'கருங்கல் விளிம்புடன் அல்லிக் குளம், வெப்பமண்டலச் செடிகள், தோட்ட விளக்குகள்'
		})
	},
	{
		slug: 'artistic-paving',
		order: 4,
		title: { en: 'Artistic Paving', ta: 'நடைபாதை அலங்கார கற்கள்' },
		subtitle: { en: 'Natural stones & interlocking', ta: 'பேவர்ஸ் மற்றும் ஸ்டோன் ஒர்க்ஸ்' },
		summary: {
			en: 'Pathways, driveways and courtyards in granite, Kota, Tandur and Kadapa stone or interlocking pavers.',
			ta: 'கிரானைட், கோட்டா, தாண்டூர், கடப்பா கற்கள் அல்லது இன்டர்லாக்கிங் பேவர்களில் நடைபாதைகள்.'
		},
		body: {
			en: 'Paths decide how a garden is experienced. We lay stepping-stone walks, driveways, courtyards and campus walkways in natural granite, Kota, Tandur and Kadapa stone or precision interlocking pavers — detailed for drainage and built to take Salem’s heat and monsoon.',
			ta: 'தோட்டத்தை எப்படி அனுபவிக்கிறோம் என்பதை நடைபாதைகளே தீர்மானிக்கின்றன. படிக்கல் நடைபாதைகள், வாகனப் பாதைகள், முற்றங்கள், வளாக நடைபாதைகளை இயற்கை கிரானைட், கோட்டா, தாண்டூர், கடப்பா கற்கள் அல்லது இன்டர்லாக்கிங் பேவர்களில் — வடிகால் கவனத்துடன், சேலத்தின் வெயிலையும் மழையையும் தாங்கும்படி அமைக்கிறோம்.'
		},
		features: {
			en: ['Stepping-stone walks', 'Driveways & courtyards', 'Natural stone: granite, Kota, Tandur, Kadapa', 'Interlocking pavers', 'Edging, kerbs & drainage'],
			ta: ['படிக்கல் நடைபாதைகள்', 'வாகனப் பாதைகள் & முற்றங்கள்', 'இயற்கைக் கற்கள்: கிரானைட், கோட்டா, தாண்டூர், கடப்பா', 'இன்டர்லாக்கிங் பேவர்கள்', 'விளிம்புகள், கர்ப் & வடிகால்']
		},
		image: p('stepping-stone-path', {
			en: 'Natural stepping stones set in a lawn beside flowering purple and red borders',
			ta: 'ஊதா, சிவப்பு மலர் எல்லைகளுக்கு அருகில் புல்வெளியில் பதிக்கப்பட்ட படிக்கற்கள்'
		})
	},
	{
		slug: 'plantation',
		order: 5,
		title: { en: 'Plantation Experts', ta: 'செடி மற்றும் மரங்கள் வளர்ப்பு' },
		subtitle: { en: 'Trees, shrubs & lawns', ta: 'மரம், செடி மற்றும் புல்வெளிகள்' },
		summary: {
			en: 'Species chosen for our climate and your soil — specimen trees, layered shrubs and lush lawns.',
			ta: 'நமது காலநிலைக்கும் உங்கள் மண்ணுக்கும் ஏற்ற இனங்கள் — மரங்கள், அடுக்குச் செடிகள், புல்வெளிகள்.'
		},
		body: {
			en: 'We hand-pick every plant for the local climate and your soil, test and prepare the ground, and plant in layers — specimen trees, flowering and foliage shrubs, groundcovers and lawns — with drip and sprinkler irrigation sized to keep water use low.',
			ta: 'உள்ளூர் காலநிலைக்கும் உங்கள் மண்ணுக்கும் ஏற்ப ஒவ்வொரு செடியையும் தேர்ந்தெடுத்து, மண்ணைப் பரிசோதித்துத் தயாரித்து, அடுக்குகளாக நடுகிறோம் — சிறப்பு மரங்கள், மலர் & இலைச் செடிகள், தரைப் படர்வுகள், புல்வெளிகள் — குறைந்த நீர் பயன்பாட்டுக்கான சொட்டு & தெளிப்பு நீர்ப்பாசனத்துடன்.'
		},
		features: {
			en: ['Specimen & avenue trees', 'Shrub & flowering borders', 'Lawn turfing', 'Soil testing & preparation', 'Drip & sprinkler irrigation'],
			ta: ['சிறப்பு & சாலையோர மரங்கள்', 'செடி & மலர் எல்லைகள்', 'புல்வெளி அமைப்பு', 'மண் பரிசோதனை & தயாரிப்பு', 'சொட்டு & தெளிப்பு நீர்ப்பாசனம்']
		},
		image: p('planting-bed', {
			en: 'Layered tropical planting with palms and broad-leaf shrubs against a white villa wall',
			ta: 'வெள்ளைச் சுவரின் அருகில் பனை மற்றும் அகன்ற இலைச் செடிகளின் அடுக்கு நடவு'
		})
	},
	{
		slug: 'landscape-care',
		order: 6,
		title: { en: 'Landscape Care', ta: 'தோட்டப் பராமரிப்பு' },
		subtitle: { en: 'Annual maintenance contracts', ta: 'ஆண்டு பராமரிப்பு ஒப்பந்தங்கள்' },
		summary: {
			en: 'Mowing, pruning, feeding and irrigation care so the garden grows into its design.',
			ta: 'புல் வெட்டுதல், கத்தரித்தல், உரமிடுதல், நீர்ப்பாசனப் பராமரிப்பு — தோட்டம் வடிவமைப்பை நோக்கி வளர.'
		},
		body: {
			en: 'A landscape is never finished on handover day. Our annual maintenance contracts cover lawn mowing, pruning and shaping, fertilisation, pest control, irrigation checks and seasonal replanting — by the same team that built the garden, so it keeps growing into the design.',
			ta: 'ஒப்படைப்பு நாளில் தோட்டம் முடிவதில்லை. எங்கள் ஆண்டு பராமரிப்பு ஒப்பந்தங்களில் புல் வெட்டுதல், கத்தரித்து வடிவமைத்தல், உரமிடுதல், பூச்சிக் கட்டுப்பாடு, நீர்ப்பாசனச் சோதனை, பருவகால மறுநடவு அடங்கும் — தோட்டத்தை அமைத்த அதே குழுவால்.'
		},
		features: {
			en: ['Lawn mowing & edging', 'Pruning & topiary', 'Fertilisation & pest control', 'Irrigation checks', 'Seasonal replanting'],
			ta: ['புல் வெட்டுதல் & விளிம்பு சீரமைப்பு', 'கத்தரித்தல் & வடிவச் செதுக்கல்', 'உரமிடுதல் & பூச்சிக் கட்டுப்பாடு', 'நீர்ப்பாசனச் சோதனை', 'பருவகால மறுநடவு']
		},
		image: p('campus-walkway', {
			en: 'Clipped green hedge wall lining a paved campus walkway',
			ta: 'பேவர் நடைபாதையோரம் சீராக வெட்டப்பட்ட பசுமை வேலி'
		})
	}
];

export const projects: Project[] = [
	{
		slug: 'ramavilas-residence',
		order: 1,
		featured: true,
		category: 'residential',
		title: { en: 'Ramavilas Residence', ta: 'ராமவிலாஸ் இல்லம்' },
		location: { en: 'Tamil Nadu', ta: 'தமிழ்நாடு' },
		summary: {
			en: 'Landscape for a contemporary villa: large-format stone paving with dark inlay lines, a sweeping lawn around a frangipani tree, a slim water channel along the stone-clad wall and long lit planters on the compound wall.',
			ta: 'நவீன வில்லாவுக்கான நிலவடிவமைப்பு: கருப்புக் கோடுகள் பதித்த பெரிய கல் தளம், நாகசம்பக மரத்தைச் சுற்றிய விரிந்த புல்வெளி, கல் பதித்த சுவரோரம் மெல்லிய நீர்க் கால்வாய், சுற்றுச்சுவரில் ஒளியூட்டப்பட்ட நீண்ட செடித் தொட்டிகள்.'
		},
		scope: {
			en: ['Large-format stone paving', 'Lawn & specimen tree', 'Water channel', 'Lit planters', 'Hedging & borders'],
			ta: ['பெரிய கல் தளம்', 'புல்வெளி & சிறப்பு மரம்', 'நீர்க் கால்வாய்', 'ஒளியூட்டப்பட்ட செடித் தொட்டிகள்', 'வேலி & எல்லைச் செடிகள்']
		},
		cover: p('ramavilas-1', {
			en: 'Villa forecourt at dusk: stone paving, a curved lawn and a frangipani tree',
			ta: 'மாலையில் வில்லா முன்முற்றம்: கல் தளம், வளைந்த புல்வெளி, நாகசம்பக மரம்'
		}),
		gallery: [
			p('ramavilas-2', { en: 'Lit planter running the length of the compound wall at night', ta: 'இரவில் சுற்றுச்சுவர் முழுவதும் ஒளியூட்டப்பட்ட செடித் தொட்டி' }),
			p('ramavilas-3', { en: 'Water channel beside a stone-clad wall, with the lawn and frangipani beyond', ta: 'கல் பதித்த சுவரோரம் நீர்க் கால்வாய், அப்பால் புல்வெளியும் நாகசம்பக மரமும்' }),
			p('ramavilas-4', { en: 'Stone side path between the villa and a hedge-lined wall', ta: 'வில்லாவுக்கும் வேலிச் சுவருக்கும் இடையே கல் பக்கப்பாதை' }),
			p('ramavilas-5', { en: 'Paved path with dark inlay lines, hedges and a hill view', ta: 'கருப்புக் கோடுகள் பதித்த நடைபாதை, வேலிகள், மலைக் காட்சி' }),
			p('ramavilas-6', { en: 'Lawn and tropical border seen from a covered verandah', ta: 'கூரையிட்ட தாழ்வாரத்திலிருந்து புல்வெளியும் வெப்பமண்டல எல்லைச் செடிகளும்' })
		]
	},
	{
		slug: 'palaniappan-residence',
		order: 2,
		featured: true,
		category: 'residential',
		title: { en: 'Thiru Palaniappan Residence', ta: 'திரு. பழனியப்பன் இல்லம்' },
		location: { en: 'Tamil Nadu', ta: 'தமிழ்நாடு' },
		summary: {
			en: 'A tropical garden around a family home: open lawns crossed by stone paths, a timber pergola over a stone deck, a Buddha on a black granite plinth and a sculpted stone feature among palms and broad-leaf planting.',
			ta: 'குடும்ப இல்லத்தைச் சுற்றிய வெப்பமண்டலத் தோட்டம்: கல் பாதைகள் கடக்கும் திறந்த புல்வெளிகள், கல் தளத்தின் மேல் மரப் பெர்கோலா, கருங்கிரானைட் பீடத்தில் புத்தர் சிலை, பனைகள் மற்றும் அகன்ற இலைச் செடிகளுக்கு நடுவே சிற்பக் கல் அமைப்பு.'
		},
		scope: {
			en: ['Garden design', 'Lawn & stone paths', 'Pergola & deck', 'Sculpture & granite plinth', 'Tropical planting', 'Garden lighting'],
			ta: ['தோட்ட வடிவமைப்பு', 'புல்வெளி & கல் பாதைகள்', 'பெர்கோலா & தளம்', 'சிற்பம் & கிரானைட் பீடம்', 'வெப்பமண்டல நடவு', 'தோட்ட விளக்குகள்']
		},
		cover: p('palaniappan-1', {
			en: 'Buddha statue on a black granite plinth at the edge of a wide lawn',
			ta: 'விரிந்த புல்வெளியின் ஓரத்தில் கருங்கிரானைட் பீடத்தில் புத்தர் சிலை'
		}),
		gallery: [
			p('palaniappan-2', { en: 'Timber pergola over a stone deck beside the house', ta: 'வீட்டருகே கல் தளத்தின் மேல் மரப் பெர்கோலா' }),
			p('palaniappan-3', { en: 'Sculpted stone feature on granite, with a paved path and garden lights', ta: 'கிரானைட் மேல் சிற்பக் கல் அமைப்பு, நடைபாதையும் தோட்ட விளக்குகளும்' }),
			p('palaniappan-4', { en: 'Close view of the stone Buddha among broad-leaf planting', ta: 'அகன்ற இலைச் செடிகளுக்கு நடுவே கல் புத்தர் சிலையின் நெருக்கமான காட்சி' }),
			p('palaniappan-5', { en: 'Flagstone path curving through the lawn past a granite planter', ta: 'கிரானைட் தொட்டியைக் கடந்து புல்வெளியில் வளைந்து செல்லும் கற்பலகைப் பாதை' }),
			p('palaniappan-6', { en: 'Paved walk beside palms and a flowering border', ta: 'பனைகள் மற்றும் மலர் எல்லையோரம் கல் நடைபாதை' }),
			p('palaniappan-7', { en: 'Aerial view of the finished garden', ta: 'முடிக்கப்பட்ட தோட்டத்தின் வான்வழிக் காட்சி' })
		]
	},
	{
		slug: 'amruth-residence-yercaud',
		order: 3,
		featured: true,
		category: 'residential',
		title: { en: 'Thiru Amruth Residence', ta: 'திரு. அம்ருத் இல்லம்' },
		location: { en: 'Yercaud, Tamil Nadu', ta: 'ஏற்காடு, தமிழ்நாடு' },
		summary: {
			en: 'Hill-station lawns for a home in Yercaud: a broad driveway between fresh lawns, a stepping-stone path beside a gabion stone bench, and layered borders along the compound wall.',
			ta: 'ஏற்காட்டில் உள்ள இல்லத்துக்கான மலைவாசத் தோட்டம்: புதிய புல்வெளிகளுக்கு இடையே அகன்ற வாகனப் பாதை, கேபியன் கல் இருக்கை அருகே படிக்கல் பாதை, சுற்றுச்சுவரோரம் அடுக்கு எல்லைச் செடிகள்.'
		},
		scope: {
			en: ['Lawn turfing', 'Stepping-stone path', 'Shrub borders', 'Edging'],
			ta: ['புல்வெளி அமைப்பு', 'படிக்கல் பாதை', 'செடி எல்லைகள்', 'விளிம்புகள்']
		},
		cover: p('yercaud-1', {
			en: 'Stepping-stone path across a fresh lawn beside a gabion stone bench',
			ta: 'கேபியன் கல் இருக்கை அருகே புதிய புல்வெளியில் படிக்கல் பாதை'
		}),
		gallery: [
			p('yercaud-2', { en: 'Driveway to the gate between lawns and clipped shrubs', ta: 'புல்வெளிகளுக்கும் வடிவச் செடிகளுக்கும் இடையே வாயில் வரை வாகனப் பாதை' }),
			p('yercaud-3', { en: 'Lawn and flowering borders along the compound wall', ta: 'சுற்றுச்சுவரோரம் புல்வெளியும் மலர் எல்லைகளும்' }),
			p('yercaud-4', { en: 'Clipped shrubs and a foliage border near the gate', ta: 'நுழைவாயில் அருகே வடிவச் செடிகளும் இலை எல்லையும்' })
		]
	},
	{
		slug: 'roman-paver-driveways',
		order: 4,
		featured: true,
		category: 'commercial',
		title: { en: 'Roman Paver Driveways & Courtyards', ta: 'ரோமன் பேவர் வாகனப் பாதைகள் & முற்றங்கள்' },
		location: { en: 'Tamil Nadu', ta: 'தமிழ்நாடு' },
		summary: {
			en: 'A selection of our paving work for homes, campuses and forecourts: interlocking pavers laid in bands, chequers, chevrons and inlaid square motifs, plus grass pavers that keep parking areas green.',
			ta: 'இல்லங்கள், வளாகங்கள், முன்முற்றங்களுக்கான எங்கள் பேவர் பணிகளின் தொகுப்பு: பட்டைகள், சதுரங்கக் கட்டங்கள், V-வடிவங்கள், பதிக்கப்பட்ட சதுர வடிவங்களில் இன்டர்லாக்கிங் பேவர்கள், மேலும் வாகன நிறுத்துமிடங்களைப் பசுமையாக வைக்கும் புல் பேவர்கள்.'
		},
		scope: {
			en: ['Interlocking pavers', 'Pattern design', 'Driveways & forecourts', 'Grass pavers', 'Edging & kerbs'],
			ta: ['இன்டர்லாக்கிங் பேவர்கள்', 'வடிவ வடிவமைப்பு', 'வாகனப் பாதைகள் & முன்முற்றங்கள்', 'புல் பேவர்கள்', 'விளிம்புக் கற்கள்']
		},
		cover: p('pavers-1', {
			en: 'Paver driveway with light inlay strips leading to a modern home at sunset',
			ta: 'சூரிய அஸ்தமனத்தில் நவீன இல்லம் வரை வெளிர் பட்டைகள் பதித்த பேவர் வாகனப் பாதை'
		}),
		gallery: [
			p('pavers-2', { en: 'Large forecourt laid in long grey and charcoal paver bands', ta: 'நீண்ட சாம்பல், கருநிறப் பேவர் பட்டைகளில் அமைக்கப்பட்ட பெரிய முன்முற்றம்' }),
			p('pavers-3', { en: 'Aerial view of a campus forecourt with inlaid square motifs', ta: 'பதிக்கப்பட்ட சதுர வடிவங்களுடன் வளாக முன்முற்றத்தின் வான்வழிக் காட்சி' }),
			p('pavers-4', { en: 'College forecourt with light square motifs in dark pavers', ta: 'கருநிறப் பேவர்களில் வெளிர் சதுர வடிவங்களுடன் கல்லூரி முன்முற்றம்' }),
			p('pavers-5', { en: 'Long driveway with light chevron bands, lined with planting', ta: 'இருபுறமும் செடிகளுடன், வெளிர் V-வடிவப் பட்டைகள் கொண்ட நீண்ட வாகனப் பாதை' }),
			p('pavers-6', { en: 'Grass pavers with turf growing through the open cells', ta: 'திறந்த கட்டங்களில் புல் வளரும் புல் பேவர்கள்' }),
			p('pavers-7', { en: 'Paved patio with a square inlay, lit at night', ta: 'இரவில் ஒளியூட்டப்பட்ட, சதுரப் பதிப்புடன் கூடிய கல் முற்றம்' }),
			p('pavers-8', { en: 'Curving paver drive climbing a landscaped slope', ta: 'நிலவடிவமைக்கப்பட்ட சரிவில் ஏறும் வளைந்த பேவர் பாதை' }),
			p('pavers-9', { en: 'Grey paver driveway with lighter bands between planted edges', ta: 'செடி ஓரங்களுக்கு இடையே வெளிர் பட்டைகளுடன் சாம்பல் பேவர் வாகனப் பாதை' }),
			p('pavers-10', { en: 'Mixed grey square pavers in a gated courtyard', ta: 'வாயிலுடன் கூடிய முற்றத்தில் கலப்புச் சாம்பல் சதுரப் பேவர்கள்' }),
			p('pavers-11', { en: 'Charcoal pavers with white stripes along a boundary wall', ta: 'சுற்றுச்சுவரோரம் வெள்ளைப் பட்டைகளுடன் கருநிறப் பேவர்கள்' })
		]
	},
	{
		slug: 'villa-garden-transformation',
		order: 5,
		featured: true,
		category: 'residential',
		title: { en: 'Villa Garden Transformation', ta: 'வில்லா தோட்ட மாற்றம்' },
		location: { en: 'Salem, Tamil Nadu', ta: 'சேலம், தமிழ்நாடு' },
		summary: {
			en: 'A bare, freshly excavated plot turned into a level lawn with stone stepping paths, clipped specimen trees and arbour frames ready for climbers.',
			ta: 'புதிதாகத் தோண்டப்பட்ட வெற்று நிலம், படிக்கல் நடைபாதைகள், வடிவ மரங்கள், கொடிகளுக்கான வளைவுச் சட்டங்களுடன் சமமான புல்வெளியாக மாற்றப்பட்டது.'
		},
		scope: {
			en: ['Grading & soil preparation', 'Lawn turfing', 'Stepping-stone path', 'Specimen trees'],
			ta: ['சமன்படுத்தல் & மண் தயாரிப்பு', 'புல்வெளி அமைப்பு', 'படிக்கல் நடைபாதை', 'சிறப்பு மரங்கள்']
		},
		cover: p('villa-after', {
			en: 'Finished villa lawn with stepping stones, clipped conifers and white arbour frames',
			ta: 'படிக்கற்கள், வடிவ மரங்கள், வெள்ளை வளைவுச் சட்டங்களுடன் முடிக்கப்பட்ட வில்லா புல்வெளி'
		}),
		before: p('villa-before', {
			en: 'The same villa plot before work: bare excavated soil around the arbour frames',
			ta: 'பணிக்கு முன் அதே நிலம்: வளைவுச் சட்டங்களைச் சுற்றி வெற்று மண்'
		}),
		after: p('villa-after', {
			en: 'The villa plot after Thavaram: a level lawn with stepping stones and specimen trees',
			ta: 'தாவரம் பணிக்குப் பின்: படிக்கற்களுடன் சமமான புல்வெளி'
		}),
		gallery: []
	},
	{
		slug: 'courtyard-water-garden',
		order: 6,
		featured: true,
		category: 'residential',
		title: { en: 'Courtyard Water Garden', ta: 'முற்ற நீர்த் தோட்டம்' },
		location: { en: 'Salem, Tamil Nadu', ta: 'சேலம், தமிழ்நாடு' },
		summary: {
			en: 'A still lily pond edged in dark stone, wrapped in palms, heliconia and broad-leaf foliage and lit warmly for evenings.',
			ta: 'கருங்கல் விளிம்புடன் அமைதியான அல்லிக் குளம், பனை, ஹெலிகோனியா, அகன்ற இலைச் செடிகளால் சூழப்பட்டு, மாலைக்கான மென் விளக்குகளுடன்.'
		},
		scope: {
			en: ['Pond construction', 'Aquatic planting', 'Tropical planting', 'Garden lighting'],
			ta: ['குளம் அமைப்பு', 'நீர்த் தாவரங்கள்', 'வெப்பமண்டல நடவு', 'தோட்ட விளக்குகள்']
		},
		cover: p('water-garden-2', {
			en: 'Lily pond with floating leaves, framed by tropical planting and warm uplights',
			ta: 'மிதக்கும் இலைகளுடன் அல்லிக் குளம், வெப்பமண்டலச் செடிகள், மென் விளக்குகள்'
		}),
		gallery: [
			p('water-garden-1', { en: 'Palms and pond planting beside a villa façade', ta: 'வில்லா முகப்பருகே பனை மற்றும் குளச் செடிகள்' }),
			p('water-garden-3', { en: 'Water lilies and a planted island in the pond', ta: 'குளத்தில் அல்லிகளும் நடவுத் தீவும்' })
		]
	},
	{
		slug: 'campus-green-corridor',
		order: 7,
		featured: true,
		category: 'commercial',
		title: { en: 'Campus Green Corridor', ta: 'வளாகப் பசுமை நடைபாதை' },
		location: { en: 'Tamil Nadu', ta: 'தமிழ்நாடு' },
		summary: {
			en: 'A long paver walkway softened by a continuous clipped green wall and low hedging — shade, order and calm for a busy campus.',
			ta: 'தொடர்ச்சியான பசுமைச் சுவரும் தாழ்வான வேலியும் கொண்ட நீண்ட பேவர் நடைபாதை — பரபரப்பான வளாகத்திற்கு நிழல், ஒழுங்கு, அமைதி.'
		},
		scope: {
			en: ['Interlocking paver walkway', 'Hedge & green wall', 'Maintenance contract'],
			ta: ['இன்டர்லாக்கிங் நடைபாதை', 'வேலி & பசுமைச் சுவர்', 'பராமரிப்பு ஒப்பந்தம்']
		},
		cover: p('campus-walkway', {
			en: 'Paver walkway along a tall clipped green hedge on an industrial campus',
			ta: 'தொழில் வளாகத்தில் உயரமான பசுமை வேலியோரம் பேவர் நடைபாதை'
		}),
		gallery: []
	},
	{
		slug: 'residence-lawns',
		order: 8,
		featured: true,
		category: 'residential',
		title: { en: 'Hillside Residence Lawns', ta: 'மலையோர இல்லப் புல்வெளிகள்' },
		location: { en: 'Tamil Nadu', ta: 'தமிழ்நாடு' },
		summary: {
			en: 'Wrap-around lawns with an L-shaped stepping-stone path, bougainvillea and layered borders against a stone compound wall.',
			ta: 'L-வடிவப் படிக்கல் பாதை, போகன்வில்லா, அடுக்கு எல்லைகளுடன் வீட்டைச் சுற்றிய புல்வெளிகள்.'
		},
		scope: {
			en: ['Lawn turfing', 'Stepping-stone path', 'Shrub borders', 'Edging'],
			ta: ['புல்வெளி அமைப்பு', 'படிக்கல் பாதை', 'செடி எல்லைகள்', 'விளிம்புகள்']
		},
		cover: p('villa-lawn-1', {
			en: 'L-shaped stepping-stone path across a fresh lawn beside a villa',
			ta: 'வில்லா அருகே புதிய புல்வெளியில் L-வடிவப் படிக்கல் பாதை'
		}),
		gallery: [
			p('villa-lawn-2', { en: 'Lawn and borders along the compound wall', ta: 'சுற்றுச்சுவரோரம் புல்வெளியும் எல்லைகளும்' }),
			p('villa-lawn-3', { en: 'Clipped shrubs and flowering border by the gate', ta: 'நுழைவாயில் அருகே வடிவச் செடிகளும் மலர் எல்லையும்' })
		]
	},
	{
		slug: 'school-entrance-concept',
		order: 9,
		featured: true,
		category: 'concept',
		title: { en: 'School Entrance — 3D Concept', ta: 'பள்ளி நுழைவாயில் — 3D வடிவமைப்பு' },
		location: { en: 'Tamil Nadu', ta: 'தமிழ்நாடு' },
		summary: {
			en: 'A circular flowering planter and signage island on a paved forecourt, visualised in 3D for quick approval by the school.',
			ta: 'பேவர் முன்முற்றத்தில் வட்ட மலர்த் தொட்டியும் பெயர்ப் பலகைத் தீவும் — பள்ளியின் விரைவான ஒப்புதலுக்காக 3D-யில்.'
		},
		scope: {
			en: ['Concept design', '3D visualisation', 'Planting plan'],
			ta: ['கருத்து வடிவமைப்பு', '3D காட்சிப்படுத்தல்', 'நடவுத் திட்டம்']
		},
		cover: p('render-school-entrance', {
			en: '3D render of a circular flowering planter island at a school entrance',
			ta: 'பள்ளி நுழைவாயிலில் வட்ட மலர்த் தொட்டியின் 3D காட்சி'
		}),
		gallery: []
	},
	{
		slug: 'fountain-wall-concept',
		order: 10,
		featured: false,
		category: 'concept',
		title: { en: 'Fountain Wall — 3D Concept', ta: 'நீரூற்றுச் சுவர் — 3D வடிவமைப்பு' },
		location: { en: 'Tamil Nadu', ta: 'தமிழ்நாடு' },
		summary: {
			en: 'A formal garden axis ending in a dark stone fountain wall with a deity panel, framed by hedges, flowering borders and uplights.',
			ta: 'வேலிகள், மலர் எல்லைகள், விளக்குகளால் சூழப்பட்டு, சிற்பப் பலகையுடன் கருங்கல் நீரூற்றுச் சுவரில் முடியும் முறையான தோட்ட அச்சு.'
		},
		scope: {
			en: ['Concept design', 'Water feature design', 'Lighting design'],
			ta: ['கருத்து வடிவமைப்பு', 'நீர் அலங்கார வடிவமைப்பு', 'விளக்கு வடிவமைப்பு']
		},
		cover: p('render-fountain-wall', {
			en: '3D render of a stone fountain wall at the end of a formal garden',
			ta: 'முறையான தோட்டத்தின் முடிவில் கல் நீரூற்றுச் சுவரின் 3D காட்சி'
		}),
		gallery: []
	},
	{
		slug: 'garden-arch-walk',
		order: 11,
		featured: false,
		category: 'residential',
		title: { en: 'Garden Arch Walk', ta: 'தோட்ட வளைவு நடைபாதை' },
		location: { en: 'Salem, Tamil Nadu', ta: 'சேலம், தமிழ்நாடு' },
		summary: {
			en: 'A stone path under a climber-covered arch, leading into a shaded woodland garden.',
			ta: 'கொடிகள் படர்ந்த வளைவின் கீழ், நிழலான தோப்புத் தோட்டத்துக்குள் செல்லும் கல் பாதை.'
		},
		scope: {
			en: ['Stone path', 'Arch & climbers', 'Woodland planting'],
			ta: ['கல் பாதை', 'வளைவு & கொடிகள்', 'தோப்பு நடவு']
		},
		cover: p(
			'garden-arch',
			{ en: 'Stone path passing under a leafy garden arch', ta: 'இலை படர்ந்த தோட்ட வளைவின் கீழ் கல் பாதை' },
			'50% 40%'
		),
		gallery: []
	},
	{
		slug: 'prefab-garden-pavilion',
		order: 12,
		featured: false,
		category: 'commercial',
		title: { en: 'Pre-fabricated Garden Pavilion', ta: 'முன்தயாரிப்புத் தோட்ட மண்டபம்' },
		location: { en: 'Tamil Nadu', ta: 'தமிழ்நாடு' },
		summary: {
			en: 'Light-gauge steel framing and pre-fabricated wall panels assembled into a garden pavilion in a fraction of conventional build time.',
			ta: 'இலகு எஃகுச் சட்டமும் முன்தயாரிப்புச் சுவர்ப் பலகைகளும் கொண்டு, வழக்கமான கட்டுமான நேரத்தின் ஒரு பகுதியிலேயே அமைக்கப்பட்ட தோட்ட மண்டபம்.'
		},
		scope: {
			en: ['Steel framing', 'Pre-fabricated wall panels', 'Roofing'],
			ta: ['எஃகுச் சட்டம்', 'முன்தயாரிப்புச் சுவர்ப் பலகைகள்', 'கூரை']
		},
		cover: p('prefab-pavilion', {
			en: 'Completed pavilion with a dark metal hip roof and a band of windows',
			ta: 'கருப்பு உலோகக் கூரை மற்றும் சாளர வரிசையுடன் முடிக்கப்பட்ட மண்டபம்'
		}),
		gallery: [
			p('prefab-frame', { en: 'Steel frame under construction on site', ta: 'தளத்தில் கட்டுமானத்தில் உள்ள எஃகுச் சட்டம்' }),
			p('prefab-cabin', { en: 'Finished cabin with verandah', ta: 'தாழ்வாரத்துடன் முடிக்கப்பட்ட குடில்' })
		]
	},
	{
		slug: 'stone-path-borders',
		order: 13,
		featured: false,
		category: 'residential',
		title: { en: 'Stone Path & Flowering Borders', ta: 'கல் பாதை & மலர் எல்லைகள்' },
		location: { en: 'Salem, Tamil Nadu', ta: 'சேலம், தமிழ்நாடு' },
		summary: {
			en: 'Natural stepping stones set in lawn, edged by purple and crimson borders that lead the eye to the front door.',
			ta: 'புல்வெளியில் பதிக்கப்பட்ட இயற்கைப் படிக்கற்கள், ஊதா & சிவப்பு எல்லைகள் வாசல் வரை கண்ணை அழைத்துச் செல்கின்றன.'
		},
		scope: {
			en: ['Natural stone path', 'Flowering borders', 'Lawn'],
			ta: ['இயற்கைக் கல் பாதை', 'மலர் எல்லைகள்', 'புல்வெளி']
		},
		cover: p('stepping-stone-path', {
			en: 'Stepping-stone path with purple and red flowering borders',
			ta: 'ஊதா, சிவப்பு மலர் எல்லைகளுடன் படிக்கல் பாதை'
		}),
		gallery: [p('planting-bed', { en: 'Layered tropical planting bed', ta: 'அடுக்கு வெப்பமண்டல நடவுப் படுக்கை' })]
	}
];

export const clients: Client[] = [
	{ name: 'JSW', note: { en: 'Corporate landscaping support', ta: 'நிறுவனத் தோட்டப் பணி ஆதரவு' } },
	{ name: 'Newco Groups' },
	{ name: 'Team Seven Architects' },
	{ name: 'Rudhresh Waterfalls & Landscaping' }
];

export const sectors: Localized[] = [
	{ en: 'Luxury villas', ta: 'சொகுசு வில்லாக்கள்' },
	{ en: 'Corporate offices', ta: 'நிறுவன அலுவலகங்கள்' },
	{ en: 'Industrial campuses', ta: 'தொழில் வளாகங்கள்' },
	{ en: 'Schools', ta: 'பள்ளிகள்' },
	{ en: 'Resorts & hospitality', ta: 'ரிசார்ட்கள் & விருந்தோம்பல்' },
	{ en: 'Commercial buildings', ta: 'வணிகக் கட்டடங்கள்' }
];

export const studioImages = {
	kolamWall: p('studio-kolam-wall', {
		en: 'Thavaram studio wall hand-painted with sikku kolam and lotus line drawings',
		ta: 'சிக்குக் கோலமும் தாமரை ஓவியமும் கையால் வரையப்பட்ட தாவரம் ஸ்டுடியோ சுவர்'
	}),
	kolamDetail: p('studio-kolam-detail', {
		en: 'Detail of the sikku kolam painted on the studio wall',
		ta: 'ஸ்டுடியோ சுவரில் வரையப்பட்ட சிக்குக் கோலத்தின் நெருக்கமான காட்சி'
	}),
	signTa: p('studio-sign-ta', {
		en: 'Studio glass door listing services in Tamil',
		ta: 'தமிழில் சேவைகள் எழுதப்பட்ட ஸ்டுடியோ கண்ணாடிக் கதவு'
	}),
	signEn: p('studio-sign-en', {
		en: 'Studio glass door listing services in English',
		ta: 'ஆங்கிலத்தில் சேவைகள் எழுதப்பட்ட ஸ்டுடியோ கண்ணாடிக் கதவு'
	})
};

export const heroImage: Picture = p(
	'garden-arch',
	{
		en: 'A stone path leading under a leafy garden arch into a shaded garden',
		ta: 'இலை படர்ந்த தோட்ட வளைவின் கீழ் நிழலான தோட்டத்துக்குள் செல்லும் கல் பாதை'
	},
	'50% 45%'
);

// The before/after slider on the home page uses the villa transformation.
const transformationProject = projects.find((x) => x.before && x.after) ?? projects[0];

export const seedContent: SiteContent = {
	settings,
	services,
	projects,
	testimonials: [],
	clients,
	transformation: {
		before: transformationProject.before!,
		after: transformationProject.after!,
		title: transformationProject.title
	},
	images: {
		heroImage,
		studioWall: studioImages.kolamWall,
		studioDoorTa: studioImages.signTa,
		studioDoorEn: studioImages.signEn
	},
	text: null
};
