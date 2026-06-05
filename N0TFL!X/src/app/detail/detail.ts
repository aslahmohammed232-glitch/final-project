import { ChangeDetectorRef, Component } from '@angular/core';
import { ApiService } from '../api-service';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detail',
  imports: [CommonModule],   
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  product: any;

  constructor (private api: ApiService,private cdr:ChangeDetectorRef,private route:ActivatedRoute) {}



  ngOnInit(){
    let id = this.route.snapshot.paramMap.get('id');
    if (id)
{
  this.api.getFakeStoreItemById(id).subscribe((res: any) => {

   this.product = res;
    this.cdr.detectChanges();
  })
}
  }
  } 

