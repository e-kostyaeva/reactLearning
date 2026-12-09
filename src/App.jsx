import { useState } from 'react';

function Square( { value, onSquareClick } )
{
        // Variable(s)


        // Function body

        return ( <button className="square" onClick={onSquareClick}>{value}</button> );
}

export default function Board()
{
        // Variable(s)
        const [xIsNext, setXIsNext] = useState( true );
        const [squaresState, setSquaresState] = useState( Array( 9 ).fill( null ) );
        let winner = null;
        let status = null;


        // Function body
        function handleClick( i )
        {
                // Variable(s)
                if ( ( !squaresState[i] ) && ( !calculateWinner( squaresState ) ) ) {
                        // Копируем в nextSquares массив состояний клеток
                        const nextSquares = squaresState.slice();
                        // Устанавливаем для текущего элемента нового массива состояние Х
                        nextSquares[i] = "X";


                        // Funciton body
                        // Меняем состояние текущего элемента в зависимости от выбора пользователя
                        if ( xIsNext ) {
                                nextSquares[i] = "X";
                        } else {
                                nextSquares[i] = "O";
                        }

                        setSquaresState( nextSquares );
                        setXIsNext( !xIsNext );
                }
        }

        winner = calculateWinner( squaresState );

        if ( winner ) {
                status = "Winner: " + winner;
        } else {
                status = "Player: " + ( xIsNext ? "X" : "O" );
        }
 
        return (
                <div className="screen">
                        <div className="status">
                                {status};
                        </div>
                        <div className="board-row">
                                <Square value={squaresState[0]} onSquareClick={() => handleClick(0)}/>
                                <Square value={squaresState[1]} onSquareClick={() => handleClick(1)}/>
                                <Square value={squaresState[2]} onSquareClick={() => handleClick(2)}/>
                        </div>
                        <div className="board-row">
                                <Square value={squaresState[3]} onSquareClick={() => handleClick(3)}/>
                                <Square value={squaresState[4]} onSquareClick={() => handleClick(4)}/>
                                <Square value={squaresState[5]} onSquareClick={() => handleClick(5)}/>
                        </div>
                        <div className="board-row">
                                <Square value={squaresState[6]} onSquareClick={() => handleClick(6)}/>
                                <Square value={squaresState[7]} onSquareClick={() => handleClick(7)}/>
                                <Square value={squaresState[8]} onSquareClick={() => handleClick(8)}/>
                        </div>
                </div>
        );
}

function calculateWinner( squaresState )
{
        // Variable(s)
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

        let winner = null;


        // Function body
        for ( let i = 0; i < lines.length; i++ ) {
                // Эта конструкция - метод деструктуризации массива из JavaScript ES6
                // Этот метод кладет в переменные, которые мы указываем в скобках, данные из элемента массива lines
                const [a, b, c] = lines[i];

                // Получаем элементы массива squaresState по индексам, которыми являются полученные выше переменные
                if ( ( squaresState[a] ) && ( squaresState[a] == squaresState[b] ) && ( squaresState[a] == squaresState[c] ) ) {
                        // Сохраняем знак победителя( крестик или нолик )
                        winner = squaresState[a];

                        break;
                }
        }
        
        return winner;
}
