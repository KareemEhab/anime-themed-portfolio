# Data model

- **ThemeId**: `titan | note | gate | sword | ninja | saiyan`
- **Theme**: id, series, name, kanji, `ink` (browser bar colour), flavour lines for each section, companion name and lines, toy title and instructions, transition label.
- **Project**: slug, title, summary, details[], tech[], image, demo?, source?, status?
- **Role**: title, company, start, end, points[]
- **Stored preferences**: `kh-theme` (ThemeId), `kh-sound` (`on|off`), `kh-buddy` (`on|off`). Unknown values fall back to defaults.
- **Contact message**: name 2 to 80 characters, email up to 120, subject 3 to 120, message 10 to 3000, plus a hidden trap field that must be empty.
