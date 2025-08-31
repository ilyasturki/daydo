import { capitalCase } from 'change-case'

import { name } from '~~/package.json'

export const appName = capitalCase(name)
export { description, keywords, version } from '~~/package.json'
