import { test, expect, describe, beforeEach, mock } from 'bun:test';
import { TraktTool } from './trakt.tool';

// Minimal stubs for context
const ctx: any = { reportProgress: mock() };

describe('TraktTool (unit)', () => {
  let mockConfigService: any;

  beforeEach(() => {
    mockConfigService = {
      get: mock().mockReturnValue('test-key'),
    };
    // @ts-ignore
    global.fetch && delete (global as any).fetch;
  });

  test('getTrendingMovies returns JSON content', async () => {
    const mockData = [
      { watchers: 100, movie: { title: 'Movie A', year: 2024 } },
      { watchers: 80, movie: { title: 'Movie B', year: 2023 } },
    ];

    (global as any).fetch = mock().mockResolvedValue({
      ok: true,
      json: async () => mockData,
    });

    const tool = new TraktTool(mockConfigService);
    const res = await tool.getTrendingMovies({ limit: 2 }, ctx);

    expect(res).toBeDefined();
    expect(Array.isArray(res.content)).toBe(true);
    expect(res.content[0].type).toBe('json');
    expect(res.content[0].json).toEqual(mockData);

    // Ensure correct headers are sent
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('https://api.trakt.tv/movies/trending?limit=2'),
      expect.objectContaining({
        headers: expect.objectContaining({
          'trakt-api-key': 'test-key',
          'trakt-api-version': '2',
        }),
      })
    );
  });

  test('getTrendingShows returns JSON content', async () => {
    const mockData = [
      { watchers: 120, show: { title: 'Show A', year: 2022 } },
      { watchers: 95, show: { title: 'Show B', year: 2021 } },
    ];

    (global as any).fetch = mock().mockResolvedValue({
      ok: true,
      json: async () => mockData,
    });

    const tool = new TraktTool(mockConfigService);
    const res = await tool.getTrendingShows({ limit: 2 }, ctx);

    expect(res.content[0].type).toBe('json');
    expect(res.content[0].json).toEqual(mockData);

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('https://api.trakt.tv/shows/trending?limit=2'),
      expect.objectContaining({
        headers: expect.objectContaining({
          'trakt-api-key': 'test-key',
          'trakt-api-version': '2',
        }),
      })
    );
  });

  test('returns a helpful message if TRAKT_API_KEY is missing', async () => {
    mockConfigService.get.mockReturnValue(undefined);
    (global as any).fetch = mock();

    const tool = new TraktTool(mockConfigService);
    const res = await tool.getTrendingMovies({}, ctx);

    expect(res.content[0].type).toBe('text');
    expect(res.content[0].text).toMatch(/TRAKT_API_KEY is not set/i);
    expect(global.fetch).not.toHaveBeenCalled();
  });
});

