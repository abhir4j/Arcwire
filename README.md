<div align="center">

# Arcwire

**Write the design doc. Draw the system. See what breaks.**

A free, local-first workspace for architecture diagrams and Markdown notes.<br>
No sign-up · No ads · No API key

<p><a href="https://arcwire-azure.vercel.app"><strong>Open Arcwire ↗</strong></a></p>

[Quick start](#quick-start) · [Offline assistant](#offline-assistant) · [Feature guide](FEATURES.md) · [Development](#development)

</div>

![Arcwire in split view with checkout notes on the left and a connected architecture diagram on the right](docs/workspace.png)

## Quick start

[Launch Arcwire](https://arcwire-azure.vercel.app) to use it immediately. To work offline, download [Arcwire.html](Arcwire.html) using GitHub’s **Download raw file** button and open it in a modern desktop browser. The editor runs from that single file.

### What happens if the email queue goes down?

1. Open **Checkout system**. In **Split** view, click **Order service** in the document to locate it on the canvas.
2. Choose **Simulate** and start from **Web app**. Follow the animated requests to the database and email worker.
3. Click **Event queue** to take it offline. **Email worker** loses its only incoming path, while **PostgreSQL** stays reachable.
4. Stop the simulation. Press **Ctrl K**, open **Local assistant**, and ask `How does Web app reach Email worker?` to inspect the route.

This exercise checks which nodes a request can reach along the arrows. Whether a real order completes also depends on how the service handles a failed publish.

### Start with a sentence

Choose **Text to diagram**, keep **Offline analysis** selected and paste this description.

```text
Browser calls API. API writes to Postgres and publishes to Queue. Queue triggers Worker.
```

Arcwire creates five editable components and four connections.

```mermaid
flowchart LR
    B["Browser"] -->|calls| A["API"]
    A -->|writes to| P[("Postgres")]
    A -->|publishes to| Q["Queue"]
    Q -->|triggers| W["Worker"]
```

Move a component, add a second worker or use **Traffic playground** to compare fan-out with evenly distributed requests.

## What you can build

| Workflow | Tools |
| --- | --- |
| Document an architecture | Link notes to components, embed a live diagram, add a dependency table and export Markdown with Mermaid. |
| Explore code and data | Map relative imports in a local JavaScript or TypeScript folder. Generate diagrams from SQL, JSON, OpenAPI JSON or a pasted Git log. |
| Sketch a design | Draw shapes and connectors, annotate images, save symbols, group components and open nested canvases. |
| Review a change | Compare two projects, inspect dependencies, simulate outages and replay earlier checkpoints. |
| Explain a concept | Build logic circuits, visualize sorting, draw neural network layers or present a sequence of frames. |
| Share the result | Export PNG, SVG, Markdown or editable JSON. Generate an interactive HTML walkthrough or a static wireframe. |

The [65-feature guide](FEATURES.md) describes supported inputs, controls and limits, including the formula editor, LaTeX subset, diagram generators and direct peer sharing.

<details>
<summary><strong>See the project dashboard</strong></summary>

![Local project dashboard with pins, trash, project thumbnails and starter templates](docs/dashboard.png)

</details>

## Offline assistant

The default assistant runs in the browser. A small example-based classifier recognizes questions about paths, dependencies, failures and summaries. Graph algorithms calculate the answers from the diagram. A separate parser turns short English statements or arrow chains such as `Client -> API -> Database` into components.

| Try asking | What Arcwire checks |
| --- | --- |
| How does Web app reach Email worker? | The shortest directed path between the two components |
| What depends on API gateway? | Incoming calls, outgoing connections and matching notes |
| What happens if Event queue fails? | Which additional components become unreachable from the entry point |

For open-ended questions, choose an **already available browser model**, **Ollama** or **LM Studio** in the assistant. These are optional. For a local server, start it on your computer, load a model and enter its model ID. The browser must allow requests from the page to that server.

| Engine | Local endpoint |
| --- | --- |
| Ollama | `http://localhost:11434/api/chat` |
| LM Studio | `http://localhost:1234/v1/chat/completions` |

When you submit a model question, Arcwire passes the prompt and diagram code to the chosen engine. For text-to-diagram requests, it passes the description. You can keep using offline analysis without downloading a model.

## Saving and sharing

- **Projects live in this browser.** A different domain, profile or local file path can have a separate workspace. Export **Arcwire JSON** before changing devices or clearing browser data.
- **History** stores local checkpoints. Restoring a checkpoint opens a new copy.
- **Encrypted vault** protects an exported file with a password. Browser autosaves and history remain unencrypted.
- **Snapshot links** contain a readable copy of a small project. Anyone with the link can access it, and later edits do not update it. Keep sensitive material out of links.
- **Peer collaboration** sends project copies over a direct WebRTC connection. Each recipient chooses when to open an incoming copy. Simultaneous edits are not merged.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| `Ctrl K` | Search tools, projects and notes |
| `V` / `H` / hold `Space` | Select, use the hand or pan temporarily |
| `R` / `O` / `D` | Draw a rectangle, ellipse or decision |
| `C` / `T` / `N` | Connect components, add text or place a sticky note |
| `F` / `0` | Fit the diagram or return to 100% zoom |
| `/` on a fresh document line | Insert a document block |
| `?` on the canvas | Show the shortcut reference |

## Development

Arcwire uses JavaScript, SVG, HTML and CSS. The build and tests use Node.js 22 or newer and have no npm dependencies.

```sh
node server.js
```

Open [localhost on port 3210](http://127.0.0.1:3210). Edit the modules in `public/`. The root HTML files are generated.

```sh
node offline.js
node --test
```

| Source | Responsibility |
| --- | --- |
| `public/app.js` | Workspace, SVG rendering, project history and exports |
| `public/engine.js` | Diagram generators, offline questions, simulation and formulas |
| `public/model.js` | Project validation, templates, import mapping and graph traversal |
| `public/canvas.js` | Selection, alignment, clipboard and eraser geometry |
| `public/writer.js` and `public/document.js` | Rich text, Markdown and linked components |

### Deploy your own copy on Vercel

Import the repository root as a Vercel project. The included `vercel.json` runs `node build-vercel.js` and publishes only `dist/`. To inspect the production files locally, run the same command from the repository root.

The static build contains the editor, manifest, service worker and icons. It needs no database, account service or model credentials. When changing cached assets, update the cache version in `public/sw.js` before rebuilding.

The [public demo](https://arcwire-azure.vercel.app) is a direct static deployment. A GitHub push updates it only after the project is connected to a repository in Vercel.

## Contributing

For a bug report, include your browser, the steps to reproduce the issue and what you expected to see. Use a small example with private data removed. For a code change, add a focused test where practical, rebuild the standalone files and run the test suite.
