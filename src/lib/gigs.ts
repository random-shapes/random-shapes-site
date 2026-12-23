import raw from '../content/gigs.md?raw';

export interface Gig {
  date: Date;
  venue: string;
  city: string;
  time?: string;
  link?: string;
  tickets?: string;
  cancelled: boolean;
  notes: string[];
}

const fail = (block: string, msg: string): never => {
  throw new Error(`gigs.md: ${msg}\n  in block: "${block.split('\n')[0]}"`);
};

export function parseGigs(source: string = raw): Gig[] {
  const body = source.replace(/<!--[\s\S]*?-->/g, '').replace(/\r\n/g, '\n');
  const blocks = body.split(/^## /m).slice(1);

  return blocks.map((block) => {
    const [heading, ...rest] = block.split('\n');
    const [dateStr, venue, city] = heading.split('|').map((s) => s.trim());

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr ?? '')) fail(block, 'date must look like 2027-03-05');
    const date = new Date(`${dateStr}T00:00:00Z`);
    if (Number.isNaN(date.valueOf())) fail(block, `invalid date "${dateStr}"`);
    if (!venue || !city) fail(block, 'heading must be "## date | venue | city"');

    const fields: Record<string, string> = {};
    let i = 0;
    for (; i < rest.length; i++) {
      const m = rest[i].match(/^(time|link|tickets|cancelled):\s*(.*)$/i);
      if (!m) break;
      fields[m[1].toLowerCase()] = m[2].trim();
    }

    if (fields.link && !/^https?:\/\//.test(fields.link)) fail(block, 'link must start with http:// or https://');
    if (fields.tickets && !/^https?:\/\//.test(fields.tickets)) fail(block, 'tickets must start with http:// or https://');

    const notes = rest
      .slice(i)
      .join('\n')
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    return {
      date,
      venue,
      city,
      time: fields.time || undefined,
      link: fields.link || undefined,
      tickets: fields.tickets || undefined,
      cancelled: /^(yes|true)$/i.test(fields.cancelled ?? ''),
      notes,
    };
  });
}

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export function getGigs() {
  const all = parseGigs();
  const today = startOfToday();
  return {
    upcoming: all.filter((g) => g.date >= today).sort((a, b) => a.date.valueOf() - b.date.valueOf()),
    past: all.filter((g) => g.date < today).sort((a, b) => b.date.valueOf() - a.date.valueOf()),
  };
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
