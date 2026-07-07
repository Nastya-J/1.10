import { Component } from '@angular/core';
import { MyTableLibrary } from '../../projects/my-table-library/src/lib/my-table-library';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [MyTableLibrary],
  template: `
    <div class="app-container">
      <header class="app-header">
        <div class="header-content">
          <h1>Приложение таблицы цветов</h1>
          <p>Создано с помощью Angular 22 и пользовательской библиотеки</p>
        </div>
      </header>
      
      <main class="app-main">
        <lib-my-table-library></lib-my-table-library>
      </main>
      
      <footer class="app-footer">
        <div class="footer-content">
          <p>2026 Моё Angular приложение</p>
          <p class="footer-lib">Используется: my-table-library v1.0</p>
        </div>
      </footer>
    </div>
  `,
  styles: [`
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    .app-container {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      background: #f7fafc;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }
    
    .app-header {
      background: linear-gradient(135deg, #1a202c 0%, #2d3748 100%);
      color: white;
      padding: 32px 20px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    
    .header-content {
      max-width: 1200px;
      margin: 0 auto;
    }
    
    .app-header h1 {
      margin: 0;
      font-size: 2.4rem;
      font-weight: 300;
      letter-spacing: 1px;
    }
    
    .app-header p {
      margin: 8px 0 0 0;
      opacity: 0.8;
      font-size: 1.1rem;
      font-weight: 300;
    }
    
    .app-main {
      flex: 1;
      padding: 40px 20px;
      max-width: 1200px;
      margin: 0 auto;
      width: 100%;
    }
    
    .app-footer {
      background: #1a202c;
      color: white;
      padding: 20px;
    }
    
    .footer-content {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .app-footer p {
      margin: 0;
      opacity: 0.7;
      font-size: 14px;
    }
    
    .footer-lib {
      color: #63b3ed;
      opacity: 0.9 !important;
    }

    @media (max-width: 768px) {
      .app-header h1 {
        font-size: 1.8rem;
      }
      
      .app-main {
        padding: 20px 16px;
      }

      .footer-content {
        flex-direction: column;
        gap: 8px;
        text-align: center;
      }
    }
  `]
})
export class App {
  title = 'my-app';
}
