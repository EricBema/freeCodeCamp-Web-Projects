const footballTeam = {
    team : "Real Madrid",
    year : 2026,
    headCoach : 'Jose Mourinho',
    players : [
        // Goalkeepers
    { name: "Thibaut Courtois", position: "goalkeeper", isCaptain: false },
    { name: "Andriy Lunin", position: "goalkeeper", isCaptain: false },

    // Defenders
    { name: "Antonio Rüdiger", position: "defender", isCaptain: false },
    { name: "Éder Militão", position: "defender", isCaptain: false },
    { name: "Raúl Asencio", position: "defender", isCaptain: false },
    { name: "Dean Huijsen", position: "defender", isCaptain: false },
    { name: "Ibrahima Konaté", position: "defender", isCaptain: false },
    { name: "Marc Cucurella", position: "defender", isCaptain: false },
    { name: "Álvaro Carreras", position: "defender", isCaptain: false },
    { name: "Ferland Mendy", position: "defender", isCaptain: false },
    { name: "Trent Alexander-Arnold", position: "defender", isCaptain: false },
    { name: "Denzel Dumfries", position: "defender", isCaptain: false },

    // Midfielders
    { name: "Federico Valverde", position: "midfielder", isCaptain: true },
    { name: "Jude Bellingham", position: "midfielder", isCaptain: false },
    { name: "Eduardo Camavinga", position: "midfielder", isCaptain: false },
    { name: "Aurélien Tchouaméni", position: "midfielder", isCaptain: false },
    { name: "Arda Güler", position: "midfielder", isCaptain: false },
    { name: "Bernardo Silva", position: "midfielder", isCaptain: false },

    // Forwards
    { name: "Kylian Mbappé", position: "forward", isCaptain: false },
    { name: "Vinícius Júnior", position: "forward", isCaptain: false },
    { name: "Rodrygo", position: "forward", isCaptain: false },
    { name: "Endrick", position: "forward", isCaptain: false },
    { name: "Brahim Díaz", position: "forward", isCaptain: false },
    { name: "Yan Diomande", position: "forward", isCaptain: false },
    { name: "Carlos Espí", position: "forward", isCaptain: false }
  ]
    
}

const team = document.getElementById('team');
const headCoach = document.getElementById('head-coach');
const year = document.getElementById('year');
const playerCards = document.getElementById('player-cards')

team.innerText = footballTeam.team;
year.innerText = footballTeam.year;
headCoach.innerText = footballTeam.headCoach;

function playerCardRenderer(players){
    
    return players.map((player) => {
      return ( `<div class="player-card">
            <h2>${player.isCaptain ? '(Captain) ' : '' }${player.name}</h2>
            <p>Position: ${player.position}</p>
        </div>`)
    }).join('')
}

playerCards.innerHTML = playerCardRenderer(footballTeam.players);

const dropDown = document.getElementById('players');

dropDown.addEventListener('change', (event) => {
    const choice = event.target.value
    const players = footballTeam.players;
     const filteredPlayers = players.filter(player => player.position === choice)
    if (choice === 'all'){
       playerCards.innerHTML = playerCardRenderer(footballTeam.players);
    } else {
        playerCards.innerHTML = playerCardRenderer(filteredPlayers);
    }
})