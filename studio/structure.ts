import type { StructureResolver } from 'sanity/structure';
import { PAGE_TEXT_IDS } from './schemaTypes/pageText';

export const SINGLETONS = ['siteSettings', ...PAGE_TEXT_IDS.map((p) => p.id)];

export const structure: StructureResolver = (S) =>
	S.list()
		.title('Thavaram')
		.items([
			S.listItem()
				.title('Site settings')
				.id('siteSettings')
				.child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Site settings')),
			S.listItem()
				.title('Website text & photos')
				.id('websiteText')
				.child(
					S.list()
						.title('Website text & photos')
						.items(
							PAGE_TEXT_IDS.map(({ id, title }) =>
								S.listItem().title(title).id(id).schemaType(id).child(S.document().schemaType(id).documentId(id).title(title))
							)
						)
				),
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
