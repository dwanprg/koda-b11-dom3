const title = document.createElement("h1")
title.textContent = "Chessboard"
title.classList.add("title")
document.body.appendChild(title)

const board = document.createElement("div")
board.classList.add("chessboard")

for (let x = 0; x < 8 * 8; x++) {
  const square = document.createElement("div")
  square.classList.add("square")

  const row = Math.floor(x / 8)
  const col = x % 8

  square.classList.add((row + col) % 2 === 0 ? "white" : "black")

  board.appendChild(square)
}

document.body.appendChild(board)

