const title = document.createElement("h1")
title.textContent = "Chessboard"
title.classList.add("title")
document.body.appendChild(title)

const frame = document.createElement("div")
frame.classList.add("board-frame")

const board = document.createElement("div")
board.classList.add("chessboard")

const letters = ["A", "B", "C", "D", "E", "F", "G", "H"]

const pieces = [
  ["♜", "♞", "♝", "✦", "♛", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "✧", "♕", "♗", "♘", "♖"]
];

function label(parent, className, text) {
  const span = document.createElement("span")
  span.classList.add(className)
  span.textContent = text
  parent.appendChild(span)
}

for (let x = 0; x < 8 * 8; x++) {
  const square = document.createElement("div")
  square.classList.add("square")

  const row = Math.floor(x / 8)
  const col = x % 8

  square.classList.add((row + col) % 2 === 0 ? "white" : "black")
  square.textContent = pieces[row][col]

  if (row === 0) label(square, "letter-top", letters[col])
  if (row === 7) label(square, "letter-bottom", letters[col])
  if (col === 0) label(square, "num-left", 8 - row)
  if (col === 7) label(square, "num-right", 8 - row)

  board.appendChild(square)
}
frame.appendChild(board)
document.body.appendChild(frame)

