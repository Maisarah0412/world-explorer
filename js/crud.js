// CRUD utilities using localStorage

// Get all saved itineraries
function getItineraries() {
  const raw = localStorage.getItem("itineraries");
  return raw ? JSON.parse(raw) : [];
}

// Save full itinerary list
function saveItineraries(list) {
  localStorage.setItem("itineraries", JSON.stringify(list));
}

// Add a new itinerary
function addItineraryLocal(item) {
  const list = getItineraries();
  list.push(item);
  saveItineraries(list);
}

// Update an existing itinerary
function updateItinerary(index, updatedItem) {
  const list = getItineraries();
  if (index >= 0 && index < list.length) {
    list[index] = updatedItem;
    saveItineraries(list);
  }
}

// Delete a single itinerary
function deleteItinerary(index) {
  const list = getItineraries();
  if (index >= 0 && index < list.length) {
    list.splice(index, 1);
    saveItineraries(list);
  }
}

// Clear all itineraries
function clearItineraries() {
  localStorage.removeItem("itineraries");
}
