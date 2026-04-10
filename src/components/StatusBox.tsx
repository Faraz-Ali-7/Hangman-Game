import { getFarewellText } from "../getFarewellText";
import { languages } from "../languages";
import type { JSX } from "react";

type statusBoxProps = {
    gameWon: boolean,
    gameLost : boolean,
    displayMessage: boolean,
    langIdx: number
};

export default function StatusBox(props: statusBoxProps): JSX.Element
{
    if(props.gameWon)
    {
        return(
            <div className="statusBox win">
                <h2>You Win!</h2>
                <p>Well Done! 🥳</p>
            </div>
        );
    }else if(props.gameLost)
    {
        return(
            <div className="statusBox lost">
                <h2>Game Over!</h2>
                <p>You lose! Better start learning Assembly 😭</p>
            </div>
        );
    }else if(props.displayMessage)
    {
        return(
            <div className="statusBox status">
                <h2>{getFarewellText(languages[props.langIdx].name)}</h2> 
            </div>
        );
    }
    {
        return(
            <div className="statusBox">
            </div>
        );
    }
}