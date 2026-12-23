// Scheduled Worker (tubealert-update) that triggers the Pages Functions.
// "1 * * * *"   -> POST /api/hourly
// "*/2 * * * *" -> POST /api/update
// The shared key lives in the UPDATE_KEY secret (must match KEY on the Pages project).
export default {
  async scheduled(event, env) {
    const path = event.cron === '1 * * * *' ? '/hourly' : '/update';
    const res = await fetch(`https://tubealert-co-uk.pages.dev/api${path}`, {
      method: 'POST',
      headers: { 'content-type': 'text/plain' },
      body: env.UPDATE_KEY,
    });
    if (!res.ok) {
      throw new Error(`${path} → ${res.status}: ${(await res.text()).slice(0, 200)}`);
    }
  },
};
