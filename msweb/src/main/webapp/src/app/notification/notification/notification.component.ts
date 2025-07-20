import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { Client } from '@models/client';
import { NotificationService } from '@services/notification/notification.service';
import { TimeAgoPipePipe } from '../timeAgoPipe/time-ago-pipe.pipe';
import { HeaderComponent } from 'app/skeletor/header/header.component';

@Component({
  selector: 'kyc-notification',
  imports: [CommonModule, TimeAgoPipePipe],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent implements OnInit {

  clients: Client[] = []; 

  ngOnInit(): void {
    this.getClientNonLu();
  }


  notificationService = inject(NotificationService);

  getClientNonLu(): void {
    console.log("preparation à l'affichage clients non lus");
    console.log("preparation à l'affichage clients non lus");
    console.log("preparation à l'affichage clients non lus");
    console.log("preparation à l'affichage clients non lus");
    this.notificationService.getNotifications().subscribe({

      next: (result) => {
        this.clients = result;
        console.log("clients non lus : ", result);

      }, error: (err) => {
        console.log("erreur lors de la récupération des clients non lus : ", err);

      }
    })
  }

} 