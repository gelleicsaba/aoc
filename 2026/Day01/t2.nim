import std/os
import std/tables
import std/strutils

let dir = currentSourcePath().parentDir()
# let entireFile = readFile(dir / "demo.txt")
let entireFile = readFile(dir / "input.txt")
let lines = entireFile.splitLines()

var stat = initTable[int, int]()   # new empty table
for line in lines:
    if line == "":
        continue
    let num = parseInt(line)
    if num in stat:
        stat[num] = stat[num] + 1
    else:
        stat[num] = 1

var top1 = high(int)
var top1Key = -1
for key, val in stat:
    if top1 > val:
        top1 = val
        top1Key = key

var top2 = high(int)
var top2Key = -1
for key, val in stat:
    if top1Key == key:
        continue
    if top2 > val:
        top2 = val
        top2Key = key

var top3 = high(int)
var top3Key = -1
for key, val in stat:
    if top1Key == key or top2Key == key:
        continue
    if top3 > val:
        top3 = val
        top3Key = key

echo top1Key * top2Key * top3Key
