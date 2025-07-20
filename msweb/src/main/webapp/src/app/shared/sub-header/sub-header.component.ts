import { Component, Input } from '@angular/core';

@Component({
  selector: 'kyc-sub-header',
  imports: [],
  templateUrl: './sub-header.component.html',
  standalone: true,
  styleUrl: './sub-header.component.scss'
})
export class SubHeaderComponent {

@Input() titre : string = "";
@Input() section : string = "";
@Input() pageCourante : string = "";

}
