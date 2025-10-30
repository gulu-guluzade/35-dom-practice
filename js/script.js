const players = [];

const tbody = document.querySelector("tbody");
const form = document.querySelector("form");
const playerName = document.querySelector("#player-name");
const btnAdd = document.querySelector("#btn-add");
const search = document.querySelector("#search");

// SHOW LIST
const showList = (arr) => {
  tbody.innerHTML = "";
  if (arr.length > 0) {
    arr.forEach((element) => {
      tbody.innerHTML += `
    <tr>
        <td>${element.id}</td>
        <td>${element.playerName}</td>
        <td>
            <button id="edit" data-id="${element.id}">edit</button>
            <button id="delete" data-id="${element.id}">delete</button>
        </td>
    </tr>
    `;
    });
  } else {
    tbody.innerHTML = `
        <tr>
            <td id="listEmpty" colspan="4">Siyahı boşdur</td>
        </tr>
    `;
  }
};

showList(players);

// ADD TO LIST
btnAdd.addEventListener("click", (e) => {
  e.preventDefault();

  if (!playerName.value.trim()) {
    alert("Do not leave fields blank");
    form.reset();
    playerName.focus();
  } else {
    const newId = new Date().getTime();

    const newPlayer = {
      id: newId,
      playerName: playerName.value.replaceAll(" ", "").toUpperCase(),
    };

    players.push(newPlayer);

    showList(players);

    form.reset();
    playerName.focus();
  }
});

// SEARCH
search.addEventListener("input", () => {
  const searchValue = search.value.toUpperCase();

  const filteredArray = players.filter((element) => {
    return element.playerName.includes(searchValue);
  });

  showList(filteredArray);
});

// DELETE
tbody.addEventListener("click", (e) => {
  const element = e.target;

  if ((element.tagName === "BUTTON") & (element.id === "delete")) {
    const elementDataId = +element.getAttribute("data-id");
    const index = players.findIndex((element) => element.id === elementDataId);
    players.splice(index, 1);

    showList(players);
  }
});

// EDIT
tbody.addEventListener("click", (e) => {
  const element = e.target;

  if ((element.tagName === "BUTTON") & (element.id === "edit")) {
    const elementDataId = +element.getAttribute("data-id");
    const index = players.findIndex((element) => element.id === elementDataId);
    const newPlayerName = prompt("Edit player name:", players[index].playerName)
      .replaceAll(" ", "")
      .toUpperCase();

    players[index].playerName = newPlayerName;
    showList(players);
  }
});
