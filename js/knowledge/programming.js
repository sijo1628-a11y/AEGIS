/**
 * programming.js — same schema as cybersecurity.js. Starter set with
 * one snippet per language mentioned in the plan. Extend freely.
 */

const PROGRAMMING_KB = [
  {
    id: 'python-read-file',
    keywords: ['python read file', 'python open file'],
    title: 'Python: read a file',
    content: 'The `with` statement handles closing the file automatically, even if an error occurs.',
    examples: ["with open('data.txt') as f:\n    for line in f:\n        print(line.strip())"]
  },
  {
    id: 'python-requests',
    keywords: ['python http request', 'python requests library'],
    title: 'Python: HTTP GET (requests)',
    content: 'The `requests` library is the standard way to make HTTP calls in Python (install via pip).',
    examples: ["import requests\nr = requests.get('https://example.com')\nprint(r.status_code)"]
  },
  {
    id: 'js-fetch',
    keywords: ['javascript fetch', 'js http request'],
    title: 'JavaScript: fetch API',
    content: 'fetch() is the built-in browser API for making HTTP requests; it returns a Promise.',
    examples: ["fetch('https://api.example.com/data')\n  .then(res => res.json())\n  .then(data => console.log(data));"]
  },
  {
    id: 'sql-select-join',
    keywords: ['sql join', 'sql select join example'],
    title: 'SQL: basic JOIN',
    content: 'An INNER JOIN returns only rows that have a match in both tables.',
    examples: ["SELECT orders.id, customers.name\nFROM orders\nJOIN customers ON orders.customer_id = customers.id;"]
  },
  {
    id: 'bash-loop',
    keywords: ['bash for loop', 'shell script loop'],
    title: 'Bash: for loop',
    content: 'Iterates over a list of values, one per line of the loop body.',
    examples: ["for f in *.txt; do\n  echo \"Processing $f\"\ndone"]
  },
  {
    id: 'c-hello-world',
    keywords: ['c hello world', 'c basic program'],
    title: 'C: Hello World',
    content: 'The minimal C program structure: includes, a main() entry point, and a return code.',
    examples: ["#include <stdio.h>\n\nint main() {\n    printf(\"Hello, world!\\n\");\n    return 0;\n}"]
  },
  {
    id: 'html-boilerplate',
    keywords: ['html boilerplate', 'basic html structure'],
    title: 'HTML: basic boilerplate',
    content: 'The minimum structure every HTML document needs.',
    examples: ["<!DOCTYPE html>\n<html>\n<head><title>Page</title></head>\n<body>\n  <h1>Hello</h1>\n</body>\n</html>"]
  }
];

if (typeof module !== 'undefined' && module.exports) module.exports = PROGRAMMING_KB;
