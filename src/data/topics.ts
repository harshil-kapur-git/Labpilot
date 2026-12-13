import type { TopicId } from '../types';

export interface TopicMeta {
  id: TopicId;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
}

export const TOPICS: TopicMeta[] = [
  {
    id: 'intro',
    number: 1,
    title: 'Introduction to Python',
    shortTitle: 'Intro',
    description: 'Syntax, indentation, input/output, comments, and basic program structure.',
  },
  {
    id: 'variables',
    number: 2,
    title: 'Variables and Data Types',
    shortTitle: 'Variables',
    description: 'Integers, floats, booleans, strings, type casting, and dynamic typing.',
  },
  {
    id: 'operators',
    number: 3,
    title: 'Operators',
    shortTitle: 'Operators',
    description: 'Arithmetic, floor division, modulo, comparison, logical, and bitwise operators.',
  },
  {
    id: 'conditionals',
    number: 4,
    title: 'Conditional Statements',
    shortTitle: 'Conditionals',
    description: 'if, elif, else branching, nested conditions, and ternary expressions.',
  },
  {
    id: 'loops',
    number: 5,
    title: 'Loops',
    shortTitle: 'Loops',
    description: 'for loops, while loops, range(), break, continue, and loop-else clauses.',
  },
  {
    id: 'functions',
    number: 6,
    title: 'Functions',
    shortTitle: 'Functions',
    description: 'Defining functions, parameters, default arguments, return values, and scope.',
  },
  {
    id: 'strings',
    number: 7,
    title: 'Strings',
    shortTitle: 'Strings',
    description: 'Indexing, slicing, immutability, formatting, and built-in string methods.',
  },
  {
    id: 'lists-tuples',
    number: 8,
    title: 'Lists and Tuples',
    shortTitle: 'Lists & Tuples',
    description: 'Mutable lists, list comprehensions, aliasing, and immutable tuples.',
  },
  {
    id: 'sets-dicts',
    number: 9,
    title: 'Sets and Dictionaries',
    shortTitle: 'Sets & Dicts',
    description: 'Key-value mappings, dictionary methods, set operations, and uniqueness.',
  },
  {
    id: 'files',
    number: 10,
    title: 'File Handling',
    shortTitle: 'Files',
    description: 'Reading, writing, appending files, context managers (with), and file modes.',
  },
  {
    id: 'exceptions',
    number: 11,
    title: 'Exception Handling',
    shortTitle: 'Exceptions',
    description: 'try, except, else, finally blocks, and raising custom exceptions.',
  },
  {
    id: 'oop',
    number: 12,
    title: 'Object-Oriented Programming',
    shortTitle: 'OOP',
    description: 'Classes, __init__, instance vs class attributes, methods, and inheritance.',
  },
];

export const TOPIC_MAP: Record<TopicId, TopicMeta> = TOPICS.reduce(
  (acc, t) => {
    acc[t.id] = t;
    return acc;
  },
  {} as Record<TopicId, TopicMeta>
);
