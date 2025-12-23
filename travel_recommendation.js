    function searchCondition() {
        const input = document.getElementById('conditionInput').value.toLowerCase();
        const resultDiv = document.getElementById('result');
        resultDiv.innerHTML = '';

        fetch('travel_recommendation_api.json')
          .then(response => response.json())
          .then(data => {

            const category = data[input.toLowerCase()]
            if (category) {
                resultDiv.innerHTML += `<div>`

                category.forEach(element => {
                    resultDiv.innerHTML += `<img src="${element.imageUrl}" alt="hjh">`;
                    resultDiv.innerHTML += `<h2>${element.name}</h2>`;
                    resultDiv.innerHTML += `<p>${element.description}</p>`;

                });
                resultDiv.innerHTML += `</div>`


            } else {
              resultDiv.innerHTML = 'Condition not found.';
            }
          })
          .catch(error => {
            console.error('Error:', error);
            resultDiv.innerHTML = 'An error occurred while fetching data.';
          });
      }
        btnSearch.addEventListener('click', searchCondition);