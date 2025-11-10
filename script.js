const mockVenues = [
  { name: 'Le Mirage Lounge', type: 'Bar', status: 'Available', wait: '5 mins' },
  { name: 'Café Royale', type: 'Café', status: 'Full', wait: '25 mins' },
  { name: 'The Golden Chair', type: 'Salon', status: 'Available', wait: 'No wait' },
  { name: 'Sapphire Dine', type: 'Restaurant', status: 'Full', wait: '40 mins' }
];

const venueList = document.getElementById('venue-list');

function loadVenues() {
  venueList.innerHTML = '';
  mockVenues.forEach(v => {
    const div = document.createElement('div');
    div.classList.add('venue');
    div.innerHTML = `
      <h4>${v.name}</h4>
      <p>${v.type}</p>
      <p class="status ${v.status === 'Full' ? 'full' : 'available'}">${v.status}</p>
      <p><strong>Wait:</strong> ${v.wait}</p>
    `;
    venueList.appendChild(div);
  });
}

loadVenues();
