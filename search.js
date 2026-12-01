const searchBar = document.querySelector(".search-bar");

const internshipCards = document.querySelectorAll(
    "#browse-internships .internship-card"
);
const noResults = document.getElementById("no-search-results");

searchBar.addEventListener("input", function() {

    const searchText = searchBar.value.toLowerCase();
	let matches = 0;

    internshipCards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase(); // card.textContent gets text inside every intern card and convert to lowercase
		

        if (cardText.includes(searchText)) { // checks if card contains whats typed
            card.style.display = "";
			matches++;
        } else {
            card.style.display = "none"; //if not hide the card
        }

    });
	
	 noResults.hidden = matches > 0; //if at least 1 intern match message stays hidden - if 0 match it appears

});