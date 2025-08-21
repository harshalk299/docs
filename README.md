TripMate API
============

Smart travel assistant API built with Node.js, Express, SQLite, and OpenAI.

Features
--------
- Authentication (register, login) with JWT
- Trip storage (trips, hotels, tours, itinerary items)
- AI travel assistant endpoint powered by OpenAI
- Interactive API docs at /api/docs (Swagger UI)

Quickstart
----------
1. Requirements: Node.js >= 18
2. Install:
   - npm install
3. Environment (create .env):
   - PORT=3000
   - JWT_SECRET=change-me
   - OPENAI_API_KEY=sk-...
   - CLIENT_ORIGIN=*
4. Dev:
   - npm run dev
5. Visit:
   - Health: http://localhost:3000/health
   - Docs: http://localhost:3000/api/docs

Docs
----
- See API.md for endpoint reference
- See USAGE.md for setup and usage instructions
- See EXAMPLES.md for example requests
- See ARCHITECTURE.md for design overview

# Mintlify Starter Kit

Use the starter kit to get your docs deployed and ready to customize.

Click the green **Use this template** button at the top of this repo to copy the Mintlify starter kit. The starter kit contains examples with

- Guide pages
- Navigation
- Customizations
- API reference pages
- Use of popular components

**[Follow the full quickstart guide](https://starter.mintlify.com/quickstart)**

## Development

Install the [Mintlify CLI](https://www.npmjs.com/package/mint) to preview your documentation changes locally. To install, use the following command:

```
npm i -g mint
```

Run the following command at the root of your documentation, where your `docs.json` is located:

```
mint dev
```

View your local preview at `http://localhost:3000`.

## Publishing changes

Install our GitHub app from your [dashboard](https://dashboard.mintlify.com/settings/organization/github-app) to propagate changes from your repo to your deployment. Changes are deployed to production automatically after pushing to the default branch.

## Need help?

### Troubleshooting

- If your dev environment isn't running: Run `mint update` to ensure you have the most recent version of the CLI.
- If a page loads as a 404: Make sure you are running in a folder with a valid `docs.json`.

### Resources
- [Mintlify documentation](https://mintlify.com/docs)
- [Mintlify community](https://mintlify.com/community)
