function getIdFromURL() {
  const params = new URLSearchParams(window.location.search)
  const idString = params.get('id')
  const id = parseInt(idString, 10)
  return isNaN(id) ? null : id
}
const apiKey = ''

async function fetchBreedById(id) {
  const url = `https://api.thedogapi.com/v1/breeds/${id}`
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Response status: ${response.status}`)
  return await response.json()
}

async function renderDetails() {
  const id = getIdFromURL()
  if (!id) {
    document.getElementById('breed-name').textContent = 'Invalid Breed ID'
    return
  }

  try {
    const breed = await fetchBreedById(id)
    document.getElementById('breed-name').textContent = breed.name
    document.getElementById('breed-origin').textContent = breed.origin
    document.getElementById('breed-bred-for').textContent = breed.bred_for
    document.getElementById('breed-breed-group').textContent = breed.breed_group
    document.getElementById('breed-life-span').textContent = breed.life_span
    document.getElementById('breed-temperament').textContent = breed.temperament
  } catch (error) {
    console.error('Error fetching breed details:', error.message)
    document.getElementById('breed-name').textContent =
      'Error loading breed details'
  }
}
renderDetails()

async function fetchBreedFacts(id) {
  const url = `https://api.thedogapi.com/v1/breeds/${id}/facts?limit=5`
  const response = await fetch(url, {
    headers: {
      'x-api-key':
        'live_0c1QdPonrNOKvjZn1iZKib9NgzgXWXyJql0odEveOFsialW8Knts8bW52D9d6EEb', // Replace with your actual API key
    },
  })
  if (!response.ok) throw new Error(`Facts fetch failed: ${response.status}`)
  return await response.json()
}
const factsButton = document.getElementById('button')
factsButton.addEventListener('click', async () => {
  const id = getIdFromURL()
  try {
    const facts = await fetchBreedFacts(id)
    const factsList = document.getElementById('breed-facts')
    factsList.innerHTML = '' // Clear previous facts

    facts.forEach((fact) => {
      const li = document.createElement('li')
      li.textContent = fact.fact || 'No fact available'
      factsList.appendChild(li)
    })

    my_modal_1.showModal()
  } catch (error) {
    console.error('Error fetching breed facts:', error.message)
    document.getElementById('breed-facts').innerHTML =
      '<li>Could not load facts.</li>'
    my_modal_1.showModal()
  }
})
