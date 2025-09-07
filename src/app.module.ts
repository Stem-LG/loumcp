import { Module } from '@nestjs/common';
import { McpModule } from '@rekog/mcp-nest';
import { randomUUID } from 'crypto';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GreetingTool } from './greeting.tool';

@Module({
  imports: [
    McpModule.forRoot({
      name: 'loumcp-server',
      version: '1.0.0',
      streamableHttp: {
        enableJsonResponse: false,
        sessionIdGenerator: () => randomUUID(),
        statelessMode: false, // Enables session management
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService, GreetingTool],
})
export class AppModule { }
