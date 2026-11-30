---
name: padroes-de-componentes
description: Seleção, composição e theming de componentes UI modernos. Cobre design tokens, sistema de variantes, formulários e responsividade.
---

# Component-Patterns

> Modern UI component patterns for web applications. Component selection, composition, theming, and token systems.

## Scope
Use this skill when designing/selecting UI components, building a design token system, implementing theming, planning compound components, designing form architectures, or defining responsive component strategies.

## Principles
1. Composition over Inheritance: Build by assembling small, specialized parts
2. Server-First, Client Where Needed: Server Components as default
3. Token-Based Theming: CSS Custom Properties control all visual aspects
4. Accessibility as Architecture: ARIA roles and keyboard navigation are part of the component definition
5. Composable Primitives: Base primitives are unstyled and maximally flexible

## Rules

### Component Structure
- DO: Each component as single file, one responsibility
- DO: Explicitly type the props interface (TypeScript). Zod schemas for validated inputs
- DO: Compound components for complex UI: `<Card><Card.Header /><Card.Body /><Card.Footer /></Card>`
- DO: Variants with class-variance-authority (cva)
- DON'T: Components with more than 10 props
- DON'T: Runtime CSS-in-JS; use Tailwind CSS or CSS Modules

### Theming and Design Tokens
- DO: Three-tier token system: Global (raw values) → Semantic (purpose-bound) → Component (specific)
- DO: Theme switching via CSS Custom Properties with data attribute on html/body
- DON'T: Token names that describe colors (`--blue-500`); use semantic names (`--color-primary`)

### Form Components
- DO: Schema-driven forms with Zod
- DO: React Hook Form for performance
- DO: Consistent field anatomy: Label > Input > Helper Text > Error Message
- DON'T: Forms without loading and success states

### Responsive Components
- DO: Container queries for component-based responsiveness
- DO: Touch targets at least 44x44px on mobile
- DON'T: Hover-dependent interactions without touch alternative

## Checklist
- [ ] Every component has typed props interface
- [ ] Compound components for complex elements
- [ ] Variants with cva or similar system
- [ ] Design tokens in three tiers
- [ ] Theme switch via CSS Custom Properties
- [ ] Forms use Zod schemas for validation
- [ ] Container queries for responsiveness
- [ ] Mobile touch targets at least 44x44px
