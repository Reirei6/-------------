import React from 'react';
import { createRoot } from 'react-dom/client';

const App = () => {
  return (
    <div className="modal-wrapper">
      <div className="modal">
        <div className="modal_header">
          <h1>Заявка на регистрацию для мероприятия</h1>
          <button className="modal_close-button">
            <img src="/icon.svg"></img>
          </button>
        </div>
        <form className="modal_form">
          <div className="form_group">
            <label htmlFor="fullName">Тип мероприятия *</label>
            <input type="text" id="fullName" name="fullName" placeholder="Выберете вид мероприятия" />
          </div>
          <div className="form_group">
            <label htmlFor="fullName">ФИО <span className="NotImportatntStar">*</span></label>
            <input type="text" id="fullName" name="fullName" placeholder="Введите ФИО" />
          </div>
          <div className="form_group">
            <label htmlFor="email">Имейл <span className="NotImportatntStar">*</span></label>
            <input type="email" id="email" name="email" placeholder="Введите имейл" />
          </div>
          <div className="form_group">
            <label htmlFor="phone">Номер телефона <span className="NotImportatntStar">*</span></label>
            <input type="tel" id="phone" name="phone" placeholder="+7 777 77 77" />
          </div>
          <button className="modal_add-firend-button">
            <img src="/plus.svg"></img>
            <p>Добавить друга</p>
          </button>
          <div className="form_group">
            <label htmlFor="phone">Предпочитаемый вид связи <span className="NotImportatntStar">*</span></label>
            <select id="type" name="type">
              <option value="" disabled selected>
                Выберите предпочтительный вид связи
              </option>
              <option value="Вариант 2" />
              <option value="Вариант 3" />
            </select>
          </div>
        </form>
        <div className='footer'>
          <button type="submit" className="reset-button"><p>Назад</p></button>
          <button type="submit" className="submit-button"><p>Дальше</p></button>
        </div>
      </div>
    </div>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
} else {
  console.error('Элемент с id="root" не найден.');
}
