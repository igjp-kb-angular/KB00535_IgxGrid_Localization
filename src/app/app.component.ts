import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  data: any[];
  columns: any[];

  ngOnInit() {
    this.data = Array.from({ length: 1000 }).map((_, i) => {
      const num = i + 1;
      const item = { id: num };
      Array.from({ length: 100 }).forEach((__, j) => {
        let value;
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
    });

    this.columns = Object.entries(this.data[0]).map(([key, value], index) => {
      const dataType = Object.prototype.toString.call(value).slice(8, -1).toLowerCase();
      return {
        field: key,
        header: key.toUpperCase(),
        dataType,
        width: 100 + (index % 5) * 20,
        editable: index > 0,
        filterable: true,
        groupable: true,
        hasSummary: true,
        movable: true,
        pinned: index === 0,
        resizable: true,
        sortable: true
      };
    }
    );
  }
}
