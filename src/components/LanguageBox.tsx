import {languages} from "../languages";
import clsx from "clsx";
import type { JSX } from "react";
import type {LangDet} from "../languages";

type languageBoxProps = {
    incorrectGusses: number
};
export default function LanguageBox(props: languageBoxProps) : JSX.Element
{
    const langBoxes:JSX.Element[] = languages.map((lang: LangDet,idx: number): JSX.Element => {
        const styles: Omit<LangDet, "name"> = {
            backgroundColor: lang.backgroundColor,
            color: lang.color
        }
        const cls: string = clsx("chip" , idx < props.incorrectGusses && "lost");
        return <p className={cls} style={styles} key = {lang.name}>{lang.name}</p>
    });

    return(
        <section className="lang-cont">
            {langBoxes}
        </section>
    );
}