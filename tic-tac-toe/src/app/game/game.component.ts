import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-game',
  imports: [CommonModule],
  templateUrl: './game.component.html',
  styleUrl: './game.component.css'
})
export class GameComponent {
  title = "tic-tac-toe"
  currentTurn: 'X' | 'O' | null = null
  cellsValue: ('X' | 'O' | null)[] = Array(9).fill(null);
  winner: string | null = null;

  selectedSign: boolean = false

  selectSign(val: any) {
    this.currentTurn = val;
    this.selectedSign = true;
  }

  // Function to structure the data for the template
  rows: number[] = [1, 2, 3];
  inputTick(index: number) {
    this.cellsValue[index] = this.currentTurn;
    this.currentTurn = this.currentTurn == 'X' ? 'O' : 'X'
    this.calculateWinner();
  }

  calculateWinner() {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (
        this.cellsValue[a] &&
        this.cellsValue[a] === this.cellsValue[b] &&
        this.cellsValue[a] === this.cellsValue[c]
      ) {
        this.winner = this.cellsValue[a]; // Set the winner ('X' or 'O')
        console.log('Winner is : ', this.winner);
        return;
      }
    }
    this.winner = null;
  }

}
