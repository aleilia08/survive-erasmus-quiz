# Survive Erasmus Quiz Constitution

## Core Principles

### I. Simplicity

The application MUST use HTML, CSS, and vanilla JavaScript. The team MUST favor browser-native
features and the simplest design that meets the specification. Any proposed dependency MUST have
a documented need and justification in the implementation plan.

### II. Code Quality

Code MUST use descriptive names, consistent formatting, and modules or functions with clear
responsibilities. Markup, styles, and application logic MUST be organized so each can be reviewed
and maintained independently.

### III. User Experience

The interface MUST use clear instructions, recognizable controls, and visible feedback after user
actions. It MUST use consistent typography, spacing, and visual hierarchy. The main quiz flow MUST
be usable on both narrow mobile and wide desktop viewports without horizontal scrolling.

### IV. Reliability

The same starting state and sequence of actions MUST produce consistent results. The feature
specification MUST define the expected behavior for relevant edge cases, including missing or
invalid quiz data and repeated interactions where applicable. The application MUST provide clear
feedback and a recovery path when a user can resolve the problem.

### V. Testing

Before deployment, the team MUST verify every functional requirement using manual or automated
checks and record the results against the corresponding requirements. The checks MUST cover the
main quiz flow and the edge cases defined in the specification. Release requires all functional
checks to pass.

### VI. Traceability

Specifications, implementation plans, task lists, and implementation changes MUST be maintained
in version control. Tasks MUST reference the requirements they address, and implementation commits
or pull requests MUST reference the corresponding tasks.

### VII. Deployment

The application MUST run on Netlify as a static single-page website. The published page MUST load
its assets and support the complete quiz flow using browser-side code and static assets.

### VIII. Accessibility

The interface MUST use readable text, semantic HTML, and accessible names for interactive controls.
Normal text MUST meet a contrast ratio of at least 4.5:1 and large text at least 3:1. Users MUST
be able to complete the quiz using a keyboard alone, with a logical focus order and visible focus.

## Project Scope

Survive Erasmus Quiz is an academic project developed by Team Group 6 for the Methodologies of
Software Development course at ISEC.

## Spec-Driven Development Workflow

The team MUST define feature requirements and acceptance criteria in a specification, derive an
implementation plan from that specification, and break the plan into traceable tasks before
implementing them. If a requirement changes, the team MUST update the affected artifacts before
implementing the change. Before deployment, the team MUST verify the functional requirements and
confirm that the configured Netlify publish directory supports the complete quiz flow.

## Governance

This constitution governs project decisions and reviews. The team MUST check each implementation
plan and pull request against the applicable principles, resolve compliance issues before merging,
and confirm release readiness before deployment.

Amendments MUST document the proposed change, its rationale, the affected artifacts, and any
transition work. Team Group 6 MUST approve amendments before they take effect. Approved changes
MUST update the version and the last-amended date in this document.

Constitution versions follow semantic versioning. Increment MAJOR for incompatible changes,
including removal or redefinition of a principle. Increment MINOR for additions or material
expansions that preserve existing obligations. Increment PATCH for wording or editorial fixes
that preserve the rules.

**Version**: 1.0.0 | **Ratified**: 2026-12-11 | **Last Amended**: 2026-12-11
