import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ColorData {
  id: number;
  name: string;
  hex: string;
  rgb: string;
  category: string;
}

@Component({
  selector: 'lib-my-table-library',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="color-table-container">
      <h2>Таблица цветовой палитры</h2>
      <p class="subtitle">Из моей библиотеки таблиц</p>
      
      <div class="table-wrapper">
        <table class="color-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Название цвета</th>
              <th>Hex код</th>
              <th>RGB</th>
              <th>Категория</th>
              <th>Превью</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let color of colors; let i = index" [class.even]="i % 2 === 0">
              <td>{{ color.id }}</td>
              <td>
                <span class="color-name">{{ color.name }}</span>
                <span class="color-badge" [style.backgroundColor]="color.hex"></span>
              </td>
              <td><code>{{ color.hex }}</code></td>
              <td>{{ color.rgb }}</td>
              <td>
                <span class="category-badge" [class.warm]="color.category === 'Тёплый'" [class.cool]="color.category === 'Холодный'">
                  {{ color.category }}
                </span>
              </td>
              <td>
                <div class="color-preview" [style.backgroundColor]="color.hex" [title]="color.name"></div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div class="table-footer">
        <span>Всего цветов: {{ colors.length }}</span>
        <span class="color-stats">
          <span class="stat-item warm-stat">Тёплые: {{ getWarmCount() }}</span>
          <span class="stat-item cool-stat">Холодные: {{ getCoolCount() }}</span>
        </span>
      </div>
    </div>
  `,
  styles: [`
    .color-table-container {
      padding: 24px;
      max-width: 1200px;
      margin: 0 auto;
      background: white;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0,0,0,0.08);
    }

    h2 {
      color: #2c3e50;
      margin: 0 0 4px 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      font-weight: 600;
      font-size: 28px;
    }

    .subtitle {
      color: #7f8c8d;
      margin: 0 0 24px 0;
      font-size: 14px;
      font-weight: 400;
    }

    .table-wrapper {
      overflow-x: auto;
      border-radius: 8px;
      border: 1px solid #e8ecf1;
    }

    .color-table {
      width: 100%;
      border-collapse: collapse;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      min-width: 700px;
    }

    .color-table thead {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    .color-table th {
      padding: 16px 20px;
      text-align: left;
      color: white;
      font-weight: 600;
      font-size: 13px;
      text-transform: uppercase;
      letter-spacing: 0.8px;
    }

    .color-table td {
      padding: 14px 20px;
      border-bottom: 1px solid #f0f2f5;
      font-size: 14px;
      color: #2d3748;
      vertical-align: middle;
    }

    .color-table tbody tr {
      transition: background-color 0.2s ease;
    }

    .color-table tbody tr:hover {
      background-color: #f7f9fc;
    }

    .color-table tbody tr.even {
      background-color: #fafbfc;
    }

    .color-table tbody tr.even:hover {
      background-color: #f2f4f8;
    }

    .color-name {
      font-weight: 500;
      margin-right: 8px;
    }

    .color-badge {
      display: inline-block;
      width: 14px;
      height: 14px;
      border-radius: 4px;
      vertical-align: middle;
      border: 1px solid rgba(0,0,0,0.08);
    }

    code {
      background: #f0f2f5;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 13px;
      color: #4a5568;
    }

    .category-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.3px;
    }

    .category-badge.warm {
      background: #fff5f5;
      color: #e53e3e;
      border: 1px solid #fed7d7;
    }

    .category-badge.cool {
      background: #ebf8ff;
      color: #2b6cb0;
      border: 1px solid #bee3f8;
    }

    .color-preview {
      width: 48px;
      height: 48px;
      border-radius: 8px;
      border: 2px solid #e2e8f0;
      box-shadow: 0 2px 8px rgba(0,0,0,0.06);
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .color-preview:hover {
      transform: scale(1.15);
      box-shadow: 0 4px 16px rgba(0,0,0,0.15);
    }

    .table-footer {
      margin-top: 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0 4px 0;
      font-size: 14px;
      color: #4a5568;
    }

    .color-stats {
      display: flex;
      gap: 20px;
    }

    .stat-item {
      padding: 4px 12px;
      border-radius: 20px;
      font-weight: 500;
      font-size: 13px;
    }

    .stat-item.warm-stat {
      background: #fff5f5;
      color: #e53e3e;
    }

    .stat-item.cool-stat {
      background: #ebf8ff;
      color: #2b6cb0;
    }

    @media (max-width: 768px) {
      .color-table-container {
        padding: 16px;
      }

      .color-table th,
      .color-table td {
        padding: 10px 14px;
        font-size: 13px;
      }

      .color-preview {
        width: 36px;
        height: 36px;
      }

      .table-footer {
        flex-direction: column;
        gap: 12px;
        align-items: flex-start;
      }
    }
  `]
})
export class MyTableLibrary {
  @Input() colors: ColorData[] = [
    {
      id: 1,
      name: 'Рубиново-красный',
      hex: '#E0115F',
      rgb: 'rgb(224, 17, 95)',
      category: 'Тёплый'
    },
    {
      id: 2,
      name: 'Сапфирово-синий',
      hex: '#0F52BA',
      rgb: 'rgb(15, 82, 186)',
      category: 'Холодный'
    },
    {
      id: 3,
      name: 'Изумрудно-зелёный',
      hex: '#50C878',
      rgb: 'rgb(80, 200, 120)',
      category: 'Холодный'
    },
    {
      id: 4,
      name: 'Янтарно-золотой',
      hex: '#FFBF00',
      rgb: 'rgb(255, 191, 0)',
      category: 'Тёплый'
    },
    {
      id: 5,
      name: 'Аметистово-фиолетовый',
      hex: '#9966CC',
      rgb: 'rgb(153, 102, 204)',
      category: 'Холодный'
    },
    {
      id: 6,
      name: 'Кораллово-розовый',
      hex: '#FF6B6B',
      rgb: 'rgb(255, 107, 107)',
      category: 'Тёплый'
    },
    {
      id: 7,
      name: 'Бирюзово-синий',
      hex: '#008080',
      rgb: 'rgb(0, 128, 128)',
      category: 'Холодный'
    },
    {
      id: 8,
      name: 'Лимонно-жёлтый',
      hex: '#FFF44F',
      rgb: 'rgb(255, 244, 79)',
      category: 'Тёплый'
    },
    {
      id: 9,
      name: 'Малиново-красный',
      hex: '#DC143C',
      rgb: 'rgb(220, 20, 60)',
      category: 'Тёплый'
    },
    {
      id: 10,
      name: 'Небесно-голубой',
      hex: '#87CEEB',
      rgb: 'rgb(135, 206, 235)',
      category: 'Холодный'
    }
  ];

  getWarmCount(): number {
    return this.colors.filter(color => color.category === 'Тёплый').length;
  }

  getCoolCount(): number {
    return this.colors.filter(color => color.category === 'Холодный').length;
  }
}