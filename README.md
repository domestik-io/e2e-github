# Node.js (Fastify) template

Fastify 5 on Node.js 22, ES modules, tested with the built-in `node:test` runner and
`app.inject` (no network port needed).

## Run locally

```sh
npm install
PORT=8080 npm start    # http://localhost:8080
```

## Test

```sh
npm test
```

No linter is configured; if you add one, expose it as `npm run lint` and the CI will run it.

## Build the image

```sh
docker build -t my-app .
docker run --rm -p 8080:8080 my-app
curl -f http://localhost:8080/healthz
```

## Platform contract

- The container listens on `0.0.0.0:8080` (`PORT`, default `8080`).
- `GET /healthz` answers `200` (`src/app.js`). Keep it dependency-free.
- It runs as the non-root user `10001`.

The CI file (`.github/workflows` or `.gitlab-ci.yml`) is added by Domestik when your repository is
created; do not write one yourself.
