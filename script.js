'use strict';

// Функция-конструктор DomElement

function DomElement(selector, height, width, bg, fontSize) {
    this.selector = selector;
    this.height = height;
    this.width = width;
    this.bg = bg;
    this.fontSize = fontSize;
    
    this.createElement = function() {
        let element;
        
        // Проверяем первый символ selector
        if (this.selector[0] === '.') {
            // Создаем div с классом
            element = document.createElement('div');
            element.className = this.selector.slice(1);
        } else if (this.selector[0] === '#') {
            // Создаем параграф с id
            element = document.createElement('p');
            element.id = this.selector.slice(1);
        } else {
            // По умолчанию создаем div
            element = document.createElement('div');
            console.warn('Selector должен начинаться с . или #');
        }
        
        // Задаем стили через cssText
        element.style.cssText = `
            height: ${this.height}px;
            width: ${this.width}px;
            background: ${this.bg};
            font-size: ${this.fontSize}px;
            margin: 10px;
            padding: 15px;
            border-radius: 5px;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            text-align: center;
        `;
        
        // Записываем текст внутрь блока
        element.textContent = `Элемент ${this.selector}`;
        
        // Добавляем на страницу
        document.body.append(element);
        
        return element;
    };
}

// Создаем несколько объектов на основе DomElement
const element1 = new DomElement('#block1', 150, 300, 'lightblue', 18);
const element2 = new DomElement('.block2', 120, 250, 'lightgreen', 16);
const element3 = new DomElement('#block3', 200, 350, 'lightcoral', 20);
const element4 = new DomElement('.block4', 100, 200, 'lightyellow', 14);

// Вызываем метод createElement для каждого объекта
element1.createElement();
element2.createElement();
element3.createElement();
element4.createElement();

// Проверяем в консоли созданные объекты
console.log('Созданные элементы:', element1, element2, element3, element4);