import std/os
import std/strutils

const colors = "roygbvroygbv"

proc distance(initialPosition: int8, color: char): (int, int8)

let dir = currentSourcePath().parentDir()
# let entireFile = readFile(dir / "demo.txt")
let entireFile = readFile(dir / "input.txt")
let lines = entireFile.splitLines()
var code = ""
for line in lines:
  code = line
  break

var pos: int8 = 0
var dist: int = 0
var sumDistance = 0
for command in code:
  (dist, pos) = distance(pos, command)
  sumDistance = sumDistance + dist

echo sumDistance

proc distance(initialPosition: int8, color: char): (int, int8) =
  var pos: int8 = initialPosition + 1
  var dist = 1
  while true:
    if colors[pos] == color:
      return (dist, pos mod 6)
    pos = pos + 1
    dist = dist + 1
