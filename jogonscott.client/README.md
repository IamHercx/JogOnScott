# JogonscottClient

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.2.

## Development server

Local development uses HTTPS. Angular uses the trusted ASP.NET Core development certificate exported to `.certs/localhost.pem` and `.certs/localhost.key` in the client directory. Keep the private key local and Git-ignored.

For a new checkout, export the trusted certificate from the client directory.

```bash
umask 077
mkdir -p .certs
chmod 700 .certs
dotnet dev-certs https --trust --export-path "$PWD/.certs/localhost.pem" --format PEM --no-password
chmod 600 .certs/localhost.key
```

With Node.js 26 available on your PATH, select the `JogOnScott.Server: https` run configuration in Rider. ASP.NET Core SpaProxy starts Angular using `npm start` from the client directory when necessary. The HTTPS launch profile also enables Node's system CA trust store for the development proxy.

From the solution root, you can start the same profile with the .NET CLI.

```bash
dotnet run --project JogOnScott.Server --launch-profile https
```

To run Angular independently during client development, use the following command from the client directory.

```bash
NODE_USE_SYSTEM_CA=1 npm start
```

Open `https://localhost:4201/`. The application reloads when source files change. Relative requests to `/api/**` and `/openapi/**` are forwarded to the API over HTTPS with certificate verification enabled.

## Site content

The first editorial version uses the supplied JogOnScott race archive and design handoff. The content service in `src/app/services/content/` exposes the local race, training and video fixtures to the pages. The Forfar 10K verification candidate is retained as draft data and excluded from public routes. The archive distinguishes recorded Strava activity times from verified official finish times and DNF status.

Photographs and the runner mark in `public/images/` are illustrative preview assets. Replace them with approved production artwork and race photographs when available. The attributions page identifies the image and data sources, and `public/fonts/OFL.txt` contains the bundled font license.

The video cards load the official TikTok player on demand and provide the original post link as a fallback. Review playback on the deployed origin, complete the policy content and connect the content service to the ASP.NET Core CMS before public launch.

## Project structure and code scaffolding

Application code lives in `src/app/`.

- `pages/` contains routed pages, with a folder for each page.
- `utility-components/` contains reusable UI components.
- `services/` contains Angular services.
- `models/` contains data models.

The root `AppComponent` hosts the router outlet. Every page and component is standalone and has colocated TypeScript, HTML, SCSS and spec files.

Generate a page, reusable component or service from the client directory using the Angular CLI.

```bash
ng generate component pages/example --type=page
ng generate component utility-components/example
ng generate service services/example
```

The page and component generators create files with `.page` and `.component` suffixes respectively. Use `src/*`, `services/*` and `models/*` for imports from the corresponding paths configured in `tsconfig.json`.

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
