import { ChangeDetectionStrategy, Component, viewChild } from '@angular/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';
import { DATA } from './customers';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxGridComponent],
})
export class Home {
  protected readonly data = DATA;
  private readonly grid = viewChild.required(IgxGridComponent);

  protected selectColumns() {
    this.grid().selectColumns(['CompanyName', 'Address'], true);
  }

  protected deselectColumns() {
    this.grid().deselectColumns(['CompanyName', 'Address']);
  }

  protected selectAllColumns() {
    this.grid().selectAllColumns();
  }

  protected deselectAllColumns() {
    this.grid().deselectAllColumns();
  }
}
