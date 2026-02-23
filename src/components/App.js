import { Component } from '../core/Component';
import { DonateForm } from './DonateForm';
import { DonatesList } from './DonatesList';

export class App extends Component {
  setup(props) {
    this.state = {
      donates: [],
      totalAmount: 0
    };
    
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'app';
    
    this.$totalAmount = document.createElement('h1');
    this.$totalAmount.className = 'total-amount';
    this.$totalAmount.innerHTML = 'Итого: $<span>0</span>';
    
    this.donateForm = new DonateForm({
      onDonate: this.handleDonate.bind(this)
    });
    
    this.donatesList = new DonatesList({
      donates: this.state.donates
    });
    
    this.$rootElement.appendChild(this.$totalAmount);
    this.$rootElement.appendChild(this.donateForm.$rootElement);
    this.$rootElement.appendChild(this.donatesList.$rootElement);
  }
  
  handleDonate(donate) {
    this.state.donates.push(donate);
    this.state.totalAmount += donate.amount;
    this.updateTotalAmount();
    this.donatesList.addDonate(donate);
  }
  
  updateTotalAmount() {
    this.$totalAmount.innerHTML = `Итого: $<span>${this.state.totalAmount}</span>`;
  }
}