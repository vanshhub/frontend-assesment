# AI Prompt Documentation

## 1. Design Confirmation Prompt

**Prompt:**
"I am building a responsive landing page using React + Vite. 
I have a Figma-based design and want to recreate the layout 
section by section using Flexbox, local assets, and custom CSS."

**Outcome:**
Confirmed the design structure and broke it into sections:
Navbar, Hero, Features, Portfolio, Testimonial, Team, CTA, Footer.

---

## 2. Mobile-First Assumptions

**Prompt:**
"Create each section mobile-first and ensure it scales properly 
to tablet and desktop using Flexbox."

**Assumptions Made:**

- Column layout on mobile
- Row layout on desktop
- Buttons stacked on mobile
- Images scaled proportionally
- No fixed widths that break responsiveness

---

## 3. Section-by-Section Prompts (in order)

### Hero Section

**Prompt:**
"Create a hero section using React and Flexbox, using local images 
and a downloaded font, matching the given design."

**Follow-up Prompts:**

- Convert grid layout to flexbox
- Fix image scaling according to Figma size
- Add fade-up animation on scroll

---

### Features Section

**Prompt:**
"Create a features section with three cards using Flexbox only, 
local icons, and responsive layout."

**Follow-up Prompts:**

- Add decent hover animation
- Add fade-up animation
- Fix alignment issues

---

### Portfolio Section

**Prompt:**
"Create a selected projects section with images, titles, 
and call-to-action links."

---

### Testimonial Section

**Prompt:**
"Create a testimonial section with text, image, and navigation arrows."

**Follow-up Prompts:**

- Fix mobile layout ordering
- Move navigation buttons to bottom on mobile
- Fix desktop layout using flex-wrap

---

### Team Section

**Prompt:**
"Create a team members section with PNG images and colored 
backgrounds behind images."

---

### CTA Section

**Prompt:**
"Create a call-to-action section with dark background, 
illustration image, and primary button."

---

### Footer Section

**Prompt:**
"Create a responsive footer with links, logo, and social icons."

**Follow-up Prompts:**

- Replace text social links with PNG icons
- Add hover animations

---

## 4.Manual Changes After AI Output

- Refactored testimonial layout using flex-wrap for desktop
- Adjusted mobile ordering using CSS `order`
- Tuned image sizes to match Figma proportions
- Simplified animations for performance
- Fixed import paths and file naming issues
- Ensured project runs without errors

---

##5.Understanding & Ownership
All generated code was reviewed, adjusted, and understood.
Layout decisions and responsiveness logic can be explained clearly.
