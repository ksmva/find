import { data } from './data.js';

const wrapper = document.querySelector('.cards');

function renderData(cardsArray) {
    wrapper.innerHTML = ""; 
 cardsArray.map(({id, name, age, isActive, email, phone, address, skills, salary, rating, createdAt, updatedAt, preferences, tags}) => {
const themeClass = preferences.theme === 'dark' ? 'card-dark' : 'card-light';
    wrapper.innerHTML += `
            <div class="card  ${themeClass}">  
                <h2 class="id">${id}</h2>
                <p class="name">${name}</p>
                <p class="age">${age}</p>
                <p class="isActive">${isActive}</p>
                <p class="email">${email}</p>
                <p class="phone">${phone}</p>
                <p class="skills">${skills}</p>
                <p class="salary">${salary}</p>
                <p class="rating">${rating}</p>
                <p class="createdAt">${createdAt}</p>
                <p class="updatedAt">${updatedAt}</p>
                <p class="preferences">${preferences.theme}</p>
                <p class="tags">${tags}</p>
                <p>${address.city}, ${address.street}</p>
                <iframe 
                    width="100%" 
                    height="200"
                    src="https://maps.google.com/maps?q=${address.geo.lat},${address.geo.lng}&output=embed">
                </iframe>
            </div>
        `;
    });
}

renderData(data);
const input = document.querySelector('input');

input.addEventListener('input', function(e) {
    const filterData = data.filter(item => 
        item.address.city.toLowerCase().includes(e.target.value.toLowerCase())
    );
    renderData(filterData);
});
const select = document.querySelector('select');


select.addEventListener('change', function(e) {
    const value = e.target.value;
    let result = [...data]; 

    if(value === 'a-z'){
        result.sort((a,b) => a.address.city.localeCompare(b.address.city));
    } else if(value === 'z-a'){
        result.sort((a,b) => b.address.city.localeCompare(a.address.city));
    } else if(value === 'ascending'){
        result.sort((a,b) => a.salary - b.salary);
    } else if(value === 'descending'){
        result.sort((a,b) => b.salary - a.salary);
    } else if(value === 'dark'){
        result = result.filter(c => c.preferences.theme === 'dark');
    } else if(value === 'light'){  
        result = result.filter(c => c.preferences.theme === 'light');
    }

    renderData(result);
});