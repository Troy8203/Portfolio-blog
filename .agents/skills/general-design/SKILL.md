---
title: "Typography and Readability"
description: "Core principles for the correct use of typography in web interface development (UI/UX)."
icon: "text-recognition"
tags: ["UI/UX", "Frontend", "CSS", "Tailwind"]
---

# Typography: The Art of Readability ✍️

Typography in web development isn't just about choosing pretty fonts; it's about **guiding the user, establishing a clear hierarchy, and ensuring accessibility**. A good user interface depends heavily on how text is structured and read.

Below are the core principles for the correct use of typography in my projects.

---

## 1. Visual Hierarchy

Users don't read; they scan. Visual hierarchy tells the eye where to look first, what is important, and what is secondary.

*   **Size and Weight:** Use larger sizes (e.g., `text-3xl`, `text-5xl`) and heavier weights (`font-bold`, `font-extrabold`) for headings (`<h1>`, `<h2>`).
*   **Contrast by Opacity:** Not everything needs to be smaller to be secondary. Reducing color opacity is an excellent technique to create hierarchy without altering text size.

> **Implementation Example (Tailwind):**
> We use semantic classes to reduce the cognitive load of secondary text.
> *   `text-base-content`: For main text and headings (100% emphasis).
> *   `text-muted`: For subheadings and descriptive paragraphs (75% opacity).
> *   `text-disabled`: For metadata, hashtags, or inactive states (50% opacity).

## 2. Line Length and Spacing

A common mistake is allowing text to span the entire width of the screen, which causes eye strain when reading.

*   **Optimal Length:** An ideal line of text should contain between **45 and 75 characters**. In Tailwind, this is easily achieved using the `max-w-prose` class (or limiting containers to `max-w-xl` / `max-w-2xl`).
*   **Line Height:** The space between lines should be proportional to the font size. 
    *   Headings: Tight spacing (`leading-tight` or `leading-none`).
    *   Long paragraphs: Open spacing to facilitate reading (`leading-relaxed` or `leading-loose`).

## 3. Font Limitation

Less is more. A good design rarely needs more than two font families.

*   **Primary Font (Display/Headers):** For headings and brand elements that require personality.
*   **Secondary Font (Body/Sans):** A highly readable font (usually Sans-Serif) for long paragraphs, buttons, and descriptions.
*   **System Default:** Often, the best performance decision is to use system fonts (San Francisco, Segoe UI, Roboto) for general text.

## 4. Accessibility and Contrast (A11y)

Typography must be readable for everyone, including people with visual impairments.

*   **Base Size:** The standard base size should never be smaller than `16px` (`text-base`).
*   **Contrast Ratio:** Ensure text color against the background meets WCAG guidelines (minimum 4.5:1 for normal text). Avoid pure black (`#000000`) on pure white (`#FFFFFF`), as it causes eye strain; it's preferable to use a very dark gray (e.g., `text-gray-900` or `text-base-content`).

---

## 🛠️ Code Summary (Practical Example)

Here is how these principles are applied in a modern component using Tailwind CSS and custom semantic classes:

```html
<!-- Bad practice: Everything competes for attention and the text is too wide -->
<div class="w-full">
  <h1 class="text-2xl text-black">Article Title</h1>
  <p class="text-sm text-black">Written by Roy Ayala</p>
  <p class="text-lg text-black">Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
</div>

<!-- Good practice: Clear hierarchy, semantic colors, and limited width -->
<div class="max-w-prose flex flex-col gap-3">
  <h1 class="text-4xl font-bold tracking-tight text-base-content">Article Title</h1>
  <p class="text-sm font-medium text-disabled">Written by Roy Ayala</p>
  <p class="text-lg leading-relaxed text-muted">Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
</div>

```