const MAX_BREED_LIMIT = 20

/**
 * Fetches dog breed data from The Dog API
 * @returns {Promise<Array>} Array of dog breed objects
 */
async function getData() {
  const url = `https://api.thedogapi.com/v1/breeds?limit=${MAX_BREED_LIMIT}`
  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`Response status: ${response.status}`)

    return await response.json()
  } catch (error) {
    console.error('Error fetching dog data:', error.message)
  }
}

/**
 * Renders the dog breed data into an HTML table
 * @param {Array} data - Array of dog breed objects
 */
async function renderTable(data) {
  const tableBody = document.querySelector('#dog-table tbody')

  data.forEach((breed) => {
    const row = document.createElement('tr')

    const detailsURL = `/details.html?id=${breed.id}` 
    row.innerHTML = `
        <td>${breed.id}</td>
        <td>
          <a href=${detailsURL}>${breed.name}</a>
        </td>
        <td>${breed.origin || 'Unknown'}</td>
        <td>${breed.life_span}</td>
      `
    tableBody.appendChild(row)
  })
}

const data = await getData()
if (data) await renderTable(data)
