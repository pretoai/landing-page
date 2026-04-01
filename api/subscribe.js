export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { email, source, userGroup, transactionalId } = req.body || {};

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Valid email required' });
  }

  const headers = {
    'Authorization': `Bearer ${process.env.LOOPS_API_KEY}`,
    'Content-Type': 'application/json',
  };

  // Create contact
  const contactRes = await fetch('https://app.loops.so/api/v1/contacts/create', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      email,
      source: source || 'website',
      userGroup: userGroup || 'newsletter',
    }),
  });

  const contactData = await contactRes.json();

  if (!contactRes.ok && !contactData.id) {
    return res.status(contactRes.status).json({ error: contactData.message || 'Subscription failed' });
  }

  // Send transactional email if requested
  if (transactionalId) {
    await fetch('https://app.loops.so/api/v1/transactional', {
      method: 'POST',
      headers,
      body: JSON.stringify({ transactionalId, email }),
    });
  }

  return res.status(200).json({ success: true });
}
