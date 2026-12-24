import { localeImage, localeString, localeStringArray, localeText } from './locale';
import { siteSettings } from './siteSettings';
import { service } from './service';
import { project } from './project';
import { client, enquiry, testimonial } from './people';
import { pageTextTypes } from './pageText';

export const schemaTypes = [localeString, localeText, localeStringArray, localeImage, siteSettings, service, project, testimonial, client, enquiry, ...pageTextTypes];
