import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PostsModule } from './posts/posts.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsModel } from './posts/entities/posts.entity';

@Module({
  imports: [
    PostsModule,
    TypeOrmModule.forRoot({
      type: 'postgres', // 데이터베이스 타입
      host: '127.0.0.1',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'postgres',
      entities: [PostsModel], // 데이터베이스와 연결될 모델들을 넣음
      synchronize: true, // nest.js에서 작성하는 typeorm 코드와 데이터베이스의 싱크를 자동으로 맞춤 (prod에선 마음대로 DB 구조가 바뀔 수 있기 때문에 false로 할 것)
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
