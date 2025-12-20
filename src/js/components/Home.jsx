


import React, { useState } from "react";

const Home = () => {

  

  const [table, setTable] = useState([
    [undefined, undefined, undefined],
    [undefined, undefined, undefined],
    [undefined, undefined, undefined]
  ]);

  const [turn, setTurn] = useState("x");
  const [won, setWon] = useState(false);

  

  const changeTurn = () => {
    setTurn(turn === "x" ? "o" : "x");
  };

  

  const setValue = (i, j) => {

    
    if (won) return;

    if (table[i][j] !== undefined) return;

    const newTable = table.map(row => [...row]);


    newTable[i][j] = turn;
    setTable(newTable);

    const winner = checkWinner(newTable);
    if (!winner) {
      changeTurn();
    }
  };



  const checkWinner = (board) => {

    
    for (let i = 0; i < 3; i++) {

      
      if (
        board[i][0] &&
        board[i][0] === board[i][1] &&
        board[i][0] === board[i][2]
      ) {
        setWon(true);
        return true;
      }

      if (
        board[0][i] &&
        board[0][i] === board[1][i] &&
        board[0][i] === board[2][i]
      ) {
        setWon(true);
        return true;
      }
    }

   
    if (
      board[1][1] &&
      (
        (board[0][0] === board[1][1] && board[0][0] === board[2][2]) ||
        (board[0][2] === board[1][1] && board[0][2] === board[2][0])
      )
    ) {
      setWon(true);
      return true;
    }

    return false;
  };

  

  const reset = () => {
    setTable([
      [undefined, undefined, undefined],
      [undefined, undefined, undefined],
      [undefined, undefined, undefined]
    ]);
    setTurn("x");
    setWon(false);
  };

  return (
  <div className="game-container">

    <h1>Tic Tac Toe</h1>
    <h2 className="turn-text">Turno de: {turn}</h2>
    
      {won ? (
      <h3> Ganó el jugador {turn}</h3>
        ) : (
      <h3>No hay ganador!</h3>
      )}
   

    <table className="game-table">
      <tbody>
        {table.map((row, i) => (
          <tr key={i}>
            {row.map((col, j) => (
              <td key={j} onClick={() => setValue(i, j)}>
                {col}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>

    <button 
      className="btn btn-primary" 
      onClick={reset}
    >
      Play again
    </button>

  </div>
);

};

export default Home; 