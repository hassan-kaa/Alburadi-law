import { type SchemaTypeDefinition } from 'sanity'

import blockContent from './blockContent'
import post from './post'
import consultationRequest from './consultationRequest'
import service from './service'
import teamMember from './teamMember'
import testimonial from './testimonial'
import siteSettings from './siteSettings'
import homePage from './homePage'
import aboutPage from './aboutPage'
import faqItem from './faqItem'
import mediaSection from './mediaSection'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    post,
    blockContent,
    consultationRequest,
    service,
    teamMember,
    testimonial,
    siteSettings,
    homePage,
    aboutPage,
    faqItem,
    mediaSection,
  ],
}
