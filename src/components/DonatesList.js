import { Component } from '../core/Component';
import { DonateItem } from './DonateItem';

export class DonatesList extends Component {
  setup(props) {
    this.$rootElement = document.createElement('div');
    this.$rootElement.className = 'donates-container';
    
    const $title = document.createElement('h2');
    $title.className = 'donates-container__title';
    $title.textContent = 'Список донатов';
    
    this.$listContainer = document.createElement('div');
    this.$listContainer.className = 'donates-container__donates';
    
    this.$rootElement.appendChild($title);
    this.$rootElement.appendChild(this.$listContainer);
    
    this.state = {
      donates: props.donates || []
    };
    
    this.renderDonates();
  }
  
  addDonate(donate) {
    this.state.donates.push(donate);
    this.renderDonates();
  }
  
  renderDonates() {
    this.$listContainer.innerHTML = '';
    
    this.state.donates.forEach(donate => {
      const donateItem = new DonateItem({
        date: donate.date,
        amount: donate.amount
      });
      this.$listContainer.appendChild(donateItem.$rootElement);
    });
  }
}