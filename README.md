# Slide-reveal Animation Gallery

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/slide-reveal-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive recreation of the uploaded screen recording using plain HTML, CSS and JavaScript.

## Visible source details preserved
The video clearly shows the `.gallery-item` CSS rule:
- `position: relative`
- `width: 220px`
- `height: 320px`
- `border-radius: 15px`
- `overflow: hidden`
- `cursor: pointer`
- `box-shadow: 0 8px 25px rgba(0,0,0,0.1)`

It also shows the image rule:
- `.gallery-item img`
- `width: 100%`
- `height: 100%`
- `object-fit: cover`
- `transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)`
- `transform: scale(1.2)`

The complete HTML, colored slide panels and interaction logic are reconstructed to reproduce the observed effect. The supplied SVG artwork is local, so the project works offline.

## Run
Open `index.html` in a browser or use VS Code Live Server. No dependencies or build step required.

## Interaction
Hover over a card to slide its colored title panel away. Click or press Enter/Space to toggle the reveal persistently.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
