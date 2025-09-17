import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { McpAppModule } from './mcp/mcp.module';
import { envSchema } from './config/env.validation';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (env) => {
        const parsed = envSchema.safeParse(env);
        if (!parsed.success) {
          const issues = parsed.error.issues.map(i => `${i.path.join('.')}: ${i.message}`).join('; ');
          throw new Error(`Invalid environment variables: ${issues}`);
        }
        return parsed.data;
      },
    }),
    McpAppModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }
