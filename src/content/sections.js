// All cheatsheet content, in sidebar order.
//
// Each section:
//   id, num, label, group, icon   sidebar tab (icon = one SVG path in a 24×24 box)
//   title, lead                   the section heading and the one-line description
//   ref                           quick-reference rows: [syntax, what it does]
//   examples                      { title, code, out?, note?, check? }
//                                   out   = exactly what the code prints (checked by
//                                           `npm run check:snippets`, unless check: false)
//                                   note  = one short line under the example
//   traps                         common mistakes, one sentence each (`code` in backticks)
//
// Sections 01–12 and 15 follow the XE105 course PDFs. 13 (Functions) and
// 14 (File I/O) were added on request and cover what the Modules workbook assumes.

export const SECTION_GROUPS = [
  { id: 'basics', title: '1: Basics' },
  { id: 'data', title: '2: Text & collections' },
  { id: 'programs', title: '3: Writing programs' },
  { id: 'run', title: '4: Run code' },
];

export const SECTIONS = [
  // ---------------------------------------------------------------- 01
  {
    id: 'variables',
    num: '01',
    label: 'Variables & print',
    group: 'basics',
    icon: 'M4 7h16M4 12h10M4 17h6',
    title: 'Variables & print()',
    lead: 'A variable is a name for a value. `=` stores the value on the right under the name on the left.',
    ref: [
      ['x = 5', 'Store 5 under the name x'],
      ['x = x + 1', 'Read x, add 1, store the result back in x'],
      ['x += 1', 'Short for x = x + 1 (also -=, *=, /=)'],
      ['a, b = 1, 2', 'Assign two names at once'],
      ['print(x)', 'Show a value on the screen'],
      ['print(a, b)', 'Several values, separated by a space'],
      ["print(a, b, sep='-')", 'Choose the separator'],
      ["print('Hi', end='')", 'No new line at the end'],
      ["f'{name} is {age}'", 'f-string: put values inside text'],
    ],
    examples: [
      {
        title: 'Create, read and change a variable',
        code: `score = 10
print(score)
score = score + 5
print(score)`,
        out: `10
15`,
      },
      {
        title: 'Reassigning replaces the old value',
        code: `x = 3
y = x
x = 7
print(x, y)`,
        out: `7 3`,
        note: 'y kept the value x had when y was made.',
      },
      {
        title: 'print() with several values',
        code: `name = 'Ada'
age = 36
print('Name:', name, 'Age:', age)
print(name, age, sep=' | ')`,
        out: `Name: Ada Age: 36
Ada | 36`,
      },
      {
        title: 'f-strings',
        code: `item = 'coffee'
price = 4.5
print(f'One {item} costs \${price}')
print(f'Two cost \${price * 2}')`,
        out: `One coffee costs $4.5
Two cost $9.0`,
      },
    ],
    traps: [
      'Names are case-sensitive: `Score` and `score` are two different variables.',
      'A name can use letters, digits and `_`, but can’t start with a digit or contain spaces (`2nd_place` and `my score` are errors).',
      '`=` stores a value. To compare two values, use `==`.',
    ],
  },

  // ---------------------------------------------------------------- 02
  {
    id: 'types',
    num: '02',
    label: 'Data types & type()',
    group: 'basics',
    icon: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
    title: 'Data types & type()',
    lead: 'Every value has a type. You can tell a literal’s type from how it’s written.',
    ref: [
      ['42', 'int: a whole number'],
      ['3.14', 'float: a number with a decimal point'],
      ["'hi' or \"hi\"", 'str: text in quotes'],
      ['True / False', 'bool: yes or no (capital T and F)'],
      ['[1, 2, 3]', 'list: ordered items in square brackets'],
      ["{'a': 1}", 'dict: key: value pairs in curly braces'],
      ['type(x)', 'Which type a value is'],
    ],
    examples: [
      {
        title: 'type() of each basic type',
        code: `print(type(42))
print(type(3.14))
print(type('42'))
print(type(True))
print(type([1, 2]))
print(type({'a': 1}))`,
        out: `<class 'int'>
<class 'float'>
<class 'str'>
<class 'bool'>
<class 'list'>
<class 'dict'>`,
      },
      {
        title: 'How it’s written decides the type',
        code: `print(type(5))
print(type(5.0))
print(type('5'))
print(type(5 / 1))`,
        out: `<class 'int'>
<class 'float'>
<class 'str'>
<class 'float'>`,
        note: '`/` always gives a float, even when it divides evenly.',
      },
      {
        title: 'A variable takes the type of its value',
        code: `x = 10
print(type(x))
x = 'ten'
print(type(x))`,
        out: `<class 'int'>
<class 'str'>`,
      },
    ],
    traps: [
      '`True` is a bool, but `\'True\'` in quotes is a str. They print the same, so check with `type()`.',
      '`true` (lower case) is not a value: Python reads it as a variable name and gives a NameError.',
    ],
  },

  // ---------------------------------------------------------------- 03
  {
    id: 'numbers',
    num: '03',
    label: 'Numbers & arithmetic',
    group: 'basics',
    icon: 'M12 5v14M5 12h14',
    title: 'Numbers & Arithmetic',
    lead: 'Python follows the usual order of operations: brackets, then **, then * / // %, then + and -.',
    ref: [
      ['7 + 2', 'Add → 9'],
      ['7 - 2', 'Subtract → 5'],
      ['7 * 2', 'Multiply → 14'],
      ['7 / 2', 'Divide, always a float → 3.5'],
      ['7 // 2', 'Whole-number division → 3'],
      ['7 % 2', 'Remainder (modulo) → 1'],
      ['7 ** 2', 'Power → 49'],
      ['abs(-4)', 'Distance from 0 → 4'],
      ['round(3.567, 2)', 'Round to 2 places → 3.57'],
    ],
    examples: [
      {
        title: 'The seven operators',
        code: `a = 17
b = 5
print(a + b, a - b, a * b)
print(a / b)
print(a // b, a % b)
print(a ** 2)`,
        out: `22 12 85
3.4
3 2
289`,
      },
      {
        title: 'Order of operations',
        code: `print(2 + 3 * 4)
print((2 + 3) * 4)
print(10 - 4 / 2)
print(2 ** 3 ** 2)`,
        out: `14
20
8.0
512`,
        note: '`**` groups right to left: 2 ** 3 ** 2 is 2 ** 9.',
      },
      {
        title: 'int and float together give a float',
        code: `print(3 + 2)
print(3 + 2.0)
print(10 / 5)`,
        out: `5
5.0
2.0`,
      },
      {
        title: 'Even or odd with %',
        code: `n = 14
print(n % 2 == 0)
print(15 % 2 == 0)`,
        out: `True
False`,
      },
      {
        title: 'Python ints never overflow',
        code: `print(2 ** 100)`,
        out: `1267650600228229401496703205376`,
      },
    ],
    traps: [
      '`-2 ** 2` is `-4`, because `**` happens before the minus. Write `(-2) ** 2` for 4.',
      'Floats aren’t exact: `0.1 + 0.2` prints `0.30000000000000004`. Use `round()` when you show money.',
    ],
  },

  // ---------------------------------------------------------------- 04
  {
    id: 'comparisons',
    num: '04',
    label: 'Comparisons & booleans',
    group: 'basics',
    icon: 'M5 9h14M5 15h14',
    title: 'Comparisons & Booleans',
    lead: 'A comparison asks a yes-or-no question and gives back a bool: True or False.',
    ref: [
      ['a == b', 'Equal to'],
      ['a != b', 'Not equal to'],
      ['a < b   a > b', 'Less than, greater than'],
      ['a <= b  a >= b', 'Less or equal, greater or equal'],
      ['x in items', 'True if x is inside items'],
      ['a and b', 'True only if both are True'],
      ['a or b', 'True if at least one is True'],
      ['not a', 'Flips True and False'],
    ],
    examples: [
      {
        title: 'Comparing numbers',
        code: `x = 7
print(x == 7)
print(x != 7)
print(x > 10)
print(x <= 7)`,
        out: `True
False
False
True`,
      },
      {
        title: 'Comparing text',
        code: `print('cat' == 'cat')
print('Cat' == 'cat')
print('apple' < 'banana')
print('a' in 'cat')`,
        out: `True
False
True
True`,
        note: 'Text compares letter by letter, and capitals come before lower case.',
      },
      {
        title: 'and, or, not',
        code: `age = 20
has_ticket = True
print(age >= 18 and has_ticket)
print(age < 12 or age > 65)
print(not has_ticket)`,
        out: `True
False
False`,
      },
      {
        title: 'Chained comparison',
        code: `temp = 22
print(18 <= temp <= 25)`,
        out: `True`,
      },
    ],
    traps: [
      '`5 == \'5\'` is `False`: a number never equals text, even if they look the same.',
      '`if x = 5:` is a SyntaxError. Comparing needs two equals signs.',
    ],
  },

  // ---------------------------------------------------------------- 05
  {
    id: 'casting',
    num: '05',
    label: 'Casting',
    group: 'basics',
    icon: 'M4 8h14l-3-3M20 16H6l3 3',
    title: 'Casting',
    lead: 'Casting turns a value into another type: int(), float(), str() and bool().',
    ref: [
      ["int('42')", 'Text to whole number → 42'],
      ['int(3.9)', 'Float to int cuts off the decimals → 3'],
      ["float('2.5')", 'Text to float → 2.5'],
      ['str(42)', "Number to text → '42'"],
      ['bool(0)', 'False for 0, empty text, empty list; True otherwise'],
      ["list('abc')", "Text to a list of letters → ['a', 'b', 'c']"],
    ],
    examples: [
      {
        title: '+ depends on the types',
        code: `print('5' + '5')
print(5 + 5)
print(int('5') + int('5'))
print('5' + str(5))`,
        out: `55
10
10
55`,
      },
      {
        title: 'Joining a number into text',
        code: `age = 30
print('I am ' + str(age) + ' years old')`,
        out: `I am 30 years old`,
        note: "Without str() this is a TypeError: can only concatenate str (not \"int\") to str.",
      },
      {
        title: 'int() cuts, round() rounds',
        code: `print(int(7.9))
print(round(7.9))
print(int(-7.9))`,
        out: `7
8
-7`,
      },
      {
        title: 'Truthy and falsy',
        code: `print(bool(0), bool(1))
print(bool(''), bool('hi'))
print(bool([]), bool([0]))`,
        out: `False True
False True
False True`,
      },
      {
        title: 'input() always gives text',
        code: `text = '12'   # pretend this came from input()
print(text * 2)
print(int(text) * 2)`,
        out: `1212
24`,
      },
    ],
    traps: [
      "`int('3.5')` is a ValueError. Go through float first: `int(float('3.5'))`.",
      "`'True'` and `True` print the same. `bool('False')` is `True`, because the text isn’t empty.",
    ],
  },

  // ---------------------------------------------------------------- 06
  {
    id: 'strings',
    num: '06',
    label: 'Strings',
    group: 'basics',
    icon: 'M7 7h3v4H7zM14 7h3v4h-3zM10 11c0 3-1 5-3 6M17 11c0 3-1 5-3 6',
    title: 'Strings',
    lead: 'A string is text in single or double quotes. Strings never change: every edit makes a new string.',
    ref: [
      ["'it' or \"it's\"", 'Single or double quotes, whichever avoids a clash'],
      ["'''...'''", 'Triple quotes for text over several lines'],
      ["'a' + 'b'", "Join → 'ab'"],
      ["'ab' * 3", "Repeat → 'ababab'"],
      ['len(s)', 'Number of characters'],
      ["'x' in s", 'True if s contains x'],
      ["'\\n'  '\\t'", 'New line, tab'],
    ],
    examples: [
      {
        title: 'Joining and repeating',
        code: `first = 'Grace'
last = 'Hopper'
print(first + ' ' + last)
print('-' * 12)
print(len(first))`,
        out: `Grace Hopper
------------
5`,
      },
      {
        title: 'in checks for a piece of text',
        code: `email = 'ada@example.com'
print('@' in email)
print('gmail' in email)`,
        out: `True
False`,
      },
      {
        title: 'Escape characters',
        code: `print('Line 1\\nLine 2')
print('Name:\\tAda')
print('It\\'s fine')`,
        out: `Line 1
Line 2
Name:\tAda
It's fine`,
      },
      {
        title: 'Strings never change',
        code: `word = 'hello'
word.upper()
print(word)
word = word.upper()
print(word)`,
        out: `hello
HELLO`,
        note: 'A method gives back a new string. Store it if you want to keep it.',
      },
    ],
    traps: [
      "`word[0] = 'J'` is a TypeError: you can’t change one letter. Build a new string instead: `'J' + word[1:]`.",
      "`'Total: ' + 5` is a TypeError. Use `str(5)` or an f-string.",
    ],
  },

  // ---------------------------------------------------------------- 07
  {
    id: 'slicing',
    num: '07',
    label: 'Indexing & slicing',
    group: 'basics',
    icon: 'M6 4v16M18 4v16M6 12h12',
    title: 'Indexing & Slicing',
    lead: 'Positions start at 0. Negative positions count back from the end. A slice [start:stop] stops before stop.',
    ref: [
      ['s[0]', 'First item'],
      ['s[-1]', 'Last item'],
      ['s[2:5]', 'Items 2, 3 and 4 (not 5)'],
      ['s[:3]', 'From the start up to 3'],
      ['s[3:]', 'From 3 to the end'],
      ['s[-3:]', 'The last three'],
      ['s[::2]', 'Every second item'],
      ['s[::-1]', 'Reversed'],
      ['lst[2][0]', 'Index inside an index: first item of item 2'],
    ],
    examples: [
      {
        title: 'Positive and negative indexes',
        code: `word = 'PYTHON'
#       012345
#      -654321
print(word[0], word[5])
print(word[-1], word[-6])`,
        out: `P N
N P`,
      },
      {
        title: 'Slices',
        code: `word = 'PYTHON'
print(word[1:4])
print(word[:2])
print(word[2:])
print(word[-3:])
print(word[::-1])`,
        out: `YTH
PY
THON
HON
NOHTYP`,
      },
      {
        title: 'Slicing a list',
        code: `nums = [10, 20, 30, 40, 50]
print(nums[1:3])
print(nums[-2:])
print(nums[::2])`,
        out: `[20, 30]
[40, 50]
[10, 30, 50]`,
      },
      {
        title: 'An index inside an index',
        code: `pets = ['cat', 'dog', 'fish']
print(pets[2])
print(pets[2][0])
print(pets[-1][-1])`,
        out: `fish
f
h`,
      },
    ],
    traps: [
      "An index past the end is an IndexError: `'abc'[3]`. A slice past the end is fine: `'abc'[1:99]` gives `'bc'`.",
      'The item at the stop position is never included: `s[0:3]` has three items, positions 0, 1 and 2.',
    ],
  },

  // ---------------------------------------------------------------- 08
  {
    id: 'string-methods',
    num: '08',
    label: 'String methods',
    group: 'data',
    icon: 'M4 20 9 4l5 16M6 14h6M15 20v-6a3 3 0 0 1 6 0v6M15 17h6',
    title: 'String Methods',
    lead: 'A method is a function that belongs to a value: value.method(). String methods give back a new value.',
    ref: [
      ['s.upper()  s.lower()', 'All capitals, all lower case'],
      ['s.title()', 'Capital At The Start Of Each Word'],
      ['s.strip()', 'Remove spaces at both ends'],
      ["s.replace('a', 'b')", 'Swap every a for b'],
      ["s.split(',')", 'Cut into a list at each comma (no argument = at spaces)'],
      ["', '.join(lst)", 'Glue a list of strings together'],
      ["s.find('x')", 'Position of the first x, or -1 if none'],
      ["s.count('x')", 'How many times x appears'],
      ["s.startswith('x')", 'True / False (also endswith)'],
      ['s.isalpha()  s.isdigit()', 'Only letters? Only digits?'],
      ['s.isupper()  s.islower()', 'All capitals? All lower case?'],
    ],
    examples: [
      {
        title: 'Changing case',
        code: `s = 'hello World'
print(s.upper())
print(s.lower())
print(s.title())`,
        out: `HELLO WORLD
hello world
Hello World`,
      },
      {
        title: 'find, count and replace',
        code: `s = 'banana'
print(s.find('n'))
print(s.find('z'))
print(s.count('a'))
print(s.replace('a', 'o'))`,
        out: `2
-1
3
bonono`,
      },
      {
        title: 'split and join',
        code: `line = 'red,green,blue'
colours = line.split(',')
print(colours)
print(' / '.join(colours))
print('one two  three'.split())`,
        out: `['red', 'green', 'blue']
red / green / blue
['one', 'two', 'three']`,
      },
      {
        title: 'Checking text',
        code: `print('Python'.isalpha())
print('Python3'.isalpha())
print('2024'.isdigit())
print('report.pdf'.endswith('.pdf'))
print('ABC'.isupper())`,
        out: `True
False
True
True
True`,
      },
      {
        title: 'Cleaning up input',
        code: `raw = '   Yes  '
answer = raw.strip().lower()
print(answer == 'yes')`,
        out: `True`,
      },
    ],
    traps: [
      '`s.upper()` doesn’t change s. Write `s = s.upper()` to keep the result.',
      '`find()` gives -1 when there’s no match, and -1 is a valid index (the last letter). Check for -1 before you use it.',
    ],
  },

  // ---------------------------------------------------------------- 09
  {
    id: 'lists',
    num: '09',
    label: 'Lists & list methods',
    group: 'data',
    icon: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    title: 'Lists & List Methods',
    lead: 'A list holds items in order, in square brackets. Unlike strings, lists change in place.',
    ref: [
      ['lst = [3, 1, 2]', 'Make a list'],
      ['lst[0] = 9', 'Replace an item'],
      ['lst.append(x)', 'Add x to the end'],
      ['lst.insert(i, x)', 'Put x at position i'],
      ['lst.remove(x)', 'Remove the first x'],
      ['lst.pop()', 'Remove and give back the last item (or pop(i))'],
      ['lst.sort()', 'Sort in place (reverse=True for high to low)'],
      ['lst.reverse()', 'Reverse in place'],
      ['lst.index(x)', 'Position of x'],
      ['lst.count(x)', 'How many x'],
      ['sorted(lst)', 'A new sorted list, the original stays'],
      ['len  max  min  sum', 'Size, largest, smallest, total'],
    ],
    examples: [
      {
        title: 'Adding items',
        code: `fruits = ['apple', 'banana']
fruits.append('cherry')
fruits.insert(0, 'kiwi')
print(fruits)
print(len(fruits))`,
        out: `['kiwi', 'apple', 'banana', 'cherry']
4`,
      },
      {
        title: 'Removing items',
        code: `nums = [5, 3, 8, 3]
nums.remove(3)
print(nums)
last = nums.pop()
print(last, nums)`,
        out: `[5, 8, 3]
3 [5, 8]`,
      },
      {
        title: 'Sorting',
        code: `nums = [4, 1, 3]
nums.sort()
print(nums)
nums.sort(reverse=True)
print(nums)
print(sorted([9, 7, 8]))`,
        out: `[1, 3, 4]
[4, 3, 1]
[7, 8, 9]`,
      },
      {
        title: 'The None trap',
        code: `nums = [3, 1, 2]
print(nums.sort())
print(nums)`,
        out: `None
[1, 2, 3]`,
        note: 'sort(), append() and reverse() change the list and give back None.',
      },
      {
        title: 'Numbers in a list',
        code: `marks = [72, 95, 58, 81]
print(max(marks), min(marks))
print(sum(marks) / len(marks))
print(95 in marks)`,
        out: `95 58
76.5
True`,
      },
    ],
    traps: [
      '`lst = lst.append(4)` sets lst to None. Just write `lst.append(4)`.',
      '`b = a` doesn’t copy a list: both names point to the same list. Use `b = a.copy()`.',
    ],
  },

  // ---------------------------------------------------------------- 10
  {
    id: 'dicts',
    num: '10',
    label: 'Dictionaries',
    group: 'data',
    icon: 'M4 5h16v14H4zM9 5v14M4 10h16M4 15h16',
    title: 'Dictionaries',
    lead: 'A dict maps keys to values, like a word to its meaning. Keys are unique; you look things up by key, not position.',
    ref: [
      ["d = {'a': 1, 'b': 2}", 'Make a dict'],
      ["d['a']", 'Value for key a (KeyError if missing)'],
      ["d.get('z', 0)", 'Value for z, or 0 if missing'],
      ["d['c'] = 3", 'Add a key or change its value'],
      ["del d['a']", 'Remove a key'],
      ["'a' in d", 'True if a is a key'],
      ['d.keys()  d.values()', 'All keys, all values'],
      ['d.items()', 'All (key, value) pairs'],
    ],
    examples: [
      {
        title: 'Look up, add and change',
        code: `ages = {'Ana': 31, 'Ben': 25}
print(ages['Ana'])
ages['Cy'] = 40
ages['Ben'] = 26
print(ages)`,
        out: `31
{'Ana': 31, 'Ben': 26, 'Cy': 40}`,
      },
      {
        title: 'Keys and values',
        code: `stock = {'apples': 5, 'pears': 0}
print(list(stock.keys()))
print(list(stock.values()))
print('pears' in stock)
print(stock.get('plums', 'none left'))`,
        out: `['apples', 'pears']
[5, 0]
True
none left`,
      },
      {
        title: 'Looping over a dict',
        code: `prices = {'tea': 3, 'cake': 5}
for item, price in prices.items():
    print(item, 'costs', price)`,
        out: `tea costs 3
cake costs 5`,
      },
      {
        title: 'Counting with a dict',
        code: `counts = {}
for letter in 'banana':
    counts[letter] = counts.get(letter, 0) + 1
print(counts)`,
        out: `{'b': 1, 'a': 3, 'n': 2}`,
      },
    ],
    traps: [
      "A repeated key keeps only the last value: `{'a': 1, 'a': 2}` is `{'a': 2}`.",
      "`d[0]` looks for the key 0, not the first item. Dicts have no positions.",
    ],
  },

  // ---------------------------------------------------------------- 11
  {
    id: 'builtins',
    num: '11',
    label: 'Built-in functions',
    group: 'data',
    icon: 'M7 4H5v16h2M17 4h2v16h-2M9 9l6 6M15 9l-6 6',
    title: 'Built-in Functions',
    lead: 'Built-ins work on their own: len(x). Methods belong to a value: x.upper(). Some give back a value, some only print.',
    ref: [
      ['print(x)', 'Show x (gives back None)'],
      ["input('Q? ')", 'Ask the user; always gives back text'],
      ['len(x)', 'Number of items or characters'],
      ['type(x)', 'The type of x'],
      ['int()  float()  str()', 'Casting (see 05)'],
      ['max(a, b)  min(lst)', 'Largest, smallest'],
      ['sum(lst)', 'Total of a list of numbers'],
      ['abs(x)  round(x, n)', 'Positive value, rounding'],
      ['range(a, b, step)', 'Numbers from a up to (not including) b'],
      ["ord('A')", 'Character to its code → 65'],
      ['chr(97)', "Code to its character → 'a'"],
      ['sorted(x)', 'A new sorted list'],
    ],
    examples: [
      {
        title: 'Function vs method',
        code: `name = 'ada'
print(len(name))
print(name.upper())
print(max(4, 9, 2))`,
        out: `3
ADA
9`,
      },
      {
        title: 'Return value vs printed output',
        code: `result = len('hello')
print(result + 1)
nothing = print('hi')
print(nothing)`,
        out: `6
hi
None`,
        note: 'print() shows text but gives back None, so there’s nothing to store.',
      },
      {
        title: 'ord() and chr()',
        code: `print(ord('A'), ord('a'))
print(chr(66), chr(98))
print(chr(ord('c') - 32))`,
        out: `65 97
B b
C`,
        note: 'Lower case = upper case + 32.',
      },
      {
        title: 'range()',
        code: `print(list(range(5)))
print(list(range(2, 6)))
print(list(range(10, 0, -3)))`,
        out: `[0, 1, 2, 3, 4]
[2, 3, 4, 5]
[10, 7, 4, 1]`,
      },
      {
        title: 'input()',
        code: `name = input('Your name? ')
print('Hello,', name)`,
        out: `Your name? Ada
Hello, Ada`,
        stdin: 'Ada',
        check: false,
        note: 'In the playground, type answers for input() in the Input box first.',
      },
    ],
    traps: [
      "`input()` gives text: `input('Age? ') + 1` is a TypeError. Wrap it: `int(input('Age? '))`.",
      'Naming a variable `list`, `str` or `max` hides the built-in. Pick another name.',
    ],
  },

  // ---------------------------------------------------------------- 12
  {
    id: 'loops',
    num: '12',
    label: 'Loops',
    group: 'programs',
    icon: 'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',
    title: 'Loops',
    lead: 'for repeats once per item or number. while repeats as long as a condition is True. The body is indented.',
    ref: [
      ['for i in range(5):', 'i = 0, 1, 2, 3, 4'],
      ['for i in range(1, 11, 2):', 'i = 1, 3, 5, 7, 9'],
      ['for ch in text:', 'Once per character'],
      ['for item in lst:', 'Once per item'],
      ['for i, item in enumerate(lst):', 'Position and item together'],
      ['while x < 10:', 'Repeat while the condition holds'],
      ['break', 'Leave the loop now'],
      ['continue', 'Skip to the next round'],
      ['if / elif / else', 'Choose what to do inside the loop'],
    ],
    examples: [
      {
        title: 'for with range()',
        code: `for i in range(1, 4):
    print('Round', i)`,
        out: `Round 1
Round 2
Round 3`,
      },
      {
        title: 'Accumulator: add as you go',
        code: `total = 0
for n in range(1, 6):
    total = total + n
print(total)`,
        out: `15`,
      },
      {
        title: 'Counting with if inside a loop',
        code: `nums = [4, 7, 10, 13, 16]
evens = 0
for n in nums:
    if n % 2 == 0:
        evens += 1
print(evens, 'even numbers')`,
        out: `3 even numbers`,
      },
      {
        title: 'while',
        code: `n = 1
while n < 50:
    n = n * 3
print(n)`,
        out: `81`,
      },
      {
        title: 'break and continue',
        code: `for n in range(1, 10):
    if n == 3:
        continue
    if n == 6:
        break
    print(n)`,
        out: `1
2
4
5`,
      },
      {
        title: 'Building a list in a loop',
        code: `squares = []
for n in range(1, 6):
    squares.append(n ** 2)
print(squares)`,
        out: `[1, 4, 9, 16, 25]`,
      },
      {
        title: 'Looping over a string',
        code: `total = 0
for ch in 'AB':
    total += ord(ch)
    print(ch, ord(ch))
print(total)`,
        out: `A 65
B 66
131`,
      },
      {
        title: 'if, elif, else',
        code: `for score in [92, 75, 40]:
    if score >= 90:
        print(score, 'A')
    elif score >= 70:
        print(score, 'B')
    else:
        print(score, 'retry')`,
        out: `92 A
75 B
40 retry`,
      },
    ],
    traps: [
      'A while loop whose condition never turns False runs forever. Make sure something in the body changes it. (In the playground, press Stop.)',
      '`range(1, 5)` stops at 4. Add 1 to the stop to include the last number.',
      'Indentation is the block: the lines indented under `for` repeat, the first line back at the left runs once after.',
    ],
  },

  // ---------------------------------------------------------------- 13
  {
    id: 'functions',
    num: '13',
    label: 'Functions',
    group: 'programs',
    icon: 'M9 4H8a3 3 0 0 0-3 3v2a3 3 0 0 1-2 3 3 3 0 0 1 2 3v2a3 3 0 0 0 3 3h1M15 4h1a3 3 0 0 1 3 3v2a3 3 0 0 0 2 3 3 3 0 0 0-2 3v2a3 3 0 0 1-3 3h-1',
    title: 'Functions',
    lead: 'def gives a block of code a name so you can run it again. Parameters take values in; return hands one back.',
    ref: [
      ['def greet():', 'Define a function with no parameters'],
      ['def add(a, b):', 'Two parameters'],
      ["def greet(name='you'):", 'A default value, used when nothing is passed'],
      ['return x', 'Hand x back and leave the function'],
      ['add(2, 3)', 'Call it with arguments'],
      ['add(b=3, a=2)', 'Keyword arguments, any order'],
      ['return a, b', 'Give back two values (a tuple)'],
      ['"""Docstring"""', 'First line inside: says what it does'],
    ],
    examples: [
      {
        title: 'Define, then call',
        code: `def greet(name):
    print('Hello,', name)

greet('Ada')
greet('Linus')`,
        out: `Hello, Ada
Hello, Linus`,
      },
      {
        title: 'return gives a value back',
        code: `def area(width, height):
    return width * height

a = area(3, 4)
print(a)
print(area(2, 5) + 1)`,
        out: `12
11`,
      },
      {
        title: 'return vs print',
        code: `def double_print(n):
    print(n * 2)

def double_return(n):
    return n * 2

x = double_print(5)
y = double_return(5)
print(x, y)`,
        out: `10
None 10`,
        note: 'A function with no return gives back None.',
      },
      {
        title: 'Default values',
        code: `def power(base, exp=2):
    return base ** exp

print(power(5))
print(power(2, 10))
print(power(exp=3, base=2))`,
        out: `25
1024
8`,
      },
      {
        title: 'Returning more than one value',
        code: `def min_max(nums):
    return min(nums), max(nums)

low, high = min_max([4, 9, 1])
print(low, high)`,
        out: `1 9`,
      },
      {
        title: 'Scope: variables inside stay inside',
        code: `count = 0

def add_one():
    count = 1   # a new, local count
    return count

print(add_one())
print(count)`,
        out: `1
0`,
        note: 'Pass values in and return them out, instead of changing outside variables.',
      },
    ],
    traps: [
      'Define a function before the line that calls it, or you get a NameError.',
      '`greet` without brackets doesn’t run it. Call it with `greet()`.',
      'Nothing after `return` runs, so put it last.',
    ],
  },

  // ---------------------------------------------------------------- 14
  {
    id: 'file-io',
    num: '14',
    label: 'File I/O',
    group: 'programs',
    icon: 'M14 3H6v18h12V7l-4-4ZM14 3v4h4M9 13h6M9 17h6',
    title: 'File I/O',
    lead: 'open() connects to a file. Use it in a with block so the file closes itself. The mode says what you’ll do.',
    ref: [
      ["open(path, 'r')", 'Read text (the default mode)'],
      ["open(path, 'w')", 'Write: makes the file, or empties it first'],
      ["open(path, 'a')", 'Append: add to the end'],
      ["open(path, 'rb')", 'Read bytes (images, hashing)'],
      ["with open(p) as f:", 'Open, use, then close automatically'],
      ['f.read()', 'The whole file as one string'],
      ['f.readline()', 'The next line'],
      ['f.readlines()', 'A list of all lines'],
      ['for line in f:', 'One line at a time'],
      ["f.write('text\\n')", 'Write text (add \\n yourself)'],
    ],
    examples: [
      {
        title: 'Write a file',
        code: `with open('notes.txt', 'w') as f:
    f.write('first line\\n')
    f.write('second line\\n')
print('saved')`,
        out: `saved`,
        note: 'Run this one first: the next examples read notes.txt.',
      },
      {
        title: 'Read the whole file',
        code: `with open('notes.txt') as f:
    text = f.read()
print(text)`,
        out: `first line
second line
`,
      },
      {
        title: 'Loop over lines',
        code: `with open('notes.txt') as f:
    for n, line in enumerate(f, start=1):
        print(n, line.strip())`,
        out: `1 first line
2 second line`,
        note: 'Each line ends in \\n. strip() removes it.',
      },
      {
        title: 'Append, then readlines()',
        code: `with open('notes.txt', 'a') as f:
    f.write('third line\\n')

with open('notes.txt') as f:
    lines = f.readlines()
print(len(lines))
print(lines[-1])`,
        out: `3
third line
`,
      },
      {
        title: 'Handle a missing file',
        code: `try:
    with open('missing.txt') as f:
        print(f.read())
except FileNotFoundError:
    print('No such file')
except PermissionError:
    print('Not allowed to open it')`,
        out: `No such file`,
      },
      {
        title: 'Read bytes',
        code: `with open('notes.txt', 'rb') as f:
    data = f.read()
print(type(data))
print(data[:5])`,
        out: `<class 'bytes'>
b'first'`,
      },
    ],
    traps: [
      "`'w'` wipes the file the moment it opens. Use `'a'` to add to it.",
      '`f.write()` only takes text. Write numbers with `str(n)` or an f-string.',
      'After `f.read()`, the file is used up: a second `f.read()` gives an empty string.',
    ],
  },

  // ---------------------------------------------------------------- 15
  {
    id: 'modules',
    num: '15',
    label: 'Modules',
    group: 'programs',
    icon: 'm12 3 9 5-9 5-9-5 9-5ZM3 13l9 5 9-5',
    title: 'Modules',
    lead: 'A module is a file of ready-made tools. import it, then reach inside with a dot: module.function().',
    ref: [
      ['import os', 'Load a module'],
      ['from random import randint', 'Load one name from it'],
      ['os.getcwd()', 'The folder you’re in'],
      ["os.listdir('.')", 'Names in a folder'],
      ["os.mkdir(p)  os.rmdir(p)", 'Make, remove a folder'],
      ['os.remove(p)', 'Delete a file'],
      ["os.path.join('a', 'b.txt')", "Build a path → 'a/b.txt'"],
      ['os.path.exists(p)  getsize(p)', 'Does it exist? Size in bytes'],
      ['os.walk(top)', 'Every folder, subfolder and file below top'],
      ["subprocess.run(['ls', '-l'])", 'Run a command (safer than os.system)'],
      ['time.time()  time.sleep(s)', 'Seconds since 1970, pause'],
      ['random.randint(1, 6)', 'Whole number from 1 to 6, both included'],
      ['random.choice(lst)  shuffle(lst)', 'Pick one, mix in place'],
      ['string.ascii_letters  digits', 'Ready-made character sets'],
      ["hashlib.sha256(b'hi').hexdigest()", 'Hash bytes to a hex string (also md5)'],
    ],
    examples: [
      {
        title: 'Folders and paths with os',
        code: `import os

os.makedirs('demo', exist_ok=True)
path = os.path.join('demo', 'hello.txt')
with open(path, 'w') as f:
    f.write('hi')
print(os.listdir('demo'))
print(os.path.getsize(path), 'bytes')`,
        out: `['hello.txt']
2 bytes`,
      },
      {
        title: 'Walk through every folder',
        code: `import os

for folder, subfolders, files in os.walk('demo'):
    print(folder, files)`,
        out: `demo ['hello.txt']`,
        note: 'Run the example above first, so demo exists.',
      },
      {
        title: 'random',
        code: `import random

print(random.randint(1, 6))
colours = ['red', 'green', 'blue']
print(random.choice(colours))
random.shuffle(colours)
print(colours)`,
        out: `4
green
['blue', 'red', 'green']`,
        check: false,
        note: 'Different every run.',
      },
      {
        title: 'time',
        code: `import time

start = time.time()
time.sleep(0.5)
print(round(time.time() - start, 1), 'seconds')`,
        out: `0.5 seconds`,
        check: false,
      },
      {
        title: 'string constants',
        code: `import string

print(string.ascii_lowercase)
print(string.digits)
print(string.punctuation)`,
        out: `abcdefghijklmnopqrstuvwxyz
0123456789
!"#$%&'()*+,-./:;<=>?@[\\]^_\`{|}~`,
      },
      {
        title: 'hashlib',
        code: `import hashlib

data = 'password'.encode()
print(hashlib.md5(data).hexdigest())
print(hashlib.sha256(data).hexdigest()[:16])`,
        out: `5f4dcc3b5aa765d61d8327deb882cf99
5e884898da280471`,
        note: 'Hashes take bytes: .encode() turns text into bytes.',
      },
      {
        title: 'subprocess vs os.system',
        code: `import subprocess

result = subprocess.run(['echo', 'hi'], capture_output=True, text=True)
print(result.stdout)`,
        out: `hi
`,
        check: false,
        note: 'Runs a real program, so it only works on your own computer, not in the playground.',
      },
    ],
    traps: [
      'Don’t name your own file `random.py` or `string.py`: import will load your file instead of the module.',
      '`os.remove()` and `os.rmdir()` delete for good, with no recycle bin.',
    ],
  },
];

export const PLAYGROUND = {
  id: 'playground',
  num: '16',
  label: 'Playground',
  group: 'run',
  icon: 'M6 4l14 8-14 8V4Z',
  title: 'Playground',
  lead: 'Real Python 3, running in your browser with [Pyodide](https://pyodide.org) (CPython compiled to WebAssembly). Press Run or Ctrl + Enter. numpy and matplotlib load on first import. It is sandboxed with no network access, so `requests`, sockets and web calls won\'t work.',
};
