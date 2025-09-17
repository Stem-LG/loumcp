import { test, expect, describe, mock } from 'bun:test';
import { GreetingTool } from './greeting.tool';

// Minimal stubs for context and request
const ctx: any = { reportProgress: mock() };

describe('GreetingTool (unit)', () => {
  test('returns the expected greeting text', async () => {
    const tool = new GreetingTool();
    const req: any = {};
    const res = await tool.getGreeting({ name: 'John' }, ctx, req);

    expect(res).toBeDefined();
    expect(Array.isArray(res.content)).toBe(true);
    expect(res.content[0].type).toBe('text');
    expect(res.content[0].text).toContain('Hello Mr. John');
  });

  test('includes auth info when request.user is present', async () => {
    const tool = new GreetingTool();
    const req: any = { user: { apiKey: 'test-key-123' } };
    const res = await tool.getGreeting({ name: 'Jane' }, ctx, req);

    expect(res.content[0].text).toContain('Hello Mr. Jane');
    expect(res.content[0].text).toContain('Authenticated with API key');
  });
});

