export function greet(name, greeting) {
  const word = greeting ? greeting : 'Hello';
  return `${word}, ${name}!`;
}
