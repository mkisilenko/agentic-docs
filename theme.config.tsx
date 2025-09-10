import React from 'react'
import { DocsThemeConfig } from 'nextra-theme-docs'

const config: DocsThemeConfig = {
  logo: (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ fontSize: '24px' }}>🤖</span>
      <span style={{ fontWeight: 'bold' }}>Agentic Docs</span>
    </div>
  ),
  project: {
    link: 'https://github.com/mkisilenko/agentic-docs',
  },
  docsRepositoryBase: 'https://github.com/mkisilenko/agentic-docs/tree/main',
  footer: {
    text: (
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <span>© 2024 Agentic Docs - Making content LLM-friendly</span>
        <span>Built with ❤️ for the AI community</span>
      </div>
    ),
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta property="og:title" content="Agentic Docs" />
      <meta property="og:description" content="Complete guide for making topics and codebases LLM-friendly" />
      <meta name="description" content="Complete guide for making topics and codebases LLM-friendly" />
      <meta name="keywords" content="LLM, AI, documentation, code organization, best practices" />
      <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🤖</text></svg>" />
    </>
  ),
  useNextSeoProps() {
    return {
      titleTemplate: '%s – Agentic Docs'
    }
  },
  sidebar: {
    titleComponent({ title, type }) {
      if (type === 'separator') {
        return <span className="cursor-default">{title}</span>
      }
      return <>{title}</>
    },
  },
  toc: {
    backToTop: true,
  },
  editLink: {
    text: 'Edit this page on GitHub →'
  },
  feedback: {
    content: 'Question? Give us feedback →',
    labels: 'feedback'
  },
  search: {
    placeholder: 'Search documentation...'
  },
  gitTimestamp: ({ timestamp }) => (
    <div style={{ fontSize: '0.875rem', color: '#666' }}>
      Last updated on {timestamp.toLocaleDateString()}
    </div>
  ),
}

export default config