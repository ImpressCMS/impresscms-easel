// Settings of the page tests (npm run test:pages), see "Page tests" in the README.

import { readdirSync } from 'node:fs'

export const baseUrl = (process.env.ICMS_TEST_URL ?? 'http://localhost').replace(/\/$/, '')

// Theme to select for the test session (theme_select), for a site whose default theme is another one
export const testTheme = process.env.ICMS_TEST_THEME ?? ''

// Playwright drives a locally installed browser, so nothing has to be downloaded: chrome, msedge, …
export const browserChannel = process.env.ICMS_TEST_BROWSER ?? 'chrome'

export const viewports = {
    mobile: { width: 375, height: 812 },
    laptop: { width: 1280, height: 800 },
    wide: { width: 1920, height: 1000 },
}

// The pages that exist on every ImpressCMS site
const corePages = [
    { name: 'home', url: '/' },
    { name: 'login', url: '/user.php' },
    { name: 'search', url: '/search.php' },
]

// One page per module the theme overrides templates for: its index, e.g. src/modules/news -> /modules/news/
const moduleFolder = new URL('../../src/modules/', import.meta.url)
const modulePages = readdirSync(moduleFolder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => ({ name: `${entry.name} module`, url: `/modules/${entry.name}/` }))

/**
 * Pages that need parameters or content of the test site, e.g.
 * { name: 'forum topic', url: '/modules/newbb/viewtopic.php?topic_id=1' }.
 * A module that is not installed on the test site fails its page, so remove its folder from src/modules or the page here.
 */
export const extraPages = []

// The pages to test, relative to baseUrl
export const pages = [...corePages, ...modulePages, ...extraPages]

// Console errors that come from modules or third parties and not from the theme, as regular expressions
export const ignoredConsoleErrors = []

// CSS selectors of elements that axe skips, e.g. widgets that a module adds to every page
export const axeExclude = []

/**
 * Known axe findings that come from content or from the core, not from the theme templates.
 * Each entry: { rule: 'axe rule id', html: /pattern for the HTML of the node/, reason: 'why it is not fixed here' }
 */
export const axeKnown = []
