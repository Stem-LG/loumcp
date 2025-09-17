import { Injectable } from '@nestjs/common';
import { Tool } from '@rekog/mcp-nest';
import type { Context } from '@rekog/mcp-nest';
import { z } from 'zod';
import type { Request } from 'express';

@Injectable()
export class GreetingTool {
  @Tool({
    name: 'getGreeting',
    description: 'Returns a greeting message for a given name in the format "Hello Mr. {name}"',
    parameters: z.object({
      name: z.string().describe('The name of the person to greet'),
    }),
  })
  async getGreeting({ name }: { name: string }, context: Context, request: Request) {
    // Return the greeting in the expected format
    const greeting = `Hello Mr. ${name}`;

    // Get authentication info from request (added by AuthGuard)
    const user = (request as any).user;
    const authInfo = user ? `\n\nAuthenticated with API key: ${user.apiKey.substring(0, 8)}...` : '';

    return {
      content: [
        {
          type: 'text',
          text: greeting + authInfo,
        },
      ],
    };
  }
}
