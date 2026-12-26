import type { APIRoute } from 'astro';
import { business, process, profile, services } from '../data/site';

export const GET: APIRoute = () => {
  const serviceList = services.map((item) => `- ${item.title}: ${item.description}`).join('\n');
  const steps = process.map((item) => `- ${item.step}: ${item.note}`).join('\n');
  const body = `# ${business.name}\n\n> ${profile.bio}\n\n${business.name} is run by ${profile.name}, a ${profile.role.toLowerCase()} based in ${profile.location}.\n\n## Services\n\n${serviceList}\n\n## How it works\n\n${steps}\n\n## Contact\n\n- Email: ${profile.email}\n- Website: ${business.url}\n`;

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
