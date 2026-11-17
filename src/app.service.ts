import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): {status: string; service: string} {
    // return 'Hello World!';
    return {
      status: 'ok',
      service: "employee-offboarding-api"
    };
  }
}
