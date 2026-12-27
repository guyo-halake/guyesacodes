# Guyo Halake: Portfolio

My portfolio website: software engineering, plus my freelance videography, animation and editing.

**Live site: [guyohalake.azurewebsites.net](https://guyohalake.azurewebsites.net/)**

![Odin AI dashboard, one of the projects on the site](public/img/odin.jpg)

## What's on it

- **Odin AI:** an AI agent that handles customer service and sales for businesses on WhatsApp. [Live demo](https://guyoautomates.azurewebsites.net), [code](https://github.com/guyo-halake/n8n-whatsapp-agent)
- **Bill of Costs:** a web app that works out advocates' fees and prepares the finished bill for a Nairobi law firm.
- **Videography and Editing:** four videos, including a 3D animated short made in Blender.
- **Experience** and contact details.

## How it's built

Plain HTML, CSS and JavaScript, with no framework and no build step. A small Node.js server with no dependencies serves the files, including video streaming. It runs on Microsoft Azure App Service.

## Run it on your computer

You need Node.js 18 or newer.

```sh
npm start
```

Then open http://localhost:8080.

## Folders

| Path | What it holds |
| --- | --- |
| `public/` | The website: pages, styles, images and videos |
| `server.js` | The web server |
| `old-site/` | The first version of this portfolio, built with React |

## Photo credits

The Galgallo interview trailer uses photos by Kandukuru Nagarjun ([Marsabit town](https://commons.wikimedia.org/wiki/File:Marsabit_town.jpg), [Jua Kali](https://commons.wikimedia.org/wiki/File:Jua_Kali.jpg)), Filiberto Strazzari ([Tracks Chalbi Desert](https://commons.wikimedia.org/wiki/File:Tracks_Chalbi_Desert.jpg)) and Bacardi ([Bowl of mandazi](https://commons.wikimedia.org/wiki/File:Bowl_of_mandazi.jpg)), via Wikimedia Commons. All are [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), and were cropped, colour adjusted or cut out.

## Contact

[LinkedIn](https://www.linkedin.com/in/guyo-halake/)

© Guyo Halake. All rights reserved.
