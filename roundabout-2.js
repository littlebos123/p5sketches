// P_2_3_6_01
//
// Generative Gestaltung – Creative Coding im Web
// ISBN: 978-3-87439-902-9, First Edition, Hermann Schmidt, Mainz, 2018
// Benedikt Groß, Hartmut Bohnacker, Julia Laub, Claudius Lazzeroni
// with contributions by Joey Lee and Niels Poldervaart
// Copyright 2018
//
// http://www.generative-gestaltung.de
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at http://www.apache.org/licenses/LICENSE-2.0
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

// ----------- ^ credits ^ -----------

/**
 * generates a composition of connected tiles to represent winding roads, guaranteeing at least one 2 x 2 tile to represent a circular roundabout.
 *
 * MOUSE
 * click: generate new drawing
 *
 * KEYS
 * del, backspace      : clear screen
 * s                   : save png
 *
 * written and edited with the assistance of Google Gemini.
 */

var modules;

var tileSize = 220;
// var actRandomSeed = 0;

var gridResolutionX;
var gridResolutionY;
var tiles = [];

var doDrawGrid = false;
var isDebugMode = false;

function preload() {
  // load SVG modules
  modules = [];

//  METHOD 1: Looping through local files is efficient
  for (var i = 0; i < 16; i++) {
    modules[i] = loadImage('data/' + nf(i, 2) + '.svg');
  }

//   // METHOD 2: Read files one-by-one
//   modules[0] = loadImage("data/00.svg");
//   modules[1] = loadImage("data/01.svg");
//   modules[2] = loadImage("data/02.svg");
//   modules[3] = loadImage("data/03.svg");
//   modules[4] = loadImage("data/04.svg");
//   modules[5] = loadImage("data/05.svg");
//   modules[6] = loadImage("data/06.svg");
//   modules[7] = loadImage("data/07.svg");
//   modules[8] = loadImage("data/08.svg");
//   modules[9] = loadImage("data/09.svg");
//   modules[10] = loadImage("data/10.svg");
//   modules[11] = loadImage("data/11.svg");
//   modules[12] = loadImage("data/12.svg");
//   modules[13] = loadImage("data/13.svg");
//   modules[14] = loadImage("data/14.svg");
//   modules[15] = loadImage("data/15.svg");
 }

function setup() {
  // use full window size
  createCanvas(700, 700);

  cursor(CROSS);
  rectMode(CENTER);
  imageMode(CENTER);
  strokeWeight(0);
  textSize(8);
  textAlign(CENTER, CENTER);

  gridResolutionX = round(width / tileSize) + 2;
  gridResolutionY = round(height / tileSize) + 2;

  initTiles();
  randomizeTiles();
}

function draw() {
  background(255);
  // randomSeed(actRandomSeed);

  if (doDrawGrid) drawGrid();
  drawModules();
}

//----------------

function randomizeTiles() {
  // 1. Clear the grid
  for (var x = 0; x < gridResolutionX; x++) {
    for (var y = 0; y < gridResolutionY; y++) {
      tiles[x][y] = 0;
    }
  }

  // 2. Start a walker near the center
  var x = floor(gridResolutionX / 2);
  var y = floor(gridResolutionY / 2);
  var dir = floor(random(4)); // 0: right, 1: left, 2: down, 3: up
  var totalSteps = 80;
  var guaranteedStep = floor(random(totalSteps)); // pick 1 random step to guarantee the 2x2

// 3. Walk and place tiles + 2x2 blobs
  for (var i = 0; i < totalSteps; i++) {
    tiles[x][y] = 1;

    // Guaranteed on `guaranteedStep`, OR randomly with 15% chance on other steps
    if (i === guaranteedStep) {
      tiles[x + 1][y] = 1;
      tiles[x][y + 1] = 1;
      tiles[x + 1][y + 1] = 1;
    } // if

    // Small chance to turn
    if (random() < 0.1) {
      dir = floor(random(4));
    } // if

    // Move x or y within bounds
    if (dir === 0 && x < gridResolutionX - 3) x++;
    if (dir === 1 && x > 1) x--;
    if (dir === 2 && y < gridResolutionY - 3) y++;
    if (dir === 3 && y > 1) y--;  
  } // for
  
}

function mousePressed() {
  // actRandomSeed = random(100000); // updates the seed so draw() keeps the new state
  randomizeTiles();
}

//----------------

function initTiles() {
  for (var gridX = 0; gridX < gridResolutionX; gridX++) {
    tiles[gridX] = [];
    for (var gridY = 0; gridY < gridResolutionY; gridY++) {
      tiles[gridX][gridY] = 0;
    }
  }
}

// function setTile() {
//   // convert mouse position to grid coordinates
//   var gridX = floor(mouseX / tileSize) + 1;
//   gridX = constrain(gridX, 1, gridResolutionX - 2);
//   var gridY = floor(mouseY / tileSize) + 1;
//   gridY = constrain(gridY, 1, gridResolutionY - 2);
//   tiles[gridX][gridY] = 1;
// }

// function unsetTile() {
//   var gridX = floor(mouseX / tileSize) + 1;
//   gridX = constrain(gridX, 1, gridResolutionX - 2);
//   var gridY = floor(mouseY / tileSize) + 1;
//   gridY = constrain(gridY, 1, gridResolutionY - 2);
//   tiles[gridX][gridY] = 0;
// }

function drawGrid() {
  for (var gridX = 0; gridX < gridResolutionX; gridX++) {
    for (var gridY = 0; gridY < gridResolutionY; gridY++) {
      var posX = tileSize * gridX - tileSize / 2;
      var posY = tileSize * gridY - tileSize / 2;
      fill(255);
      if (isDebugMode) {
        if (tiles[gridX][gridY] == 1) fill(220);
      }
      rect(posX, posY, tileSize, tileSize);
    }
  }
}

function drawModules() {
  for (var gridX = 0; gridX < gridResolutionX - 1; gridX++) {
    for (var gridY = 0; gridY < gridResolutionY - 1; gridY++) {
      // use only active tiles
      if (tiles[gridX][gridY] == 1) {
        // check the four neightbours, each can be true or false
        var NORTH = str(tiles[gridX][gridY - 1]);
        var WEST = str(tiles[gridX - 1][gridY]);
        var SOUTH = str(tiles[gridX][gridY + 1]);
        var EAST = str(tiles[gridX + 1][gridY]);

        // create binary result out of it
        var binaryResult = NORTH + WEST + SOUTH + EAST;

        // convert binary string to a decimal value from 0 - 15
        var decimalResult = parseInt(binaryResult, 2);

        var posX = tileSize * gridX - tileSize / 2;
        var posY = tileSize * gridY - tileSize / 2;

        // decimalResult is also the index for the shape array
        image(modules[decimalResult], posX, posY, tileSize, tileSize);

        if (isDebugMode) {
          fill(150);
          text(decimalResult + "\n" + binaryResult, posX, posY);
        }
      }
    }
  }
}

function keyPressed() {
  if (key == "s" || key == "S") saveCanvas(gd.timestamp(), "png");

  if (keyCode == DELETE || keyCode == BACKSPACE) initTiles();
  if (key == "g" || key == "G") doDrawGrid = !doDrawGrid;
  if (key == "d" || key == "D") isDebugMode = !isDebugMode;
}
