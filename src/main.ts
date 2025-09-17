import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(AppModule, new FastifyAdapter());

  // Enable CORS for MCP clients
  app.enableCors({
    origin: true,
    credentials: true,
  });

  const port = process.env.PORT ?? 3030;
  await app.listen(port);
  console.log(`MCP server started on port ${port}`);
  console.log(`MCP endpoint available at: http://localhost:${port}/mcp`);
}

void bootstrap();
