import { Component } from '../core/Component';

export class DonateForm extends Component {
  setup(props) {
    this.$rootElement = document.createElement('form');
    this.$rootElement.className = 'donate-form';
    
    const $label = document.createElement('label');
    $label.className = 'donate-form__input-label';
    $label.textContent = 'Введите сумму в $';
    
    this.$input = document.createElement('input');
    this.$input.className = 'donate-form__donate-input';
    this.$input.name = 'amount';
    this.$input.type = 'number';
    this.$input.max = '100';
    this.$input.min = '1';
    this.$input.required = true;
    
    this.$button = document.createElement('button');
    this.$button.className = 'donate-form__submit-button';
    this.$button.type = 'submit';
    this.$button.textContent = 'Задонатить';
    this.$button.disabled = true;
    
    $label.appendChild(this.$input);
    this.$rootElement.appendChild($label);
    this.$rootElement.appendChild(this.$button);
    
    this.$input.addEventListener('input', this.handleInput.bind(this));
    this.$rootElement.addEventListener('submit', this.handleSubmit.bind(this));
    
    this.onDonate = props.onDonate;
  }
  
  handleInput() {
    const value = Number(this.$input.value);
    const isValid = !isNaN(value) && value >= 1 && value <= 100;
    this.$button.disabled = !isValid;
  }
  
  handleSubmit(event) {
    event.preventDefault();
    
    const amount = Number(this.$input.value);
    const donate = {
      date: new Date(),
      amount: amount
    };
    
    if (this.onDonate) {
      this.onDonate(donate);
    }
    
    this.$input.value = '';
    this.$button.disabled = true;
  }
}