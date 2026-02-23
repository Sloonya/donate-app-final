import { Component } from '../core/Component';

export class DonateItem extends Component {
  setup(props) {
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donate-item';
    
    const date = new Date(props.date);
    const formattedDate = `${date.toLocaleDateString()}, ${date.toLocaleTimeString()}`;
    
    this.$rootElement.innerHTML = `${formattedDate} - <b>$${props.amount}</b>`;
  }
}