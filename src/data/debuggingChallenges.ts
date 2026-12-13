import type { DebuggingChallenge } from '../types';

export const DEBUGGING_CHALLENGES: DebuggingChallenge[] = [
  {
    id: 'dbg-01',
    title: 'Missing Colon in Conditional',
    topic: 'conditionals',
    difficulty: 'beginner',
    errorType: 'syntax',
    description: 'Fix the syntax error so the program prints "Even" for even numbers and "Odd" for odd numbers.',
    buggyCode: `n = int(input())
if n % 2 == 0
    print("Even")
else:
    print("Odd")`,
    hints: ['Check the end of the if statement line.', 'Python requires a colon (:) after if conditions.'],
    testCases: [
      { id: 'tc1', input: '4', expectedOutput: 'Even' },
      { id: 'tc2', input: '7', expectedOutput: 'Odd', isHidden: true },
    ],
    explanation: 'Compound statements like if, else, for, while, and def must end with a colon (:).',
    solutionCode: `n = int(input())\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")`,
  },
  {
    id: 'dbg-02',
    title: 'String-Integer TypeError',
    topic: 'variables',
    difficulty: 'beginner',
    errorType: 'runtime',
    description: 'Read two integers from input and print their sum.',
    buggyCode: `a = input()
b = input()
print(a + b)`,
    hints: ['input() always returns a string (str).', 'Convert both inputs using int() before adding.'],
    testCases: [
      { id: 'tc1', input: '10\n20', expectedOutput: '30' },
      { id: 'tc2', input: '5\n-2', expectedOutput: '3', isHidden: true },
    ],
    explanation: 'Using + on two strings concatenates them ("10" + "20" = "1020"). Convert with int() for arithmetic addition.',
    solutionCode: `a = int(input())\nb = int(input())\nprint(a + b)`,
  },
  {
    id: 'dbg-03',
    title: 'Off-by-One Loop Sum',
    topic: 'loops',
    difficulty: 'beginner',
    errorType: 'logical',
    description: 'Calculate and print the sum of integers from 1 to n inclusive.',
    buggyCode: `n = int(input())
total = 0
for i in range(1, n):
    total += i
print(total)`,
    hints: ['range(1, n) stops at n - 1.', 'Use range(1, n + 1) to include n.'],
    testCases: [
      { id: 'tc1', input: '5', expectedOutput: '15' },
      { id: 'tc2', input: '1', expectedOutput: '1', isHidden: true },
    ],
    explanation: 'Python range(start, stop) excludes the stop value. Use n + 1 to include n.',
    solutionCode: `n = int(input())\ntotal = 0\nfor i in range(1, n + 1):\n    total += i\nprint(total)`,
  },
  {
    id: 'dbg-04',
    title: 'Infinite While Loop',
    topic: 'loops',
    difficulty: 'beginner',
    errorType: 'logical',
    description: 'Print numbers from n down to 1, each on a new line.',
    buggyCode: `n = int(input())
while n > 0:
    print(n)`,
    hints: ['Look at the loop variable n inside the while loop.', 'n is never decremented, causing an infinite loop.'],
    testCases: [
      { id: 'tc1', input: '3', expectedOutput: '3\n2\n1' },
      { id: 'tc2', input: '1', expectedOutput: '1', isHidden: true },
    ],
    explanation: 'A while loop must update its condition variable (n -= 1) so it eventually terminates.',
    solutionCode: `n = int(input())\nwhile n > 0:\n    print(n)\n    n -= 1`,
  },
  {
    id: 'dbg-05',
    title: 'Division by Zero Guard',
    topic: 'exceptions',
    difficulty: 'beginner',
    errorType: 'runtime',
    description: 'Divide a by b and print the result, or print "Cannot divide by zero" if b is 0.',
    buggyCode: `a = int(input())
b = int(input())
print(a / b)`,
    hints: ['What happens when b is 0?', 'Use try/except ZeroDivisionError or an if check.'],
    testCases: [
      { id: 'tc1', input: '10\n2', expectedOutput: '5.0' },
      { id: 'tc2', input: '10\n0', expectedOutput: 'Cannot divide by zero', isHidden: true },
    ],
    explanation: 'Dividing by zero raises ZeroDivisionError. Handle it with try/except or an explicit check.',
    solutionCode: `a = int(input())\nb = int(input())\ntry:\n    print(a / b)\nexcept ZeroDivisionError:\n    print("Cannot divide by zero")`,
  },
  {
    id: 'dbg-06',
    title: 'Function Missing Return',
    topic: 'functions',
    difficulty: 'beginner',
    errorType: 'logical',
    description: 'Fix square(n) so it returns the square of n.',
    buggyCode: `def square(n):
    res = n * n

x = int(input())
print(square(x))`,
    hints: ['What does a function return if there is no return statement?', 'Add return res at the end of square().'],
    testCases: [
      { id: 'tc1', input: '6', expectedOutput: '36' },
      { id: 'tc2', input: '-4', expectedOutput: '16', isHidden: true },
    ],
    explanation: 'Functions without a return statement implicitly return None.',
    solutionCode: `def square(n):\n    return n * n\n\nx = int(input())\nprint(square(x))`,
  },
  {
    id: 'dbg-07',
    title: 'Assignment vs Equality',
    topic: 'operators',
    difficulty: 'beginner',
    errorType: 'syntax',
    description: 'Check if input number equals 10 and print "Ten" or "Other".',
    buggyCode: `x = int(input())
if x = 10:
    print("Ten")
else:
    print("Other")`,
    hints: ['= is assignment, not comparison.', 'Use == for equality comparison.'],
    testCases: [
      { id: 'tc1', input: '10', expectedOutput: 'Ten' },
      { id: 'tc2', input: '5', expectedOutput: 'Other', isHidden: true },
    ],
    explanation: 'In Python, = assigns a value whereas == compares two values for equality.',
    solutionCode: `x = int(input())\nif x == 10:\n    print("Ten")\nelse:\n    print("Other")`,
  },
  {
    id: 'dbg-08',
    title: 'List Index Out of Range',
    topic: 'lists-tuples',
    difficulty: 'beginner',
    errorType: 'runtime',
    description: 'Print the last element of the space-separated list of words.',
    buggyCode: `words = input().split()
print(words[len(words)])`,
    hints: ['List indices are 0-based.', 'The last valid index is len(words) - 1 or -1.'],
    testCases: [
      { id: 'tc1', input: 'alpha beta gamma', expectedOutput: 'gamma' },
      { id: 'tc2', input: 'solo', expectedOutput: 'solo', isHidden: true },
    ],
    explanation: 'For a list of length N, valid indices are 0 to N-1. Accessing index N raises IndexError.',
    solutionCode: `words = input().split()\nprint(words[-1])`,
  },
  {
    id: 'dbg-09',
    title: 'Immutable String Assignment',
    topic: 'strings',
    difficulty: 'intermediate',
    errorType: 'runtime',
    description: 'Replace the first character of the input string with "X" and print it.',
    buggyCode: `s = input()
s[0] = "X"
print(s)`,
    hints: ['Strings are immutable in Python.', 'Build a new string using slicing: "X" + s[1:].'],
    testCases: [
      { id: 'tc1', input: 'hello', expectedOutput: 'Xello' },
      { id: 'tc2', input: 'a', expectedOutput: 'X', isHidden: true },
    ],
    explanation: 'Strings cannot be modified in place. Use slicing and concatenation to create a new string.',
    solutionCode: `s = input()\nprint("X" + s[1:])`,
  },
  {
    id: 'dbg-10',
    title: 'Dictionary KeyError',
    topic: 'sets-dicts',
    difficulty: 'beginner',
    errorType: 'runtime',
    description: 'Look up the grade for a student name, printing "Not Found" if missing.',
    buggyCode: `grades = {"Alice": "A", "Bob": "B"}
name = input()
print(grades[name])`,
    hints: ['Direct indexing grades[name] raises KeyError if name is absent.', 'Use grades.get(name, "Not Found").'],
    testCases: [
      { id: 'tc1', input: 'Alice', expectedOutput: 'A' },
      { id: 'tc2', input: 'Charlie', expectedOutput: 'Not Found', isHidden: true },
    ],
    explanation: 'dict.get(key, default) safely returns a fallback value instead of raising KeyError.',
    solutionCode: `grades = {"Alice": "A", "Bob": "B"}\nname = input()\nprint(grades.get(name, "Not Found"))`,
  },
  {
    id: 'dbg-11',
    title: 'Mutable Default Argument Bug',
    topic: 'functions',
    difficulty: 'intermediate',
    errorType: 'logical',
    description: 'Fix add_tag so each call with only a tag starts with a fresh list.',
    buggyCode: `def add_tag(tag, tags=[]):
    tags.append(tag)
    return tags

print(add_tag("py"))
print(add_tag("lab"))`,
    hints: ['Default list [] is shared across calls.', 'Use tags=None and initialize tags = [] inside the function.'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: "['py']\n['lab']" },
    ],
    explanation: 'Never use a mutable object as a default parameter; use None and create a new list inside.',
    solutionCode: `def add_tag(tag, tags=None):\n    if tags is None:\n        tags = []\n    tags.append(tag)\n    return tags\n\nprint(add_tag("py"))\nprint(add_tag("lab"))`,
  },
  {
    id: 'dbg-12',
    title: 'Modifying List While Iterating',
    topic: 'lists-tuples',
    difficulty: 'intermediate',
    errorType: 'logical',
    description: 'Remove all even numbers from the list and print the remaining odd numbers.',
    buggyCode: `nums = [2, 4, 5, 6, 7]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)
print(nums)`,
    hints: ['Removing items from a list while iterating over it skips elements.', 'Use a list comprehension: [n for n in nums if n % 2 != 0].'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: '[5, 7]' },
    ],
    explanation: 'Mutating a list during iteration shifts indices. Filtering with a comprehension is safe and clean.',
    solutionCode: `nums = [2, 4, 5, 6, 7]\nnums = [n for n in nums if n % 2 != 0]\nprint(nums)`,
  },
  {
    id: 'dbg-13',
    title: 'Missing self in Class Method',
    topic: 'oop',
    difficulty: 'beginner',
    errorType: 'runtime',
    description: 'Fix the Dog class so bark() prints "<name> says woof".',
    buggyCode: `class Dog:
    def __init__(self, name):
        self.name = name

    def bark():
        print(f"{self.name} says woof")

d = Dog("Rex")
d.bark()`,
    hints: ['Instance methods must accept self as their first parameter.', 'Add self to def bark(self):.'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: 'Rex says woof' },
    ],
    explanation: 'Python passes the instance as the first argument (self) to every instance method.',
    solutionCode: `class Dog:\n    def __init__(self, name):\n        self.name = name\n    def bark(self):\n        print(f"{self.name} says woof")\n\nd = Dog("Rex")\nd.bark()`,
  },
  {
    id: 'dbg-14',
    title: 'Integer vs Float Division',
    topic: 'operators',
    difficulty: 'beginner',
    errorType: 'logical',
    description: 'Print the exact average of 3 integers rounded to 2 decimal places.',
    buggyCode: `a, b, c = 4, 5, 5
avg = (a + b + c) // 3
print(round(avg, 2))`,
    hints: ['// performs floor division, discarding the decimal part.', 'Use / instead of //.'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: '4.67' },
    ],
    explanation: 'Use / for true floating-point division when computing averages.',
    solutionCode: `a, b, c = 4, 5, 5\navg = (a + b + c) / 3\nprint(round(avg, 2))`,
  },
  {
    id: 'dbg-15',
    title: 'Wrong Condition Order',
    topic: 'conditionals',
    difficulty: 'intermediate',
    errorType: 'logical',
    description: 'Print "A" for score >= 90, "B" for >= 80, else "C".',
    buggyCode: `score = int(input())
if score >= 80:
    print("B")
elif score >= 90:
    print("A")
else:
    print("C")`,
    hints: ['If score is 95, score >= 80 is True first!', 'Check >= 90 before >= 80.'],
    testCases: [
      { id: 'tc1', input: '95', expectedOutput: 'A' },
      { id: 'tc2', input: '85', expectedOutput: 'B', isHidden: true },
      { id: 'tc3', input: '70', expectedOutput: 'C', isHidden: true },
    ],
    explanation: 'Order elif conditions from most specific (highest threshold) to least specific.',
    solutionCode: `score = int(input())\nif score >= 90:\n    print("A")\nelif score >= 80:\n    print("B")\nelse:\n    print("C")`,
  },
  {
    id: 'dbg-16',
    title: 'Global Variable UnboundLocalError',
    topic: 'functions',
    difficulty: 'intermediate',
    errorType: 'runtime',
    description: 'Increment the counter twice and print its value (2).',
    buggyCode: `count = 0
def inc():
    count += 1

inc()
inc()
print(count)`,
    hints: ['Assigning to count inside inc() makes Python treat it as local.', 'Declare global count inside inc().'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: '2' },
    ],
    explanation: 'Use global count to modify a module-level variable inside a function.',
    solutionCode: `count = 0\ndef inc():\n    global count\n    count += 1\n\ninc()\ninc()\nprint(count)`,
  },
  {
    id: 'dbg-17',
    title: 'Tuple Unpacking Mismatch',
    topic: 'lists-tuples',
    difficulty: 'beginner',
    errorType: 'runtime',
    description: 'Unpack the 3-element tuple and print the sum.',
    buggyCode: `data = (10, 20, 30)
a, b = data
print(a + b)`,
    hints: ['data has 3 elements, but only 2 variables are provided.', 'Unpack into a, b, c and print a + b + c.'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: '60' },
    ],
    explanation: 'Tuple unpacking requires the number of target variables to match the tuple length (unless using *).',
    solutionCode: `data = (10, 20, 30)\na, b, c = data\nprint(a + b + c)`,
  },
  {
    id: 'dbg-18',
    title: 'IndentationError in Loop',
    topic: 'intro',
    difficulty: 'beginner',
    errorType: 'syntax',
    description: 'Print each number from 0 to 2.',
    buggyCode: `for i in range(3):
print(i)`,
    hints: ['The body of a for loop must be indented.', 'Indent print(i) by 4 spaces.'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: '0\n1\n2' },
    ],
    explanation: 'Python uses indentation to define code blocks.',
    solutionCode: `for i in range(3):\n    print(i)`,
  },
  {
    id: 'dbg-19',
    title: 'Wrong Logical Operator',
    topic: 'conditionals',
    difficulty: 'beginner',
    errorType: 'logical',
    description: 'Print "Valid" if x is between 1 and 10 inclusive, else "Invalid".',
    buggyCode: `x = int(input())
if x >= 1 or x <= 10:
    print("Valid")
else:
    print("Invalid")`,
    hints: ['Every number is either >= 1 or <= 10!', 'Use "and" instead of "or".'],
    testCases: [
      { id: 'tc1', input: '5', expectedOutput: 'Valid' },
      { id: 'tc2', input: '15', expectedOutput: 'Invalid', isHidden: true },
    ],
    explanation: 'Range checks require "and" (both bounds must hold).',
    solutionCode: `x = int(input())\nif 1 <= x <= 10:\n    print("Valid")\nelse:\n    print("Invalid")`,
  },
  {
    id: 'dbg-20',
    title: 'Set Literal vs Empty Dict',
    topic: 'sets-dicts',
    difficulty: 'intermediate',
    errorType: 'runtime',
    description: 'Create an empty set, add 1 and 2, and print its length.',
    buggyCode: `s = {}
s.add(1)
s.add(2)
print(len(s))`,
    hints: ['{} creates an empty dictionary, not an empty set.', 'Use set() to create an empty set.'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: '2' },
    ],
    explanation: '{} is an empty dict in Python; an empty set must be created with set().',
    solutionCode: `s = set()\ns.add(1)\ns.add(2)\nprint(len(s))`,
  },
  {
    id: 'dbg-21',
    title: 'Recursion Missing Base Case',
    topic: 'functions',
    difficulty: 'intermediate',
    errorType: 'runtime',
    description: 'Compute factorial(n) recursively.',
    buggyCode: `def factorial(n):
    return n * factorial(n - 1)

print(factorial(5))`,
    hints: ['Without a base case, recursion continues until RecursionError.', 'Return 1 when n <= 1.'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: '120' },
    ],
    explanation: 'Every recursive function needs a base case to terminate.',
    solutionCode: `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint(factorial(5))`,
  },
  {
    id: 'dbg-22',
    title: 'String Split Separator',
    topic: 'strings',
    difficulty: 'beginner',
    errorType: 'logical',
    description: 'Count how many comma-separated items are in the input.',
    buggyCode: `line = input()
items = line.split()
print(len(items))`,
    hints: ['split() without arguments splits on whitespace, not commas.', 'Use line.split(",").'],
    testCases: [
      { id: 'tc1', input: 'a,b,c,d', expectedOutput: '4' },
      { id: 'tc2', input: 'x,y', expectedOutput: '2', isHidden: true },
    ],
    explanation: 'Pass "," to split(",") when parsing comma-separated values.',
    solutionCode: `line = input()\nitems = line.split(",")\nprint(len(items))`,
  },
  {
    id: 'dbg-23',
    title: 'Shallow Copy Aliasing',
    topic: 'lists-tuples',
    difficulty: 'intermediate',
    errorType: 'logical',
    description: 'Copy original list, append 4 to the copy, and print original (should remain [1, 2, 3]).',
    buggyCode: `orig = [1, 2, 3]
copy = orig
copy.append(4)
print(orig)`,
    hints: ['copy = orig only creates another reference to the same list.', 'Use orig.copy() or orig[:].'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: '[1, 2, 3]' },
    ],
    explanation: 'Use .copy() or slicing [:] to create an independent list copy.',
    solutionCode: `orig = [1, 2, 3]\ncopy = orig.copy()\ncopy.append(4)\nprint(orig)`,
  },
  {
    id: 'dbg-24',
    title: 'Catching Wrong Exception',
    topic: 'exceptions',
    difficulty: 'intermediate',
    errorType: 'runtime',
    description: 'Handle non-numeric input by printing "Invalid number".',
    buggyCode: `try:
    x = int(input())
    print(x * 2)
except TypeError:
    print("Invalid number")`,
    hints: ['int("abc") raises ValueError, not TypeError.', 'Change TypeError to ValueError.'],
    testCases: [
      { id: 'tc1', input: 'abc', expectedOutput: 'Invalid number' },
      { id: 'tc2', input: '7', expectedOutput: '14', isHidden: true },
    ],
    explanation: 'int() raises ValueError when given a string that cannot be parsed as an integer.',
    solutionCode: `try:\n    x = int(input())\n    print(x * 2)\nexcept ValueError:\n    print("Invalid number")`,
  },
  {
    id: 'dbg-25',
    title: 'super().__init__ Missing',
    topic: 'oop',
    difficulty: 'advanced',
    errorType: 'runtime',
    description: 'Fix Student so it inherits name from Person and prints "Mia: CS".',
    buggyCode: `class Person:
    def __init__(self, name):
        self.name = name

class Student(Person):
    def __init__(self, name, major):
        self.major = major

s = Student("Mia", "CS")
print(f"{s.name}: {s.major}")`,
    hints: ['Student.__init__ overrides Person.__init__ without calling it.', 'Call super().__init__(name) inside Student.__init__.'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: 'Mia: CS' },
    ],
    explanation: 'Call super().__init__(name) so the parent class initializes self.name.',
    solutionCode: `class Person:\n    def __init__(self, name):\n        self.name = name\n\nclass Student(Person):\n    def __init__(self, name, major):\n        super().__init__(name)\n        self.major = major\n\ns = Student("Mia", "CS")\nprint(f"{s.name}: {s.major}")`,
  },
  {
    id: 'dbg-26',
    title: 'In-Memory File Cursor Reset',
    topic: 'files',
    difficulty: 'intermediate',
    errorType: 'logical',
    description: 'Write "hello" to StringIO, then read and print it.',
    buggyCode: `import io
f = io.StringIO()
f.write("hello")
print(f.read())`,
    hints: ['After writing, the stream cursor is at the end of the file.', 'Call f.seek(0) before f.read().'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: 'hello' },
    ],
    explanation: 'seek(0) rewinds the file cursor to the beginning before reading.',
    solutionCode: `import io\nf = io.StringIO()\nf.write("hello")\nf.seek(0)\nprint(f.read())`,
  },
  {
    id: 'dbg-27',
    title: 'Boolean Precedence Trap',
    topic: 'operators',
    difficulty: 'intermediate',
    errorType: 'logical',
    description: 'Print "Admin" if role is "admin" or "root", else "User".',
    buggyCode: `role = input()
if role == "admin" or "root":
    print("Admin")
else:
    print("User")`,
    hints: ['"root" is a non-empty string, which is always truthy!', 'Write: if role == "admin" or role == "root":'],
    testCases: [
      { id: 'tc1', input: 'guest', expectedOutput: 'User' },
      { id: 'tc2', input: 'root', expectedOutput: 'Admin', isHidden: true },
    ],
    explanation: 'Compare role explicitly on both sides of "or", or use role in ("admin", "root").',
    solutionCode: `role = input()\nif role in ("admin", "root"):\n    print("Admin")\nelse:\n    print("User")`,
  },
  {
    id: 'dbg-28',
    title: 'Finding Maximum in Negative List',
    topic: 'loops',
    difficulty: 'intermediate',
    errorType: 'logical',
    description: 'Find and print the maximum value in [-10, -3, -25, -7].',
    buggyCode: `nums = [-10, -3, -25, -7]
best = 0
for n in nums:
    if n > best:
        best = n
print(best)`,
    hints: ['Initializing best = 0 fails when all numbers are negative.', 'Initialize best = nums[0].'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: '-3' },
    ],
    explanation: 'Initialize tracking variables to the first element of the collection rather than 0.',
    solutionCode: `nums = [-10, -3, -25, -7]\nbest = nums[0]\nfor n in nums:\n    if n > best:\n        best = n\nprint(best)`,
  },
  {
    id: 'dbg-29',
    title: 'sort() Returns None',
    topic: 'lists-tuples',
    difficulty: 'beginner',
    errorType: 'logical',
    description: 'Sort the list [3, 1, 2] and print [1, 2, 3].',
    buggyCode: `nums = [3, 1, 2]
sorted_nums = nums.sort()
print(sorted_nums)`,
    hints: ['list.sort() sorts in-place and returns None.', 'Use sorted(nums) or print(nums) after nums.sort().'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: '[1, 2, 3]' },
    ],
    explanation: 'list.sort() mutates the list and returns None; sorted(list) returns a new sorted list.',
    solutionCode: `nums = [3, 1, 2]\nprint(sorted(nums))`,
  },
  {
    id: 'dbg-30',
    title: 'f-string Quote Collision',
    topic: 'strings',
    difficulty: 'beginner',
    errorType: 'syntax',
    description: 'Print the value of key "name" from user dictionary.',
    buggyCode: `user = {"name": "Liam"}
print(f"Hello {user["name"]}")`,
    hints: ['Using double quotes inside a double-quoted f-string can break older/strict parsers.', 'Use single quotes inside: user[\'name\'].'],
    testCases: [
      { id: 'tc1', input: '', expectedOutput: 'Hello Liam' },
    ],
    explanation: 'Use distinct quote types (e.g., single quotes inside double quotes) for dictionary keys in f-strings.',
    solutionCode: `user = {"name": "Liam"}\nprint(f"Hello {user['name']}")`,
  },
];
