import { Injectable } from '@nestjs/common';
import { Tool, Context } from '@rekog/mcp-nest';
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
    
    return {
      content: [
        {
          type: 'text',
          text: greeting,
        },
      ],
    };
  }
}
