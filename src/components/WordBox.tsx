import type { JSX } from "react";

type wordBoxProps = {
    crrWord: string,
    guessWord: string[],
    gameLost: boolean
};

export default function WordBox(props: wordBoxProps): JSX.Element{

    function displayCharacter(char: string, idx: number): JSX.Element
    {
        if(props.guessWord.includes(char))
        {
            return <span className="charTile" key={idx}>{char.toUpperCase()}</span>
        }else if( props.gameLost)
        {
            return <span className="charTile lost" key={idx}>{char.toUpperCase()}</span>
        }else {
            return <span className="charTile" key={idx}>{""}</span>
        }
    }

    const characters: string[] = props.crrWord.split("");
    const wordCharEls: JSX.Element[] = characters.map((char: string,idx: number):JSX.Element => {
        return <span className="charTile" key={idx}>{displayCharacter(char,idx)}</span>
    });

    return(
        <>
            <section className="word-area">
                {wordCharEls}
            </section>
        </>
    );
}