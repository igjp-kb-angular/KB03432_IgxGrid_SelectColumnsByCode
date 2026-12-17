import { Component, OnInit, ViewChild } from '@angular/core';

import { IgxGridComponent } from 'igniteui-angular';

import { DATA } from './customers';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  @ViewChild(IgxGridComponent)
  public grid: IgxGridComponent;

  title = 'kb3432-app1';

  public data: any[];

  constructor(){}

  ngOnInit(): void {
    this.data = DATA;
  }

  selectColumns(){
    this.grid.selectColumns(["CompanyName", "Address"], true);
  }

  deselectColumns(){
    this.grid.deselectColumns(["CompanyName", "Address"]);
  }

  selectAllColumns(){
    this.grid.selectAllColumns();
  }

  deselectAllColumns(){
    this.grid.deselectAllColumns();
  }
}
