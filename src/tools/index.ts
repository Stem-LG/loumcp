import { Module } from '@nestjs/common';
import { GreetingTool } from './greeting/greeting.tool';
import { TraktTool } from './trakt/trakt.tool';

export const tools = [GreetingTool, TraktTool];

@Module({
  providers: tools,
  exports: tools,
})
export class ToolsModule { }

