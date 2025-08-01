let homeScore = 0
let guestScore = 0

let newHomeScore = document.getElementById("home-score")
let newGuestScore = document.getElementById("guest-score")

function plusOne() {
    homeScore += 1
    newHomeScore.innerText = homeScore
}

function plusOneGuest() {
    guestScore += 1
    newGuestScore.innerText = guestScore
}


function plusTwo() {
    homeScore += 2
    newHomeScore.innerText = homeScore
}

function plusTwoGuest() {
    guestScore += 2
    newGuestScore.innerText = guestScore
}

function plusThree() {
    homeScore += 3
    newHomeScore.innerText = homeScore
}

function plusThreeGuest() {
    guestScore += 3
    newGuestScore.innerText = guestScore
}