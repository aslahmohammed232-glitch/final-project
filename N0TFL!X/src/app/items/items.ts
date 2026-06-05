import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { Itemcard } from "../itemcard/itemcard";
import { ApiService } from '../api-service';

@Component({
  selector: 'app-items',
  imports: [Itemcard],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class ItemsComponent {
  data:any[] = [];
  constructor (private apiservice:ApiService,private cdr: ChangeDetectorRef){}
  ngOnInit(){
    this.apiservice.getFakeStoreItems().subscribe((res:any)=>{

 this.data = res;
 this.cdr.detectChanges();
    })
  }
}
