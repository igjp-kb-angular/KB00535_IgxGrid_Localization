import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import {
  IgxColumnComponent,
  IgxGridToolbarActionsComponent,
  IgxGridToolbarComponent,
  IgxGridToolbarHidingComponent,
} from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

type Row = { id: number } & Record<string, string | number | boolean | Date>;

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    IgxGridComponent,
    IgxColumnComponent,
    IgxGridToolbarComponent,
    IgxGridToolbarActionsComponent,
    IgxGridToolbarHidingComponent,
  ],
})
export class Home {
  protected readonly data = signal<Row[]>(
    Array.from({ length: 1000 }).map((_, i) => {
      const num = i + 1;
      const item: Row = { id: num };
      Array.from({ length: 100 }).forEach((__, j) => {
        let value: string | number | boolean | Date = '';
        // string
        if (j % 4 === 0) {
          value = `item${num}`;
        }
        // number
        if (j % 4 === 1) {
          value = num;
        }
        // boolean
        if (j % 4 === 2) {
          value = num % 2 === 0;
        }
        // date
        if (j % 4 === 3) {
          value = new Date(new Date().setDate(num));
        }
        item[`column${j + 1}`] = value;
      });
      return item;
    }),
  );

  protected readonly columns = Object.entries(this.data()[0]).map(([key, value], index) => {
    const dataType = Object.prototype.toString.call(value).slice(8, -1).toLowerCase() as
      | 'string'
      | 'number'
      | 'boolean'
      | 'date';
    return {
      field: key,
      header: key.toUpperCase(),
      dataType,
      width: 100 + (index % 5) * 20,
      editable: index > 0,
      filterable: true,
      groupable: true,
      hasSummary: true,
      pinned: index === 0,
      resizable: true,
      sortable: true,
    };
  });
}
