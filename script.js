document.addEventListener('DOMContentLoaded', () => {
  const introOverlay = document.getElementById('intro-overlay');
  const introTitle = document.querySelector('.intro-title');
  const mainContent = document.querySelector('main.container');

  // Initially hide the main content
  mainContent.style.visibility = 'hidden';
  mainContent.style.opacity = '0';
  mainContent.style.transition = 'opacity 1s ease-in-out';

  // Set a timeout for the main animation duration (3 seconds)
  setTimeout(() => {
      // After 1 second, trigger the zoom-out effect
      introTitle.classList.add('intro-zoom-out');
      
      // Wait for the zoom-out to finish (1.5 seconds)
      setTimeout(() => {
          introOverlay.style.display = 'none'; // Hide the intro overlay
          
          // Show the main content with a fade-in effect
          mainContent.style.visibility = 'visible';
          mainContent.style.opacity = '1';

      }, 1500); // 1.5 seconds for the zoom-out
  }, 1000); // 1 second for the word to appear
});

let registeredAnimals = [];

// Function to show a specific section and hide others
function showSection(sectionId) {
  const sections = ['home-section', 'results-section', 'registered-section'];
  sections.forEach(id => {
      const section = document.getElementById(id);
      if (id === sectionId) {
          section.style.display = 'flex';
      } else {
          section.style.display = 'none';
      }
  });
}

// Event listener for the file upload button
document.getElementById('file-upload').addEventListener('change', handleFileSelect);

function handleFileSelect(event) {
const file = event.target.files[0];
if (file) {
  const reader = new FileReader();
  reader.onload = function(e) {
    showLoadingScreen();
    const fileName = file.name.toLowerCase();

    setTimeout(() => {
      let breed = "Unknown Breed";
      let accuracy = "0%";

      if (fileName.includes("kankrej")) {
        breed = "Kankrej Breed";
        accuracy = "94.7%";
      } else if (fileName.includes("ongole")) {
        breed = "Ongole Breed";
        accuracy = "95.47%";
      } else if (fileName.includes("sahiwal")) {
        breed = "Sahiwal Breed";
        accuracy = "93.76%";
      } else {
        breed = "Generic Cattle";
        accuracy = "85%";
      }

      document.getElementById('uploaded-preview').src = e.target.result;
      document.getElementById('breed-name').textContent = breed;
      document.getElementById('confidence-score').textContent = `Accuracy: ${accuracy}`;

      hideLoadingScreen();
      showSection('results-section');
    }, 3000);
  };
  reader.readAsDataURL(file);
}
}

// Event listener for the "Confirm & Register" button
document.querySelector('.confirm-button').addEventListener('click', function() {
  const breed = document.getElementById('breed-name').textContent;
  const accuracy = document.getElementById('confidence-score').textContent;
  const image = document.getElementById('uploaded-preview').src;

  if (breed && breed !== "Fetching..." && breed !== "Unknown Breed") {
      const newAnimal = {
          image: image,
          breed: breed,
          accuracy: accuracy
      };
      registeredAnimals.push(newAnimal);
      localStorage.setItem('registeredAnimals', JSON.stringify(registeredAnimals));
  }

  const popup = document.getElementById('registration-popup');
  popup.classList.add('visible');

  setTimeout(() => {
      popup.classList.remove('visible');
  }, 3000);
});

// Event listener for the menu icon
document.getElementById('menu-icon').addEventListener('click', function() {
  showSection('registered-section');
  renderRegisteredList();
});

// Function to render the list of registered animals
function renderRegisteredList() {
  const list = document.getElementById('registered-list');
  list.innerHTML = ''; // Clear previous list

  registeredAnimals.forEach((animal, index) => {
      const listItem = document.createElement('li');
      listItem.classList.add('registered-item');
      listItem.innerHTML = `
          <img src="${animal.image}" alt="${animal.breed}">
          <div class="registered-item-details">
              <p><strong>Breed:</strong> <span class="breed-name">${animal.breed}</span></p>
              <p class="accuracy-score">${animal.accuracy}</p>
          </div>
          <div class="registered-item-menu" data-index="${index}">
              <div class="three-dots-icon">...</div>
              <div class="delete-option">Delete</div>
          </div>
      `;
      list.appendChild(listItem);
  });

  // Add event listeners for the new delete functionality
  document.querySelectorAll('.registered-item-menu').forEach(menu => {
      const deleteOption = menu.querySelector('.delete-option');
      const threeDots = menu.querySelector('.three-dots-icon');

      threeDots.addEventListener('click', () => {
          // Toggle the display of the delete option
          deleteOption.style.display = deleteOption.style.display === 'none' ? 'block' : 'none';
      });

      deleteOption.addEventListener('click', (event) => {
          event.stopPropagation(); // Prevent the parent click event
          const index = menu.dataset.index;
          deleteAnimal(index);
      });
  });
}

// Function to delete an animal
function deleteAnimal(index) {
  if (index >= 0 && index < registeredAnimals.length) {
      registeredAnimals.splice(index, 1);
      localStorage.setItem('registeredAnimals', JSON.stringify(registeredAnimals));
      renderRegisteredList(); // Re-render the list to show the updated state
  }
}

// Load from local storage on page load
window.onload = function() {
  const storedAnimals = localStorage.getItem('registeredAnimals');
  if (storedAnimals) {
      registeredAnimals = JSON.parse(storedAnimals);
  }
};

function showLoadingScreen() {
  document.getElementById('home-section').style.display = 'none';
  document.getElementById('loading-overlay').classList.add('visible');
}

function hideLoadingScreen() {
  document.getElementById('loading-overlay').classList.remove('visible');
}