# Edward Campbell · Software Engineer

Personal portfolio built with React and Vite for [edcampbe.github.io](https://edcampbe.github.io).

Run `npm ci` with Node 22.12+ and start development with `npm run dev`. Run `npm run lint` and `npm run build` before publishing. Preview the production build with `npm run preview`.

Vite builds a separate HTML entry for each page. The homepage at `/` features the portrait and demos. Projects, Experience and Skills have permanent URLs at `/projects/`, `/experience/` and `/skills/`. The certifications link goes to `/skills/#certifications`. Old homepage bookmarks such as `/#projects` still work.

Edit projects, experience and skills in [src/data](src/data). Projects with a `demo` URL appear in the homepage carousel in list order. The Projects page builds its filters from each entry’s `category`. The introduction and career highlights live in [About.jsx](src/pages/About.jsx). Everything bundled here is public.

Set `demo` and `action` in [projects.json](src/data/projects.json) for the public link and button text. Leave out `feature` to show the project status on the carousel and beside its name. Add a short `feature` label for a finished demo. The old `/izanagi-site/` address forwards to `/izanagi/`.

Under Settings → Pages choose GitHub Actions. Each push to main builds and deploys dist. The workflow can also be run manually from Actions.
