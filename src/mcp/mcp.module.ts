import { Module } from '@nestjs/common';
import { McpModule } from '@rekog/mcp-nest';
import { randomUUID } from 'crypto';
import { ToolsModule } from '../tools';
import { AuthGuard } from '../auth/auth.guard';

@Module({
  imports: [
    McpModule.forRoot({
      name: 'loumcp-server',
      version: '1.0.0',
      streamableHttp: {
        enableJsonResponse: true,
        sessionIdGenerator: () => randomUUID(),
        statelessMode: false,
      },
      guards: [AuthGuard],
    }),
    ToolsModule,
  ],
  providers: [AuthGuard],
})
export class McpAppModule { }

