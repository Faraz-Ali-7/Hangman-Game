import clsx from "clsx";
import type { JSX } from "react";

const alphabets = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"

type keyboardProps = {
    btnHandler : (letter:string) => void,
    corrWord : string,
    gW: string[],
    gameOver : boolean,
    newGame : () => void
};

export default function Keyboard(props: keyboardProps): JSX.Element
{
    function getClass(alphabet: string):string
    {
        const isGussed:boolean = props.gW.includes(alphabet);
        const isCorrect:boolean = props.corrWord.includes(alphabet);

        return clsx("charKey", {"true": isGussed && isCorrect, "false": isGussed && !isCorrect});
    }

    const keyEl:JSX.Element[] = alphabets.split("").map((alphabet:string): JSX.Element =>{
        const btnEvent = () => props.btnHandler(alphabet);
        return <button disabled = {props.gameOver} className={getClass(alphabet)} onClick={btnEvent} key={alphabet}>{alphabet}</button>
    });

    return(
        <>
        <section className="keyboard-cont">
            {keyEl}
        </section>
        {props.gameOver && <button onClick={props.newGame} id="newGameBtn">New Game</button>}
        </>
    );
}