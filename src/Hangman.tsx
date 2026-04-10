import { useState } from "react";
import { languages } from "./languages";
import { getWords } from "./getWords"
import Header from "./components/Header";
import StatusBox from "./components/StatusBox";
import LanguageBox from "./components/LanguageBox";
import WordBox from "./components/WordBox";
import Keyboard from "./components/Keyboard";

export default function Hangman(){
    const [gussedLetters, setGussedLetters] = useState<string[]>([]);
    const [currentWord, setCurrentWord] = useState<string>(():string => getWords().toUpperCase());
    const [displayFareWell, setDisplayFareWell] = useState<boolean>(false);

    const incorrectTries:number = getIncorrentValue();
    const isGameLost: boolean = (incorrectTries < languages.length-1)? false: true;
    const isGameWon: boolean = currentWord.split("").every((word:string):boolean => gussedLetters.includes(word));
    const isGameOver: boolean = isGameLost || isGameWon;


    function getIncorrentValue(): number{
        let incorrect: number = 0;
        gussedLetters.map((letter:string): void => {
            if(!currentWord.includes(letter))
            {
                incorrect++;
            }
        });
        return incorrect;
    }

    function handleGuess(letter: string): void{
        if(gussedLetters.includes(letter))
        {
            setDisplayFareWell(false);
        }else{
            if(currentWord.split("").includes(letter))
            {
                setDisplayFareWell(false);
            }else
            {
                setDisplayFareWell(true);
            }
        }

        setGussedLetters((prev: string[]): string[] => {
            return gussedLetters.includes(letter)?prev:[...prev, letter];
        });
    }

    function startNewGame(): void{
        setCurrentWord(getWords().toUpperCase());
        setGussedLetters([]);
        setDisplayFareWell(false);
    }

    return(
        <>
            <Header />
            <StatusBox gameWon = {isGameWon} gameLost = {isGameLost} displayMessage = {displayFareWell} langIdx = {incorrectTries-1}/>
            <LanguageBox incorrectGusses = {incorrectTries}/>
            <WordBox crrWord = {currentWord} guessWord = {gussedLetters} gameLost = {isGameLost}/>
            <Keyboard btnHandler={handleGuess} corrWord = {currentWord} gW = {gussedLetters} gameOver = {isGameOver} newGame = {startNewGame}/>
        </>
    );
}