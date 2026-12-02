/**
 * English UI dictionary. This file is the source of truth for the shape of
 * every dictionary: `ta.ts` is typed against it, so a missing Tamil string is a
 * compile error. Use *asterisks* to mark an italic accent phrase in headings.
 */
export const en = {
	meta: {
		siteName: 'Thavaram Landscaping & Lawn Care',
		titleSuffix: 'Thavaram · Landscape Architecture, Salem',
		homeTitle: 'Thavaram — Premium Landscape Design & Execution in Salem, Tamil Nadu',
		description:
			'Thavaram designs, builds and maintains premium landscapes for villas, corporates, industries, schools and resorts across Salem and Tamil Nadu. Concept to execution to care.'
	},
	a11y: {
		skip: 'Skip to content',
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
		primaryNav: 'Primary',
		switchLanguage: 'தமிழில் படிக்க',
		drag: 'Drag to compare before and after',
		logo: 'Thavaram Landscaping & Lawn Care — home',
		external: 'opens in a new tab'
	},
	nav: {
		home: 'Home',
		studio: 'Studio',
		services: 'Services',
		projects: 'Projects',
		contact: 'Contact',
		cta: 'Book a site visit'
	},
	lang: {
		self: 'English',
		other: 'தமிழ்',
		otherShort: 'த'
	},
	common: {
		viewProject: 'View project',
		allProjects: 'All projects',
		allServices: 'All services',
		explore: 'Explore',
		call: 'Call',
		whatsapp: 'WhatsApp',
		email: 'Email',
		instagram: 'Instagram',
		googleReviews: 'Google reviews',
		scroll: 'Scroll',
		view: 'View',
		drag: 'Drag',
		next: 'Next',
		previous: 'Previous',
		close: 'Close',
		backHome: 'Back to home',
		directions: 'Get directions'
	},
	hero: {
		eyebrow: 'Landscape architecture · Salem, Tamil Nadu',
		lines: ['Gardens drawn', 'in one *unbroken*', 'line.'],
		sub: 'We design, build and care for premium outdoor spaces — villas, campuses, resorts and offices — as one continuous commission, from the first sketch to every season after.',
		primary: 'Book a site visit',
		secondary: 'See our work',
		rating: 'Rated 5.0 on Google',
		trusted: 'Landscaping support for JSW',
		barLeft: 'Salem · Tamil Nadu',
		barRight: 'Design · Build · Care',
		frameCaption: 'Garden arch walk, Salem'
	},
	manifesto: {
		eyebrow: 'Our way',
		text: 'Like a kolam drawn around its dots, every Thavaram landscape follows one continuous line. Concept, construction and care stay in one pair of hands — so nothing is lost between the drawing and the garden.',
		sub: 'Precision, client trust and premium design quality.',
		subMuted: 'Built for the long monsoon.'
	},
	services: {
		eyebrow: 'What we do',
		title: 'Six crafts, *one team.*',
		intro: 'End-to-end landscape development for residential, commercial, hospitality and corporate clients — from concept to execution to long-term maintenance.',
		includes: 'What’s included',
		cta: 'Discuss your project',
		more: 'More services',
		pageTitle: 'Landscape services in Salem',
		pageIntro: 'Every service can be commissioned on its own, but they are designed to work as one line — so the drawing, the build and the care never drift apart.',
		serviceLabel: 'Service',
		approach: 'The approach',
		relatedWork: 'Related work',
		ctaTitle: 'Planning *something like this?*'
	},
	beforeAfter: {
		eyebrow: 'Transformation',
		title: 'From bare earth *to living lawn.*',
		text: 'A villa garden in Salem — the same arches, the same fence line. Drag across to see what one season of Thavaram work does.',
		before: 'Before',
		after: 'After'
	},
	projects: {
		eyebrow: 'Selected work',
		title: 'Gardens we have *drawn and grown.*',
		intro: 'Private villas, industrial campuses, schools and courtyards — each one designed, built and handed over by the same team.',
		viewAll: 'View all projects',
		filterAll: 'All',
		categories: {
			residential: 'Residences',
			commercial: 'Corporate & industrial',
			institutional: 'Institutions',
			concept: '3D concepts'
		},
		scope: 'Scope',
		location: 'Location',
		sector: 'Sector',
		gallery: 'Gallery',
		nextProject: 'Next project',
		pageTitle: 'Landscape projects',
		dragHint: 'Scroll to explore',
		filterLabel: 'Filter projects by category',
		empty: 'Nothing here yet — more projects are on the way.',
		transformation: 'Before & after',
		brief: 'The brief',
		count: 'projects'
	},
	process: {
		eyebrow: 'How we work',
		title: 'One unbroken line, *from survey to season.*',
		steps: [
			{
				title: 'Listen & survey',
				text: 'A site visit to read the soil, the sun, the slope and the way you want to live outdoors.'
			},
			{
				title: 'Concept & 3D',
				text: 'Concept plan, planting palette, lighting and irrigation — with AI-enhanced 3D views for quick approval.'
			},
			{
				title: 'Turnkey build',
				text: 'Hardscape, softscape, water and light executed by our own team, supervised to the drawing.'
			},
			{
				title: 'Lasting care',
				text: 'Maintenance plans that keep the garden growing into its design, monsoon after monsoon.'
			}
		]
	},
	trust: {
		eyebrow: 'Trusted by',
		title: 'Corporates, campuses *and the homes of Salem.*',
		text: 'From corporate landscaping support for JSW to luxury villas, schools and industrial campuses across Tamil Nadu.',
		stats: [
			{ value: '3+', label: 'Years of focused practice' },
			{ value: '5.0', label: 'Google rating' },
			{ value: '6', label: 'Sectors served' },
			{ value: '1', label: 'Team, concept to care' }
		],
		clientsLabel: 'Clients & collaborators',
		reviewsTitle: 'Read what our clients say',
		reviewsText: 'Every review on Google is from a real Thavaram client.',
		reviewsCta: 'Open Google reviews',
		googleTitle: 'What clients say *on Google.*',
		basedOn: 'Based on {count} Google reviews',
		readMore: 'Read on Google',
		writeReview: 'Write a review',
		source: 'Reviews from Google Maps',
		starsLabel: '{rating} out of 5 stars'
	},
	instagram: {
		eyebrow: 'Follow the work',
		title: 'Fresh from site, *every week.*',
		cta: 'Follow @thaavaramsalem'
	},
	contactBand: {
		eyebrow: 'Start a project',
		title: 'Let’s draw *your garden.*',
		text: 'Tell us about your site. We will visit, listen and come back with a concept you can see before anything is built.',
		cta: 'Book a site visit'
	},
	about: {
		metaTitle: 'Our studio',
		eyebrow: 'Studio',
		title: 'Rooted in Salem. *Drawn with care.*',
		intro: 'Thavaram Landscaping & Lawn Care is a premium landscape design and execution firm based in Salem, Tamil Nadu, creating turnkey outdoor environments for residential, commercial, hospitality and corporate clients.',
		nameTitle: 'Why “Thavaram”?',
		nameText: 'தாவரம் (thāvaram) is the Tamil word for “plant”. It is a promise in our name: everything we draw has to grow.',
		storyTitle: 'Three years, one way of working',
		storyText: 'Over the last three years we have delivered landscapes for corporates, industries, private residences, offices, schools, commercial buildings and luxury villas. We manage end-to-end development — concept, execution and long-term maintenance — with a focus on precision, client trust and premium design quality.',
		values: [
			{ title: 'Precision', text: 'Drawn to scale, built to drawing, checked on site.' },
			{ title: 'Trust', text: 'One accountable team from the first visit to the hundredth.' },
			{ title: 'Premium design', text: 'Considered planting, honest materials, timeless lines.' }
		],
		studioTitle: 'Kolam on the walls, drawings on the table.',
		studioText: 'Our studio in Salem is hand-painted with sikku kolam — the same unbroken line that guides how we work.',
		missionTitle: 'Mission',
		missionText: 'To design, build and maintain landscapes with honesty and fair pricing, so every client is completely satisfied with the space they live and work in.',
		visionTitle: 'Vision',
		visionText: 'To turn ordinary plots into captivating, living landscapes that grow more beautiful with every season.',
		nameEyebrow: 'The name',
		valuesTitle: 'What we *hold to.*'
	},
	contact: {
		metaTitle: 'Contact',
		eyebrow: 'Contact',
		title: 'Tell us about *your site.*',
		intro: 'Share a few details and we will call you to plan a site visit. Prefer to talk now? Call or WhatsApp us.',
		name: 'Your name',
		phone: 'Phone number',
		email: 'Email (optional)',
		projectType: 'Project type',
		location: 'Site location',
		message: 'Tell us about the project',
		messagePlaceholder: 'Plot size, what you have in mind, timelines…',
		submit: 'Send enquiry',
		sending: 'Sending…',
		success: 'Thank you — your enquiry has reached us. We will call you shortly.',
		successWhatsapp: 'Want a faster reply? Send the same details on WhatsApp.',
		error: 'Please check the highlighted fields.',
		required: 'Required',
		invalidPhone: 'Enter a valid phone number',
		invalidEmail: 'Enter a valid email address',
		types: ['Villa / residence', 'Corporate office', 'Industrial campus', 'School / institution', 'Resort / hospitality', 'Terrace / balcony'],
		detailsTitle: 'Visit the studio',
		addressLabel: 'Address',
		phoneLabel: 'Phone',
		emailLabel: 'Email',
		socialLabel: 'Social',
		whatsappMessage: 'Hello Thavaram, I would like to discuss a landscaping project.',
		sendAnother: 'Send another enquiry',
		failed: 'We could not send that just now. Please call or WhatsApp us instead.',
		privacy: 'We only use your details to reply to this enquiry.',
		direct: 'Or reach us directly'
	},
	footer: {
		tagline: 'Premium landscape design, execution and care — Salem, Tamil Nadu.',
		explore: 'Explore',
		reach: 'Reach us',
		rights: 'All rights reserved.',
		thanks: 'நன்றி',
		thanksMeaning: 'Thank you',
		backToTop: 'Back to top'
	},
	notFound: {
		title: 'This path has not been laid yet.',
		text: 'The page you are looking for does not exist. Let us walk you back to the garden.'
	}
};

export type Dict = typeof en;
