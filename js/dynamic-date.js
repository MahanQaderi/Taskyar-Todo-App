const date = document.querySelector(".date");
const date1 = document.querySelector(".date-1");
const d = new Date();
const options = { 
  weekday: 'long', 
  day: 'numeric', 
  month: 'long', 
  year: 'numeric' 
};

const formatter = new Intl.DateTimeFormat('fa-IR', options);
let formattedDate = formatter.format(d);

formattedDate = formattedDate.replace(',', '');

const reversedDate = formattedDate.split(' ').reverse().join(' ');

date.textContent = `امروز، ${reversedDate}`;
date1.textContent = `امروز، ${reversedDate}`;