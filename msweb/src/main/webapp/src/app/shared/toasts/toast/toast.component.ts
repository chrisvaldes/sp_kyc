import { CommonModule } from '@angular/common';
import { Component, Input, AfterViewInit } from '@angular/core';

declare var bootstrap: any;

@Component({
  standalone:true,
  selector: 'app-toast',
  imports: [CommonModule],
  templateUrl: './toast.component.html',
})
export class ToastComponent {
  @Input() toastId: string = 'defaultToast';
  @Input() titre: string = 'Notification';
  @Input() message: string = 'Ceci est un message';
  @Input() type: 'success' | 'danger' | 'warning' | 'info' = 'info';

  show(): void {
    const el = document.getElementById(this.toastId);
    if (el) {
      const toast = new bootstrap.Toast(el);
      toast.show();
    }
  }

  visible = false;

  showToast(message: string) {
    // this.message = message; 
    // this.visible = true;
    const el = document.getElementById(this.toastId);
    if (el) {
      const toast = new bootstrap.Toast(el);
      toast.showToast(message);
    }
    // setTimeout(() => this.visible = false, 4000); // auto-hide
  }


  // ngAfterViewInit() {
  //   const el = document.getElementById(this.toastId);
  //   if (el) {
  //     const toast = new bootstrap.Toast(el);
  //     toast.show();
  //   }
  // }
}
