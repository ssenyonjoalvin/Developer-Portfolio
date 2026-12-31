// Illustrative snippet for the hero terminal card. Written for the portfolio;
// it is NOT employer code. Each line is a list of [text, tone] tokens.

export type Tone = 'kw' | 'ann' | 'str' | 'cm' | 'fn' | 'ok' | 'txt';

export const terminalTitle = 'AiQueryDemo.java';

export const terminalLines: [string, Tone][][] = [
  [['@Entity', 'ann']],
  [
    ['@AiQueryable', 'ann'],
    ['  ', 'txt'],
    ['// opt in to natural-language queries', 'cm'],
  ],
  [
    ['public class ', 'kw'],
    ['Employee', 'fn'],
    [' { ', 'txt'],
    ['/* fields */', 'cm'],
    [' }', 'txt'],
  ],
  [['', 'txt']],
  [['// ask in plain language', 'cm']],
  [
    ['POST ', 'kw'],
    ['/ai-query/ask', 'fn'],
  ],
  [
    ['{ ', 'txt'],
    ['"question"', 'str'],
    [': ', 'txt'],
    ['"Who joined this year?"', 'str'],
    [' }', 'txt'],
  ],
  [
    ['✓ ', 'ok'],
    ['plan validated → CriteriaQuery → answer', 'cm'],
  ],
];
