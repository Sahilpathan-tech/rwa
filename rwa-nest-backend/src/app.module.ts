import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AssetsModule } from './assets/assets.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql', // or postgres, sqlite etc
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'sahil@2929',
      database: 'rwa',
      autoLoadEntities: true,
      synchronize: true, // dev only
    }),
    AssetsModule,
  ],
})
export class AppModule {}
