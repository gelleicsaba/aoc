import std/os
import std/strutils

proc scan(x: int, y: int): char
proc isSquare(x: int, y: int, z: int): bool

let dir = currentSourcePath().parentDir()
# let entireFile = readFile(dir / "demo.txt")
let entireFile = readFile(dir / "input.txt")
let lines = entireFile.splitLines()

let maxRow: int = lines.len - 2
let maxCol: int = lines[0].len - 1

proc scan(x: int, y: int): char  =
  return lines[y][x]

proc isSquare(x: int, y: int, z: int): bool =
  if scan(x, y) != '#':
    return false
  if scan(x + z, y) != '#':
    return false
  if scan(x, y + z) != '#':
    return false
  if scan(x + z, y + z) != '#':
    return false
  return true

var sum: int = 0
for y in countup(0, maxRow):
  for x in countup(0, maxCol):
    var z = 1
    while true:
      if x + z > maxCol:
        break
      if y + z > maxRow:
        break
      if isSquare(x, y, z):
        sum = sum + 1
      z = z + 1
echo sum
