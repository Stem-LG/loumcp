import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Tool } from '@rekog/mcp-nest';
import type { Context } from '@rekog/mcp-nest';
import { z } from 'zod';

@Injectable()
export class TraktTool {
  constructor(private readonly config: ConfigService) { }
  @Tool({
    name: 'getTrendingMovies',
    description: 'Fetch trending movies from Trakt. Optionally limit the number of results (default 10).',
    parameters: z.object({
      limit: z
        .number()
        .int()
        .positive()
        .max(100)
        .optional()
        .describe('Maximum number of results to return (1-100). Default 10.'),
    }),
  })
  async getTrendingMovies(
    { limit = 10 }: { limit?: number },
    _context: Context,
  ) {
    const apiKey = this.config.get<string>('TRAKT_API_KEY');
    if (!apiKey) {
      return {
        content: [
          {
            type: 'text',
            text: 'TRAKT_API_KEY is not set. Please set it in your environment.',
          },
        ],
      };
    }

    const url = new URL('https://api.trakt.tv/movies/trending');
    if (limit) url.searchParams.set('limit', String(limit));

    const res = await fetch(url.toString(), {
      headers: {
        'trakt-api-key': apiKey,
        'trakt-api-version': '2',
        'content-type': 'application/json',
        accept: 'application/json',
      },
    });

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      return {
        content: [
          {
            type: 'text',
            text: `Trakt API error (${res.status}): ${body}`,
          },
        ],
      };
    }

    const data = await res.json();
    return {
      content: [
        {
          type: 'json',
          json: data,
        } as any,
      ],
    };
  }

  @Tool({
    name: 'getTrendingShows',
    description: 'Fetch trending shows from Trakt. Optionally limit the number of results (default 10).',
    parameters: z.object({
      limit: z
        .number()
        .int()
        .positive()
        .max(100)
        .optional()
        .describe('Maximum number of results to return (1-100). Default 10.'),
    }),
  })
  async getTrendingShows(
    { limit = 10 }: { limit?: number },
    _context: Context,
  ) {
    const apiKey = this.config.get<string>('TRAKT_API_KEY');
    if (!apiKey) {
      return {
        content: [
          {
            type: 'text',
            text: 'TRAKT_API_KEY is not set. Please set it in your environment.',
          },
        ],
      };
    }

    const url = new URL('https://api.trakt.tv/shows/trending');
    if (limit) url.searchParams.set('limit', String(limit));

    const res = await fetch(url.toString(), {
      headers: {
        'trakt-api-key': apiKey,
        'trakt-api-version': '2',
        'content-type': 'application/json',
        accept: 'application/json',
      },
    });

    if (!res.ok) {
      const body = await res.text().catch(() => '');
      return {
        content: [
          {
            type: 'text',
            text: `Trakt API error (${res.status}): ${body}`,
          },
        ],
      };
    }

    const data = await res.json();
    return {
      content: [
        {
          type: 'json',
          json: data,
        } as any,
      ],
    };
  }
}

