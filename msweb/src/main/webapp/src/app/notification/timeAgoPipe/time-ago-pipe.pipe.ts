import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgoPipe'
})
export class TimeAgoPipePipe implements PipeTransform {

 transform(value: Date | string | null): string {
    if (!value) return '';

    const now = new Date().getTime();
    const then = new Date(value).getTime();

    const seconds = Math.floor((now - then) / 1000);

    if (seconds < 60) return `Il y a ${seconds}s`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `Il y a ${minutes} min${minutes > 1 ? 's' : ''}`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `Il y a ${hours} heure${hours > 1 ? 's' : ''}`;
    const days = Math.floor(hours / 24);
    return `il y a ${days} jour${days > 1 ? 's' : ''}`;
  }
}