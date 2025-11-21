import { Injectable } from '@angular/core';

declare var toastr: any;

@Injectable()
export class clsMyToastr {
  GetSuccess(message: string) {
    toastr.success('Hello', message);
  }
  GetError(message: string) {
    toastr.error('Hello', message);
  }
}
