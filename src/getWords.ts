import { getRandomIndex } from "./getRandomIndex";

const words: string[] = [
  // 5-character words
  "apple", "beach", "chair", "dance", "eagle", 
  "float", "grape", "house", "juice", "lemon",
  "mouse", "night", "ocean", "party", "river",

  // 6-character words
  "animal", "basket", "castle", "dragon", "energy", 
  "family", "garden", "health", "island", "jungle",
  "monkey", "nature", "orange", "planet", "school",

  // 7-character words
  "balloon", "chicken", "dolphin", "diamond", "evening", 
  "feather", "giraffe", "holiday", "journey", "kitchen",
  "library", "morning", "penguin", "rainbow", "weather",

  // 8-character words
  "backpack", "calendar", "dinosaur", "elephant", "festival", 
  "hospital", "internet", "mountain", "necklace", "sandwich",

  // 9-character words
  "adventure", "beautiful", "butterfly", "chocolate", "crocodile", 
  "dangerous", "education", "furniture", "knowledge", "sunflower"
];

export function getWords(): string{
    const word:string = words[getRandomIndex(words)];
    return word;
}