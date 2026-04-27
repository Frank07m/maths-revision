const ANTHROPIC_API_KEY = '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';

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch(e) {
    return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON: ' + e.message }) };
  }

  let response;
  try {
    response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify(body)
    });
  } catch(e) {
    return { statusCode: 502, body: JSON.stringify({ error: 'Failed to reach Anthropic: ' + e.message }) };
  }

  let data;
  try {
    data = await response.json();
  } catch(e) {
    return { statusCode: 502, body: JSON.stringify({ error: 'Bad Anthropic response: ' + e.message }) };
  }

  return {
    statusCode: response.status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    },
    body: JSON.stringify(data)
  };
};
