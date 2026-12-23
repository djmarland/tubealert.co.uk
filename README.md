## TubeAlert 3.0

Cloudflare functions

### Running locally

* Create .dev.vars
* Ensure the correct version of node
* Run `npm start`

### Cron Worker

The `tubealert-update` Worker in `cron/` calls `/api/update` every 2 minutes
and `/api/hourly` once an hour. It reads the shared key from the `UPDATE_KEY`
secret, which must match `KEY` on the Pages project.

* Set the secret once: `cd cron && npx wrangler secret put UPDATE_KEY`
* Deploy: `cd cron && npx wrangler deploy`
