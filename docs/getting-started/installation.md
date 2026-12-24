# Installation

## Purpose & Scope

Instructions for obtaining the repository and previewing the static documentation site locally. There is currently no software package to install.

## Prerequisites

- Git
- A modern web browser
- Optional: Python 3 (for a local static HTTP server)

## Clone

```bash
git clone https://github.com/Senet-code/Senet-code.github.io.git
cd Senet-code.github.io
```

## Local Preview

```bash
python -m http.server 8000 --directory docs
```

Then visit `http://localhost:8000`. You can also open `docs/index.html` directly in a browser, but a local server matches GitHub Pages behavior more closely.

## Verifying Changes

- Check that navigation links resolve to the intended files under `docs/`.
- Check the browser developer console for errors.
- Test desktop and mobile viewport widths.

## TODO

- [ ] Add installation steps for Senet platform components once they exist.
- [ ] Document environment variables and external service requirements if introduced.

## Related

- [Development guide](../development/development-guide.md)
- [Project structure](../development/project-structure.md)
