import type { JSX } from "react";

export default function Header(): JSX.Element
{
    return(
        <header className="header">
            <h1>Assembly: Endgame</h1>
            <small>
                Guess the word in under 8 attemps to keep the
                programming world safe from assembly.
            </small>
        </header>
    );
}