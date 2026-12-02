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
	'water-garden-3': [800, 1067, 960]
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
		slug: 'villa-garden-transformation',
		order: 1,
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
		order: 2,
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
		order: 3,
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
		order: 4,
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
		order: 5,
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
		order: 6,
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
		order: 7,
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
		order: 8,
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
		order: 9,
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

export const seedContent: SiteContent = {
	settings,
	services,
	projects,
	testimonials: [],
	clients,
	transformation: {
		before: projects[0].before!,
		after: projects[0].after!,
		title: projects[0].title
	}
};
