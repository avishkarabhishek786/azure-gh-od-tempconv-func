import { app, HttpRequest, HttpResponseInit, InvocationContext } from '@azure/functions';
import { convertCelsius } from '../convert';

export async function convert(request: HttpRequest, context: InvocationContext): Promise<HttpResponseInit> {
  context.log(`convert called with c=${request.query.get('c')}`);
  try {
    return { jsonBody: convertCelsius(request.query.get('c')) };
  } catch (err) {
    return { status: 400, jsonBody: { error: (err as Error).message } };
  }
}

app.http('convert', {
  methods: ['GET'],
  authLevel: 'anonymous',   // no key needed, which keeps the tutorial simple
  handler: convert,
});