import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): { status: string; service: string; version: string } {
    // return 'Hello World!';
    return {
      status: 'ok',
      service: 'employee-offboarding-api',
      version: 'v2',
    };
  }
}
