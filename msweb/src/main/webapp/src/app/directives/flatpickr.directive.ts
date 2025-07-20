import { Directive, ElementRef, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';

declare var flatpickr: any;

@Directive({
  selector: '[appFlatpickr]',
  standalone: true
})
export class FlatpickrDirective implements OnInit, OnDestroy {
  @Input() config: any;
  @Output() valueChange = new EventEmitter<string>();

  private flatpickrInstance: any;

  constructor(private el: ElementRef) { }

  ngOnInit(): void {
    this.flatpickrInstance = flatpickr(this.el.nativeElement, {
      ...this.config,
      dateFormat: "Y-m-d",
      altInput: true,
      altFormat: "d F Y",
      onClose: (selectedDates: any, dateStr: string, instance: any) => {
        this.valueChange.emit(dateStr);
      }
    });
  }

  ngOnDestroy(): void {
    if (this.flatpickrInstance) {
      this.flatpickrInstance.destroy();
    }
  }
}
