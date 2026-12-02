import type { StructureResolver } from 'sanity/structure';

export const SINGLETONS = ['siteSettings'];

export const structure: StructureResolver = (S) =>
	S.list()
		.title('Thavaram')
		.items([
			S.listItem()
				.title('Site settings')
				.id('siteSettings')
				.child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings')),
			S.divider(),
			S.documentTypeListItem('project').title('Projects'),
			S.documentTypeListItem('service').title('Services'),
			S.documentTypeListItem('testimonial').title('Testimonials'),
			S.documentTypeListItem('client').title('Clients'),
			S.divider(),
			S.listItem()
				.title('Enquiries')
				.child(
					S.documentTypeList('enquiry')
						.title('Enquiries')
						.defaultOrdering([{ field: 'submittedAt', direction: 'desc' }])
				)
		]);
